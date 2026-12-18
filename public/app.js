{
const $=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)];
const ROUTES=window.OOTD_ROUTES;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=(d,e)=>st.l=='en'?e:d;

// ---------- clothes: German, English, colour, drawing, role, warmth 0-4 ----------
const top='M34 14l-17 9-12 49 13 4 9-31v42h46V45l9 31 13-4-12-49-17-9c-4 8-28 8-32 0z',tee='M34 16l-22 11-7 19 14 6 7-7v41h48V45l7 7 14-6-7-19-22-11c-4 8-28 8-32 0z';
const C={coat:['Wintermantel','Winter coat','#2c4a7c','coat','outer',4],rain:['Regenjacke','Rain jacket','#f2b705','jacket','outer',2],jack:['Leichte Jacke','Light jacket','#4f7a5c','jacket','outer',2],blaz:['Blazer','Blazer','#34405a','jacket','outer',2],wool:['Wollpullover','Wool jumper','#c4532f','knit','top',4],jump:['Pullover','Jumper','#8a63d2','knit','top',3],shirt:['Hemd','Shirt','#8fb8de','shirt','top',2],tee:['T-Shirt','T-shirt','#1fa3c4','tee','top',1],jeans:['Jeans','Jeans','#3b5f95','pants','leg',3],chino:['Stoffhose','Trousers','#8b7658','pants','leg',2],shorts:['Shorts','Shorts','#b08a4f','shorts','leg',0],warm:['Warme Stiefel','Warm boots','#6b4226','boot','shoe',4],boots:['Wasserfeste Stiefel','Waterproof boots','#54703f','boot','shoe',3],snea:['Sneaker','Trainers','#e8e6ef','shoe','shoe',2],leath:['Lederschuhe','Leather shoes','#5a3a26','shoe','shoe',2],bag:['Rucksack','Backpack','#d9722b','bag','extra',2],sun:['Sonnenbrille','Sunglasses','#222222','glass','extra',0]};
const KIND={coat:['Mantel','Coat','outer',4],jacket:['Jacke','Jacket','outer',2],knit:['Pullover','Jumper','top',3],shirt:['Hemd oder Bluse','Shirt or blouse','top',2],tee:['T-Shirt oder Top','T-shirt or top','top',1],dress:['Kleid','Dress','top',1],pants:['Hose','Trousers','leg',2],shorts:['Kurze Hose','Shorts','leg',0],skirt:['Rock','Skirt','leg',1],shoe:['Schuhe','Shoes','shoe',2],boot:['Stiefel','Boots','shoe',3],scarf:['Schal','Scarf','extra',4],bag:['Tasche','Bag','extra',2],glass:['Brille','Glasses','extra',0]};
const S={coat:c=>`<path d="M34 10l-18 9-13 52 13 4 9-32v51h50V43l9 32 13-4-13-52-18-9-16 12z" fill="${c}"/><path d="M50 22v72" stroke="#fff" stroke-width="2"/><g fill="#fff"><circle cx="56" cy="42" r="2.6"/><circle cx="56" cy="56" r="2.6"/><circle cx="56" cy="70" r="2.6"/></g>`,
jacket:c=>`<path d="${top}" fill="${c}"/><path d="M50 32v55M34 14l16 18 16-18" fill="none" stroke="#15141a" stroke-width="2.4"/><path d="M32 66h11M57 66h11" stroke="#15141a" stroke-width="2.4"/>`,
knit:c=>`<path d="${top}" fill="${c}"/><path d="M27 80h46M28 42h44M28 52h44M28 62h44" stroke="#ffffff99" stroke-width="2.4" stroke-dasharray="4 3"/>`,tee:c=>`<path d="${tee}" fill="${c}"/>`,
shirt:c=>`<path d="${top}" fill="${c}"/><path d="M34 14l16 14 16-14M50 28v59" fill="none" stroke="#fff" stroke-width="3"/>`,
pants:c=>`<path d="M28 8h44l7 84H57L50 36l-7 56H21z" fill="${c}"/><path d="M28 17h44" stroke="#15141a" stroke-width="2"/>`,shorts:c=>`<path d="M26 22h48l8 50H56l-6-24-6 24H18z" fill="${c}"/><path d="M26 31h48" stroke="#15141a" stroke-width="2"/>`,
skirt:c=>`<path d="M32 18h36l16 62H16z" fill="${c}"/><path d="M31 26h38" stroke="#15141a" stroke-width="2"/>`,dress:c=>`<path d="M36 8l6 12h16l6-12 6 4-4 30 18 50H16l18-50-4-30z" fill="${c}"/><path d="M34 42h32" stroke="#15141a" stroke-width="2"/>`,scarf:c=>`<path d="M22 18c18 14 38 14 56 0l6 16c-9 7-18 11-28 12l6 46H44l-2-46c-10-1-18-5-26-12z" fill="${c}"/><path d="M45 80h17M44 70h17" stroke="#ffffff99" stroke-width="3"/>`,
boot:c=>`<path d="M30 12h30v42c16 4 24 10 24 24H30z" fill="${c}"/><path d="M27 78h60v9H27z" fill="#15141a"/>`,shoe:c=>`<path d="M14 40c10 8 20 6 26-4l28 22c12 2 20 6 20 16H14z" fill="${c}" stroke="#15141a" stroke-width="2"/><path d="M12 74h78v8H12z" fill="#15141a"/>`,
bag:c=>`<path d="M36 20a14 14 0 0 1 28 0" fill="none" stroke="#15141a" stroke-width="4"/><rect x="20" y="18" width="60" height="70" rx="18" fill="${c}"/><rect x="30" y="54" width="40" height="24" rx="6" fill="#ffffff66"/>`,glass:c=>`<circle cx="28" cy="52" r="17" fill="${c}"/><circle cx="72" cy="52" r="17" fill="${c}"/><path d="M44 48q6-6 12 0" fill="none" stroke="${c}" stroke-width="5"/>`};
const svg=(k,c)=>`<svg viewBox="0 0 100 98" aria-hidden="true">${S[k](c)}</svg>`;

