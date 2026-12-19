// Kural tabanlı eşleştirme. Sunucu, API veya internet gerekmez.
const $=id=>document.getElementById(id);
const climates={M:"Marmara",A:"Akdeniz",K:"Karasal",B:"Karadeniz"};
const lights={G:"Güneş",Y:"Yarı gölge",S:"Gölge"};
const colors={mor:"#8f75a6",beyaz:"#e5e3d7",pembe:"#d790a9",sarı:"#e1bf54",turuncu:"#d88b46",kırmızı:"#be5d59",yeşil:"#63876b",gümüş:"#a6b6b3",kahve:"#b7a17b"};
const palettes=[
 {name:"Mor – beyaz",colors:["mor","beyaz"]},
 {name:"Pembe – beyaz",colors:["pembe","beyaz"]},
 {name:"Sarı – turuncu",colors:["sarı","turuncu"]},
 {name:"Yeşil – gümüş",colors:["yeşil","gümüş"]},
 {name:"Kırmızı – pembe",colors:["kırmızı","pembe"]},
 {name:"Serbest renk",colors:[]}
];
const neutral=["yeşil","gümüş","kahve"];
let palette=0,round=0,last=[],lastCriteria=null;
const fmt=n=>n.toLocaleString("tr-TR",{maximumFractionDigits:2});
function drawPalettes(){
 $("palettes").innerHTML=palettes.map((p,i)=>'<button type="button" class="palette" data-palette="'+i+'" aria-pressed="'+(palette===i)+'"><div class="swatches">'+(p.colors.length?p.colors:["mor","sarı","pembe","yeşil"]).map(c=>'<span style="background:'+colors[c]+'"></span>').join("")+'</div>'+p.name+'</button>').join("");
 $("palettes").querySelectorAll("button").forEach(b=>b.onclick=()=>{palette=+b.dataset.palette;drawPalettes()});
}
function readCriteria(){return {climate:$("climate").value,light:$("light").value,water:$("water").value,style:$("style").value,palette,area:+$("area").value};}
function compatible(p,c){
 const selected=palettes[c.palette].colors;
 return p.climate.includes(c.climate)&&p.light.includes(c.light)&&p.water===c.water&&(c.style==="*"||p.style.includes(c.style))&&(!selected.length||selected.includes(p.color)||neutral.includes(p.color))&&p.spacing**2<=c.area;
}
// Her bitkiye önce en az bir dikim alanı ayrılır. Sonra kalan alan formlara göre dağıtılır.
function combine(c,variant=0){
 const pool=plants.filter(p=>compatible(p,c));
 const selectedColors=palettes[c.palette].colors;
 const groups=["Çalı","Çok yıllık","Süs otu","Yer örtücü"];
 const chosen=[];let remaining=c.area;
 const sorted=pool.slice().sort((a,b)=>Number(selectedColors.includes(b.color))-Number(selectedColors.includes(a.color))||a.id-b.id);
 // Farklı renkleri ve bitki formlarını mümkün olduğu ölçüde temsil et.
 const pick=(candidates)=>{const fit=candidates.filter(p=>!chosen.includes(p)&&p.spacing**2<=remaining+1e-9);if(!fit.length)return;const p=fit[variant%fit.length];chosen.push(p);remaining-=p.spacing**2;};
 selectedColors.forEach(col=>pick(sorted.filter(p=>p.color===col)));
 groups.forEach(g=>{if(chosen.length<5&&!chosen.some(p=>p.type===g))pick(sorted.filter(p=>p.type===g))});
 while(chosen.length<Math.min(4,pool.length)){const n=chosen.length;pick(sorted);if(n===chosen.length)break}
 const weights={"Çalı":1.15,"Çok yıllık":1,"Süs otu":0.75,"Yer örtücü":1.2};
 const total=chosen.reduce((s,p)=>s+weights[p.type],0);
 const items=chosen.map(p=>{const footprint=p.spacing**2;const allocated=footprint+Math.max(0,remaining)*weights[p.type]/total;return {...p,allocated,count:Math.max(1,Math.floor((allocated+1e-9)/footprint))}});
 return {pool,items};
}
function render(c,variant){
 lastCriteria=c;const {pool,items}=combine(c,variant);last=items;
 $("criteria-label").textContent=[climates[c.climate],lights[c.light],c.water+" su",palettes[c.palette].name,fmt(c.area)+" m²"].join(" · ");
 const total=items.reduce((s,p)=>s+p.count,0);
 const used=items.reduce((s,p)=>s+p.count*p.spacing**2,0);
 const chosenColors=new Set(items.map(p=>p.color));
 const missing=palettes[c.palette].colors.filter(x=>!chosenColors.has(x));
 $("status").innerHTML=(!items.length?'<div class="notice">Bu kriterlerin tamamıyla uyumlu ve alana sığan tür bulunamadı. Tasarım tarzını “Tümü”, renk paletini “Serbest renk” yapmayı veya alanı büyütmeyi dene.</div>':(items.length<3?'<div class="notice">Bu koşullarda sınırlı sayıda tür bulunuyor. Çeşitliliği artırmak için tarzı veya renk paletini genişletebilirsin.</div>':'')+(missing.length?'<div class="notice">Paletin şu renkleri için uygun tür seçilemedi: '+missing.join(", ")+'.</div>':''));
 $("stats").innerHTML=[["Uygun tür",pool.length],["Seçilen tür",items.length],["Toplam bitki",total+" adet"]].map(([label,n])=>'<div class="stat"><strong>'+n+'</strong><span>'+label+'</span></div>').join("");
 $("composition").innerHTML=items.length?'<div class="composition"><div class="composition-head"><span>Hesaplanan dikim alanı</span><span>'+fmt(used)+' / '+fmt(c.area)+' m²</span></div><div class="bar">'+items.map(p=>'<span title="'+p.name+'" style="background:'+colors[p.color]+';width:'+(p.count*p.spacing**2/c.area*100)+'%"></span>').join("")+'</div><div class="legend">'+items.map(p=>'<span><i style="background:'+colors[p.color]+'"></i>'+p.name+'</span>').join("")+(c.area-used>0.005?'<span>Gri: kalan alan</span>':'')+'</div></div>':'';
 $("results").innerHTML=items.map(p=>'<article class="plant"><div class="stripe" style="background:'+colors[p.color]+'"></div><div class="plant-info"><h3 class="plant-name">'+p.name+'</h3><p class="latin">'+p.latin+'</p><div class="details"><span class="tag">'+p.type+'</span><span>'+fmt(p.spacing)+' m dikim aralığı</span><span>'+fmt(p.height)+' m boy</span></div></div><div class="quantity"><strong>'+p.count+'</strong><small>adet</small></div></article>').join("");
 $("csv").disabled=!items.length;$("print").disabled=!items.length;$("alternate").disabled=pool.length<2;
}
function generate(e){if(e)e.preventDefault();if(!$("criteria").reportValidity())return;round=0;render(readCriteria(),round)}
$("criteria").addEventListener("submit",generate);
$("alternate").onclick=()=>{if(lastCriteria)render(lastCriteria,++round)};
$("reset").onclick=()=>{$("criteria").reset();palette=0;drawPalettes();generate()};
$("csv").onclick=()=>{const headers=["Türkçe ad","Latince ad","Form","Dikim aralığı (m)","Boy (m)","Adet","Tahmini dikim alanı (m²)"];const quote=s=>'"'+String(s).replaceAll('"','""')+'"';const content=[headers,...last.map(p=>[p.name,p.latin,p.type,fmt(p.spacing),fmt(p.height),p.count,fmt(p.count*p.spacing**2)])].map(r=>r.map(quote).join(";")).join("\r\n");const url=URL.createObjectURL(new Blob(["\ufeff"+content],{type:"text/csv;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download="bitki-listesi.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$("print").onclick=()=>window.print();
function tab(name){const design=name==="design";$("design").hidden=!design;$("library").hidden=design;$("tab-design").classList.toggle("active",design);$("tab-library").classList.toggle("active",!design);$("tab-design").setAttribute("aria-pressed",design);$("tab-library").setAttribute("aria-pressed",!design);if(!design)drawLibrary();}
$("tab-design").onclick=()=>tab("design");$("tab-library").onclick=()=>tab("library");
function drawLibrary(){const q=$("search").value.toLocaleLowerCase("tr-TR").trim(),type=$("typefilter").value;const found=plants.filter(p=>(!type||p.type===type)&&(p.name+" "+p.latin).toLocaleLowerCase("tr-TR").includes(q));$("library-count").textContent=found.length+" / "+plants.length+" tür";$("library-list").innerHTML=found.map(p=>'<tr><td><strong>'+p.name+'</strong><em>'+p.latin+'</em></td><td>'+p.type+'</td><td>'+[...p.climate].map(c=>climates[c]).join(", ")+'</td><td>'+[...p.light].map(l=>lights[l]).join(", ")+'</td><td>'+p.water+'</td><td><span class="color-dot" style="background:'+colors[p.color]+'"></span>'+p.color+'</td><td>'+fmt(p.spacing)+' m</td><td>'+fmt(p.height)+' m</td></tr>').join("")||'<tr><td colspan="8">Eşleşen bitki bulunamadı.</td></tr>'}
$("search").oninput=drawLibrary;$("typefilter").onchange=drawLibrary;
drawPalettes();generate();drawLibrary();
