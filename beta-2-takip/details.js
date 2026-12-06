(() => {
  "use strict";
  const target=document.getElementById("buildDetail");
  if (!target) return;
  const tag=(name,text,cls)=>{
    const element=document.createElement(name);
    if (text!=null) element.textContent=text;
    if (cls) element.className=cls;
    return element;
  };
  const count=new Intl.NumberFormat("tr-TR");
  const formatDate=new Intl.DateTimeFormat("tr-TR",{timeZone:"Europe/Istanbul",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  const moment=ts=>formatDate.format(new Date(ts*1000))+" TSİ";
  const bytes=n=>{
    if (!Number.isFinite(n)) return "Bekleniyor";
    const rank=Math.min(4,Math.floor(Math.log(Math.max(1,n))/Math.log(1024)));
    return new Intl.NumberFormat("tr-TR",{maximumFractionDigits:rank?2:0}).format(n/(1024**rank))+" "+["B","KiB","MiB","GiB","TiB"][rank];
  };
  const clock=n=>{
    n=Math.max(0,Math.floor(n));
    return [Math.floor(n/3600),Math.floor(n%3600/60),n%60].map(x=>String(x).padStart(2,"0")).join(":");
  };
  const approx=n=>n<60?"1 dk’dan kısa":(n>=3600?Math.floor(n/3600)+" sa ":"")+Math.floor(n%3600/60)+" dk";
  const transfer=tag("section",null,"bm-transfer");
  transfer.id="uploadStatus";
  transfer.hidden=true;
  const uploadTitle=tag("h2","Wabbajack yüklemesi");
  const uploadHead=tag("div",null,"bm-transfer-head"), percent=tag("strong",null,"bm-percent");
  const progress=tag("progress"), detail=tag("p",null,"bm-transfer-state"), updated=tag("p",null,"bm-transfer-time");
  progress.setAttribute("aria-label","Wabbajack paketinin yüklenen kısmı");
  const numbers=tag("dl",null,"bm-transfer-numbers");
  const fields={};
  for (const [field,label] of [["volume","Yüklenen / toplam"],["speed","Ortalama hız"],["eta","Tahmini kalan"]]){
    const group=tag("div");fields[field]=tag("dd");group.append(tag("dt",label),fields[field]);numbers.append(group);
  }
  const checks=tag("p",null,"bm-transfer-checks");
  uploadHead.append(uploadTitle,percent);
  transfer.append(uploadHead,progress,detail,numbers,updated,checks);
  // Keep the transfer above the fold on both layouts, independently of installation.
  const anchor=document.querySelector(target.dataset.local==="true"?".status":"#app .stage");
  if(anchor)anchor.before(transfer);else target.prepend(transfer);
  const decimal=new Intl.NumberFormat("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2});
  const timeOfDay=new Intl.DateTimeFormat("tr-TR",{timeZone:"Europe/Istanbul",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
  const transferNames={preparing_upload:"Paket aktarım için hazırlanıyor",waiting_for_cdn_auth:"Yükleme yetkisi bekleniyor",connecting_cdn:"Wabbajack sunucusuna bağlanılıyor",uploading:"Paket yükleniyor",finalizing:"Sunucu yüklemeyi sonlandırıyor",uploaded:"Paket aktarımı tamamlandı",failed:"Yükleme durdu"};
  let lastTransfer="";
  function showUpload(u){
    if(!u||!Object.hasOwn(transferNames,u.stage)||!(u.total>0)||!Number.isFinite(u.sent)){transfer.hidden=true;lastTransfer="";return;}
    const stale=["uploading","connecting_cdn","finalizing","preparing_upload"].includes(u.stage)&&Date.now()/1000-u.at>180;
    const fingerprint=JSON.stringify([u,stale]);
    if(fingerprint===lastTransfer)return;
    lastTransfer=fingerprint;transfer.hidden=false;
    progress.max=u.total;progress.value=u.sent;
    const ratio=u.sent===u.total?100:Math.min(99.99,100*u.sent/u.total);
    percent.textContent="%"+decimal.format(ratio);
    detail.textContent=transferNames[u.stage]+(u.attention?" · Müdahale gerekiyor":stale?" · Yeni ölçüm bekleniyor":"");
    fields.volume.textContent=decimal.format(u.sent/1e9)+" / "+decimal.format(u.total/1e9)+" GB";
    fields.speed.textContent=!stale&&!u.attention&&u.speed>0?decimal.format(u.speed/1e6)+" MB/sn":"—";
    fields.eta.textContent=u.stage==="uploaded"?"Tamamlandı":!stale&&!u.attention&&Number.isFinite(u.eta)&&u.eta>0?approx(u.eta):"—";
    updated.textContent=u.at?"Yükleyicinin son ölçümü · "+timeOfDay.format(new Date(u.at*1000))+" TSİ":"Ölçüm bekleniyor";
    checks.textContent="CDN kontrolü "+(u.cdn?"geçti":"bekliyor")+" · Galeri "+(u.gallery?"yayında":"bekliyor")+" · Uygulamadan indirme "+(u.application?"doğrulandı":u.checking?"sınanıyor":"bekliyor");
  }
  const heading=tag("h2","Derleme ayrıntıları");
  const line=tag("p","","bm-line"), cards=tag("div",null,"bm-cards");
  const clocks={};
  for (const [id,label] of [["total","Derlemede geçen"],["current","Alt aşamada geçen"],["eta","Derlemenin bitiş tahmini"]]){
    const card=tag("div"),value=tag("strong","—");
    value.dataset.clock=id;clocks[id]=value;card.append(tag("span",label),value);cards.append(card);
  }
  const rationale=tag("p","","bm-note"), readings=tag("dl",null,"bm-list"), recent=tag("p","","bm-note");
  function disclosure(title,body){
    const section=tag("details");section.append(tag("summary",title),body);return section;
  }
  const stages=tag("ol",null,"bm-stages"), locations=tag("dl",null,"bm-paths");
  const sourceList=tag("dl",null,"bm-list");
  const sourceBox=disclosure("Kaynak arşivlerinin kontrol sırası",sourceList);
  const stepsBox=disclosure("Wabbajack alt aşamaları",stages);
  const pathBox=disclosure("Dosya ve klasör konumları",locations);
  target.append(heading,line,cards,rationale,tag("h3","Kaynaklar ve disk kullanımı"),readings,recent,sourceBox,stepsBox,pathBox);
  let state=null,currentStage=null,lastRendered="",lastClockMode="";
  function row(dl,label,text) {
    const group=tag("div");group.append(tag("dt",label),tag("dd",text));dl.append(group);
  }
  function tick(){
    if (!state) return;
    showUpload(state.upload);
    const d=state.metrics,now=Math.floor(Date.now()/1000);
    const stale=state.phase==="quiet"||now-d.measured>360;
    const at=d.end||(stale?d.measured:Math.max(d.measured,now));
    clocks.total.textContent=clock(at-d.start);
    const instant=currentStage?.end||at;
    clocks.current.textContent=currentStage?clock(instant-currentStage.at):"—";
    const mode=d.end?d.status:stale?"stale":d.estimate>at?"estimate":"open";
    if (mode==="estimate") clocks.eta.textContent="≈ "+approx(d.estimate-at);
    if (mode!==lastClockMode){
      lastClockMode=mode;
      let note;
      if (mode==="estimate") note="Yaklaşık bitiş "+moment(d.estimate)+". Son başarılı derlemenin aynı alt aşamasına göre hesaplanır. Temiz kurulum bu tahmine dahil değildir.";
      else if (mode==="compiled"){clocks.eta.textContent="Tamamlandı";note="Paket yazımı "+moment(d.end)+" tarihinde tamamlandı.";}
      else if (mode==="failed"){clocks.eta.textContent="Derleme durdu";note="Sayaçlar derleyicinin çıkış anında durduruldu.";}
      else if (mode==="stale"){clocks.eta.textContent="Sinyal bekleniyor";note="Sayaçlar son doğrulanmış ölçümde durduruldu.";}
      else{
        clocks.eta.textContent="Henüz hesaplanamıyor";
        note=d.after!=null?"Bu alt aşamanın bitişi belirsiz. Bundan sonraki aşamalar 28 Kasım’daki başarılı derlemede toplam "+approx(d.after)+" sürdü.":"Kalan süreyi hesaplamak için karşılaştırılabilir bir alt aşama bekleniyor.";
      }
      rationale.textContent=note;
    }
    const parentElapsed=document.getElementById("elapsed");
    if (parentElapsed) parentElapsed.textContent=clock(at-d.start);
  }
  function render(s){
    if (!s?.metrics?.locations||!Array.isArray(s.metrics.timeline)) return;
    state=s;const d=s.metrics;const signature=JSON.stringify([d,s.phase]);
    if (signature===lastRendered){tick();return;}
    lastRendered=signature; lastClockMode="";
    currentStage=d.timeline.filter(x=>x.at!=null).at(-1);
    line.textContent=(currentStage?.label||"İlk derleyici adımı bekleniyor")+" · Son ölçüm "+moment(d.measured);
    readings.replaceChildren();
    row(readings,"Kaynak havuzu",count.format(d.archiveCount)+" arşiv · "+bytes(d.archiveBytes));
    row(readings,"Kurulu mod bilgisinden eşleşen",count.format(d.declaredCount)+" arşiv · "+bytes(d.declaredBytes));
    row(readings,"Günlükte açıldığı görülen kaynak",count.format(d.touched)+" ayrı arşiv · "+bytes(d.touchedBytes)+" kaynak boyutu");
    row(readings,"Aday MO2 kopyası",count.format(d.candidateCount)+" dosya · "+bytes(d.candidateBytes)+" mantıksal boyut");
    row(readings,"Derleme öncesi dosya kontrolü",count.format(d.guardCount)+" dosya · "+(d.guard==="PASS"?"Geçti":"İnceleniyor"));
    row(readings,"Paket çıktısı",d.outputBytes==null?"Dosya henüz oluşmadı":bytes(d.outputBytes)+(d.status==="running"?" · yazım sürüyor":d.status==="failed"?" · tamamlanmamış olabilir":""));
    if (d.finalArchiveCount!=null) row(readings,"Son paketin arşivleri",count.format(d.finalArchiveCount));
    row(readings,"Boş alan","C · "+bytes(d.cFree)+"   /   F · "+bytes(d.fFree));
    row(readings,"Derleyici günlüğü",bytes(d.logBytes));
    recent.textContent=d.lastFile?"Son açılan kaynak · "+d.lastFile.name+" · "+bytes(d.lastFile.bytes)+" · "+moment(d.lastFile.at):"Günlükte ilk kaynak arşivi bekleniyor.";
    sourceList.replaceChildren();
    row(sourceList,"Modların arşiv adlarının eşleştirilmesi","İlk tarama · "+moment(d.metadataAt));
    row(sourceList,"Kaynak havuzunun hazırlanması","İlk havuz · "+moment(d.poolPrepAt));
    row(sourceList,"Günlükteki arşiv açma işlemleri",count.format(d.events)+" başlangıç · "+count.format(d.finishedEvents)+" bitiş bildirimi (iç arşivler dahil)");
    row(sourceList,"Pakete girecek arşivlerin seçimi",d.timeline.find(t=>t.label==="Pakette kullanılacak arşivleri seçme")?.status==="done"?"Seçim tamamlandı":d.status==="compiled"?"Derleme tamamlandı":"Derleyicinin seçim adımı bekleniyor");
    row(sourceList,"Paket içinden doğrulama",d.auditStatus==="PASS"?"Paket denetimi geçti":d.auditStatus==="FAIL"?"İnceleme gerekiyor":"Paket denetimi bekleniyor");
    stages.replaceChildren(...d.timeline.map(t=>{
      const li=tag("li",null,"bm-"+t.status);
      const desc=t.status==="pending"?"Bekliyor":t.status==="active"?"Sürüyor":t.status==="failed"?"Durdu":"Tamamlandı";
      const info=desc+(t.at!=null?" · "+moment(t.at):"")+(t.end!=null?" · "+clock(t.end-t.at):"");
      li.append(tag("span",t.label),tag("small",info));return li;
    }));
    const complete=d.timeline.filter(x=>x.status==="done").length;
    stepsBox.querySelector("summary").textContent="Wabbajack alt aşamaları · "+complete+" tamamlandı";
    locations.replaceChildren();
    for (const [key,label] of [["pool","Kaynak arşivleri"],["candidate","Aday MO2 kopyası"],["temp","Arşiv açma klasörü"],["work","Geçici işlemler"],["out","Paket dosyası"],["log","Derleyici günlüğü"]]) row(locations,label,d.locations[key]);
    tick();
  }
  window.arviksoBuildDetails=render;setInterval(tick,1000);
  if (target.dataset.local==="true"){
    let previousPhase=null;
    window.arviksoLocalReading=s=>{
      if (previousPhase!==null&&previousPhase!==s.steps.join(",")){location.reload();return;}
      previousPhase=s.steps.join(",");render(s);
    };
    function load(){
      const item=tag("script");item.src="./build-data.js?t="+Date.now();item.onload=item.onerror=()=>item.remove();document.head.append(item);
    }
    load();setInterval(load,15000);
  }
})();