// ---------- state ----------
const fresh=()=>({off:[],own:[],vibe:[],cold:0});
const VIBE={casual:['Casual','Casual'],street:['Streetwear','Streetwear'],minimal:['Minimalistisch','Minimal'],classic:['Klassisch','Classic'],sporty:['Sportlich','Sporty'],boho:['Boho','Boho'],smart:['Smart Casual','Smart casual']};
const st={t:10,r:0,o:'campus',l:document.documentElement.lang=='de'?'de':'en',yr:0,wd:fresh(),chat:[],pk:{d:3,t:12,m:2,r:1},tick:[]};
const okOwn=o=>o&&/^own\d+$/.test(o.id)&&typeof o.n=='string'&&KIND[o.k]&&/^#[0-9a-f]{6}$/i.test(o.c)&&(!o.img||/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(o.img));
const load=()=>{try{const d=JSON.parse(localStorage.getItem('ootd-wardrobe'));if(d&&Array.isArray(d.off)&&Array.isArray(d.own))st.wd={off:d.off.filter(x=>typeof x=='string'),own:d.own.filter(okOwn),vibe:(Array.isArray(d.vibe)?d.vibe:[]).filter(v=>VIBE[v]),cold:[-1,0,1].includes(d.cold)?d.cold:0}}catch{}};
const save=()=>{try{localStorage.setItem('ootd-wardrobe',JSON.stringify(st.wd))}catch{}};
// every piece as one object, built-in and own
function piece(id){const c=C[id];if(c)return{id,n:st.l=='en'?c[1]:c[0],k:c[3],c:c[2],role:c[4],w:c[5]};const o=st.wd.own.find(x=>x.id==id);return o&&{id,n:o.n,k:o.k,c:o.c,img:o.img,role:KIND[o.k][2],w:KIND[o.k][3]}}
const all=()=>[...Object.keys(C),...st.wd.own.map(o=>o.id)],have=()=>all().filter(i=>!st.wd.off.includes(i)).map(piece);
const pic=p=>p.img?`<img src="${p.img}" alt="">`:svg(p.k,p.c);
const fig=p=>`<figure>${pic(p)}<figcaption>${esc(p.n)}</figcaption></figure>`;

