"use strict";
const stateUrl="https://raw.githubusercontent.com/furkanxd/ARVIKSO/beta2-live-status/state.json";
const $=id=>document.getElementById(id);
const stages=["Oyun testi","Temiz aday","Dosya ve gizlilik kontrolü","Kaynak arşivleri","Wabbajack derlemesi","Paket ve temiz kurulum","Yayın kararı"];
const badges={cancelled:["","İptal edildi"],ok:["pass","Doğrulandı"],working:["run","Sürüyor"],review:["run","İnceleniyor"],fail:["fail","İnceleme gerekli"],wait:["","Bekliyor"]};
const phases={
 installcancelled:["Temiz kurulum iptal edildi","Klasik ve UNBOUND için temiz kurulum sonrası ENB kontrolleri tamamlanmadı."],
 spacehold:["SSD alanı bekleniyor","Derleme disk alanı açılana kadar duraklatıldı."],
 noactivity:["Derlemede hareket bekleniyor","Derleyici günlüğünde ve işlem sayaçlarında ilerleme gözlenmedi."],
 shipfail:["Yayın incelemede","Yayın sırasındaki bir kontrol müdahale gerektiriyor."],
 publicupload:["Beta 2 yayına hazırlanıyor","Paket aktarımı veya genel indirme kontrolü sürüyor."],
 publicdone:["Beta 2 yayında","Yayın sayfası ve genel indirme bağlantısı doğrulandı."],
 scan:["Arşivler taranıyor","Wabbajack, MO2 dosyalarını ve kaynak arşivlerinin içeriğini okuyor."],
 index:["Arşivler indeksleniyor","Kurulumda kullanılacak kaynakların dizini hazırlanıyor."],
 hash:["Dosyalar doğrulanıyor","Dosyaların içerik özetleri hesaplanıyor."],
 sources:["Kaynaklar kontrol ediliyor","Kurulumun kullanacağı indirme kaynakları doğrulanıyor."],
 compile:["Derleme sürüyor","Paketin kurulum adımları hazırlanıyor."],
 patch:["Yamalar hazırlanıyor","Kaynak arşivlerle kurulum dosyaları arasındaki farklar işleniyor."],
 pack:["Paket yazılıyor","Wabbajack sürüm adayını paket dosyasına yazıyor."],
 audit:["Paket denetleniyor","Kurulum adımları, iki profil ve gizlilik kontrolleri inceleniyor."],
 cleanwait:["Temiz kurulum bekleniyor","Paket dosyası denetimden geçti."],
 install:["Temiz kurulum sürüyor","Sürüm adayı boş bir klasöre kuruluyor ve dosyalar doğrulanıyor."],
 ready:["Yayın kabulü bekleniyor","Temiz kurulum ve dosya doğrulaması tamamlandı."],
 buildfail:["Derleme durdu","Derleyici bir hata bildirdi. Sürüm adayı incelemede."],
 auditfail:["Dosya denetimi incelemede","Paket denetiminde inceleme gerektiren bir sonuç var."],
 installfail:["Temiz kurulum incelemede","Kurulumun veya dosya denetiminin sonucu inceleniyor."],
 quiet:["Yeni bildirim bekleniyor","Derleyiciden güncel çalışma sinyali alınamadı."]};
