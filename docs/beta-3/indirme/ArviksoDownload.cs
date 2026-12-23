// ARVIKSO Final Beta 3. Compatible with Windows PowerShell 5.1 / .NET Framework.
// Only data from the official CDN is downloaded. It is never executed.
using System;
using System.IO;
using System.Net;
using System.Threading;
using System.Threading.Tasks;
using System.Security.Cryptography;
using System.Diagnostics;

public static class ArviksoDownload
{
    const string Cdn = "https://authored-files.wabbajack.org/ARVIKSO-0.3.0.3-beta.wabbajack_50dbfcdf-542b-4038-90a4-dd19f1f4db3b/parts/";
    const string Name = "ARVIKSO-0.3.0.3-beta.wabbajack";
    const string PackageHash = "08010ad88ac381b6504afdbe56c7e30c8fae93251832c064c237240cfb77f913";
    const string ListHash = "d32139870afc409404984e102966c832e7b354296f9d5aae7b05088337275aa8";
    const long Size = 15001806629L;
    const int Chunk = 2097152, Count = 7154, Batch = 4;

    static string Hex(byte[] b) { return BitConverter.ToString(b).Replace("-", "").ToLowerInvariant(); }
    static string Sha(Stream s) { using (var h = SHA256.Create()) return Hex(h.ComputeHash(s)); }
    static long Offset(int i) { return (long)i * Chunk; }
    static int Length(int i) { return (int)Math.Min(Chunk, Size - Offset(i)); }

    static byte[] Load(string folder)
    {
        var list = File.ReadAllBytes(Path.Combine(folder, "parts.sha256"));
        using (var s = new MemoryStream(list))
            if (list.Length != Count * 32 || Sha(s) != ListHash)
                throw new InvalidDataException("Parca listesi gecersiz / Invalid checksum list. Extract the original ZIP again.");
        return list;
    }

    static bool Valid(byte[] list, int i, byte[] b)
    {
        if (b.Length != Length(i)) return false;
        using (var h = SHA256.Create())
        {
            byte[] sum = h.ComputeHash(b);
            for (int j = 0; j < sum.Length; j++) if (sum[j] != list[i * 32 + j]) return false;
            return true;
        }
    }

    static byte[] ReadBlock(Stream s, int n)
    {
        byte[] data = new byte[n];
        for (int pos = 0; pos < n;)
        {
            int read = s.Read(data, pos, n - pos);
            if (read == 0) throw new EndOfStreamException();
            pos += read;
        }
        return data;
    }

    static byte[] Local(FileStream f, byte[] list, int i)
    {
        if (f == null || f.Length < Offset(i) + Length(i)) return null;
        f.Position = Offset(i);
        var b = ReadBlock(f, Length(i));
        return Valid(list, i, b) ? b : null;
    }

    static byte[] Fetch(byte[] list, int i)
    {
        for (int attempt = 1; ; attempt++)
        {
            try
            {
                var request = (HttpWebRequest)WebRequest.Create(Cdn + i.ToString(System.Globalization.CultureInfo.InvariantCulture));
                request.UserAgent = "ARVIKSO-Resumable/2.0";
                request.Timeout = 30000;
                request.ReadWriteTimeout = 60000;
                request.AllowAutoRedirect = false;
                using (var response = (HttpWebResponse)request.GetResponse())
                using (var s = response.GetResponseStream())
                {
                    if (response.StatusCode != HttpStatusCode.OK ||
                        (response.ContentLength >= 0 && response.ContentLength != Length(i)))
                        throw new InvalidDataException("Unexpected CDN response");
                    var b = ReadBlock(s, Length(i));
                    if (s.ReadByte() != -1 || !Valid(list, i, b))
                        throw new InvalidDataException("CDN size or SHA-256 mismatch");
                    return b;
                }
            }
            catch (Exception ex)
            {
                if (!(ex is IOException || ex is WebException || ex is InvalidDataException)) throw;
                var we = ex as WebException;
                int seconds = Math.Min(60, 1 << attempt);
                if (we != null && we.Response != null)
                {
                    using (var response = we.Response)
                    {
                        int wait;
                        if (int.TryParse(response.Headers["Retry-After"], out wait))
                            seconds = Math.Max(seconds, Math.Min(300, wait));
                    }
                }
                if (attempt >= 8) throw new IOException("Parca / part " + i + " failed. " + ex.Message);
                Console.WriteLine("\nParca / part {0} - tekrar / retry {1}/8 ({2}s). {3}", i, attempt + 1, seconds, ex.Message);
                Thread.Sleep(seconds * 1000);
            }
        }
    }