// ---------- rules: temperature + rain + occasion = outfit ----------
function outfit(t,r,o){
  const cold=t<=(o=='work'?8:4);   // a blazer alone is too thin below 9 degrees
  const mid=cold?'wool':t<=17?(o=='work'?'shirt':'jump'):(o=='work'?'shirt':'tee');
  const layer=cold?'coat':r?'rain':t<=12?(o=='work'?'blaz':'jack'):null;
  const leg=t>=24&&o!='work'?'shorts':o=='work'?'chino':'jeans';
  const shoe=r?'boots':cold?'warm':o=='work'?'leath':'snea';
  const extra=t>=20&&o!='trip'?'sun':'bag';   // only shown when no jacket is needed
  return layer?[layer,mid,leg,shoe]:[mid,leg,shoe,extra];
}
// someone who is always cold gets the outfit for 4 degrees less, someone who runs warm for 4 more
const feel=()=>st.t-4*(st.wd.cold||0);
// same rules, but only with pieces the visitor owns: replace a missing piece by the closest one
function fromMine(no=[]){
  const own=have(),out=[],miss=[];
  for(const id of outfit(feel(),st.r,st.o)){const w=piece(id);
    const c=own.filter(p=>p.role==w.role&&!no.includes(p.id)&&!out.includes(p.id)).sort((a,b)=>(a.id!=id)-(b.id!=id)||Math.abs(a.w-w.w)-Math.abs(b.w-w.w)||(feel()>=12?a.w-b.w:b.w-a.w))[0];
    if(c)out.push(c.id);else if(w.role!='extra')miss.push(w.n)}
  return{out,miss}
}
function why(t,r,o,dryFeet=true){const l=outfit(t,r,o)[0];
  return (l=='coat'?L('Es ist kalt, also brauchst du warme Schichten.','It is cold, so you need warm layers.'):t<=12?L('Es ist kühl. Mit Schichten kannst du später etwas ausziehen.','It is cool. With layers you can take something off later.'):t<=17?L('Es ist mild, also reicht ein warmes Teil.','It is mild, so one warm piece is enough.'):L('Es ist warm, also reichen leichte Kleider.','It is warm, so light clothes are enough.'))
  +(r&&dryFeet?L(' Wasserfeste Schuhe halten deine Füße trocken.',' Waterproof shoes keep your feet dry.'):'')
  +{campus:L(' Bequem genug für einen langen Tag an der Uni.',' Comfortable enough for a long day at university.'),work:L(' Ordentlich genug für einen Termin.',' Neat enough for a meeting.'),trip:L(' Leicht zu kombinieren, so packst du weniger.',' Easy to combine, so you pack less.')}[o]}