const clock=new Intl.DateTimeFormat("tr-TR",{timeZone:"Europe/Istanbul",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const date=new Intl.DateTimeFormat("tr-TR",{timeZone:"Europe/Istanbul",day:"2-digit",month:"long"});
const fmt=t=>clock.format(new Date(t*1000));
const displayDay=t=>date.format(new Date(t*1000));
const age=s=>Math.max(0,Date.now()/1000-s.seen);
const phaseSummary=s=>s.externalCleanInstall && s.phase==="publicdone" ? "Bir oyuncu temiz kurulumu tamamladı ve MO2 kullanıcı seçeneklerini doğruladı. Beta 2 Discord’da duyuruldu." : phases[s.phase][1];
const isFinal=p=>["installcancelled","ready","buildfail","auditfail","installfail","publicdone","shipfail"].includes(p);
const stale=s=>!isFinal(s.phase)&&(s.phase==="quiet"||age(s)>360);
const decode=s=>Uint8Array.from(atob(s.replaceAll("-","+").replaceAll("_","/").padEnd(Math.ceil(s.length/4)*4,"=")),c=>c.charCodeAt(0));
let lastApiAttempt=0,key=null,current=null,fetching=false,storyBlob=null,storyURL=null,generation=0,lastStory="";
const picture=new Image();picture.src="./ejderha.jpg";
const readyImage=picture.decode().then(()=>true).catch(()=>false);
function duration(s){const n=Math.max(0,Math.floor(((s.end||s.seen)-s.start)/60));return n>=60?Math.floor(n/60)+" sa "+n%60+" dk":n+" dk";}
async function decrypt(box){
 if(box.v!==1||typeof box.iv!=="string"||typeof box.data!=="string"||box.data.length>65536)throw Error();
 const clear=await crypto.subtle.decrypt({name:"AES-GCM",iv:decode(box.iv)},key,decode(box.data));
 const s=JSON.parse(new TextDecoder().decode(clear));
 if(s.v!==1||!Object.hasOwn(phases,s.phase)||s.steps?.length!==7||!s.steps.every(x=>Object.hasOwn(badges,x))||![s.start,s.seen].every(Number.isFinite)||s.seen<s.start)throw Error();
 return s;
}
let releaseImages;
async function loadReleaseImages() {
 const response = await fetch("./stories.json");
 if (!response.ok) throw new Error();
 const box = await response.json();
 const clear = await crypto.subtle.decrypt({name:"AES-GCM",iv:decode(box.iv)},key,decode(box.data));
 const images = JSON.parse(new TextDecoder().decode(clear));
 for (const lang of ["TR","EN"]) {
  const link = $("release-"+lang.toLowerCase());
  link.href = URL.createObjectURL(new Blob([decode(images[lang])], {type:"image/jpeg"}));
  link.download = "ARVIKSO-Beta2-"+lang+".jpg";
  link.hidden = false;
 }
}
function paintUI(s){
 if (!releaseImages) releaseImages = loadReleaseImages().catch(()=>{releaseImages=null;$("release-note").textContent="Görseller yüklenemedi. Şimdi yenile ile tekrar deneyebilirsin.";});

 $("gate").hidden=true;$("app").hidden=false;const old=stale(s);
 $("live").textContent=isFinal(s.phase)?"Sonuç bildirildi":old?"Son bilinen durum":"Canlı takip";$("live").classList.toggle("warn",old||s.phase.endsWith("fail"));
 $("phase").textContent=phases[s.phase][0];$("message").textContent=old?"Güncel sinyal alınamıyor. Aşağıdaki saat son doğrulanmış bildirime ait.":phaseSummary(s);
 $("start").textContent=fmt(s.start);$("last").textContent=fmt(s.seen)+" · TSİ";$("last").title=displayDay(s.seen);$("elapsed").textContent=duration(s);
 $("steps").replaceChildren(...stages.map((name,i)=>{const li=document.createElement("li"),icon=document.createElement("i"),span=document.createElement("span"),small=document.createElement("small");const [cl,label]=badges[s.steps[i]];li.className=cl;span.textContent=name;small.textContent=label;li.append(icon,span,small);return li;}));
 window.arviksoBuildDetails?.(s);
 const signature=JSON.stringify([s.phase,s.steps,s.seen,old]);if(lastStory!==signature){lastStory=signature;void paintStory(s,old).catch(()=>{$("exportNote").textContent="Görsel hazırlanamadı. Sayfayı yenileyip tekrar deneyebilirsin.";});}
}
function wrap(ctx,text,x,y,width,step){
 let line="";for(const word of text.split(" ")){const joined=line?line+" "+word:word;if(line&&ctx.measureText(joined).width>width){ctx.fillText(line,x,y);y+=step;line=word;}else{line=joined;}}
 ctx.fillText(line,x,y);return y+step;
}
async function paintStory(s,old){
 const gen=++generation;storyBlob=null;$("share").hidden=true;for(const id of ["download","preview"])$(id).setAttribute("aria-disabled","true");
 const imageOK=await readyImage;if(gen!==generation)return;
 const c=$("poster"),g=c.getContext("2d");g.fillStyle="#101a1d";g.fillRect(0,0,1080,1920);
 if(imageOK){const height=925,scale=Math.max(1080/picture.naturalWidth,height/picture.naturalHeight);g.save();g.beginPath();g.rect(0,0,1080,height);g.clip();g.drawImage(picture,(1080-picture.naturalWidth*scale)/2,(height-picture.naturalHeight*scale)/2,picture.naturalWidth*scale,picture.naturalHeight*scale);g.restore();}
 const shade=g.createLinearGradient(0,0,0,950);shade.addColorStop(0,"#0b1419b0");shade.addColorStop(.28,"#19202200");shade.addColorStop(.72,"#101a1d35");shade.addColorStop(1,"#101a1d");g.fillStyle=shade;g.fillRect(0,0,1080,951);
 g.fillStyle="#f0d5a2";g.font="54px Georgia,serif";g.fillText("A R V I K S O",78,201);
 g.fillStyle="#dfc48c";g.font="600 31px Arial,sans-serif";g.fillText("SKYRIM SPECIAL EDITION",78,837);
 g.fillStyle="#f4f3e9";g.font="104px Georgia,serif";g.fillText("Beta 2",72,953);
 g.fillStyle="#91aaa7";g.fillRect(78,1001,923,2);
 g.fillStyle="#e1c18b";g.font="600 32px Arial,sans-serif";g.fillText(old?"SON BİLİNEN DURUM":"PAKETLEME DURUMU",78,1090);
 g.fillStyle="#f3f2e9";g.font="78px Georgia,serif";const y=wrap(g,phases[s.phase][0],74,1201,922,89);
 g.fillStyle="#c3d0cc";g.font="38px Arial,sans-serif";wrap(g,old?"Son doğrulanan bildirim gösteriliyor.":phaseSummary(s),78,y+12,902,54);
 const first=79,gap=18,w=115;for(let i=0;i<7;i++){g.fillStyle=({ok:"#a6c6b4",working:"#e7bc77",review:"#b59c74",fail:"#d88d74",wait:"#344548"})[s.steps[i]];g.fillRect(first+i*(w+gap),1552,w,8);}
 g.fillStyle="#b6c7c3";g.font="34px Arial,sans-serif";g.fillText(displayDay(s.seen)+"  ·  "+fmt(s.seen)+" TSİ",78,1668);
 g.fillStyle="#d4bb8b";g.font="31px Georgia,serif";g.fillText("ARVIKSO Studio",78,1733);
 const b=await new Promise(resolve=>c.toBlob(resolve,"image/png"));if(gen!==generation||!b)return;
 const previous=storyURL;storyBlob=b;storyURL=URL.createObjectURL(b);const name="ARVIKSO-Beta2-"+s.seen+".png";
 $("download").href=storyURL;$("download").download=name;$("preview").href=storyURL;for(const id of ["download","preview"])$(id).setAttribute("aria-disabled","false");
 const f=new File([b],name,{type:"image/png"});$("share").hidden=!(navigator.canShare&&navigator.canShare({files:[f]}));
 if(previous)setTimeout(()=>URL.revokeObjectURL(previous),120000);
}
$("share").addEventListener("click",async()=>{if(!storyBlob)return;try{await navigator.share({files:[new File([storyBlob],$("download").download,{type:"image/png"})]});}catch(e){if(e.name!=="AbortError")$("exportNote").textContent="Görseli açıp üzerine basılı tutarak Fotoğraflar’a kaydedebilirsin.";}});
$("download").addEventListener("click",()=>{$("exportNote").textContent="iPhone’da PNG’yi Safari’nin İndirilenler bölümünden açabilir veya Görseli aç ile Fotoğraflar’a kaydedebilirsin.";});
async function refresh(){
 if(fetching||!key)return;fetching=true;$("check").disabled=true;
 const control=new AbortController(),timer=setTimeout(()=>control.abort(),12000);
 try{
  const tick=Math.floor(Date.now()/30000), options={cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",signal:control.signal};
  let box,s;
  if(Date.now()-lastApiAttempt>125000){
   lastApiAttempt=Date.now();
   try{
    const api="https://api.github.com/repos/furkanxd/ARVIKSO/contents/state.json?ref=beta2-live-status&t="+tick;
    const reply=await fetch(api,options);if(!reply.ok)throw Error();
    const meta=await reply.json();box=JSON.parse(atob(meta.content));s=await decrypt(box);
   }catch{box=null;}
  }
  if(!s){
   const response=await fetch(stateUrl+"?t="+tick,options);if(!response.ok)throw Error();
   box=await response.json();s=await decrypt(box);
  }
  if(!current||(s.sampled_at??s.seen)>=(current.sampled_at??current.seen)){current=s;try{localStorage.setItem("arvikso-b2-envelope",JSON.stringify(box));}catch{}}
  paintUI(current);$("notice").textContent="";
 }catch{if(current){paintUI(current);$("notice").textContent="Bağlantı yenilenemedi. Son alınan durum gösteriliyor.";}else{$("gate").querySelector("p").textContent="Durum açılamadı. İnternet bağlantını ve kişisel linkin tamamını kontrol et.";}}
 finally{clearTimeout(timer);fetching=false;$("check").disabled=false;}
}
(async()=>{
 const fragment=location.hash.slice(1);if(!/^[A-Za-z0-9_-]{43}$/.test(fragment)){$("gate").querySelector("p").textContent="Bu paneli açmak için sana gönderilen kişisel bağlantıyı kullan.";return;}
 key=await crypto.subtle.importKey("raw",decode(fragment),"AES-GCM",false,["decrypt"]);
 try{current=await decrypt(JSON.parse(localStorage.getItem("arvikso-b2-envelope")));paintUI(current);}catch{}
 $("check").addEventListener("click",refresh);await refresh();setInterval(()=>{if(document.visibilityState==="visible"){if(current)paintUI(current);void refresh();}},30000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)void refresh();});window.addEventListener("online",refresh);
})().catch(()=>{$("gate").querySelector("p").textContent="Güvenli bağlantı açılamadı. Linki Safari’de yeniden aç.";});