    static void RejectLink(string path)
    {
        if ((File.GetAttributes(path) & FileAttributes.ReparsePoint) != 0)
            throw new IOException("Please use an ordinary local file.");
    }

    public static void Run(string folder, string source)
    {
        folder = Path.GetFullPath(folder);
        var disk = new DriveInfo(Path.GetPathRoot(folder));
        if (disk.DriveType == DriveType.Network || disk.DriveFormat == "FAT32" || disk.DriveFormat == "FAT")
            throw new IOException("Yerel NTFS veya exFAT disk secin / Use a local NTFS or exFAT drive.");
        var list = Load(folder);
        string final = Path.Combine(folder, Name);
        string partial = final + ".arvikso.partial";
        if (File.Exists(final))
        {
            RejectLink(final);
            using (var existing = File.OpenRead(final))
            {
                if (existing.Length != Size || Sha(existing) != PackageHash)
                    throw new IOException("Ayni isimde farkli dosya var. ZIP'i bos klasore cikarin. / Existing file left intact. Extract to a new folder.");
            }
            Console.WriteLine("DOGRULANDI / VERIFIED\n" + final);
            return;
        }
        if (File.Exists(partial)) RejectLink(partial);
        if (!String.IsNullOrEmpty(source))
        {
            if (Path.GetFullPath(source).Equals(partial, StringComparison.OrdinalIgnoreCase)) source = null;
            else RejectLink(source);
        }
        ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
        ServicePointManager.DefaultConnectionLimit = Batch;
        int reused = 0, received = 0, saved = 0;
        var watch = Stopwatch.StartNew();
        using (var input = String.IsNullOrEmpty(source) ? null : File.OpenRead(source))
        using (var f = new FileStream(partial, FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.None, 65536))
        {
            if (f.Length > Size) throw new IOException("Partial file too large. Please use a new folder.");
            if (disk.AvailableFreeSpace < Size - f.Length + 268435456L)
                throw new IOException("Yeterli bos alan yok / Not enough free space.");
            Console.WriteLine("Kontrol ve indirme / Checking and downloading. Ctrl+C = Duraklat / Pause.");
            for (int first = 0; first < Count; first += Batch)
            {
                int n = Math.Min(Batch, Count - first);
                var data = new byte[n][];
                var need = new bool[n];
                for (int j = 0; j < n; j++)
                {
                    int i = first + j;
                    if (Local(f, list, i) != null) { saved++; continue; }
                    data[j] = Local(input, list, i);
                    if (data[j] != null) reused++;
                    else { need[j] = true; received++; }
                }
                try
                {
                    Parallel.For(0, n, new ParallelOptions { MaxDegreeOfParallelism = Batch },
                        j => { if (need[j]) data[j] = Fetch(list, first + j); });
                }
                catch (AggregateException ex) { throw ex.Flatten().InnerExceptions[0]; }
                for (int j = 0; j < n; j++)
                {
                    if (data[j] == null) continue;
                    f.Position = Offset(first + j);
                    f.Write(data[j], 0, data[j].Length);
                }
                f.Flush();
                if (watch.ElapsedMilliseconds >= 750 || first + n == Count)
                {
                    Console.Write("\r{0}/{1}  {2:F1}%   Disk {3}  Import {4}  CDN {5}    ", first+n, Count,
                        Math.Min(Offset(first+n), Size)*100.0/Size, saved, reused, received);
                    watch.Restart();
                }
            }
            f.Flush(true);
            Console.WriteLine("\nSHA-256 kontrolu / Checking final SHA-256...");
            f.Position = 0;
            if (f.Length != Size || Sha(f) != PackageHash)
                throw new InvalidDataException("SHA-256 failed. Run again to repair.");
        }
        File.Move(partial, final);
        Console.WriteLine("DOGRULANDI / VERIFIED\n" + final + "\nWabbajack > Install from disk");
    }
}