// ---------- draw ----------
function draw(){
  const{t,r,o}=st;
  $('deg').textContent=$('deg2').textContent=t+' °C';$('cond').textContent=r?(t<=0?L('Nass und glatt','Wet and icy'):L('Regen','Rain')):t>=20?L('Sonnig','Sunny'):L('Trocken und bewölkt','Dry and cloudy');
  $('sky').style.background=r?'#a9bccb':t>=20?'#8fd6f5':t<=4?'#d3e3f1':'#bfdcec';
  $('wx').innerHTML=(r?'':`<circle cx="34" cy="26" r="${t>=20?20:15}" fill="#ff9013"/>`)+(t>=20&&!r?'':`<path d="M28 52a14 14 0 1 1 5-27 18 18 0 0 1 34 5 11 11 0 0 1-1 22z" fill="#fff"/>`)+(r?'<path d="M34 57l-4 11M48 57l-4 11M62 57l-4 11" stroke="#1769a8" stroke-width="4" stroke-linecap="round"/>':'');
  $('look').innerHTML=outfit(t,r,o).map(i=>fig(piece(i))).join('');$('why').textContent=why(t,r,o);
  $$('[data-rain] button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r==r));$$('[data-occ] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o==o));
  for(const i of ['temp','temp2']){$(i).value=t;$(i).setAttribute('aria-valuetext',t+' °C')}
}
function closet(){const f=document.activeElement?.dataset?.id;$('clos').innerHTML=all().map(piece).map(p=>`<button type="button" data-id="${p.id}" aria-pressed="${!st.wd.off.includes(p.id)}">${pic(p)}<span>${esc(p.n)}</span></button>`).join('');if(f)$('clos').querySelector(`[data-id="${f}"]`)?.focus()}
function style(){const w=st.wd;$('vibe').innerHTML=Object.entries(VIBE).map(([k,v])=>`<button type="button" data-v="${k}" aria-pressed="${w.vibe.includes(k)}">${v[st.l=='en'?1:0]}</button>`).join('');$$('#cold button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c==w.cold))}
function price(){$('pmon').setAttribute('aria-pressed',!st.yr);$('pyear').setAttribute('aria-pressed',!!st.yr);$('pp').textContent=st.yr?L('29,99 €','€29.99'):L('3,99 €','€3.99');$('pn').textContent=st.yr?L('Im Jahr, also rund 2,50 € im Monat','A year, so about €2.50 a month'):L('Im Monat','A month')}
function pack(){const{d,t,r}=st.pk,m=Math.min(st.pk.m,d),free=d-m,cold=t<=8,list=[];
  const add=(k,c,de,en,n)=>n>0&&list.push({k,c,n,x:L(de,en),id:de});
  add('coat','#2c4a7c','Wintermantel','Winter coat',cold?1:0);add('jacket','#f2b705','Regenjacke','Rain jacket',r&&!cold?1:0);add('jacket','#4f7a5c','Leichte Jacke','Light jacket',!r&&!cold&&t<=17?1:0);
  add('jacket','#34405a','Blazer','Blazer',m?1:0);add('shirt','#8fb8de','Hemd oder Bluse','Shirt or blouse',Math.min(m,5));add('tee','#1fa3c4','T-Shirt','T-shirt',free?Math.min(free,5):1);
  add('knit','#8a63d2','Pullover','Jumper',t<=17?(d>5?2:1):0);add('pants','#8b7658','Stoffhose','Trousers',m?Math.ceil(m/4):0);add(t>=24?'shorts':'pants',t>=24?'#b08a4f':'#3b5f95',t>=24?'Shorts':'Jeans',t>=24?'Shorts':'Jeans',free?Math.ceil(free/4):0);
  add(r||cold?'boot':'shoe',r||cold?'#54703f':'#e8e6ef',r?'Wasserfeste Schuhe':cold?'Warme Schuhe':'Sneaker',r?'Waterproof shoes':cold?'Warm shoes':'Trainers',1);add('shoe','#5a3a26','Lederschuhe','Leather shoes',m?1:0);
  add('bag','#d9722b','Unterwäsche und Socken','Underwear and socks',d+1);add('glass','#222222','Sonnenbrille','Sunglasses',!r&&t>=20?1:0);
  $('pd').value=d;$('pt').value=t;$('pm').max=d;$('pm').value=m;$('pdo').textContent=d;$('pto').textContent=t+' °C';$('pmo').textContent=m;$('pr0').setAttribute('aria-pressed',!r);$('pr1').setAttribute('aria-pressed',!!r);
  $('pkt').textContent=d==1?L('Liste für 1 Tag','List for 1 day'):L(`Liste für ${d} Tage`,`List for ${d} days`);
  $('pl').innerHTML=list.map((p,i)=>`<li><label><input type="checkbox" id="pk${i}" data-k="${esc(p.id)}"${st.tick.includes(p.id)?' checked':''}>${svg(p.k,p.c)}<span>${esc(p.x)}</span><b>${p.n} ×</b></label></li>`).join('');
  $('pkc').textContent=L(`${list.filter(p=>st.tick.includes(p.id)).length} von ${list.length} eingepackt`,`${list.filter(p=>st.tick.includes(p.id)).length} of ${list.length} packed`)}

// ---------- AI: our own server asks the language model; without it the simple rules answer ----------
let ai=false,known=false,busy=null;
const post=async(u,d)=>{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const j=await r.json().catch(()=>({}));if(!r.ok)throw{code:j.error||'failed'};return j};
const ready=fetch('/api/status').then(r=>r.json()).then(j=>{ai=!!j.ai}).catch(()=>{}).then(()=>{known=true;status()});
function status(){$('aim').textContent=!known?L('Die KI wird verbunden …','Connecting the AI …'):ai?L('Mit echter KI. Sie kann Fehler machen.','With real AI. It can make mistakes.'):L('Die KI ist gerade nicht verfügbar. OOTD antwortet mit einfachen Regeln.','The AI is not available right now. OOTD answers with simple rules.')}
const errText=e=>e?.code=='busy'?L('Die KI hat gerade zu viele Anfragen. Versuch es später noch einmal.','The AI has too many requests right now. Try again later.'):L('Die KI hat nicht geantwortet.','The AI did not answer.');

const CHIPS=[['Vorlesung um 8, es soll schnell gehen','Lecture at 8, it has to be quick'],['Wichtiger Termin, aber bequem','Important meeting, but comfortable'],['Am Abend mit Freunden ausgehen','Going out with friends tonight']];
function chips(){$$('[data-chips]').forEach(b=>b.innerHTML=CHIPS.map(c=>`<button type="button">${esc(L(...c))}</button>`).join(''))}
function log(){
  $('log').innerHTML=(st.chat.length?'':`<div class="ai"><p>${esc(L('Hallo! Was hast du heute vor? Hier ist ein erster Vorschlag für dein Wetter.','Hello! What are your plans today? Here is a first idea for your weather.'))}</p><div class="look">${fromMine().out.map(i=>fig(piece(i))).join('')}</div><p class="src">${esc(L('Einfache Regel, noch keine KI','Simple rule, no AI yet'))}</p></div>`)
  +st.chat.map((m,i)=>{if(m.q!=null)return`<p class="me">${esc(m.q)}</p>`;const ps=(m.ids||[]).map(piece).filter(Boolean),last=i==st.chat.length-1;
    return`<div class="ai">${ps.length?`<div class="look">${ps.map(fig).join('')}</div>`:''}<p>${esc(m.a)}</p>${m.tip?`<p><b>${esc(L('Tipp:','Tip:'))}</b> ${esc(m.tip)}</p>`:''}<p class="src">${esc(m.ai?L('Antwort der KI','Answer from the AI'):L('Antwort nach einfachen Regeln, ohne KI','Answer from simple rules, no AI'))}</p>${last&&ps.length&&!busy?`<div class="row"><button type="button" data-swap>${esc(L('Nicht mein Stil','Not my style'))}</button></div>`:''}</div>`}).join('')
  +(busy?`<div class="ai load" role="status"><i></i><i></i><i></i><span>${esc(L('OOTD schaut in deinen Schrank','OOTD is looking in your wardrobe'))}</span></div>`:'');
  $('go').disabled=!!busy}
function ruleAnswer(no,pre=''){const{out,miss}=fromMine(no);return{ids:out,a:pre+(out.length?(st.wd.cold?L(st.wd.cold>0?'Dir ist schnell kalt, also ist es etwas wärmer. ':'Dir ist schnell warm, also ist es etwas leichter. ',st.wd.cold>0?'You get cold easily, so it is a little warmer. ':'You run warm, so it is a little lighter. '):'')+why(feel(),st.r,st.o,out.includes('boots'))+(st.r&&!out.includes('boots')?L(' Achte bei Regen auf trockene Füße.',' Mind your feet in the rain.'):''):L('In deinem Schrank ist gerade kein Teil ausgewählt.','No piece is selected in your wardrobe right now.'))+(miss.length?L(' Dafür fehlt dir ein passendes Teil: ',' You have no fitting piece for: ')+miss.join(', ')+'.':''),ai:false}}
async function ask(q,swap){
  q=q.trim().slice(0,300);if(!q||busy)return;
  const no=swap?[...new Set(st.chat.flatMap(m=>m.ids||[]))]:[],old=st.chat.slice(-6);
  st.chat.push({q});const run=busy={};log();setTimeout(()=>$('log').lastElementChild?.scrollIntoView({block:'nearest'}),120);
  let res;await Promise.race([ready,new Promise(r=>setTimeout(r,5000))]);
  if(!ai)res=ruleAnswer(no);
  else{
    const mine=have().map(p=>({id:p.id,name:p.n,type:KIND[p.k][1],colour:p.c}));
    try{const v=await post('/api/outfit',{lang:st.l,temp:st.t,rain:!!st.r,occasion:st.o,vibe:st.wd.vibe.map(x=>VIBE[x][1]),cold:st.wd.cold,wardrobe:mine,wish:q,avoid:no,history:old.map(m=>m.q!=null?{user:m.q}:{ootd:m.a})});
      res={ids:v.items,a:v.answer,tip:v.tip,ai:true};
    }catch(e){res=ruleAnswer(no,errText(e)+' ')}
  }
  if(busy!==run)return;busy=null;st.chat.push(res);log();$('log').lastElementChild?.scrollIntoView({block:'nearest',behavior:'smooth'});
}

// ---------- live weather by city (Open-Meteo, through our server) ----------
$('fc').onsubmit=async e=>{e.preventDefault();const c=$('city').value.trim();if(!c)return;const m=$('citym');$('cityb').disabled=true;m.textContent=L('Ich hole die Vorhersage …','Getting the forecast …');
  try{const r=await fetch(`/api/weather?lang=${st.l}&city=${encodeURIComponent(c)}`),v=await r.json();if(!r.ok)throw{code:v.error};
    st.t=Math.max(-5,Math.min(32,v.temp));st.r=v.rain?1:0;draw();if(!st.chat.length)log();
    m.textContent=L(`${v.place}: heute bis ${v.temp} °C, ${v.rain?'Regen oder Schnee möglich':'trocken'}. `,`${v.place}: up to ${v.temp} °C today, ${v.rain?'rain or snow possible':'dry'}. `);
    const a=document.createElement('a');a.href='https://open-meteo.com/';a.textContent='Open-Meteo.com';a.style.color='#4a1fb8';m.append(a);
  }catch(x){m.textContent=(x?.code=='not_found'?L('Diese Stadt habe ich nicht gefunden. ','I did not find this city. '):L('Die Vorhersage ist gerade nicht erreichbar. ','The forecast is not available right now. '))+L('Stell das Wetter bitte selbst ein.','Please set the weather yourself.')}
  $('cityb').disabled=false};

// ---------- wardrobe: switch, add, photo, reset ----------
$('clos').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=b.dataset.id,o=st.wd.off;o.includes(i)?o.splice(o.indexOf(i),1):o.push(i);save();closet();if(!st.chat.length)log()};
$('vibe').onclick=e=>{const k=e.target.closest('button')?.dataset.v;if(!k)return;const v=st.wd.vibe;v.includes(k)?v.splice(v.indexOf(k),1):v.push(k);save();style();$('vibe').querySelector(`[data-v=${k}]`).focus()};
$('cold').onclick=e=>{const b=e.target.closest('button');if(!b)return;st.wd.cold=+b.dataset.c;save();style();if(!st.chat.length)log()};
let thumb='';
const shrink=(f,max,q)=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image;i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,i.width*k);c.height=Math.max(1,i.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c)};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u});
$('ph').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=$('am');thumb='';
  try{thumb=(await shrink(f,180)).toDataURL('image/jpeg',.75);m.textContent=L('Foto ist bereit. Gib dem Teil einen Namen und tippe auf „Hinzufügen“.','Photo is ready. Give the piece a name and tap “Add”.');$('an').focus()}
  catch{m.textContent=L('Dieses Foto kann der Browser nicht öffnen.','The browser cannot open this photo.')}};
