const B="창세기:50,출애굽기:40,레위기:27,민수기:36,신명기:34,여호수아:24,사사기:21,룻기:4,사무엘상:31,사무엘하:24,열왕기상:22,열왕기하:25,역대상:29,역대하:36,에스라:10,느헤미야:13,에스더:10,욥기:42,시편:150,잠언:31,전도서:12,아가:8,이사야:66,예레미야:52,예레미야애가:5,에스겔:48,다니엘:12,호세아:14,요엘:3,아모스:9,오바댜:1,요나:4,미가:7,나훔:3,하박국:3,스바냐:3,학개:2,스가랴:14,말라기:4,마태복음:28,마가복음:16,누가복음:24,요한복음:21,사도행전:28,로마서:16,고린도전서:16,고린도후서:13,갈라디아서:6,에베소서:6,빌립보서:4,골로새서:4,데살로니가전서:5,데살로니가후서:3,디모데전서:6,디모데후서:4,디도서:3,빌레몬서:1,히브리서:13,야고보서:5,베드로전서:5,베드로후서:3,요한일서:5,요한이서:1,요한삼서:1,유다서:1,요한계시록:22".split(",").map(s=>{const[n,c]=s.split(":");return{n,c:+c}});
const all=B.flatMap((b,i)=>Array.from({length:b.c},(_,k)=>({b:i,c:k+1,id:i+"-"+(k+1)})));
const split=(a,n=365)=>Array.from({length:n},(_,d)=>a.slice(Math.ceil(d*a.length/n),Math.ceil((d+1)*a.length/n)));
const ot=all.filter(x=>x.b<39),nt=all.filter(x=>x.b>=39);
const plans={seq:split(all),mix:split(nt.concat(ot)),ot:split(ot),nt:split(nt)};
const wk=Array.from({length:365},(_,i)=>new Date(2027,0,1+i).getDay());
const PLAN=[[[0,1,4]],[[0,5,9]],[],[[0,10,14]],[[0,15,18]],[[0,19,22]],[[0,23,24]],[[0,25,27]],[[0,28,30]],[],[[0,31,32]],[[0,33,35]],[[0,36,38]],[[0,39,41]],[[0,42,44]],[[0,45,47]],[],[[0,48,50]],[[1,1,4]],[[1,5,7]],[[1,8,10]],[[1,11,13]],[[1,14,16]],[],[[1,17,20]],[[1,21,23]],[[1,24,27]],[[1,28,30]],[[1,31,33]],[[1,34,36]],[],[[1,37,40]],[[2,1,5]],[[2,6,8]],[[2,9,12]],[[2,13,14]],[[2,15,18]],[],[[2,19,22]],[[2,23,25]],[[2,26,27]],[[3,1,3]],[[3,4,6]],[[3,7,8]],[],[[3,9,11]],[[3,12,14]],[[3,15,17]],[[3,18,20]],[[3,21,23]],[[3,24,26]],[],[[3,27,30]],[[3,31,33]],[[3,34,36]],[[4,1,2]],[[4,3,4]],[[4,5,8]],[],[[4,9,11]],[[4,12,14]],[[4,15,18]],[[4,19,22]],[[4,23,26]],[[4,27,28]],[],[[4,29,31]],[[4,32,34]],[[5,1,5]],[[5,6,8]],[[5,9,10]],[[5,11,14]],[],[[5,15,18]],[[5,19,21]],[[5,22,24]],[[6,1,3]],[[6,4,6]],[[6,7,8]],[],[[6,9,10]],[[6,11,13]],[[6,14,16]],[[6,17,19]],[[6,20,21]],[[7,1,4]],[],[[8,1,3]],[[8,4,7]],[[8,8,10]],[[8,11,13]],[[8,14,15]],[[8,16,17]],[],[[8,18,20]],[[8,21,24]],[[8,25,27]],[[8,28,31]],[[9,1,3]],[[9,4,7]],[],[[9,8,11]],[[9,12,13]],[[9,14,15]],[[9,16,18]],[[9,19,21]],[[9,22,24]],[],[[10,1,2]],[[10,3,5]],[[10,6,7]],[[10,8,8]],[[10,9,11]],[[10,12,13]],[],[[10,14,16]],[[10,17,18]],[[10,19,20]],[[10,21,22]],[[11,1,3]],[[11,4,5]],[],[[11,6,8]],[[11,9,10]],[[11,11,14]],[[11,15,17]],[[11,18,19]],[[11,20,22]],[],[[11,23,25]],[[12,1,3]],[[12,4,6]],[[12,7,9]],[[12,10,13]],[[12,14,17]],[],[[12,18,22]],[[12,23,26]],[[12,27,29]],[[13,1,5]],[[13,6,8]],[[13,9,12]],[],[[13,13,17]],[[13,18,20]],[[13,21,24]],[[13,25,28]],[[13,29,30]],[[13,31,33]],[],[[13,34,36]],[[14,1,4]],[[14,5,7]],[[14,8,10]],[[15,1,4]],[[15,5,7]],[],[[15,8,10]],[[15,11,13]],[[16,1,5]],[[16,6,10]],[[17,1,5]],[[17,6,10]],[],[[17,11,15]],[[17,16,21]],[[17,22,28]],[[17,29,32]],[[17,33,37]],[[17,38,42]],[],[[18,1,11]],[[18,12,20]],[[18,21,29]],[[18,30,35]],[[18,36,42]],[[18,43,50]],[],[[18,51,59]],[[18,60,68]],[[18,69,74]],[[18,75,79]],[[18,80,88]],[[18,89,95]],[],[[18,96,104]],[[18,105,108]],[[18,109,118]],[[18,119,119]],[[18,120,138]],[[18,139,150]],[],[[19,1,6]],[[19,7,11]],[[19,12,16]],[[19,17,21]],[[19,22,26]],[[19,27,31]],[],[[20,1,6]],[[20,7,12]],[[21,1,8]],[[22,1,4]],[[22,5,8]],[[22,9,13]],[],[[22,14,19]],[[22,20,25]],[[22,26,29]],[[22,30,33]],[[22,34,37]],[[22,38,41]],[],[[22,42,44]],[[22,45,48]],[[22,49,52]],[[22,53,57]],[[22,58,62]],[[22,63,66]],[],[[23,1,3]],[[23,4,6]],[[23,7,9]],[[23,10,13]],[[23,14,16]],[[23,17,20]],[],[[23,21,23]],[[23,24,26]],[[23,27,29]],[[23,30,31]],[[23,32,34]],[[23,35,37]],[],[[23,38,41]],[[23,42,44]],[[23,45,48]],[[23,49,50]],[[23,51,52]],[[24,1,2]],[],[[24,3,5]],[[25,1,5]],[[25,6,10]],[[25,11,13]],[[25,14,16]],[[25,17,19]],[],[[25,20,21]],[[25,22,23]],[[25,24,27]],[[25,28,31]],[[25,32,33]],[[25,34,36]],[],[[25,37,39]],[[25,40,42]],[[25,43,45]],[[25,46,48]],[[26,1,2]],[[26,3,4]],[],[[26,5,6]],[[26,7,9]],[[26,10,12]],[[27,1,7]],[[27,8,13]],[[27,14,14],[28,1,3]],[],[[29,1,5]],[[29,6,9],[30,1,1]],[[31,1,4],[32,1,2]],[[32,3,7]],[[33,1,3],[34,1,3]],[[35,1,3],[36,1,2]],[],[[37,1,7]],[[37,8,13]],[[37,14,14],[38,1,4]],[[39,1,5]],[[39,6,8]],[[39,9,11]],[],[[39,12,14]],[[39,15,18]],[[39,19,21]],[[39,22,24]],[[39,25,26]],[[39,27,28]],[],[[40,1,3]],[[40,4,5]],[[40,6,8]],[[40,9,10]],[[40,11,13]],[[40,14,16]],[],[[41,1,2]],[[41,3,5]],[[41,6,7]],[[41,8,9]],[[41,10,11]],[[41,12,13]],[],[[41,14,16]],[[41,17,19]],[[41,20,22]],[[41,23,24]],[[42,1,3]],[[42,4,5]],[],[[42,6,7]],[[42,8,9]],[[42,10,12]],[[42,13,15]],[[42,16,18]],[[42,19,21]],[],[[43,1,3]],[[43,4,6]],[[43,7,8]],[[43,9,10]],[[43,11,13]],[[43,14,16]],[],[[43,17,19]],[[43,20,22]],[[43,23,25]],[[43,26,28]],[[44,1,4]],[[44,5,8]],[],[[44,9,12]],[[44,13,16]],[[45,1,5]],[[45,6,9]],[[45,10,13]],[[45,14,16]],[],[[46,1,4]],[[46,5,9]],[[46,10,13]],[[47,1,6]],[[48,1,6]],[[49,1,4]],[],[[50,1,4]],[[51,1,5]],[[52,1,3]],[[53,1,6]],[[54,1,4],[55,1,3]],[[56,1,1],[57,1,5]],[],[[57,6,10]],[[57,11,13]],[[58,1,5]],[[59,1,5]],[[60,1,3]],[[61,1,5]],[],[[62,1,1],[63,1,1],[64,1,1],[65,1,2]],[[65,3,8]],[[65,9,13]],[[65,14,18]],[[65,19,22]]];
const planArr=PLAN.map(rs=>rs.flatMap(([b,a,e])=>Array.from({length:e-a+1},(_,k)=>({b,c:a+k,id:b+"-"+(a+k)}))));
const plan=()=>planArr;
const pool=k=>k=="ot"?ot:k=="nt"?nt:all;
const $=id=>document.getElementById(id);
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
let s={start:"2027-01-01",mode:"seq",scope:"all",read:[]};
try{Object.assign(s,JSON.parse(localStorage.getItem("bible365")||"{}"))}catch(e){}
let read=new Set(s.read),sel,saved=true,armed=false;
let db=null,user=null,me=null,ready=false,local=false,dirty=false,busy=false,members=[];
function save(){s.read=[...read];if(local){try{localStorage.setItem("bible365",JSON.stringify(s));saved=true}catch(e){saved=false}}else{dirty=true;push()}}
async function push(){
if(busy||!ready||local)return;busy=true;
while(dirty){dirty=false;try{await db.doc("members/"+me).set({read:s.read});saved=true}catch(e){saved=false;break}render()}
busy=false;render();
}
const date=i=>{const[y,m,d]=s.start.split("-").map(Number);return new Date(y,m-1,d+i)};
const todayIdx=()=>{const u=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());return Math.round((u(new Date())-u(date(0)))/864e5)};
const clamp=i=>Math.max(0,Math.min(plan().length-1,i));
let bt=null;
const count=v=>v.filter(x=>read.has(x.id)).length;
const done=v=>v.length>0&&count(v)==v.length;
const esc=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
function label(v){if(!v.length)return"보충하기";const g=[];v.forEach(x=>{const l=g[g.length-1];l&&l.b==x.b?l.e=x.c:g.push({b:x.b,a:x.c,e:x.c})});return g.map(r=>B[r.b].n+" "+r.a+(r.e>r.a?"–"+r.e:"")+(r.b==18?"편":"장")).join(", ")}
const chk=on=>`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style="vertical-align:-3px"><rect x="1.5" y="1.5" width="13" height="13" rx="2.5" fill="${on?"currentColor":"none"}" stroke="currentColor" stroke-width="1.6"/>${on?'<path d="m4.5 8.2 2.3 2.3 4.7-5" fill="none" stroke="var(--bs-success)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>':""}</svg>`;
function render(){
if(!bt)bt="ot";
document.querySelectorAll("[data-tab]").forEach(b=>{const a=b.dataset.tab==bt;b.classList.toggle("active",a);b.setAttribute("aria-selected",a)});
s.start="2027-01-01";s.scope="all";s.mode="seq";
const p=plan(),t=todayIdx(),list=pool(s.scope),total=list.length,n=count(list),pct=(n/total*100).toFixed(1);
const full=p.map(done);
const late=full.slice(0,Math.max(0,Math.min(365,t))).filter((x,i)=>!x&&p[i].length).length;
$("summary").innerHTML=`<b>${pct}%</b> 읽음 (${n}/${total}장)<div class="bar"><i style="width:${pct}%"></i></div><span class="sub">완료 ${full.filter(Boolean).length}일, 밀린 분량 ${late}일${t<0?`, 시작까지 ${-t}일`:""}</span>${saved?"":"<div>저장하지 못했습니다. 다시 체크해 보시고, 계속되면 페이지 주인에게 참여 권한을 요청하세요.</div>"}`;
const v=p[sel],d=date(sel);
$("today").innerHTML=`<div class="sub">${sel==t?"오늘, ":""}${d.getMonth()+1}월 ${d.getDate()}일 (${sel+1}일째)</div><div class="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-2"><div class="ref m-0">${label(v)}</div><div class="d-flex gap-2"><button class="btn btn-sm btn-nav-o" data-go="${sel-1}">이전 날</button><button class="btn btn-sm btn-nav" data-go="${t}">오늘</button><button class="btn btn-sm btn-nav-o" data-go="${sel+1}">다음 날</button></div></div>${v.length?`<div class="mb-3"><button data-all class="btn btn-sm ${full[sel]?"btn-success":"btn-primary"}">${full[sel]?"✓ 전체 읽음":"전체 읽음"}</button></div>`:""}<div class="chips">${v.map(x=>`<span class="btn-group"><button data-o="${x.id}" class="btn btn-sm ${read.has(x.id)?"btn-success":"btn-outline-primary"}">${B[x.b].n} ${x.c}</button><button data-c="${x.id}" class="btn btn-sm ${read.has(x.id)?"btn-success":"btn-outline-primary"}" aria-pressed="${read.has(x.id)}" aria-label="${B[x.b].n} ${x.c} 읽음 체크">${chk(read.has(x.id))}</button></span>`).join("")}</div>${v.length?`<div class="sub mb-2">말씀을 클릭하시면 해당 본문 말씀에 대한 팝업창이 표출됩니다.<br>말씀 오른쪽 체크 박스를 클릭하시면 해당 말씀이 <strong class="text-primary">“읽음”</strong>으로 처리됩니다.</div>`:""}`;
const MC=["#d9695f","#e3a24f","#c68db5","#b48ac2","#7fb98a","#8fc095","#71b3dc","#5fa9b8","#9a9a9a","#8f8f8f","#a9776e","#a2736a"];
const weekNo=i=>i<3?1:Math.floor((i-3)/7)+2;
const keep=$("ybox")?.scrollTop,W=["주일","월","화","수","목","금","토"];
let h='<div id="ybox" class="border rounded p-2" style="max-height:560px;overflow:auto">',m=-1,col="";
p.forEach((v,i)=>{const d=date(i);
if(d.getMonth()!=m){if(m>=0)h+="</tbody></table>";m=d.getMonth();col=MC[m];
h+=`<div class="mtitle" style="color:${col}">${m+1}월</div><table class="table table-sm table-bordered align-middle text-center mb-3 ytab"><colgroup><col style="width:22%"><col style="width:16%"><col style="width:16%"><col></colgroup><thead><tr>${["주","날짜","요일","범위"].map(x=>`<th style="background:${col};color:#fff;border-color:${col}">${x}</th>`).join("")}</tr></thead><tbody>`}
const wn=weekNo(i),start=i==0||d.getDate()==1||d.getDay()==1;let span=1;
if(start){let j=i+1;while(j<p.length&&date(j).getMonth()==m&&date(j).getDay()!=1)j++;span=j-i}
const c=count(v),st=!v.length?"":full[i]?'<span class="badge text-bg-success ms-1">완료</span>':c?'<span class="badge text-bg-warning ms-1">읽는 중</span>':"";
const rng=v.length?`<button class="btn btn-link p-0 text-decoration-none rng" data-day="${i}">${label(v)}</button>${st}`:`<span class="text-danger">${label(v)}</span>`;
h+=`<tr ${i==sel?'id="selrow"':""} class="${full[i]?"table-success":""} ${i==sel?"table-active":""}">${start?`<td rowspan="${span}" class="fw-semibold" style="color:${col};${wn%2?`background-color:${col}2e`:""}">${wn==53?"":wn+"주차"}</td>`:""}<td>${d.getDate()}${i==t?' <span class="badge text-bg-secondary">오늘</span>':""}</td><td class="${d.getDay()==0?"text-danger":d.getDay()==6?"sat":""}">${W[d.getDay()]}</td><td>${rng}</td></tr>`});
$("year").innerHTML=h+"</tbody></table></div>";
{const bx=$("ybox"),row=$("selrow");if(keep!==undefined)bx.scrollTop=keep;else if(row)bx.scrollTop=Math.max(0,row.getBoundingClientRect().top-bx.getBoundingClientRect().top+bx.scrollTop-90)}
$("books").innerHTML=B.map((b,i)=>{if(bt=="ot"&&i>38||bt=="nt"&&i<39)return"";const c=count(all.filter(x=>x.b==i));return`<div class="book">${c==b.c?"✓ ":""}${b.n}<div class="bar"><i style="width:${c/b.c*100}%"></i></div><span class="sub">${c}/${b.c}</span></div>`}).join("");

$("status").textContent=local?"":ready?"":"저장된 기록을 불러오는 중입니다.";
board();
}
function board(){
$("members").innerHTML=[["ot","구약"],["nt","신약"],["all","전체"]].map(([k,t])=>`<span class="badge text-bg-primary fs-6">${t} ${(count(pool(k))/pool(k).length*100).toFixed(1)}%</span>`).join("");
}
async function connect(){
try{if(window.claude?.use){db=await claude.use("db");user=await claude.use("user");me=user?await user.id():null}}catch(e){}
if(!db||!me){local=ready=true;render();return}
setTimeout(()=>{if(!ready)$("status").textContent="기록을 불러오지 못하고 있습니다. 잠시 후 새로고침해 주세요."},10000);
db.collection("members").onSnapshot(q=>{
members=q.docs.map(d=>({id:d.id,...d.data()}));
const mine=members.find(m=>m.id==me);
if(!mine&&q.metadata?.fromCache)return;
if(mine&&!busy&&!dirty){const{id,read:r,...rest}=mine;Object.assign(s,rest);read=new Set(r);if(!ready)sel=clamp(todayIdx())}
ready=true;render();
},()=>{$("status").textContent="기록을 불러오지 못했습니다. 새로고침해 주세요."});
}
document.addEventListener("click",e=>{
const el=e.target.closest("button");if(!el)return;
if(!ready&&(el.id=="reset"||el.dataset.c||"all"in el.dataset))return;
if(el.id=="reset"){$("cfm").showModal();return}
const{c,go}=el.dataset;
if(c){read.has(c)?read.delete(c):read.add(c);save()}
if("all"in el.dataset){const v=plan()[sel],f=done(v);v.forEach(x=>f?read.delete(x.id):read.add(x.id));save()}
if(go!==undefined){sel=clamp(+go);if(el.closest("#year"))$("today").scrollIntoView({block:"nearest"})}
render();
});
let bible=null,list=[],at=0,run=0,playing=false;
const PLAY=`<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>`,STOP=`<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="1"/></svg>`;
function setPlay(on){playing=on;$("play").innerHTML=on?STOP:PLAY;$("play").setAttribute("aria-label",on?"정지":"읽어주기")}
const tts="speechSynthesis"in window;
(async()=>{try{const bin=Uint8Array.from(atob(window.BIBLE_GZ),c=>c.charCodeAt(0));bible=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"))).json();if($("pop").open)show()}catch(e){bible=false;if($("pop").open)show()}})();
$("ttsctl").hidden=!tts;if(!tts)noTTS();
if(tts&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1)))$("ttshint").hidden=false;
function stop(){run++;if(tts&&(!("speaking"in speechSynthesis)||speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel();setPlay(false);document.querySelector("#text .say")?.classList.remove("say")}
function noTTS(msg){if(msg)$("ttsnomsg").textContent=msg;$("ttsno").hidden=false;if(/KAKAOTALK/i.test(navigator.userAgent)){const a=$("extopen");a.hidden=false;a.href="kakaotalk://web/openExternal?url="+encodeURIComponent(location.href)}}
function speak(){
if(!tts||!bible)return;stop();
const vs=speechSynthesis.getVoices?speechSynthesis.getVoices():[],kv=vs.find(v=>/^ko/i.test(v.lang));
if(vs.length&&!kv){noTTS("이 기기에 한국어 음성이 설치되어 있지 않습니다. 기기 설정에서 한국어 음성을 추가해 주세요.");return}
if(speechSynthesis.resume)speechSynthesis.resume();
const me_=run,ps=[...$("text").children];let i=0,started=false;setPlay(true);
const wd=setTimeout(()=>{if(me_==run&&!started){stop();noTTS()}},3500);
const step=()=>{if(me_!=run)return;ps[i-1]?.classList.remove("say");
if(i>=ps.length){const id=list[at].id;stop();if(ready&&!read.has(id)){read.add(id);save();render();mark()}if(at<list.length-1){at++;show();speak()}return}
const el=ps[i++];el.classList.add("say");el.scrollIntoView({block:"nearest"});
const u=new SpeechSynthesisUtterance(el.dataset.t);u.lang="ko-KR";if(kv)u.voice=kv;u.rate=+$("rate").value;
u.onstart=()=>{started=true;clearTimeout(wd)};u.onend=step;u.onerror=e=>{if(me_==run){stop();if(!(e&&/interrupted|canceled/.test(e.error||"")))noTTS()}};speechSynthesis.speak(u)};
step();
}
function mark(){const on=read.has(list[at].id);$("rd").hidden=!on;const b=$("mark");b.textContent=on?"읽음해제":"읽음";b.className="btn btn-sm ms-auto "+(on?"btn-outline-secondary":"btn-primary");b.disabled=!ready}
function show(){
const x=list[at];$("ptitle").textContent=B[x.b].n+" "+x.c+(x.b==18?"편":"장");$("pdate").textContent=iso(date(sel));
$("text").innerHTML=bible?bible[x.b][x.c-1].map(([n,t])=>`<p data-t="${esc(t)}"><span class="vn">${x.c} : ${n}</span><span>${esc(t)}</span></p>`).join(""):bible===false?"이 브라우저에서는 본문을 열 수 없습니다. 최신 브라우저에서 열어 주세요.":"본문을 불러오는 중입니다.";
$("text").scrollTop=0;$("prev").disabled=at==0;$("next").disabled=at==list.length-1;mark();
}
document.addEventListener("click",e=>{const o=e.target.closest("[data-o]");if(!o)return;
list=plan()[sel];at=list.findIndex(x=>x.id==o.dataset.o);stop();show();$("pop").showModal()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-day]");if(!b)return;
sel=clamp(+b.dataset.day);list=plan()[sel];render();if(!list.length)return;at=0;stop();show();$("pop").showModal()});
const AB="창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계".split(" ");
function findRange(q){
q=q.trim();if(!q)return{err:"검색할 성경 이름을 입력하세요."};
const m=q.match(/^(\D+?)\s*(\d+)?\s*(?:장|편)?$/);if(!m)return{err:"예: 창세기, 창세기 7장"};
const key=m[1].replace(/\s/g,""),ch=m[2]?+m[2]:1,ix=B.map((_,i)=>i);
let b=B.findIndex(x=>x.n==key);if(b<0)b=AB.indexOf(key);
if(b<0)b=ix.find(i=>B[i].n.startsWith(key))??-1;
if(b<0)b=ix.find(i=>B[i].n.includes(key))??-1;
if(b<0)return{err:`“${q}”에 해당하는 성경을 찾을 수 없습니다.`};
if(ch<1||ch>B[b].c)return{err:`${B[b].n}의 범위는 1~${B[b].c}${b==18?"편":"장"}입니다.`};
return{i:planArr.findIndex(v=>v.some(x=>x.b==b&&x.c==ch)),b,ch};
}
function doSearch(){
const r=findRange($("q").value),msg=$("qmsg");
if(r.err||r.i<0){msg.textContent=r.err||"해당 범위를 읽기표에서 찾을 수 없습니다.";return}
sel=r.i;render();
const bx=$("ybox"),row=$("selrow"),d=date(r.i);
bx.scrollTop=Math.max(0,row.getBoundingClientRect().top-bx.getBoundingClientRect().top+bx.scrollTop-90);
bx.scrollIntoView({block:"nearest"});
msg.textContent=`${B[r.b].n} ${r.ch}${r.b==18?"편":"장"} → ${d.getMonth()+1}월 ${d.getDate()}일 (${label(planArr[r.i])})`;
setTimeout(()=>{const w=$("selrow");if(w){w.classList.remove("flash");void w.offsetWidth;w.classList.add("flash")}},0);
}
$("qbtn").onclick=doSearch;
$("q").onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();doSearch();setTimeout(()=>$("q").blur(),0)}};
$("q").oninput=()=>{$("qmsg").textContent=""};
function move(d){const was=playing;stop();at+=d;show();if(was)speak()}
document.addEventListener("click",e=>{const t=e.target.closest("[data-tab]");if(t){bt=t.dataset.tab;render()}});
$("prev").onclick=()=>move(-1);$("next").onclick=()=>move(1);
$("cfmNo").onclick=()=>$("cfm").close();
$("cfmYes").onclick=()=>{read.clear();save();$("cfm").close();render()};
$("mark").onclick=()=>{if(!ready)return;const id=list[at].id;read.has(id)?read.delete(id):read.add(id);save();render();mark()};
let fs=17;try{fs=+localStorage.getItem("bible365fs")||17}catch(e){}
function setFs(d){fs=Math.max(12,Math.min(30,fs+d));$("text").style.fontSize=fs+"px";try{localStorage.setItem("bible365fs",fs)}catch(e){}}
$("text").style.fontSize=fs+"px";$("fplus").onclick=()=>setFs(2);$("fminus").onclick=()=>setFs(-2);
$("close").onclick=()=>$("pop").close();$("pop").onclose=stop;
$("play").onclick=()=>playing?stop():speak();
$("rate").onchange=()=>{if(playing)speak()};
sel=clamp(todayIdx());render();connect();
