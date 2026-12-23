@echo off
setlocal DisableDelayedExpansion
title ARVIKSO 0.3.0.3 - Indirme / Download
echo ARVIKSO Final Beta 3 - 15.00 GB / 13.97 GiB
echo Kayit yeri / Output folder: "%~dp0"
echo Wabbajack CDN - 7154 parca / parts
set "ARVIKSO_DIR=%~dp0."
set "ARVIKSO_INPUT=%~f1"
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -NonInteractive -Command "$ErrorActionPreference='Stop';try{$src=[IO.Path]::Combine($env:ARVIKSO_DIR,'ArviksoDownload.cs');if([BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash([IO.File]::ReadAllBytes($src))).Replace('-','') -ne '72561AF0DC0754AA5EDB4BAD28336C3E1DFA34C60D82FA991FF86D89FBE64303'){throw 'Kaynak degismis / Source mismatch. Extract the official ZIP again.'};Add-Type -TypeDefinition ([IO.File]::ReadAllText($src));[ArviksoDownload]::Run($env:ARVIKSO_DIR,$env:ARVIKSO_INPUT)}catch{Write-Host $_.Exception.GetBaseException().Message;exit 1}"
if errorlevel 1 (
    echo DURDU / PAUSED. .arvikso.partial dosyasini silmeyin. Ayni klasorde tekrar calistirin.
    echo Keep .arvikso.partial and run this file again in the same folder.
    pause
    exit /b 1
)
pause
exit /b 0