$('fa').onsubmit=e=>{e.preventDefault();const n=$('an').value.trim(),k=$('ak').value;if(!n){$('am').textContent=L('Gib dem Teil bitte einen Namen.','Please give the piece a name.');$('an').focus();return}
  const id='own'+(Math.max(0,...st.wd.own.map(o=>+o.id.slice(3)))+1);st.wd.own.push({id,n,k,c:$('ac').value,...(thumb?{img:thumb}:{})});thumb='';$('an').value='';save();closet();if(!st.chat.length)log();$('am').textContent=L(`„${n}“ ist jetzt in deinem Schrank.`,`“${n}” is now in your wardrobe.`)};
$('reset').onclick=()=>{st.wd=fresh();thumb='';try{localStorage.removeItem('ootd-wardrobe')}catch{}st.chat=[];closet();style();log();$('am').textContent=L('Dein Schrank ist wieder wie am Anfang.','Your wardrobe is back to the start.')};

// ---------- pages ----------
// every page has its own address; the server sends it, and a click changes it without loading again
const here=()=>{const p=location.pathname.replace(/\/+$/,'')||'/';return ROUTES.find(r=>r[st.l].path==p)||ROUTES[0]};
function route(){const r=here(),home=ROUTES[0][st.l].path;$$('.view').forEach(x=>x.hidden=x.id!=r.view);document.title=r[st.l].title;document.querySelector('meta[name=description]').content=r[st.l].text;$('lang').href=r[st.l=='en'?'de':'en'].path;
  $$('#nav a').forEach(a=>{const p=a.getAttribute('href'),q=r[st.l].path;p==q||q.startsWith(p+'/')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  $('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false');
  const t=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();else scrollTo(0,0)}
addEventListener('popstate',route);
const open=p=>{if(location.pathname!=p||location.hash)history.pushState(null,'',p);route()};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;if(a.id=='lang'||!ROUTES.some(r=>r[st.l].path==a.pathname))return;e.preventDefault();
  if(a.dataset.set){const[t,r,o]=a.dataset.set.split(',');Object.assign(st,{t:+t,r:+r,o});draw();if(!st.chat.length)log()}open(a.getAttribute('href'))});
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));

