/* App behaviour: quiz, flashcards, drills, mock exam, practicals, palpation, viva, SOAP and calculators.
   It works on the markup rendered by the React components and keeps progress in localStorage. */
import {
  Q, MUS, MOV, AXN, JNT, FC, Q2, MUS2, ROM, PTS, LM, Q3, MUSW, FC3, PTG_EXTRA, LMW, Q6, FC6, LMS, LMT, PTG_SPINE, MOV3, Q7, FC7, LMC, LME, PTG_HEAD, Q8, FC8, LMA, PTG_FOOT, Q9, FC9, LMK, PTG_KNEE, Q10, FC10, Q11, FC11, Q4, TH, FC4, PRES, Q12, FC12, Q13, FC13, Q14, FC14, Q15, FC15, Q16, FC16, Q17, FC17, Q18, FC18, Q19, FC19, Q20, FC20, Q21, FC21, Q22, FC22, Q23, FC23, Q24, FC24, RF, ACT, Q25, FC25, PA, AB, Q26, FC26, Q27, FC27, Q28, FC28, Q5, SX, FC5, SOAPQ, VIVA
} from '../data/content.js';

let started = false;

export function startApp() {
  if (started) return;
  started = true;
const hid=s=>{let x=7;for(const ch of s)x=(x*31+ch.codePointAt(0))|0;return 'q'+(x>>>0).toString(36)};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const others=(arr,n,bad)=>shuf(arr.filter(x=>!bad(x))).slice(0,n);
const BANK=Q.map(r=>({area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
const mkMus=()=>{MUS.forEach(m=>{
  const d=others(MUS,3,x=>x[0]===m[0]||x[3]===m[3]);
  BANK.push({area:'msk',topic:'Muscle actions',q:'Which muscle is the prime mover for '+m[3]+'?',o:[m[0],...d.map(x=>x[0])],ex:m[0]+': '+m[2]+'.',fix:m[0]});
  BANK.push({area:'msk',topic:'Muscle actions',q:'What is the main action of '+m[0]+'?',o:[m[2],...d.map(x=>x[2])],ex:m[0]+' ('+m[1].toLowerCase()+'): '+m[2]+'.',fix:'act'+m[0]});
});};
mkMus();
MOV.forEach(m=>{const pl=['Sagittal','Frontal','Transverse'];BANK.push({area:'term',topic:'Planes & axes',q:m[0]+' ('+m[1].toLowerCase()+') happens in which plane?',o:[m[2]+' plane',...pl.filter(p=>p!==m[2]).map(p=>p+' plane')],ex:m[0]+' is in the '+m[2].toLowerCase()+' plane, about the '+AXN[m[3]].toLowerCase()+' axis.',fix:'pl'+m[0]})});
const TYPES=['Ball and socket','Hinge','Pivot','Condyloid','Saddle','Gliding (plane)'];
JNT.forEach(j=>BANK.push({area:'msk',topic:'Joints',q:'The '+j[0]+' joint is which type of synovial joint?',o:[j[1],...shuf(TYPES.filter(t=>t!==j[1])).slice(0,3)],ex:j[0]+': '+j[1].toLowerCase()+'. '+j[2]+'.',fix:'jt'+j[0]}));
BANK.forEach(b=>b.mod='rsec01');
Q2.forEach(r=>BANK.push({mod:'sthc02',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
MUS2.forEach(m=>{
  const dO=others(MUS2,3,x=>x[0]===m[0]||x[1]===m[1]);
  BANK.push({mod:'sthc02',area:'musc',topic:'Origins & insertions',q:'What is the origin of '+m[0].toLowerCase()+'?',o:[m[1],...dO.map(x=>x[1])],ex:m[0]+': origin '+m[1]+'; insertion '+m[2]+'.',fix:'s2o'+m[0]});
  const dI=others(MUS2,3,x=>x[0]===m[0]||x[2]===m[2]);
  BANK.push({mod:'sthc02',area:'musc',topic:'Origins & insertions',q:'Where does '+m[0].toLowerCase()+' insert?',o:[m[2],...dI.map(x=>x[2])],ex:m[0]+': insertion '+m[2]+'. Action: '+m[3]+'.',fix:'s2i'+m[0]});
});
LM.forEach(l=>{const d=others(LM,3,x=>x.id===l.id||x.region!==l.region);BANK.push({mod:l.mod,area:l.mod==='rsec01'?'msk':l.type==='Bony landmark'?'bony':'clin',topic:l.mod==='rsec01'?l.region+': find it':'Find it',q:'Which structure matches this description: '+l.clue+'?',o:[l.name,...d.map(x=>x.name)],ex:l.name+': '+l.what,fix:'s2f'+l.id})});
Q5.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q4.forEach(r=>BANK.push({mod:'rsec02',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q3.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q6.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q7.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q8.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q9.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q10.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q11.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q12.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q13.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q14.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q15.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q16.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q17.forEach(r=>BANK.push({mod:r[0],area:r[1],topic:r[2],q:r[3],o:r[4],ex:r[5]}));
Q18.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q19.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q20.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q21.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q22.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q23.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q24.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q25.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q26.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q27.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
Q28.forEach(r=>BANK.push({mod:'rsec03',area:r[0],topic:r[1],q:r[2],o:r[3],ex:r[4]}));
MUSW.forEach(m=>{
  const dO=others(MUSW,3,x=>x[0]===m[0]||x[1]===m[1]);
  BANK.push({mod:'rsec01',area:'msk',topic:'Wrist & hand muscles',q:'What is the origin of '+m[0]+'?',o:[m[1],...dO.map(x=>x[1])],ex:m[0]+': origin '+m[1]+'; insertion '+m[2]+'.',fix:'w-o'+m[0]});
  const dI=others(MUSW,3,x=>x[0]===m[0]||x[2]===m[2]);
  BANK.push({mod:'rsec01',area:'msk',topic:'Wrist & hand muscles',q:'Where does '+m[0]+' insert?',o:[m[2],...dI.map(x=>x[2])],ex:m[0]+': insertion '+m[2]+'. Action: '+m[3]+'.',fix:'w-i'+m[0]});
  const dA=others(MUSW,3,x=>x[0]===m[0]||x[3]===m[3]);
  BANK.push({mod:'rsec01',area:'msk',topic:'Wrist & hand muscles',q:'What is the action of '+m[0]+'?',o:[m[3],...dA.map(x=>x[3])],ex:m[0]+': '+m[3]+'.',fix:'w-a'+m[0]});
});
ROM.forEach(r=>{const vals=[...new Set(ROM.map(x=>x[1]))].filter(v=>v!==r[1]);BANK.push({mod:'sthc02',area:'clin',topic:'Hip movement',q:'What is the typical range of hip '+r[0]+' given in the slides?',o:[r[1],...shuf(vals).slice(0,3)],ex:'Hip ranges from the slides: flexion 0–120°, extension 0–20°, abduction 0–45°, adduction 0–30°, internal rotation 0–40°, external rotation 0–45°.',fix:'s2r'+r[0]})});
BANK.forEach(b=>b.id=hid(b.fix||b.q));
const AREAS={term:'Terminology & concepts',msk:'Musculoskeletal anatomy',phys:'Physiological systems',bony:'Bony landmarks, joints & ligaments',musc:'Pelvis, thigh & shoulder muscles',prof:'Professional practice & safety',tech:'Soft tissue techniques',reas:'Clinical reasoning & effects',path:'Injury pathology & healing',pain:'Pain science & management',treat:'Therapeutic interventions',clin:'Femoral triangle, pulse & movement'};
const SHORT={term:'Terminology',msk:'Musculoskeletal',phys:'Physiology',bony:'Bony landmarks',musc:'Muscles',prof:'Practice & safety',tech:'Techniques',reas:'Reasoning & effects',path:'Pathology & healing',pain:'Pain & management',treat:'Treatments',clin:'Femoral triangle & movement'};
const MAREAS={rsec01:['term','msk','phys'],sthc02:['bony','musc','clin'],rsec02:['path','pain','treat'],rsec03:['prof','tech','reas']};
/* STHC02 pelvis content also counts as RSEC01 musculoskeletal anatomy (same ids, so progress is shared) */
const inMod=(b,m)=>b.mod===m||(m==='rsec01'&&b.mod==='sthc02');
const areaIn=(b,m)=>b.mod===m?b.area:'msk';
const topicIn=(b,m)=>b.mod===m?b.topic:b.topic==='Shoulder'?'Shoulder':'Pelvis & hip: '+b.topic.toLowerCase();
const WEIGHT={term:'20–25%',msk:'35–40%',phys:'35–40%'};

/* ---------- storage ---------- */
const K='rsec01-revision-v1';
let S={q:{},known:{},steps:{},drill:{a:0,c:0},mock:null,mod:'rsec01',pts:{},pres:{},viva:{}};
try{const v=JSON.parse(localStorage.getItem(K)||'null');if(v)S=Object.assign(S,v)}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const rec=(id,ok)=>{const r=S.q[id]||{a:0,c:0,l:0};r.a++;if(ok)r.c++;r.l=ok?1:0;S.q[id]=r;save()};
const $=s=>document.querySelector(s);

/* ---------- countdown & home ---------- */
const until=d=>{const ms=d-new Date();if(ms<=0)return 'Done';const days=Math.ceil(ms/864e5);return days+(days===1?' day':' days')};
const JAN=[[new Date(2027,0,6,12,0),'Wed 6 Jan, 12:00','RSEC02 presentation slides and contribution declaration due on Turnitin'],[new Date(2027,0,7,12,0),'Thu 7 Jan, 12:00','RSEC02 group presentation (40%), W225'],[new Date(2027,0,12,13,0),'Tue 12 Jan, 13:00','RSEC01 MCQ exam (50%), HWH IT Suite'],[new Date(2027,0,14,9,0),'Thu 14 Jan, 09:00','RSEC02 therapeutic skills practical (60%), W233'],[new Date(2027,0,19,10,0),'Tue 19 Jan, 10:00','RSEC01 health screening practical (50%), Physiology Lab'],[new Date(2027,0,21,9,0),'Thu 21 Jan','RSEC03 practical and professional conversation (100%), W232/W233, your own 30-min slot (time TBC)'],[new Date(2027,0,22,9,0),'Fri 22 Jan','RSEC03 SOAP notes on Turnitin, within 24 hours of your own practical slot ending','soap']];
const fmtDT=d=>d.toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const SC={confirm:false};const LOCKSVG='<svg class="biglock" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="11" rx="2.5" fill="currentColor"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.6" fill="#fff"/><rect x="11.2" y="15.5" width="1.6" height="3" rx=".8" fill="#fff"/></svg>';
const renderSoapCard=()=>{const c=$('#soapCard');if(!c)return;
  if(!S.soapAt){c.innerHTML=`<span class="k">SOAP notes due</span><b>+24 hours</b><div class="d">Within 24 hours of <b style="display:inline;font:inherit;color:inherit;font-weight:700">your own</b> practical ending · Turnitin · Pass/Fail</div>`+(SC.confirm
    ?`<div class="lockov" role="group" aria-label="Start the SOAP notes clock"><b>Practical finished?</b><span>Your 24 hours start now.</span><div class="row"><button type="button" class="yes" data-soap="start">Yes, start</button><button type="button" class="no" data-soap="cancel">Not yet</button></div></div>`
    :`<button type="button" class="lockov" data-soap="ask" aria-label="Locked. Tap once your practical is finished to start the 24-hour SOAP notes countdown">${LOCKSVG}<b>Locked</b><span>Tap once your practical is finished to start your 24-hour countdown</span></button>`);return}
  const due=new Date(S.soapAt+864e5),ms=due-new Date();
  const left=ms<=0?'Time’s up':Math.floor(ms/36e5)+' h '+String(Math.floor(ms%36e5/6e4)).padStart(2,'0')+' m';
  c.innerHTML=`<span class="k">${ms<=0?'SOAP notes were due':'SOAP notes due in'}</span><b>${left}</b><div class="d"><b style="display:inline;font:inherit;color:inherit;font-weight:700">Due by ${fmtDT(due)}</b> · Turnitin · Pass/Fail<br><button type="button" class="relock" data-soap="undo">Started by mistake? Lock it again</button></div>`};
$('#soapCard').addEventListener('click',e=>{const b=e.target.closest('[data-soap]');if(!b)return;const a=b.dataset.soap;
  if(a==='ask')SC.confirm=true;else if(a==='cancel')SC.confirm=false;else if(a==='start'){S.soapAt=Date.now();SC.confirm=false;save()}else if(a==='undo'){delete S.soapAt;save()}
  renderSoapCard();tick();const f=$('#soapCard [data-soap]');if(f&&a!=='undo')f.focus()});
const tick=()=>{renderSoapCard();$('#cdA').textContent=until(new Date(2027,0,12,13,0));$('#cdB').textContent=until(new Date(2027,0,19,10,0));$('#cdC').textContent=until(new Date(2027,0,7,12,0));$('#cdD').textContent=until(new Date(2027,0,14,9,0));$('#cdE').textContent=until(new Date(2027,0,21,0,0));
  const sj=JAN.find(j=>j[3]==='soap');if(S.soapAt){sj[0]=new Date(S.soapAt+864e5);sj[1]=fmtDT(sj[0])}else{sj[0]=new Date(2027,0,22,9,0);sj[1]='Fri 22 Jan'}
  const nx=JAN.find(j=>j[0]>new Date());$('#jan').innerHTML=JAN.map(j=>`<b class="${j===nx?'now':''}">${j[1]}</b><span class="${j[0]<new Date()?'mut':''}">${j[2]} <span class="mut sm">· ${until(j[0])}</span></span>`).join('')};
tick();setInterval(tick,60000);
const renderPres=()=>{$('#presN').textContent=PRES.filter((_,i)=>S.pres[i]).length+' of '+PRES.length;$('#presList').innerHTML=PRES.map((p,i)=>`<label class="chk"><input type="checkbox" data-pr="${i}" ${S.pres[i]?'checked':''}><span>${p}</span></label>`).join('')};
$('#presList').addEventListener('change',e=>{const i=e.target.dataset.pr;if(i==null)return;if(e.target.checked)S.pres[i]=1;else delete S.pres[i];save();renderPres()});
const renderHome=()=>{renderPres();
  $('#ready').innerHTML=MAREAS[S.mod].map(a=>{const qs=BANK.filter(b=>inMod(b,S.mod)&&areaIn(b,S.mod)===a);const m=qs.filter(b=>S.q[b.id]&&S.q[b.id].l).length;const seen=qs.filter(b=>S.q[b.id]).length;const p=Math.round(m/qs.length*100);
    return `<div class="crit"><span><b>${AREAS[a]}</b>${WEIGHT[a]?` <span class="mut sm">· ${WEIGHT[a]} of exam</span>`:''}</span><span class="num sm">${m}/${qs.length} · ${seen} seen</span><div class="bar"><i style="width:${p}%"></i></div></div>`}).join('');
  $('#pready').innerHTML=(S.mod==='sthc02'?LM.filter(l=>l.mod==='sthc02').map(l=>({id:l.id,name:l.name,st:l.type})):curST().flatMap(s=>s.tests)).map(t=>{const b=S.steps[t.id];const p=b==null?0:b;return `<div class="crit"><span><b>${t.name}</b> <span class="mut sm">· ${t.st}</span></span><span class="num sm">${b==null?'Not tried':p+'%'}</span><div class="bar b"><i style="width:${p}%"></i></div></div>`}).join('');
};
$('#reset').addEventListener('click',e=>{if(e.target.dataset.arm){S={q:{},known:{},steps:{},drill:{a:0,c:0},mock:null,mod:S.mod,pts:{},pres:{},viva:{},soapAt:S.soapAt};save();renderPts();renderHome();e.target.textContent='Reset all progress';delete e.target.dataset.arm;$('#resetMsg').textContent='Progress cleared.'}else{e.target.dataset.arm=1;e.target.textContent='Click again to confirm';$('#resetMsg').textContent='This clears every answer, card and drill score.'}});

/* ---------- practice questions ---------- */
const QS={area:'all',topic:'all',mode:'mixed',cur:null,ord:null,done:false,c:0,n:0,last:null};
const areaChips=()=>{$('#areaChips').innerHTML=[['all','All'],...MAREAS[S.mod].map(a=>[a,SHORT[a]])].map(([k,l])=>`<button type="button" class="chip${QS.area===k?' on':''}" data-a="${k}">${l}</button>`).join('');
  const tops=[...new Set(BANK.filter(b=>inMod(b,S.mod)&&(QS.area==='all'||areaIn(b,S.mod)===QS.area)).map(b=>topicIn(b,S.mod)))];if(!tops.includes(QS.topic))QS.topic='all';
  $('#topicSel').innerHTML='<option value="all">All topics</option>'+tops.map(t=>`<option${t===QS.topic?' selected':''}>${t}</option>`).join('')};
const pool=()=>BANK.filter(b=>inMod(b,S.mod)&&(QS.area==='all'||areaIn(b,S.mod)===QS.area)&&(QS.topic==='all'||topicIn(b,S.mod)===QS.topic));
const pickQ=()=>{let p=pool().filter(b=>b.id!==QS.last);if(!p.length)p=pool();
  const score=b=>{const r=S.q[b.id];if(QS.mode==='weak')return r?(r.l?2+r.c/r.a:0):1;if(QS.mode==='new')return r?1+(r.l?1:0):0;return Math.random()*3+(r&&r.l?1:0)};
  p=shuf(p).sort((a,b)=>score(a)-score(b));const top=p.slice(0,Math.max(1,Math.ceil(p.length*.15)));return top[Math.floor(Math.random()*top.length)]};
const showQ=()=>{const b=QS.cur=pickQ();QS.last=b.id;QS.ord=shuf(b.o.map((_,i)=>i));QS.done=false;const r=S.q[b.id];
  $('#qcard').innerHTML=`<span class="qtag">${AREAS[areaIn(b,S.mod)]}</span><span class="qtag">${topicIn(b,S.mod)}</span>${r?`<span class="mut sm">You've answered this ${r.a}× (${r.c} right)</span>`:''}
  <div class="qtext">${b.q}</div><div class="opts">${QS.ord.map((oi,k)=>`<button type="button" class="opt" data-k="${k}"><span class="n">${k+1}</span><span>${b.o[oi]}</span></button>`).join('')}</div><div id="qfb"></div>`};
const answerQ=k=>{if(QS.done||!QS.cur)return;QS.done=true;const ok=QS.ord[k]===0;QS.n++;if(ok)QS.c++;rec(QS.cur.id,ok);
  document.querySelectorAll('#qcard .opt').forEach((el,i)=>{if(QS.ord[i]===0)el.classList.add('ok');else if(i===k)el.classList.add('no');el.disabled=true});
  $('#qfb').innerHTML=`<div class="expl"><b>${ok?'Correct.':'Not quite.'}</b> ${QS.cur.ex}</div><div class="row" style="margin-top:14px"><button type="button" class="pri" id="qNext">Next question</button></div>`;
  $('#qscore').textContent=`This session: ${QS.c} / ${QS.n}`;$('#qNext').focus()};
$('#qcard').addEventListener('click',e=>{const o=e.target.closest('.opt');if(o)answerQ(+o.dataset.k);if(e.target.id==='qNext')showQ()});
$('#areaChips').addEventListener('click',e=>{const c=e.target.closest('[data-a]');if(!c)return;QS.area=c.dataset.a;areaChips();showQ()});
$('#topicSel').addEventListener('change',e=>{QS.topic=e.target.value;showQ()});
$('#modeSel').addEventListener('change',e=>{QS.mode=e.target.value;showQ()});

/* ---------- flashcards ---------- */
const fmod=f=>f[3]||'rsec01';
const fin=f=>fmod(f)===S.mod||(S.mod==='rsec01'&&fmod(f)==='sthc02');
const fdeck=f=>fmod(f)===S.mod?f[0]:f[0]==='Shoulder'?'Shoulder':'Pelvis & hip';
const decks=()=>['All',...new Set(FC.filter(fin).map(fdeck))];
const DECKGROUPS={
rsec01:[['Basics',['Terminology','Contraction & planes','Joint classification','Bones & tissue','Muscle actions']],
 ['Body regions',['Shoulder','Elbow','Wrist & hand','Wrist & hand muscles','Neck & head','Thoracolumbar','Pelvis & hip','Knee','Ankle & foot']],
 ['Palpation',['Shoulder & spine palpation','Head, neck & elbow palpation','Wrist & hand palpation','Knee palpation','Ankle & foot palpation']],
 ['Physiology',['Physiology','Muscle physiology','Cardiovascular','Respiratory','Respiratory testing','Nutrition','Energy systems']],
 ['Health screening',['Screening values']]],
rsec02:[['Pathology & healing',['Classification','Mechanism','Pathology & healing','Healing','Bone healing','Tendinopathy','Injury psychology']],
 ['Injuries by region',['Cervical & facial injuries','Shoulder injuries','Elbow & wrist injuries','Spinal injuries','Hip & thigh injuries','Knee injuries','Ankle & foot injuries']],
 ['Pain',['Pain science','Pain & management']],
 ['Treatments',['Electrotherapy','TENS','Ultrasound','Mobilisation','Maitland mobilisation','Taping','Cryotherapy & thermotherapy','Crutch walking']]],
rsec03:[['Foundations',['Physiological systems','Postural assessment','Effects']],
 ['Techniques',['Massage strokes','Soft tissue techniques','Stretching & MET','Lower limb stretching','Upper limb stretching']],
 ['Body regions',['Foot & calf','Thigh & hip','Trunk & shoulder','Chest, arm & hand']],
 ['Practice & safety',['Safety & red flags','Documentation','Abbreviations','Event massage']]]};
const FS={deck:'All',q:[],back:false,got:0};
const fid=f=>hid('fc'+(f[3]||'')+f[1]);
const buildDeck=()=>{FS.q=shuf(FC.filter(f=>fin(f)&&(FS.deck==='All'||fdeck(f)===FS.deck))).sort((a,b)=>(S.known[fid(a)]?1:0)-(S.known[fid(b)]?1:0));FS.back=false;FS.got=0;
  renderDeckChips();showF()};
/* deck chips show "known/total" and fill green as cards are marked "Got it" */
const renderDeckChips=()=>{const box=$('#deckChips'),wasOpen=!!box.querySelector('details[open]');
  const all=FC.filter(fin),inD=d=>d==='All'?all:all.filter(f=>fdeck(f)===d);
  const prog=d=>{const l=inD(d),k=l.filter(f=>S.known[fid(f)]).length;return {k,t:l.length,p:l.length?Math.round(k/l.length*100):0}};
  const chip=d=>{const {k,t,p}=prog(d),done=t&&k===t;return `<button type="button" class="chip dk${FS.deck===d?' on':''}${done?' full':''}" data-d="${d}" style="--p:${p}%" aria-label="${d}: ${k} of ${t} known">${d}<span class="n">${done?'✓ ':''}${k}/${t}</span></button>`};
  const have=decks().slice(1),used=new Set();
  const groups=(DECKGROUPS[S.mod]||[]).map(([h,ds])=>{const list=ds.filter(d=>have.includes(d));list.forEach(d=>used.add(d));return [h,list]}).filter(g=>g[1].length);
  const rest=have.filter(d=>!used.has(d));if(rest.length)groups.push(['Other',rest]);
  const cur=prog(FS.deck);
  box.innerHTML=`<details class="dpick"${wasOpen?' open':''}><summary><span class="dl">Deck</span><b>${FS.deck==='All'?'All cards':FS.deck}</b><span class="n">${cur.k}/${cur.t} known</span><span class="dbar" aria-hidden="true"><i style="width:${cur.p}%"></i></span><span class="dc">Choose deck</span></summary><div class="dgrid"><div class="chips">${chip('All')}</div>`+groups.map(([h,ds])=>`<div class="dgrp"><div class="dgh">${h}</div><div class="chips">${ds.map(chip).join('')}</div></div>`).join('')+`</div></details>`};
const showF=()=>{const f=FS.q[0];const tot=FC.filter(x=>fin(x)&&(FS.deck==='All'||fdeck(x)===FS.deck));const kn=tot.filter(x=>S.known[fid(x)]).length;
  $('#fcount').textContent=`${kn} of ${tot.length} known · ${FS.q.length} left this round`;
  const el=$('#flash');el.classList.toggle('back',FS.back);
  if(!f){el.innerHTML='<div><div class="f">Round complete</div><p class="mut">Shuffle to go again. Cards you marked “still learning” come first.</p></div>';return}
  el.innerHTML=FS.back?`<div><div class="mut sm">${f[1]}</div><div class="bk" style="margin-top:8px">${f[2]}</div></div>`:`<div><div class="mut sm">${fdeck(f)}</div><div class="f" style="margin-top:6px">${f[1]}</div><div class="mut sm" style="margin-top:14px">Tap to reveal</div></div>`};
const flip=()=>{if(!FS.q.length)return;FS.back=!FS.back;showF()};
$('#flash').addEventListener('click',flip);
$('#fGot').addEventListener('click',()=>{const f=FS.q.shift();if(f){S.known[fid(f)]=1;save()}FS.back=false;renderDeckChips();showF()});
$('#fLearn').addEventListener('click',()=>{const f=FS.q.shift();if(f){delete S.known[fid(f)];save();FS.q.splice(Math.min(3,FS.q.length),0,f)}FS.back=false;renderDeckChips();showF()});
$('#fShuf').addEventListener('click',buildDeck);
$('#deckChips').addEventListener('click',e=>{const c=e.target.closest('[data-d]');if(c){FS.deck=c.dataset.d;buildDeck()}});

/* ---------- planes drill ---------- */
const DS={m:null,p:null,a:null,done:false};
const showD=()=>{DS.m=MOV[Math.floor(Math.random()*MOV.length)];DS.p=DS.a=null;DS.done=false;renderD()};
const renderD=()=>{const m=DS.m;$('#dscore').textContent=S.drill.a?`${S.drill.c} / ${S.drill.a} fully correct`:'';
  const btn=(k,v,l)=>{let c='opt';if(DS.done){const right=k==='p'?m[2]:m[3];if(v===right)c+=' ok';else if(DS[k]===v)c+=' no'}else if(DS[k]===v)c+=' pick';return `<button type="button" class="${c}" data-k="${k}" data-v="${v}" ${DS.done?'disabled':''}><span>${l}</span></button>`};
  $('#dcard').innerHTML=`<span class="qtag">Movement</span><div class="qtext">${m[0]} <span class="mut" style="font-weight:500">· ${m[1]}</span></div>
  <div class="grid2"><div><b>Plane</b><div class="opts" style="margin-top:8px">${['Sagittal','Frontal','Transverse'].map(p=>btn('p',p,p)).join('')}</div></div>
  <div><b>Axis</b><div class="opts" style="margin-top:8px">${['Frontal','Sagittal','Longitudinal'].map(a=>btn('a',a,AXN[a])).join('')}</div></div></div>
  <div class="row" style="margin-top:16px">${DS.done?'<button type="button" class="pri" id="dNext">Next movement</button>':`<button type="button" class="pri" id="dChk" ${DS.p&&DS.a?'':'disabled'}>Check</button>`}</div>
  ${DS.done?`<div class="expl">${m[0]}: <b>${m[2].toLowerCase()} plane</b>, <b>${AXN[m[3]].toLowerCase()} axis</b>.</div>`:''}`};
$('#dcard').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b&&!DS.done){DS[b.dataset.k]=b.dataset.v;renderD()}
  if(e.target.id==='dChk'){DS.done=true;S.drill.a++;if(DS.p===DS.m[2]&&DS.a===DS.m[3])S.drill.c++;save();renderD()}
  if(e.target.id==='dNext')showD()});

/* ---------- mock exam ---------- */
let mockT=null;
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const mockStart=n=>{const split={term:Math.round(n*.22),msk:Math.round(n*.38)};split.phys=n-split.term-split.msk;
  const ids=Object.keys(split).flatMap(a=>shuf(BANK.filter(b=>inMod(b,'rsec01')&&areaIn(b,'rsec01')===a)).slice(0,split[a]).map(b=>b.id));
  const ord={};ids.forEach(id=>{const b=BANK.find(x=>x.id===id);ord[id]=shuf(b.o.map((_,i)=>i))});
  S.mock={ids:shuf(ids),ord,ans:{},flag:{},cur:0,end:Date.now()+n*90e3,done:false};save();renderMock()};
const mockSubmit=()=>{const M=S.mock;if(!M||M.done)return;M.done=true;M.ids.forEach(id=>{if(M.ans[id]!=null)rec(id,M.ord[id][M.ans[id]]===0)});save();renderMock()};
const renderMock=()=>{clearInterval(mockT);const W=$('#mockWrap');const M=S.mock;
  if(!M){W.innerHTML=`<h2>Mock exam</h2><p class="mut">Questions are mixed in the brief’s proportions: about 22% terminology, 38% musculoskeletal and 40% physiology. You get 90 seconds per question, which gives 90 minutes for 60. You only see your answers at the end, like the real exam.</p>
    <div class="grid3" style="margin-top:18px">${[[20,'30 min'],[40,'60 min'],[60,'90 min, full length']].map(([n,l])=>`<div class="panel"><div class="big num">${n}</div><p class="mut">questions · ${l}</p><button type="button" class="pri" data-start="${n}">Start</button></div>`).join('')}</div>`;return}
  if(M.done){const by={};M.ids.forEach(id=>{const b=BANK.find(x=>x.id===id);const ar=areaIn(b,'rsec01');const a=by[ar]=by[ar]||{c:0,n:0};a.n++;if(M.ans[id]!=null&&M.ord[id][M.ans[id]]===0)a.c++});
    const tot=Object.values(by).reduce((s,a)=>s+a.c,0);const wrong=M.ids.filter(id=>M.ans[id]==null||M.ord[id][M.ans[id]]!==0);
    W.innerHTML=`<h2>Mock result: ${tot} / ${M.ids.length} (${Math.round(tot/M.ids.length*100)}%)</h2>
    <div style="margin-top:18px">${MAREAS.rsec01.filter(a=>by[a]).map(a=>`<div class="crit"><b>${AREAS[a]}</b><span class="num">${by[a].c}/${by[a].n}</span><div class="bar"><i style="width:${by[a].c/by[a].n*100}%"></i></div></div>`).join('')}</div>
    <h3 style="margin-top:24px">Review: ${wrong.length} to go over</h3>
    ${wrong.map(id=>{const b=BANK.find(x=>x.id===id);const g=M.ans[id];return `<div class="card" style="margin-top:12px"><span class="qtag">${topicIn(b,'rsec01')}</span><p><b>${b.q}</b></p><p class="sm">Your answer: ${g==null?'<i>none</i>':b.o[M.ord[id][g]]}</p><p class="sm" style="color:var(--ok)"><b>Correct: ${b.o[0]}</b></p><p class="sm mut">${b.ex}</p></div>`}).join('')}
    <div class="row" style="margin-top:18px"><button type="button" class="pri" id="mNew">New mock exam</button></div>`;return}
  const id=M.ids[M.cur],b=BANK.find(x=>x.id===id);const n=M.ids.length,ans=Object.keys(M.ans).length;
  W.innerHTML=`<div class="row" style="justify-content:space-between"><h2>Question ${M.cur+1} of ${n}</h2><span class="timer" id="mTime"></span></div>
  <div class="mgrid" style="margin-top:14px">
   <div class="card"><div class="qtext" style="margin-top:0">${b.q}</div><div class="opts">${M.ord[id].map((oi,k)=>`<button type="button" class="opt${M.ans[id]===k?' pick':''}" data-mk="${k}"><span class="n">${String.fromCharCode(65+k)}</span><span>${b.o[oi]}</span></button>`).join('')}</div>
    <div class="row" style="margin-top:16px;justify-content:space-between"><div class="row"><button type="button" id="mPrev" ${M.cur?'':'disabled'}>Previous</button><button type="button" class="sec" id="mNext" ${M.cur<n-1?'':'disabled'}>Next</button></div><button type="button" id="mFlag">${M.flag[id]?'Unflag':'Flag for review'}</button></div></div>
   <div><div class="panel"><p class="sm"><b>${ans}</b> of ${n} answered</p><div class="navq">${M.ids.map((x,i)=>`<button type="button" data-mq="${i}" class="${M.ans[x]!=null?'a':''}${M.flag[x]?' f':''}${i===M.cur?' c':''}">${i+1}</button>`).join('')}</div>
   <button type="button" class="pri" id="mSub" style="margin-top:14px;width:100%">${ans<n?'Submit with '+(n-ans)+' unanswered':'Submit exam'}</button><button type="button" id="mQuit" class="sm" style="margin-top:8px;width:100%">Abandon mock</button></div></div></div>`;
  const tk=()=>{const left=(M.end-Date.now())/1000;const el=$('#mTime');if(!el){clearInterval(mockT);return}el.textContent=fmt(left);el.classList.toggle('low',left<300);if(left<=0)mockSubmit()};tk();mockT=setInterval(tk,1000)};
$('#mockWrap').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const M=S.mock;
  if(t.dataset.start){mockStart(+t.dataset.start);return}
  if(t.id==='mNew'||t.id==='mQuit'){if(t.id==='mQuit'&&!t.dataset.arm){t.dataset.arm=1;t.textContent='Click again to abandon';return}S.mock=null;save();renderMock();return}
  if(!M)return;const id=M.ids[M.cur];
  if(t.dataset.mk!=null){M.ans[id]=+t.dataset.mk}else if(t.dataset.mq!=null){M.cur=+t.dataset.mq}else if(t.id==='mPrev'){M.cur--}else if(t.id==='mNext'){M.cur++}else if(t.id==='mFlag'){M.flag[id]=!M.flag[id]}else if(t.id==='mSub'){mockSubmit();return}else return;
  save();renderMock()});

/* ---------- practical stations ---------- */
const ST=[
{id:'s1',name:'Station 1: Cardiovascular',w:'30%',tests:[
 {id:'rbp',st:'Station 1',name:'Resting blood pressure',
  equip:'Automated or manual sphygmomanometer, correctly sized cuff, stethoscope (manual), chair with back support, table, record sheet.',
  prep:['No caffeine, smoking or exercise for at least 30 minutes; empty bladder','Seated and rested quietly for 5 minutes','Back supported, feet flat, legs uncrossed','Bare upper arm (no rolled-up tight sleeve), supported at heart level, palm up','No talking during the measurement'],
  contra:['Do not use an arm with a fistula, lymphoedema, recent injury, IV line, or on the side of a mastectomy','Stop and refer if the reading is 180/120 mmHg or above, or the participant has chest pain, dizziness or a severe headache','ACSM: resting BP above 200/110 mmHg is a reason not to start exercise testing'],
  steps:['Introduce yourself, explain the test and gain informed consent','Check pre-test conditions and contraindications','Seat the participant: back supported, feet flat, legs uncrossed, rest 5 minutes','Select the correct cuff size (bladder covers about 80% of arm circumference)','Fit the cuff 2–3 cm above the antecubital fossa, artery marker over the brachial artery','Support the arm at heart level and ask the participant not to talk','Take the reading (manual: inflate 20–30 mmHg above where the radial pulse disappears, deflate 2–3 mmHg per second)','Record systolic and diastolic in mmHg, with the arm used','Wait 1–2 minutes and repeat; record the average (take a third if they differ by more than 5–10 mmHg)','Remove the cuff, explain the result in plain language and signpost if needed'],
  manual:'Manual method: Korotkoff phase I (first clear tapping sound) is systolic; phase V (sounds disappear) is diastolic.',
  say:'“Your blood pressure today is 128 over 82. The top number is the pressure when your heart beats, and the bottom number is when it relaxes between beats. That is slightly above the ideal range of up to 120 over 80, which is common and can be affected by caffeine, stress or recent activity. It’s fine to carry on with exercise. Regular activity, around 150 minutes of moderate exercise a week, can help bring it down. If repeat readings stay above 140 over 90, it would be worth asking your GP to check it.”',
  mistakes:['Cuff over clothing or the wrong size (too small reads high)','Arm hanging down or legs crossed (both raise the reading)','Taking only one reading','Diagnosing (“you have hypertension”) instead of signposting to a GP']},
 {id:'rhr',st:'Station 1',name:'Resting heart rate',
  equip:'Watch or timer with a seconds display (or a heart rate monitor / automated BP device), record sheet.',
  prep:['Seated and rested for 5 minutes (it can be taken with the BP rest)','No caffeine, nicotine or exercise beforehand','Explain that you’ll lightly touch their wrist (or neck)'],
  contra:['Carotid site: press gently on one side only, as firm pressure can slow the heart (baroreceptor reflex)','Refer if the rhythm is very irregular, or the rate is above 100 or unusually low with symptoms such as dizziness'],
  steps:['Explain the procedure and gain consent to touch the wrist','Check the participant has rested for 5 minutes, seated','Locate the radial pulse: thumb side of the inner wrist','Use your index and middle fingers, not your thumb (it has its own pulse)','Count beats for 60 seconds (or 30 s × 2) starting the count at zero','Note the rhythm (regular or irregular) and strength','Record in beats per minute (bpm)','Interpret against normal ranges and explain the result'],
  manual:'Thumbs have their own pulse, so they can lead you to count your own heartbeat.',
  say:'“Your resting heart rate is 58 beats per minute. The usual adult range is 60 to 100, and a lower rate like yours is common in people who train regularly, because the heart pumps more blood with each beat. As you have no dizziness or other symptoms, there’s nothing to worry about.”',
  mistakes:['Using the thumb','Counting for 15 s × 4 (less accurate)','Starting the count at one instead of zero','Not checking that the rhythm is regular']}
]},
{id:'s2',name:'Station 2: Respiratory',w:'30%',tests:[
 {id:'pef',st:'Station 2',name:'Peak expiratory flow',
  equip:'Peak flow meter (EU scale), new disposable one-way mouthpiece, predicted-value chart (age, height, sex), record sheet.',
  prep:['Standing (or sitting upright, done the same way each time)','Loose clothing; remove chewing gum','Has not just used a reliever inhaler (note if they have)'],
  contra:['Current chest infection, feeling unwell, or coughing up blood','Recent eye, chest or abdominal surgery','Recent heart attack, unstable angina, or a history of pneumothorax','Stop if they become dizzy or light-headed'],
  steps:['Introduce yourself, explain the test and gain informed consent','Screen for contraindications','Fit a new disposable mouthpiece and set the marker to zero','Stand the participant up and demonstrate the technique','Hold the meter horizontally with fingers clear of the scale and marker','Take the deepest breath possible, seal the lips around the mouthpiece','Blow out as hard and fast as possible in a short, sharp blast','Read and record the value in L/min, then reset the marker to zero','Repeat for 3 attempts in total (more if they vary by more than 20 L/min)','Record the best of 3 and compare it with predicted (% of predicted)','Explain the result and dispose of the mouthpiece hygienically'],
  manual:'It is a short, sharp “huff”, not a long slow breath. Only the first fraction of a second matters.',
  say:'“Your best peak flow was 480 litres per minute. For your age, height and sex the predicted value is about 560, so you’re at 86% of predicted, which is within the normal range. It shows your airways are clear enough for you to exercise normally.”',
  mistakes:['Not resetting the marker to zero between blows','Fingers blocking the marker','Recording the average instead of the best','Tongue or teeth blocking the mouthpiece']},
 {id:'spi',st:'Station 2',name:'Spirometry',
  equip:'Calibrated spirometer, disposable filter/mouthpiece, nose clip, height and weight measurements, record sheet.',
  prep:['Seated upright with feet flat, loose clothing','Enter age, height, sex (and ethnicity if the software uses it) to get predicted values','Note any bronchodilator use'],
  contra:['As for PEF: recent surgery, chest pain or recent heart attack, pneumothorax, active infection, coughing up blood','Stop if they become dizzy; they should stay seated'],
  steps:['Introduce yourself, explain the test and gain informed consent','Screen for contraindications and enter participant details','Fit a new filter/mouthpiece and apply the nose clip','Seat upright and demonstrate the manoeuvre','Breathe in fully and as deeply as possible','Seal the lips and blast out as hard and fast as possible','Keep blowing until completely empty (at least 6 seconds), encouraging them throughout','Repeat for at least 3 acceptable blows (maximum about 8)','Check repeatability: best two FEV₁ and FVC within 150 ml','Record FEV₁, FVC and the FEV₁/FVC ratio with % predicted','Interpret the pattern and explain the result'],
  manual:'FEV₁ = volume exhaled in the first second. FVC = total volume forcibly exhaled. Ratio = FEV₁ ÷ FVC.',
  say:'“Your FEV₁, the air you blow out in the first second, is 3.6 litres and your total is 4.5 litres, a ratio of 80%. Both are above 80% of predicted. That’s a normal pattern, so there’s nothing to suggest a breathing problem that would limit exercise.”',
  mistakes:['Stopping the blow too early, which underestimates FVC','A slow start, which lowers FEV₁','Forgetting the nose clip','Not checking that the blows are repeatable']}
]},
{id:'s3',name:'Station 3: Body measurements',w:'30%',tests:[
 {id:'bmi',st:'Station 3',name:'Height, mass & BMI',
  equip:'Stadiometer, Tanita scales (bioimpedance), calculator, record sheet.',
  prep:['Shoes and socks off (bare feet are needed for the Tanita electrodes), heavy clothing and pocket items removed','Empty bladder; ideally not straight after a large meal or exercise','Explain any physical contact (positioning the head)'],
  contra:['Tanita bioimpedance: do not use with a pacemaker or other implanted electronic device','Pregnancy: bioimpedance not recommended','Check the scales are on a flat, hard floor and zeroed'],
  steps:['Introduce yourself, explain the measurements and gain informed consent','Screen for contraindications (pacemaker, pregnancy)','Height: shoes off, heels together against the stadiometer','Heels, buttocks and upper back touching the backboard, arms by the sides','Head in the Frankfort plane (ear canal level with the lower eye socket)','Ask for a deep breath in and hold; lower the headboard firmly onto the top of the head','Read at eye level and record to the nearest 0.1 cm','Body mass: zero the Tanita and enter details if needed, then the participant steps on barefoot and stands still in the centre','Record mass to the nearest 0.1 kg','Calculate BMI = mass (kg) ÷ height (m)², show the working and classify it','Explain the result and its limitations sensitively'],
  manual:'Example: 82.4 kg ÷ (1.78 × 1.78) = 82.4 ÷ 3.17 = 26.0 kg/m².',
  say:'“Your BMI is 26, which falls in the overweight category of 25 to 29.9. BMI doesn’t tell muscle and fat apart, though, so for someone who does a lot of strength training it can overestimate risk. Your waist measurement would give us a better picture. General guidance is 150 minutes of moderate activity a week, plus strength work on two days.”',
  mistakes:['Forgetting to convert cm to m before squaring','Head not in the Frankfort plane','Not asking about a pacemaker before using the Tanita','Judgemental wording about weight']},
 {id:'whr',st:'Station 3',name:'Waist, hip & WHR',
  equip:'Non-stretch anthropometric tape (e.g. Gulick or Seca), mirror or a second person to check the tape is level, record sheet.',
  prep:['Light clothing or bare skin at the waist; respect dignity and offer a chaperone or privacy','Standing upright, feet together, arms relaxed at the sides, abdomen relaxed','Explain exactly where you will measure and that it involves close contact'],
  contra:['No absolute contraindications. Take care with pregnancy, recent abdominal surgery and participant comfort','Stop if the participant is uncomfortable; they can hold the tape in place themselves'],
  steps:['Introduce yourself, explain the measurements and gain informed consent, including for close contact','Ask the participant to stand upright, feet together, arms at the sides, abdomen relaxed','Locate the waist site: midway between the lowest rib and the top of the iliac crest (or the narrowest point, as taught)','Place the tape horizontally, snug but not compressing the skin','Measure at the end of a normal breath out','Record to the nearest 0.1 cm','Hip: from the side, find the widest part of the buttocks; keep the tape horizontal','Take two measurements at each site; if they differ by more than 1 cm, take a third, then average','Calculate WHR = waist ÷ hip, show the working and classify it','Explain the result and give relevant health guidance'],
  manual:'Example: waist 86 cm ÷ hip 101 cm = 0.85. For a man, that is below the 0.90 risk threshold.',
  say:'“Your waist is 86 centimetres and your hip measurement is 101, giving a waist-to-hip ratio of 0.85. For men, health risk rises from 0.90, so you’re in the lower-risk range. Carrying fat around the middle is linked to heart disease and type 2 diabetes, so this is a useful number to track over time.”',
  mistakes:['Tape not horizontal, or twisted','Measuring when the participant is holding their stomach in','Pulling the tape tight enough to compress the skin','Getting the ratio upside down (hip ÷ waist)']}
]},
{id:'s4',name:'Professional practice',w:'10%',tests:[
 {id:'pro',st:'All stations',name:'Professional practice',
  equip:'Applies at every station: hand gel or washing, wipes, disposables, record sheet, pen.',
  prep:['Clean hands at the start and end','Equipment checked, calibrated and cleaned before use','Calm, private space, with dignity respected'],
  contra:['Use a pre-activity health questionnaire (e.g. PAR-Q+) to screen first','Know your limits: you screen, you do not diagnose','Know when to stop a test and refer (signpost to a GP)'],
  steps:['Clean hands and prepare the equipment','Introduce yourself by name and role','Confirm the participant’s identity and explain the purpose of the test','Explain the procedure in plain language, including any physical contact','Check understanding and gain informed consent (they can withdraw at any time)','Screen for contraindications','Carry out the test safely, checking comfort throughout','Record results accurately with units and the date','Explain results clearly, without jargon, and link them to health and activity guidance','Signpost to a GP if values are outside normal ranges; never diagnose','Thank the participant, clean the equipment and keep the data confidential (GDPR)'],
  manual:'Examiners look for this at every station, not just the last one. It is 10% of the mark.',
  say:'“Hi, I’m Alex, a sports rehabilitation student. Today I’d like to measure your blood pressure, which involves putting a cuff on your upper arm that will squeeze for about 30 seconds. Is that OK with you? You can stop at any point. Before we start, have you had any caffeine or exercise in the last half hour?”',
  mistakes:['Starting before consent','Using jargon (“you’re hypertensive”)','Forgetting hygiene between participants','Leaving the record sheet visible to others']}
]}];

const PS={st:'s1',drill:null};
const curST=()=>S.mod==='rsec02'?TH:S.mod==='rsec03'?SX:ST;
const isScen=id=>[...TH,...SX].some(x=>x.tests.some(y=>y.id===id));
const stChips=()=>{if(!curST().some(x=>x.id===PS.st))PS.st=curST()[0].id;$('#stChips').innerHTML=curST().map(s=>`<button type="button" class="chip${PS.st===s.id?' on':''}" data-s="${s.id}">${s.name} · ${s.w}</button>`).join('')};
const testHTML=t=>`<div class="card" style="margin-bottom:22px">
  <div class="row" style="justify-content:space-between"><h3 style="font-size:24px">${t.name}</h3><span class="qtag">${t.st}</span></div>
  <p class="sm mut" style="margin-top:6px"><b>Equipment:</b> ${t.equip}</p>
  <div class="grid2" style="margin-top:12px">
    <div><b>Before you start</b><ul class="tight sm">${t.prep.map(x=>`<li>${x}</li>`).join('')}</ul></div>
    <div><b>Safety &amp; contraindications</b><ul class="tight sm">${t.contra.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  </div>
  <div class="grid2" style="margin-top:14px;align-items:start">
    <div><b>Procedure</b><ol class="steps sm" style="margin-top:6px">${t.steps.map(x=>`<li><span>${x}</span></li>`).join('')}</ol><p class="sm" style="margin-top:10px"><span class="mark">Tip</span> ${t.manual}</p></div>
    <div><b>What to say: model explanation</b><div class="say sm" style="margin-top:6px">${t.say}</div>
      <b style="display:block;margin-top:14px">Common mistakes</b><ul class="tight sm">${t.mistakes.map(x=>`<li>${x}</li>`).join('')}</ul>
      <div class="row" style="margin-top:14px"><button type="button" class="pri" data-drill="${t.id}">Put the steps in order</button>${GEN[t.id]?`<button type="button" class="sec" data-interp="${t.id}">${isScen(t.id)?'Practise a scenario':'Interpret a result'}</button>`:''}</div>
      <div class="mut sm" style="margin-top:6px">${S.steps[t.id]!=null?'Best order score: '+S.steps[t.id]+'%':''}</div></div>
  </div><div id="dz-${t.id}"></div></div>`;
const renderSt=()=>{stChips();const s=curST().find(x=>x.id===PS.st);$('#stBody').innerHTML=(s.tests.length>1?`<p class="mut sm">${S.mod==='rsec03'?'The scenario decides which you use, so be ready for each.':'You’ll be allocated one of these at the station.'}</p>`:'')+s.tests.map(testHTML).join('')};
const startOrder=id=>{const t=[...ST,...TH,...SX].flatMap(s=>s.tests).find(x=>x.id===id)||LM.find(x=>x.id===id);PS.drill={id,next:0,err:0,ord:shuf(t.steps.map((_,i)=>i)),steps:t.steps};drawOrder()};
const drawOrder=()=>{const D=PS.drill;const z=$('#dz-'+D.id);if(!z)return;const fin=D.next>=D.steps.length;const sc=Math.max(0,Math.round((1-D.err/D.steps.length)*100));
  z.innerHTML=`<div class="panel" style="margin-top:18px"><div class="row" style="justify-content:space-between"><b>${fin?'Done: '+sc+'% ('+D.err+' wrong taps)':'Tap step '+(D.next+1)+' of '+D.steps.length}</b><button type="button" data-close="1" class="sm">Close</button></div>
  <div style="margin-top:12px">${D.ord.map(i=>`<button type="button" class="stepbtn${i<D.next?' done':''}" data-st="${i}" ${i<D.next?'disabled':''}>${i<D.next?(i+1)+'. ':''}${D.steps[i]}</button>`).join('')}</div></div>`;
  if(fin){S.steps[D.id]=Math.max(S.steps[D.id]||0,sc);save()}};
const startInterp=id=>{const c=GEN[id]();const ord=shuf(c.o.map((_,i)=>i));const z=$('#dz-'+id);
  z.innerHTML=`<div class="panel" style="margin-top:18px"><div class="row" style="justify-content:space-between"><b>${isScen(id)?'Clinical scenario':'Interpret this result'}</b><button type="button" data-close="1" class="sm">Close</button></div><p style="margin-top:8px">${c.p}</p><div class="opts">${ord.map(i=>`<button type="button" class="opt" data-ic="${i===0?1:0}"><span>${c.o[i]}</span></button>`).join('')}</div><div class="ifb"></div></div>`;
  z.querySelector('.ifb').dataset.ex=c.ex;z.dataset.gen=id};
$('#stChips').addEventListener('click',e=>{const c=e.target.closest('[data-s]');if(c){PS.st=c.dataset.s;renderSt()}});
const drillClick=e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.drill){startOrder(t.dataset.drill);return}
  if(t.dataset.interp){startInterp(t.dataset.interp);return}
  if(t.dataset.close){t.closest('[id^=dz-]').innerHTML='';return}
  if(t.dataset.again){startInterp(t.dataset.again);return}
  if(t.dataset.st!=null&&PS.drill){const D=PS.drill;if(+t.dataset.st===D.next){D.next++;drawOrder()}else{D.err++;t.classList.remove('shake');void t.offsetWidth;t.classList.add('shake')}return}
  if(t.dataset.ic!=null){const p=t.closest('.panel');if(p.dataset.done)return;p.dataset.done=1;p.querySelectorAll('.opt').forEach(o=>{if(o.dataset.ic==='1')o.classList.add('ok');else if(o===t)o.classList.add('no');o.disabled=true});
    const f=p.querySelector('.ifb');f.innerHTML=`<div class="expl">${f.dataset.ex}</div><div class="row" style="margin-top:12px"><button type="button" class="pri" data-again="${p.parentElement.dataset.gen}">Another case</button></div>`}};
$('#stBody').addEventListener('click',drillClick);$('#palBody').addEventListener('click',drillClick);

/* ---------- palpation guide (STHC02) ---------- */
const PL={type:'All'};
const visLM=()=>LM.filter(l=>l.mod===S.mod||S.mod==='rsec01');
const lmCard=l=>`<div class="card"><div class="row" style="justify-content:space-between"><h3 style="font-size:22px">${l.name}</h3><span><span class="qtag">${l.region}</span><span class="qtag">${l.type}</span></span></div>
  <p class="sm" style="margin-top:8px">${l.what}</p><p class="sm"><b>Position:</b> ${l.pos}</p>
  <ol class="steps sm" style="margin-top:6px">${l.steps.map(x=>`<li><span>${x}</span></li>`).join('')}</ol>
  <p class="sm" style="margin-top:10px"><b>Attachments:</b> ${l.attach}</p><p class="sm"><b>Why it matters:</b> ${l.clin}</p>
  <div class="row" style="margin-top:10px"><button type="button" class="pri" data-drill="${l.id}">Put the steps in order</button><span class="mut sm">${S.steps[l.id]!=null?'Best: '+S.steps[l.id]+'%':''}</span></div><div id="dz-${l.id}"></div></div>`;
const renderPal=()=>{const regs=['All',...new Set(visLM().map(l=>l.region))];if(!regs.includes(PL.type))PL.type='All';$('#lmChips').innerHTML=regs.map(t=>`<button type="button" class="chip${PL.type===t?' on':''}" data-t="${t}">${t==='All'?'All guides':t}</button>`).join('');
  $('#palBody').innerHTML=visLM().filter(l=>PL.type==='All'||l.region===PL.type).map(lmCard).join('');
  $('#romBody').innerHTML=ROM.map(r=>`<tr><td>Hip ${r[0]}</td><td class="r num">${r[1]}</td></tr>`).join('');renderPts()};
const PTG=[{g:'Pelvis',mod:'sthc02',pts:PTS},...PTG_EXTRA];
const pkey=(g,p)=>g.g==='Pelvis'?p:g.g+': '+p;
const visG=()=>PTG.filter(g=>g.mod===S.mod||S.mod==='rsec01');
const renderPts=()=>{const own=PTG.filter(g=>g.mod==='sthc02');const tot=own.reduce((a,g)=>a+g.pts.length,0);const n=own.reduce((a,g)=>a+g.pts.filter(p=>S.pts[pkey(g,p)]).length,0);$('#ptsN').textContent=n+'/'+tot;
  const vg=visG();const vt=vg.reduce((a,g)=>a+g.pts.length,0),vn=vg.reduce((a,g)=>a+g.pts.filter(p=>S.pts[pkey(g,p)]).length,0);$('#ptsCount').textContent=vn+' of '+vt;$('#lmN').textContent=LM.filter(l=>l.mod==='sthc02').length;
  $('#ptsList').innerHTML=vg.map(g=>`<details ${g===vg[0]?'open':''}><summary>${g.g} <span class="mut sm" style="margin-left:6px">${g.pts.filter(p=>S.pts[pkey(g,p)]).length}/${g.pts.length}</span></summary><div class="cols2">${g.pts.map((p,i)=>`<label class="chk"><input type="checkbox" data-g="${PTG.indexOf(g)}" data-pt="${i}" ${S.pts[pkey(g,p)]?'checked':''}><span>${p}</span></label>`).join('')}</div></details>`).join('')};
$('#lmChips').addEventListener('click',e=>{const c=e.target.closest('[data-t]');if(c){PL.type=c.dataset.t;renderPal()}});
$('#ptsList').addEventListener('change',e=>{const i=e.target.dataset.pt;if(i==null)return;const g=PTG[+e.target.dataset.g];const k=pkey(g,g.pts[+i]);if(e.target.checked)S.pts[k]=1;else delete S.pts[k];save();const open=[...document.querySelectorAll('#ptsList details')].map(d=>d.open);renderPts();document.querySelectorAll('#ptsList details').forEach((d,j)=>d.open=open[j])});
$('#pick5').addEventListener('click',()=>{$('#five').innerHTML=shuf(visG().flatMap(g=>g.pts.map(p=>g.g==='Pelvis'?p:p+' ('+g.g.toLowerCase()+')'))).slice(0,5).map(p=>`<li>${p}</li>`).join('')});

/* ---------- module switching ---------- */
const setMod=m=>{S.mod=m;save();document.body.dataset.mod=m;document.querySelectorAll('#mods [data-mod]').forEach(b=>b.classList.toggle('on',b.dataset.mod===m));
  PS.st=curST()[0].id;QS.cur=null;QS.area='all';QS.topic='all';QS.c=QS.n=0;$('#qscore').textContent='This session: 0 / 0';areaChips();FS.deck='All';buildDeck();renderPts();route()};
$('#mods').addEventListener('click',e=>{const b=e.target.closest('[data-mod]');if(b&&b.dataset.mod!==S.mod)setMod(b.dataset.mod)});

/* ---------- classifiers & case generators ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const bpCat=(s,d)=>s>=180||d>=120?'Severe (180/120 or above): do not exercise, refer promptly':s>=160||d>=100?'Stage 2 high (160/100 or above): refer to GP':s>=140||d>=90?'Stage 1 high (140/90 or above): advise GP check':s<90||d<60?'Low (below 90/60)':s>=120||d>=80?'Above ideal (120/80 to 139/89)':'Ideal (90/60 up to 120/80)';
const BPC=['Ideal (90/60 up to 120/80)','Above ideal (120/80 to 139/89)','Stage 1 high (140/90 or above): advise GP check','Stage 2 high (160/100 or above): refer to GP','Severe (180/120 or above): do not exercise, refer promptly','Low (below 90/60)'];
const hrCat=h=>h<60?'Below 60 bpm: bradycardia (common in trained people if no symptoms)':h>100?'Above 100 bpm: tachycardia, re-check after rest and signpost if persistent':'60–100 bpm: normal adult range';
const bmiCat=b=>b<18.5?'Underweight (below 18.5)':b<25?'Healthy weight (18.5–24.9)':b<30?'Overweight (25–29.9)':b<35?'Obese class I (30–34.9)':b<40?'Obese class II (35–39.9)':'Obese class III (40 or above)';
const BMIC=['Underweight (below 18.5)','Healthy weight (18.5–24.9)','Overweight (25–29.9)','Obese class I (30–34.9)','Obese class II (35–39.9)','Obese class III (40 or above)'];
const whrCat=(r,sx)=>r>=(sx==='m'?.9:.85)?'Increased health risk':'Lower health risk';
const pefCat=p=>p>=80?'Normal (80% of predicted or above)':p>=50?'Reduced (50–79% of predicted)':'Markedly reduced (below 50%)';
const spCat=(r,fp)=>r<.7?'Obstructive pattern (ratio below 0.70)':fp<80?'Restrictive pattern (normal ratio, FVC below 80% predicted)':'Normal';
const pickOpts=(right,all)=>[right,...shuf(all.filter(x=>x!==right)).slice(0,3)];
const TUSS=[['the ATFL (lateral ankle ligament)','s'],['the common extensor origin at the lateral elbow','s'],['the patellar tendon','s'],['the Achilles tendon','s'],['the medial collateral ligament of the knee','s'],['the hamstring muscle belly (mid-thigh)','d'],['the gluteal tendons at the greater trochanter','d'],['the quadriceps muscle belly','d']];
const TUSO=['3 MHz, pulsed 20% (1:4)','3 MHz, continuous','1 MHz, pulsed 20% (1:4)','1 MHz, continuous'];
const TENSC=[['A footballer 3 days after an ankle sprain wants pain relief while walking around during the day.',0],['A patient with knee pain wants something they can use during a painful activity.',0],['A runner with a chronic, deep aching low back pain is happy with a strong sensation for a 20–30 minute session.',1],['A patient with long-standing neck and shoulder ache wants relief that lasts after the session ends.',1],['A patient with lateral ankle pain has a cardiac pacemaker.',2],['A patient wants TENS for back pain and is 24 weeks pregnant (lumbar and abdominal area).',2],['A patient with a grazed, open wound over the painful area.',2]];
const TENSO=['Conventional TENS (80–130 Hz, 50–80 µs, comfortable tingling)','Acupuncture-like TENS (2–10 Hz, 150–300 µs, strong as tolerated)','Do not apply TENS here: contraindicated'];
const MGC=[['A recent ankle sprain: dorsiflexion is limited mainly by pain, which comes on early in range.',0],['A highly irritable, painful shoulder after a fall (fracture excluded).',0],['A stiff ankle 8 weeks after a sprain: little pain, but range stops at a firm end feel.',1],['A stiff shoulder after immobilisation: restricted abduction limited by stiffness, not pain.',1],['A suspected unhealed fracture of the distal fibula.',2],['A patient with an active rheumatoid arthritis flare-up in the target joint.',2]];
const MGO=['Grades I–II (pain-dominant)','Grades III–IV (stiffness-dominant)','Do not mobilise: contraindicated, refer'];
const GLD=[['ankle dorsiflexion','Posterior (AP) glide of the talus','convex talus on concave mortise: glide opposite to the movement'],['ankle plantarflexion','Anterior (PA) glide of the talus','convex talus: glide opposite'],['shoulder abduction','Inferior glide of the humeral head','convex head on concave glenoid: glide opposite'],['shoulder flexion','Posterior glide of the humeral head','convex head: glide opposite'],['shoulder external rotation','Anterior glide of the humeral head','convex head: glide opposite'],['knee extension (tibia on femur)','Anterior glide of the tibia','concave tibia on convex femur: glide the same way'],['knee flexion (tibia on femur)','Posterior glide of the tibia','concave tibia: glide the same way']];
const TAPC=[['A netball player returning to play after a healed grade II inversion sprain needs mechanical support to limit inversion.','Athletic (rigid) closed basketweave','Rigid tape restricts the injury mechanism (plantarflexion with inversion) and adds proprioceptive feedback.'],['A skier with a thumb ulnar collateral ligament sprain needs to limit thumb abduction.','Athletic (rigid) thumb spica','Rigid tape restricts the painful movement.'],['A runner with patellofemoral pain wants support but needs full, unrestricted knee movement.','Kinesiology tape','Elastic tape allows full movement while giving sensory input; explain the evidence is mixed.'],['Bruising and swelling over the thigh 2 days after a dead leg; the aim is to help with swelling.','Kinesiology tape, fan cut with light (0–25%) tension','A light-tension fan cut is used to encourage lymphatic drainage.'],['A rugby player wants an ankle taped but reports a previous allergic reaction to tape adhesive.','Do not tape: contraindicated','A known adhesive allergy is a contraindication. Consider a brace instead.']];
const TAPO=['Athletic (rigid) closed basketweave','Athletic (rigid) thumb spica','Kinesiology tape','Kinesiology tape, fan cut with light (0–25%) tension','Do not tape: contraindicated'];
const tapGen=()=>{const c=TAPC[Math.floor(Math.random()*TAPC.length)];return{p:c[0]+' Which taping approach fits best?',o:pickOpts(c[1],TAPO),ex:`<b>${c[1]}.</b> ${c[2]}`}};
const CNS=[['A client’s calf is painful, swollen and warm two days after a long-haul flight.',3,'Possible DVT: massage could dislodge a clot. Refer for urgent medical assessment.'],['A client reports unexplained weight loss and back pain that wakes them at night.',3,'Red flags for serious pathology. Don’t treat; refer to their GP.'],['A client has a temperature and says they feel run down and achy.',3,'Fever or acute illness is a general contraindication. Postpone until they are well.'],['A runner wants a calf massage but has a large bruise on the calf from a kick yesterday.',2,'A bruise is a local contraindication. Treat the rest of the leg and avoid the bruise.'],['A client has varicose veins behind the knee and wants their hamstrings treated.',2,'Avoid the area of the veins. Work the rest of the hamstrings.'],['A client takes warfarin and wants a deep tissue massage on their back.',1,'Anticoagulants raise bruising risk. Treat with lighter pressure and no deep or percussive work.'],['A client with type 1 diabetes has reduced sensation in their feet.',1,'Reduced sensation means unreliable pressure feedback. Use light pressure on the feet and check the skin.'],['A client has osteoporosis and mid-back tightness.',1,'Avoid heavy pressure over bone and the ribs. Use lighter, broad techniques.'],['A footballer has general muscle soreness two days after a hard session.',0,'DOMS isn’t a contraindication. Massage can reduce perceived soreness.'],['A rower reports tight upper trapezius with no medical history and no red flags.',0,'Screening is clear, so treat as planned.']];
const CNO=['Treat as planned','Treat with modifications (lighter pressure, monitor)','Treat, but avoid the affected area','Do not treat today: postpone or refer'];
const SWS=[['A sprinter wants a massage 20 minutes before their race.','Short, brisk massage with tapotement and quick petrissage; no deep work','Pre-event massage should stimulate, not leave the muscle sore.'],['A marathon runner wants a massage straight after finishing.','Light, slow flushing effleurage and gentle petrissage; no deep work','Tissue may be micro-damaged. Keep it light and screen for injury.'],['A client has a chronically tight hamstring with no injury and wants more range.','General massage, then STR or MET, then reassess range','Warm the tissue, use a lengthening technique, then show the change.'],['A client has a tender nodule in upper trapezius that refers pain to the side of the head.','Warm up, ischaemic compression on the trigger point, then stretch','This presents as a trigger point. Follow compression with a stretch.'],['A client has a chronic thickened area at the common extensor origin (12 weeks, no acute signs).','Deep transverse frictions after warming the area','Frictions suit chronic tissue and are avoided in acute injury.']];
const SWO=SWS.map(x=>x[1]);
const MES=[['tight hamstrings, and contracting them is pain-free','Post-isometric relaxation (PIR): the hamstrings contract','PIR uses a light contraction of the target muscle, then you take up the slack.'],['a calf strain 10 days ago; contracting the calf is still painful','Reciprocal inhibition (RI): the antagonist (tibialis anterior) contracts','RI avoids loading the painful target muscle.'],['tight hip flexors after long periods of sitting, with no pain','Post-isometric relaxation (PIR): the hip flexors contract','The target muscle is pain-free, so PIR is the first choice.'],['a recent pectoralis major strain; pressing the arm forward hurts','Reciprocal inhibition (RI): the antagonists (for example rhomboids, posterior deltoid) contract','Contracting the injured muscle is painful, so use its antagonists.'],['a suspected unhealed fracture of the fibula','Don’t use MET: refer for assessment','An unhealed fracture is a contraindication.']];
const MEO=['Post-isometric relaxation (PIR): the target muscle contracts','Reciprocal inhibition (RI): the antagonist contracts','Static stretch at maximal intensity',"Don’t use MET: refer for assessment"];
const GEN={
 cons:()=>{const c=CNS[Math.floor(Math.random()*CNS.length)];return{p:c[0]+' What do you do?',o:[CNO[c[1]],...CNO.filter((_,i)=>i!==c[1])],ex:`<b>${CNO[c[1]]}.</b> ${c[2]}`}},
 swed:()=>{const c=SWS[Math.floor(Math.random()*SWS.length)];return{p:c[0]+' Which approach fits best?',o:pickOpts(c[1],SWO),ex:`<b>${c[1]}.</b> ${c[2]}`}},
 met:()=>{const c=MES[Math.floor(Math.random()*MES.length)];const right=c[1];const pool=c[1].startsWith('Post')?[MEO[1],MEO[2],MEO[3]]:c[1].startsWith('Recip')?[MEO[0],MEO[2],MEO[3]]:[MEO[0],MEO[1],MEO[2]];return{p:`A client has ${c[0]}. Which approach fits?`,o:[right,...pool],ex:`<b>${right}.</b> ${c[2]}`}},
 tus:()=>{const c=TUSS[Math.floor(Math.random()*TUSS.length)];const acute=Math.random()<.5;const d=acute?R(2,4):R(6,12);const right=(c[1]==='s'?'3 MHz':'1 MHz')+', '+(acute?'pulsed 20% (1:4)':'continuous');return{p:`Treatment target: <b>${c[0]}</b>, ${acute?d+' days':d+' weeks'} after injury. Which ultrasound settings fit best?`,o:pickOpts(right,TUSO),ex:`<b>${right}.</b> ${c[1]==='s'?'It is a superficial structure, so 3 MHz':'It is a deeper structure, so 1 MHz'}. ${acute?'In the acute or early repair phase, use pulsed (non-thermal) output':'In the later remodelling phase, continuous (thermal) output can be used if appropriate'}. Screen for contraindications first.`}},
 tens:()=>{const c=TENSC[Math.floor(Math.random()*TENSC.length)];return{p:c[0]+' What do you choose?',o:[TENSO[c[1]],...TENSO.filter((_,i)=>i!==c[1])],ex:`<b>${TENSO[c[1]]}.</b> ${c[1]===0?'Conventional TENS works through the pain gate and can be used during activity.':c[1]===1?'Acupuncture-like TENS releases endogenous opioids, so relief outlasts the session.':'Screening comes first: this is a contraindication, so choose another option or refer.'}`}},
 mait:()=>{if(Math.random()<.5){const c=MGC[Math.floor(Math.random()*MGC.length)];return{p:c[0]+' Which Maitland approach fits?',o:[MGO[c[1]],...MGO.filter((_,i)=>i!==c[1]),'Grade V manipulation'],ex:`<b>${MGO[c[1]]}.</b> Grades I–II are short of resistance and treat pain. Grades III–IV go into resistance and treat stiffness. Grade V is outside Level 4 scope.`}}
   const g=GLD[Math.floor(Math.random()*GLD.length)];return{p:`To improve <b>${g[0]}</b>, which accessory glide would you use?`,o:pickOpts(g[1],GLD.map(x=>x[1])),ex:`<b>${g[1]}.</b> The ${g[2]}.`}},
 athl:tapGen,kin:tapGen,
 rbp:()=>{const s=R(86,186),d=Math.min(s-25,R(56,118));const c=bpCat(s,d);return{p:`Average of two seated readings: <b class="num">${s}/${d} mmHg</b>. How do you classify it?`,o:pickOpts(c,BPC),ex:`<b>${c}.</b> Classify by whichever number falls in the higher band. Use NHS/NICE bands unless your slides differ.`}},
 rhr:()=>{const hr=R(21,56)*2;const c=hrCat(hr);const alt=[hrCat(50),hrCat(80),hrCat(110)].filter(x=>x!==c);return{p:`You count <b class="num">${hr/2}</b> beats in 30 seconds (twice, the same both times). What is the resting heart rate and how do you interpret it?`,o:[`${hr} bpm: ${c}`,`${hr} bpm: ${alt[0]}`,`${hr} bpm: ${alt[1]}`,`${hr/2} bpm: ${hrCat(hr/2)}`],ex:`30 s count × 2 = <b>${hr} bpm</b>. ${c}.`}},
 pef:()=>{const pr=R(42,62)*10,b=Math.round(pr*R(40,98)/100/10)*10;const p=Math.round(b/pr*100);const c=pefCat(p);return{p:`Three blows: <b class="num">${b-20}, ${b}, ${b-10} L/min</b>. Predicted for age, height and sex: <b class="num">${pr} L/min</b>.`,o:[`Best ${b}; ${p}% predicted: ${c}`,`Average ${b-10}; ${Math.round((b-10)/pr*100)}% predicted: ${pefCat(Math.round((b-10)/pr*100))}`,`Best ${b}; ${p}% predicted: ${pefCat(p>=80?60:90)}`,`Best ${b}; ${Math.round(pr/b*100)}% predicted: ${pefCat(Math.round(pr/b*100))}`],ex:`Use the <b>best</b> of three: ${b} ÷ ${pr} × 100 = <b>${p}%</b>. ${c}.`}},
 spi:()=>{const fvc=R(30,55)/10,fp=R(60,110),r=R(50,88)/100,f1=Math.round(fvc*r*100)/100;const c=spCat(r,fp);return{p:`FEV₁ <b class="num">${f1} L</b>, FVC <b class="num">${fvc} L</b> (<b>${fp}%</b> of predicted). What pattern does this suggest?`,o:pickOpts(c,['Obstructive pattern (ratio below 0.70)','Restrictive pattern (normal ratio, FVC below 80% predicted)','Normal','Invalid test: FEV₁ must equal FVC']),ex:`Ratio = ${f1} ÷ ${fvc} = <b>${(f1/fvc).toFixed(2)}</b>. ${c}. Screening can only suggest a pattern; a GP or respiratory team diagnoses.`}},
 bmi:()=>{const h=R(152,196),m=Math.round(R(450,1300))/10;const b=m/((h/100)**2);const c=bmiCat(b);return{p:`Height <b class="num">${h} cm</b>, body mass <b class="num">${m} kg</b>. Calculate the BMI and classify it.`,o:pickOpts(`${b.toFixed(1)} kg/m²: ${c}`,BMIC.map(x=>`${b.toFixed(1)} kg/m²: ${x}`)),ex:`${m} ÷ (${(h/100).toFixed(2)} × ${(h/100).toFixed(2)}) = ${m} ÷ ${((h/100)**2).toFixed(2)} = <b>${b.toFixed(1)} kg/m²</b>. ${c}.`}},
 whr:()=>{const sx=Math.random()<.5?'m':'f';const hp=R(88,118),w=Math.round(hp*R(70,100)/100);const r=w/hp;const c=whrCat(r,sx);const wrongR=(hp/w).toFixed(2);return{p:`${sx==='m'?'Male':'Female'} participant. Waist <b class="num">${w} cm</b>, hip <b class="num">${hp} cm</b>.`,o:[`WHR ${r.toFixed(2)}: ${c}`,`WHR ${r.toFixed(2)}: ${c==='Lower health risk'?'Increased health risk':'Lower health risk'}`,`WHR ${wrongR}: Increased health risk`,`WHR ${wrongR}: Lower health risk`],ex:`${w} ÷ ${hp} = <b>${r.toFixed(2)}</b>. The ${sx==='m'?'male':'female'} threshold is <b>${sx==='m'?'0.90':'0.85'}</b>, so: ${c.toLowerCase()}. Waist ${w} cm on its own is ${sx==='m'?(w>=102?'high':w>=94?'increased':'low'):(w>=88?'high':w>=80?'increased':'low')} risk.`}}
};

/* ---------- reference tables & calculators ---------- */
$('#refTables').innerHTML=`<div class="grid2">
<div><h3>Blood pressure (NHS / NICE)</h3><div class="scroll"><table><thead><tr><th>Category</th><th class="r">mmHg</th></tr></thead><tbody>
<tr><td>Low</td><td class="r num">&lt;90/60</td></tr><tr><td>Ideal</td><td class="r num">90/60–120/80</td></tr><tr><td>Above ideal</td><td class="r num">120/80–139/89</td></tr><tr><td>Stage 1 high</td><td class="r num">≥140/90</td></tr><tr><td>Stage 2 high</td><td class="r num">≥160/100</td></tr><tr><td>Severe: refer, no exercise</td><td class="r num">≥180/120</td></tr></tbody></table></div></div>
<div><h3>Resting heart rate</h3><div class="scroll"><table><thead><tr><th>Category</th><th class="r">bpm</th></tr></thead><tbody>
<tr><td>Bradycardia (normal in many athletes)</td><td class="r num">&lt;60</td></tr><tr><td>Normal adult</td><td class="r num">60–100</td></tr><tr><td>Tachycardia</td><td class="r num">&gt;100</td></tr><tr><td>Estimated maximum</td><td class="r num">220 − age</td></tr></tbody></table></div></div>
<div><h3>BMI (WHO)</h3><div class="scroll"><table><thead><tr><th>Category</th><th class="r">kg/m²</th></tr></thead><tbody>
<tr><td>Underweight</td><td class="r num">&lt;18.5</td></tr><tr><td>Healthy</td><td class="r num">18.5–24.9</td></tr><tr><td>Overweight</td><td class="r num">25–29.9</td></tr><tr><td>Obese class I</td><td class="r num">30–34.9</td></tr><tr><td>Obese class II</td><td class="r num">35–39.9</td></tr><tr><td>Obese class III</td><td class="r num">≥40</td></tr></tbody></table></div>
<p class="sm mut">NICE uses lower thresholds (overweight 23, obese 27.5) for people of South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean background. BMI can’t tell muscle from fat.</p></div>
<div><h3>Waist &amp; WHR</h3><div class="scroll"><table><thead><tr><th>Measure</th><th class="r">Men</th><th class="r">Women</th></tr></thead><tbody>
<tr><td>Waist: increased risk</td><td class="r num">≥94 cm</td><td class="r num">≥80 cm</td></tr><tr><td>Waist: high risk</td><td class="r num">≥102 cm</td><td class="r num">≥88 cm</td></tr><tr><td>WHR: high risk</td><td class="r num">≥0.90</td><td class="r num">≥0.85</td></tr></tbody></table></div>
<p class="sm mut">NICE also uses waist-to-height ratio: keep the waist below half your height (below 0.5).</p></div>
<div><h3>Peak flow</h3><div class="scroll"><table><thead><tr><th>% of predicted</th><th>Interpretation</th></tr></thead><tbody>
<tr><td class="num">≥80%</td><td>Normal</td></tr><tr><td class="num">50–79%</td><td>Reduced: possible airway narrowing</td></tr><tr><td class="num">&lt;50%</td><td>Markedly reduced: do not exercise, seek advice</td></tr></tbody></table></div>
<p class="sm mut">Typical healthy adults are about 400–700 L/min, depending on age, height and sex.</p></div>
<div><h3>Spirometry</h3><div class="scroll"><table><thead><tr><th>Pattern</th><th>FEV₁/FVC</th><th>FVC</th></tr></thead><tbody>
<tr><td>Normal</td><td class="num">≥0.70</td><td class="num">≥80% pred.</td></tr><tr><td>Obstructive (asthma, COPD)</td><td class="num">&lt;0.70</td><td>Normal or reduced</td></tr><tr><td>Restrictive (fibrosis, obesity)</td><td class="num">≥0.70</td><td class="num">&lt;80% pred.</td></tr></tbody></table></div></div>
</div>
<div class="panel" style="margin-top:20px"><h3>UK physical activity guidelines (CMO, 2019), adults 19–64</h3><ul class="tight"><li>At least 150 minutes of moderate activity, or 75 minutes of vigorous activity, a week (or a mix)</li><li>Muscle-strengthening activity on at least 2 days a week</li><li>Break up long periods of sitting</li><li>Older adults should also include balance and flexibility work</li></ul></div>`;
const num=id=>parseFloat($(id).value);
const calc=()=>{const h=num('#cH')/100,m=num('#cM');const b=m/(h*h);$('#oBmi').textContent=isFinite(b)?b.toFixed(1):'–';$('#oBmiC').textContent=isFinite(b)?bmiCat(b):'';$('#oBmiW').textContent=isFinite(b)?`${m} ÷ (${h.toFixed(2)})² = ${m} ÷ ${(h*h).toFixed(2)}`:'';
  const w=num('#cW'),hp=num('#cHp'),sx=$('#cS').value;const r=w/hp;$('#oWhr').textContent=isFinite(r)?r.toFixed(2):'–';$('#oWhrC').textContent=isFinite(r)?whrCat(r,sx):'';$('#oWhrW').textContent=isFinite(r)?`${w} ÷ ${hp}. Threshold ${sx==='m'?'0.90':'0.85'}.`:'';
  const p=num('#cP')/num('#cPp')*100;$('#oPef').textContent=isFinite(p)?Math.round(p)+'%':'–';$('#oPefC').textContent=isFinite(p)?pefCat(p):'';
  const sr=num('#cF1')/num('#cFv');$('#oSp').textContent=isFinite(sr)?sr.toFixed(2):'–';$('#oSpC').textContent=isFinite(sr)?spCat(sr,num('#cFp')):''};
document.querySelectorAll('.calc input,.calc select').forEach(el=>el.addEventListener('input',calc));calc();

/* ---------- routing & keys ---------- */
const VS={cat:'All',cur:null};
const vivaPick=()=>{const pool=VIVA.map((v,i)=>i).filter(i=>!S.viva[i]);const src=pool.length?pool:VIVA.map((v,i)=>i);let i;do{i=src[Math.floor(Math.random()*src.length)]}while(src.length>1&&i===VS.cur);VS.cur=i;$('#vivaQ').textContent=VIVA[i][1];$('#vivaA').style.display='none';$('#vivaA').innerHTML='<span class="qtag">'+VIVA[i][0]+'</span> '+VIVA[i][2]};
const renderViva=()=>{const n=Object.keys(S.viva).length;$('#vivaN').textContent=n+' of '+VIVA.length+' marked confident';
  const cats=['All',...new Set(VIVA.map(v=>v[0]))];$('#vivaChips').innerHTML=cats.map(c=>`<button type="button" class="chip${VS.cat===c?' on':''}" data-vc="${c}">${c}</button>`).join('');
  $('#vivaList').innerHTML=VIVA.map((v,i)=>[v,i]).filter(([v])=>VS.cat==='All'||v[0]===VS.cat).map(([v,i])=>`<details class="vq"><summary><span class="qtag">${v[0]}</span> ${v[1]}</summary><div class="ans sm">${v[2]}</div><label class="chk sm" style="margin-top:8px"><input type="checkbox" data-vv="${i}" ${S.viva[i]?'checked':''}><span>I can answer this confidently</span></label></details>`).join('');
  if(VS.cur==null)vivaPick()};
$('#vivaNext').addEventListener('click',vivaPick);$('#vivaShow').addEventListener('click',()=>{$('#vivaA').style.display='block'});
$('#vivaChips').addEventListener('click',e=>{const b=e.target.closest('[data-vc]');if(b){VS.cat=b.dataset.vc;renderViva()}});
$('#vivaList').addEventListener('change',e=>{const i=e.target.dataset.vv;if(i==null)return;if(e.target.checked)S.viva[i]=1;else delete S.viva[i];save();$('#vivaN').textContent=Object.keys(S.viva).length+' of '+VIVA.length+' marked confident'});
const SP={order:[],k:0,c:0,n:0,done:false};const SL=['S: Subjective','O: Objective','A: Assessment','P: Plan'];
const soapNext=()=>{if(SP.k>=SP.order.length){SP.order=shuf(SOAPQ.map((_,i)=>i));SP.k=0}SP.done=false;$('#soapQ').textContent=SOAPQ[SP.order[SP.k]][0];$('#soapFb').textContent='';document.querySelectorAll('#soapB button').forEach(b=>b.classList.remove('ok','no'));$('#soapScore').textContent=SP.n?SP.c+' / '+SP.n:''};
$('#soapB').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;if(SP.done){SP.k++;soapNext();return}const r=SOAPQ[SP.order[SP.k]][1];const ok=+b.dataset.s===r;SP.done=true;SP.n++;if(ok)SP.c++;
  b.classList.add(ok?'ok':'no');document.querySelector(`#soapB [data-s="${r}"]`).classList.add('ok');$('#soapFb').innerHTML=(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+'This belongs in <b>'+SL[r]+'</b>. Tap any letter for the next statement.';$('#soapScore').textContent=SP.c+' / '+SP.n});
const renderSoap=()=>{if(!SP.order.length)soapNext()};
const VIEWS=['home','quiz','cards','drills','mock','practical','ranges','palpation','viva','soap'];
const route=()=>{let v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'home';const tabs=[...document.querySelectorAll(`#tabs a[href="#${v}"]`)];if(tabs.length&&!tabs.some(t=>(!t.dataset.only||t.dataset.only===S.mod)&&t.dataset.hide!==S.mod))v='home';
  VIEWS.forEach(x=>$('#v-'+x).classList.toggle('on',x===v));document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v));
  if(v==='home')renderHome();if(v==='mock')renderMock();else clearInterval(mockT);if(v==='quiz'&&!QS.cur)showQ();if(v==='practical')renderSt();if(v==='palpation')renderPal();if(v==='viva')renderViva();if(v==='soap')renderSoap()};
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.mode){QS.mode=b.dataset.mode;$('#modeSel').value=QS.mode;QS.cur=null}location.hash=b.dataset.go;if(b.dataset.go==='quiz')showQ()}));
document.addEventListener('keydown',e=>{if(e.target.matches('input,select,textarea'))return;const v=location.hash.slice(1);
  if(v==='quiz'){if(/^[1-4]$/.test(e.key))answerQ(+e.key-1);else if(e.key==='Enter'&&QS.done){e.preventDefault();showQ()}}
  if(v==='cards'&&(e.key===' '||e.key==='Spacebar')){e.preventDefault();flip()}});
if(!MAREAS[S.mod]||S.mod==='sthc02')S.mod='rsec01';if(!S.viva)S.viva={};if(!S.pres)S.pres={};document.body.dataset.mod=S.mod;document.querySelectorAll('#mods [data-mod]').forEach(b=>b.classList.toggle('on',b.dataset.mod===S.mod));
areaChips();buildDeck();showD();renderPts();window.addEventListener('hashchange',route);route();
}