// ---------- language and events ----------
function start(){const l=st.l;
  const k=$('ak').value;$('ak').innerHTML=Object.entries(KIND).map(([i,v])=>`<option value="${i}">${v[l=='en'?1:0]}</option>`).join('');if(k)$('ak').value=k;
  $$('[data-look]').forEach(e=>e.innerHTML=e.dataset.look.split(',').map(i=>fig(piece(i))).join(''));draw();closet();style();chips();log();price();pack();status()}
const upd=()=>{draw();if(!st.chat.length)log()};
for(const i of ['temp','temp2'])$(i).oninput=e=>{st.t=+e.target.value;upd()};
$$('[data-rain] button').forEach(b=>b.onclick=()=>{st.r=+b.dataset.r;upd()});$$('[data-occ] button').forEach(b=>b.onclick=()=>{st.o=b.dataset.o;upd()});
$('f1').onsubmit=e=>{e.preventDefault();const q=$('q1').value;if(!q.trim())return;$('q1').value='';open(ROUTES[1][st.l].path);ask(q)};
$('f2').onsubmit=e=>{e.preventDefault();const q=$('q2').value;if(busy||!q.trim())return;$('q2').value='';ask(q)};
$$('[data-chips]').forEach(b=>b.onclick=e=>{const c=e.target.closest('button');if(c){open(ROUTES[1][st.l].path);ask(c.textContent)}});
$('log').onclick=e=>{if(e.target.closest('[data-swap]'))ask(L('Das ist nicht mein Stil. Zeig mir bitte etwas anderes.','That is not my style. Please show me something else.'),true)};
for(const[i,k]of[['pd','d'],['pt','t'],['pm','m']])$(i).oninput=e=>{st.pk[k]=+e.target.value;pack()};
$('pr0').onclick=()=>{st.pk.r=0;pack()};$('pr1').onclick=()=>{st.pk.r=1;pack()};
$('pl').onchange=e=>{const k=e.target.dataset.k,i=e.target.id;st.tick=e.target.checked?[...st.tick,k]:st.tick.filter(x=>x!=k);pack();$(i)?.focus()};
const slide=d=>{const g=$('gal');g.scrollBy({left:d*(g.firstElementChild.offsetWidth+30),behavior:'smooth'})};$('gp').onclick=()=>slide(-1);$('gn').onclick=()=>slide(1);
$('pmon').onclick=()=>{st.yr=0;price()};$('pyear').onclick=()=>{st.yr=1;price()};
if($('mg'))$('mg').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#mg button').forEach(x=>x.setAttribute('aria-pressed',x==b));$('mtxt').textContent=b.dataset.fix;$('mbtn').textContent=b.dataset.cta;$('mbtn').setAttribute('href',b.dataset.href);$('mlook').innerHTML=b.dataset.items.split(',').map(piece).filter(Boolean).map(fig).join('')};
load();start();route();
}
