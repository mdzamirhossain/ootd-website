{
const $=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)];
const ROUTES=window.OOTD_ROUTES;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=(d,e)=>st.l=='en'?e:d;

// ---------- clothes: German, English, colour, drawing, role, warmth 0-4 ----------
const C={coat:['Wintermantel','Winter coat','#be8e5b','coat','outer',4],rain:['Regenjacke','Rain jacket','#d9a024','jacket','outer',2],jack:['Leichte Jacke','Light jacket','#78967c','jacket','outer',2],blaz:['Blazer','Blazer','#263854','jacket','outer',2],wool:['Wollpullover','Wool jumper','#822b40','knit','top',4],jump:['Pullover','Jumper','#a894d2','knit','top',3],shirt:['Hemd','Shirt','#bfd3e8','shirt','top',2],tee:['T-Shirt','T-shirt','#f2e7d4','tee','top',1],jeans:['Jeans','Jeans','#587da6','pants','leg',3],chino:['Stoffhose','Trousers','#a68f74','pants','leg',2],shorts:['Shorts','Shorts','#c9b08c','shorts','leg',0],warm:['Warme Stiefel','Warm boots','#5e3c29','boot','shoe',4],boots:['Wasserfeste Stiefel','Waterproof boots','#485f4e','boot','shoe',3],snea:['Sneaker','Trainers','#f5f2ec','shoe','shoe',2],leath:['Lederschuhe','Leather shoes','#4c2b26','shoe','shoe',2],bag:['Rucksack','Backpack','#b5653d','bag','extra',2],sun:['Sonnenbrille','Sunglasses','#3a2820','glass','extra',0]};
const KIND={coat:['Mantel','Coat','outer',4],jacket:['Jacke','Jacket','outer',2],knit:['Pullover','Jumper','top',3],shirt:['Hemd oder Bluse','Shirt or blouse','top',2],tee:['T-Shirt oder Top','T-shirt or top','top',1],dress:['Kleid','Dress','top',1],pants:['Hose','Trousers','leg',2],shorts:['Kurze Hose','Shorts','leg',0],skirt:['Rock','Skirt','leg',1],shoe:['Schuhe','Shoes','shoe',2],boot:['Stiefel','Boots','shoe',3],scarf:['Schal','Scarf','extra',4],bag:['Tasche','Bag','extra',2],glass:['Brille','Glasses','extra',0]};
// dynamic fabric shading from any #rrggbb colour, with unique gradient ids per SVG instance
let _gid=0;
const _rgb=h=>{const m=/^#([0-9a-f]{6})$/i.exec(String(h||''));if(!m)return[138,132,153];const n=parseInt(m[1],16);return[n>>16&255,n>>8&255,n&255]};
const _mix=(a,b,t)=>{const x=_rgb(a),y=_rgb(b);return'#'+[0,1,2].map(i=>Math.round(x[i]+(y[i]-x[i])*t).toString(16).padStart(2,'0')).join('')};
const _pal=(c,g)=>{const[r,gr,bl]=_rgb(c),lum=(.299*r+.587*gr+.114*bl)/255,base=_mix(c,c,0);
  const hi=_mix(base,'#fffaf2',lum<.2?.28:lum>.86?.45:.24),li=_mix(base,'#fffaf2',lum<.2?.16:.11);
  const sh=_mix(base,'#1c1628',lum>.85?.13:lum<.2?.22:.24),dp=_mix(base,'#140f1e',lum>.85?.28:lum<.2?.35:.44);
  const ln=_mix(base,'#1a1524',lum>.82?.44:lum<.2?.25:.54),st=lum>.55?`rgba(26,21,36,.32)`:`rgba(255,250,242,.34)`;
  const defs=`<defs><linearGradient id="${g}m" x1="12%" y1="6%" x2="88%" y2="94%"><stop offset="0%" stop-color="${hi}"/><stop offset="48%" stop-color="${base}"/><stop offset="100%" stop-color="${sh}"/></linearGradient><linearGradient id="${g}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${dp}"/><stop offset="100%" stop-color="${sh}"/></linearGradient><radialGradient id="${g}s" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#1c1430" stop-opacity=".2"/><stop offset="100%" stop-color="#1c1430" stop-opacity="0"/></radialGradient></defs>`;
  return{g,base,hi,li,sh,dp,ln,st,lum,defs}};
const _drop=d=>`<path d="${d}" fill="#1c1430" opacity=".09" transform="translate(1.8 2.8)"/>`;
const _btn=(x,y,r=1.8,f='#3a261c')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="rgba(255,250,242,.25)" stroke-width=".5"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.28}" fill="#fffaf2" opacity=".55"/>`;
const _tick=(x,y,w,n,dx,dy,col,op=.28)=>Array.from({length:n},(_,i)=>`<line x1="${(x+i*dx).toFixed(1)}" y1="${(y+i*dy).toFixed(1)}" x2="${(x+i*dx).toFixed(1)}" y2="${(y+i*dy+w).toFixed(1)}" stroke="${col}" stroke-width=".9" opacity="${op}"/>`).join('');
const S={
coat:p=>{const d='M38 11C42 9 58 9 62 11L75 16C79 18 81 21 83 26L92 67C92.4 69 90.5 70.5 88 70.2L81 69.2C79 69 78 67.5 77.6 65.5L73 41L76 89C76 91 74 92 71 92L29 92C26 92 24 91 24 89L27 41L22.4 65.5C22 67.5 21 69 19 69.2L12 70.2C9.5 70.5 7.6 69 8 67L17 26C19 21 21 18 25 16Z';
  const bf=p.lum<.25?'#1f1c24':'#3d281d';
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M39 11C44 13.5 56 13.5 61 11L50 38Z" fill="url(#${p.g}i)"/>`
  +`<path d="M38 11C44 15.5 56 15.5 62 11C58 17.5 42 17.5 38 11Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".8"/>`
  +`<path d="M39 11L30 18L34 25L30.5 27.5L46 43L49.5 37.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.1" stroke-linejoin="round"/>`
  +`<path d="M61 11L70 18L66 25L69.5 27.5L54 43L50.5 37.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.1" stroke-linejoin="round"/>`
  +`<path d="M31 28L46 44.5M69 28L54 44.5" stroke="${p.dp}" stroke-width="1.4" opacity=".2"/>`
  +`<path d="M53.5 40.5V91.5" stroke="${p.ln}" stroke-width="1"/><path d="M55 41V91.5" stroke="${p.dp}" stroke-width="1.5" opacity=".16"/>`
  +`<path d="M26 17C29 25 29 34 27 41M74 17C71 25 71 34 73 41" fill="none" stroke="${p.ln}" stroke-width="1" opacity=".55"/>`
  +`<path d="M31 48C30 62 29 76 28 88M69 48C70 62 71 76 72 88M19 42C17 50 15 58 14 66M81 42C83 50 85 58 86 66" fill="none" stroke="${p.dp}" stroke-width="1.3" opacity=".14" stroke-linecap="round"/>`
  +`<path d="M36 48C35.5 63 35 76 34.5 87M23 30C20 40 18 51 16 61" fill="none" stroke="${p.hi}" stroke-width="1.4" opacity=".28" stroke-linecap="round"/>`
  +`<path d="M29.5 63L41 65.5L40.3 68.5L28.8 66Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9" opacity=".9"/>`
  +`<path d="M70.5 63L59 65.5L59.7 68.5L71.2 66Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9" opacity=".9"/>`
  +`<path d="M11 63L19.5 64.2M89 63L80.5 64.2" stroke="${p.ln}" stroke-width=".9" opacity=".45"/>`
  +[48,59,70].map(y=>_btn(44,y,1.9,bf)+_btn(57.5,y,1.9,bf)).join('')
  +`<path d="M26 89.2H74" stroke="${p.st}" stroke-width=".85" stroke-dasharray="1.8 1.6"/>`},

blaz:p=>{const d='M38 14C42 12 58 12 62 14L76 19C80 20 82 23 83 28L91 70C91.3 72 89.5 73.2 87 73L80 72C78 71.8 77 70.5 76.6 68.5L72 42C71 50 70 57 71.8 64L74 82C74 84 72 86 69 86L54 86C51.8 86 50.5 84.5 50 82.2C49.5 84.5 48.2 86 46 86L31 86C28 86 26 84 26 82L28.2 64C30 57 29 50 28 42L23.4 68.5C23 70.5 22 71.8 20 72L13 73C10.5 73.2 8.7 72 9 70L17 28C18 23 20 20 24 19Z';
  const bf='#4e3022';
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M39 14C44 16.5 56 16.5 61 14L50 51Z" fill="url(#${p.g}i)"/>`
  +`<path d="M38 14C44 18 56 18 62 14C58 20 42 20 38 14Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".8"/>`
  +`<path d="M39 14L32.5 21L36 28L33 30L48 51.5L50 49.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.1" stroke-linejoin="round"/>`
  +`<path d="M61 14L67.5 21L64 28L67 30L52 51.5L50 49.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.1" stroke-linejoin="round"/>`
  +`<path d="M50 50.5V82.2" stroke="${p.ln}" stroke-width="1"/>`
  +`<path d="M26.5 20C29 28 29 36 28 42M73.5 20C71 28 71 36 72 42" fill="none" stroke="${p.ln}" stroke-width="1" opacity=".55"/>`
  +`<path d="M38 43C36 53 36.5 60 39 66M62 43C64 53 63.5 60 61 66" fill="none" stroke="${p.dp}" stroke-width="1.1" opacity=".28"/>`
  +`<path d="M22 31C19 41 17 52 15 62M35 32L32 48" fill="none" stroke="${p.hi}" stroke-width="1.3" opacity=".26" stroke-linecap="round"/>`
  +`<path d="M57.5 39L66.5 37.8L66.8 40L57.8 41.2Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".8"/>`
  +`<path d="M31.5 65H43V69.5C43 70.5 42 71 40.8 71H33.5C32.2 71 31.5 70.3 31.5 69.2Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9"/>`
  +`<path d="M57 65H68.5V69.2C68.5 70.3 67.8 71 66.5 71H59.2C58 71 57 70.5 57 69.5Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9"/>`
  +_btn(50,56,2,bf)+_btn(50,67,2,bf)+_btn(13,66,1,bf)+_btn(13.8,69.2,1,bf)+_btn(87,66,1,bf)+_btn(86.2,69.2,1,bf)},

rain:p=>{const hood='M33 21C31 11 39 6 50 6C61 6 69 11 67 21Z';
  const d='M34 20L22 24C18 26 16 29 15 34L7.5 70C7.1 72 9 74 11.2 73.7L18 72.8C20 72.5 21 71 21.4 69L26 44L25 87C25 89 27 91 30 91L70 91C73 91 75 89 75 87L74 44L78.6 69C79 71 80 72.5 82 72.8L88.8 73.7C91 74 92.9 72 92.5 70L85 34C84 29 82 26 78 24L66 20C60 24 40 24 34 20Z';
  const snap=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#d8d4cc" stroke="#4a4640" stroke-width=".6"/>`;
  return p.defs+_drop(hood)+_drop(d)+`<path d="${hood}" fill="${p.sh}" stroke="${p.ln}" stroke-width="1.2"/>`
  +`<path d="M37 21C36 13.5 42 10 50 10C58 10 64 13.5 63 21Z" fill="url(#${p.g}i)"/>`
  +`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M26 30C22 41 19 53 16 64M33 34C32 48 31 64 31 82" fill="none" stroke="${p.hi}" stroke-width="3.2" opacity=".24" stroke-linecap="round"/>`
  +`<path d="M35 20C42 24.5 58 24.5 65 20L63 27.5C56 30.5 44 30.5 37 27.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.1"/>`
  +`<path d="M43 26.5C42.5 31 42 35 42.2 38M57 26.5C57.5 31 58 35 57.8 38" fill="none" stroke="#f5f1e8" stroke-width="1.3" stroke-linecap="round"/>`
  +`<rect x="41.2" y="37" width="2" height="2.4" rx=".8" fill="#3a3632"/><rect x="56.8" y="37" width="2" height="2.4" rx=".8" fill="#3a3632"/>`
  +`<rect x="47.4" y="28.5" width="5.2" height="62" fill="${p.li}" stroke="${p.ln}" stroke-width=".9"/>`
  +`<path d="M35 22C31 30 28 38 26 44M65 22C69 30 72 38 74 44" fill="none" stroke="${p.ln}" stroke-width="1" opacity=".5"/>`
  +`<path d="M29 61L42 63.5V74.5C42 75.5 41 76 40 76H30.5C29.5 76 29 75.2 29 74Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9" opacity=".88"/>`
  +`<path d="M28.5 61L42.5 63.5L42 67.5L28 65Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".9"/>`
  +`<path d="M71 61L58 63.5V74.5C58 75.5 59 76 60 76H69.5C70.5 76 71 75.2 71 74Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9" opacity=".88"/>`
  +`<path d="M71.5 61L57.5 63.5L58 67.5L72 65Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".9"/>`
  +snap(35,64.8)+snap(65,64.8)+[34,46,58,70,82].map(y=>snap(50,y)).join('')
  +`<path d="M10 66L19.5 67.2M90 66L80.5 67.2M27 87.5H73" stroke="${p.st}" stroke-width=".9" stroke-dasharray="2 1.6"/>`},

jacket:p=>{const d='M37 16C42 14 58 14 63 16L76 21C80 22 82 25 83 30L91 70C91.3 72 89.5 73.2 87 73L80 72C78 71.8 77 70.5 76.6 68.5L72 44V81C72 83.2 70 85 67 85H33C30 85 28 83.2 28 81V44L23.4 68.5C23 70.5 22 71.8 20 72L13 73C10.5 73.2 8.7 72 9 70L17 30C18 25 20 22 24 21Z';
  const bf=p.lum<.25?'#222026':_mix(p.dp,'#2e241c',.5);
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M38 16C44 19.5 56 19.5 62 16L50 25Z" fill="url(#${p.g}i)"/>`
  +`<path d="M37 16L31 24L43 27.5L49 23.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.1" stroke-linejoin="round"/>`
  +`<path d="M63 16L69 24L57 27.5L51 23.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.1" stroke-linejoin="round"/>`
  +`<path d="M29 31.5H71M26.5 21C29 29 29 37 28 44M73.5 21C71 29 71 37 72 44" fill="none" stroke="${p.ln}" stroke-width=".95" opacity=".48"/>`
  +`<line x1="50" y1="24" x2="50" y2="84.5" stroke="#423f48" stroke-width="2"/>`
  +`<line x1="50" y1="24.5" x2="50" y2="84" stroke="#e4e2e8" stroke-width="1.1" stroke-dasharray="1.3 1.3"/>`
  +`<rect x="48.8" y="25.5" width="2.4" height="4.2" rx=".9" fill="#c9c6cf" stroke="#3c3942" stroke-width=".55"/>`
  +`<rect x="32.5" y="36" width="11.5" height="12.5" rx="1.6" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9" opacity=".82"/>`
  +`<path d="M32 36H44.5L44 40.5L38.2 42.2L32.5 40.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".9"/>`
  +`<rect x="56" y="36" width="11.5" height="12.5" rx="1.6" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9" opacity=".82"/>`
  +`<path d="M55.5 36H68L67.5 40.5L61.8 42.2L56 40.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".9"/>`
  +_btn(38.2,39.5,1.1,bf)+_btn(61.8,39.5,1.1,bf)
  +`<path d="M32 61L37 71M68 61L63 71" stroke="${p.ln}" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>`
  +`<path d="M28.5 79H71.5M10.5 66L20.5 67.3M89.5 66L79.5 67.3" stroke="${p.ln}" stroke-width="1" opacity=".55"/>`
  +`<path d="M22 33C19 43 17 53 15 62M78 44C80 51 82 57 83 62" fill="none" stroke="${p.hi}" stroke-width="1.3" opacity=".24" stroke-linecap="round"/>`
  +`<path d="M29 50C32 52 34 54 35 56M71 50C68 52 66 54 65 56" fill="none" stroke="${p.dp}" stroke-width="1.2" opacity=".18" stroke-linecap="round"/>`
  +`<path d="M29 82H71" stroke="${p.st}" stroke-width=".85" stroke-dasharray="1.8 1.6"/>`},

wool:p=>{const d='M36 15C42 13 58 13 64 15L77 20C81 22 84 25 85 31L92 69C92.3 71 90.2 73 88 72.8L80 71.8C78 71.5 77 70 76.6 68L73 45V82C73 84.2 71 86 68 86H32C29 86 27 84.2 27 82V45L23.4 68C23 70 22 71.5 20 71.8L12 72.8C9.8 73 7.7 71 8 69L15 31C16 25 19 22 23 20Z';
  const cable=x=>`<path d="M${x} 29Q${x-2.8} 34 ${x} 39T${x} 49T${x} 59T${x} 69T${x} 77" fill="none" stroke="${p.dp}" stroke-width="2" opacity=".28"/>`
    +`<path d="M${x+1} 29Q${x+3.8} 34 ${x+1} 39T${x+1} 49T${x+1} 59T${x+1} 69T${x+1} 77" fill="none" stroke="${p.hi}" stroke-width="1.5" opacity=".32"/>`;
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M35 16C42 12 58 12 65 16C65.5 21.5 59 26.5 50 26.5C41 26.5 34.5 21.5 35 16Z" fill="${p.sh}" stroke="${p.ln}" stroke-width="1.2"/>`
  +`<path d="M39 16.5C44 13.8 56 13.8 61 16.5C58 20.8 42 20.8 39 16.5Z" fill="url(#${p.g}i)"/>`
  +_tick(39,19.5,5,9,2.75,0,p.dp,.32)
  +`<path d="M35 17C31 27 29 36 27 45M65 17C69 27 71 36 73 45" fill="none" stroke="${p.ln}" stroke-width="1.05" opacity=".5"/>`
  +cable(38.5)+cable(50)+cable(61.5)
  +[32.5,44.5,55.5,67.5].map(x=>`<line x1="${x}" y1="30" x2="${x}" y2="77" stroke="${p.dp}" stroke-width="1" stroke-dasharray="2.2 1.8" opacity=".2"/>`).join('')
  +`<path d="M27.5 78.5H72.5V82C72.5 84 70.8 85.5 68 85.5H32C29.2 85.5 27.5 84 27.5 82Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9"/>`
  +_tick(30,79,6,15,2.85,0,p.dp,.3)
  +`<path d="M9.5 65.5L21.5 67L20.5 71.5L11 72.5Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9"/>`
  +`<path d="M90.5 65.5L78.5 67L79.5 71.5L89 72.5Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9"/>`
  +_tick(12,66.2,5,4,2.4,.28,p.dp,.3)+_tick(81,67,5,4,2.4,-.28,p.dp,.3)
  +`<path d="M21 31C18 42 15 53 13.5 62" fill="none" stroke="${p.hi}" stroke-width="1.6" opacity=".25" stroke-linecap="round"/>`},

knit:p=>{const d='M38 15C43 13 57 13 62 15L75 20C79 22 82 25 83 30L91 69C91.3 71 89.5 73 87 72.8L80 71.8C78 71.5 77 70 76.6 68L72 44L71 82C71 84.2 69 86 66 86H34C31 86 29 84.2 29 82L28 44L23.4 68C23 70 22 71.5 20 71.8L13 72.8C10.5 73 8.7 71 9 69L17 30C18 25 21 22 25 20Z';
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M38 15C43 13.5 57 13.5 62 15C58 22.5 42 22.5 38 15Z" fill="url(#${p.g}i)"/>`
  +`<path d="M36.5 15.5C41.5 25 58.5 25 63.5 15.5" fill="none" stroke="${p.sh}" stroke-width="4.2" stroke-linecap="round"/>`
  +`<path d="M36.5 15.5C41.5 25 58.5 25 63.5 15.5" fill="none" stroke="${p.ln}" stroke-width="1" stroke-dasharray="1.8 1.6" opacity=".55"/>`
  +`<path d="M26 20.5C29 29 29 37 28 44M74 20.5C71 29 71 37 72 44" fill="none" stroke="${p.ln}" stroke-width=".95" opacity=".45"/>`
  +[34,42,50,58,66,73].map(y=>`<line x1="31" y1="${y}" x2="69" y2="${y}" stroke="${p.dp}" stroke-width=".85" stroke-dasharray="1.6 2.8" opacity=".15"/>`).join('')
  +`<path d="M30 46C33 50 37 52 40 53M70 46C67 50 63 52 60 53M19 52C17 56 16 60 15 63M81 52C83 56 84 60 85 63" fill="none" stroke="${p.dp}" stroke-width="1.3" opacity=".18" stroke-linecap="round"/>`
  +`<path d="M22 31C19 42 17 52 15 62M36 30C35 45 35 60 36 74" fill="none" stroke="${p.hi}" stroke-width="1.8" opacity=".28" stroke-linecap="round"/>`
  +`<path d="M29.4 79.5H70.6V82C70.6 84 68.8 85.5 66 85.5H34C31.2 85.5 29.4 84 29.4 82Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9"/>`
  +_tick(31.8,80,5,14,2.8,0,p.dp,.26)
  +`<path d="M10.2 66.2L21 67.5L20 71.5L11.5 72.4Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9"/>`
  +`<path d="M89.8 66.2L79 67.5L80 71.5L88.5 72.4Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".9"/>`},

shirt:p=>{const d='M38 15C43 13 57 13 62 15L76 20C80 21 82 24 83 29L91 70C91.3 72 89.5 73 87 72.8L81 72C79 71.8 78 70.5 77.6 68.5L72 43L71 82C71 85 68 87 64 87C58 87 54 88.2 50 88.2C46 88.2 42 87 36 87C32 87 29 85 29 82L28 43L22.4 68.5C22 70.5 21 71.8 19 72L13 72.8C10.5 73 8.7 72 9 70L17 29C18 24 20 21 24 20Z';
  const pb=p.lum>.75?'#d8d2c6':'#f7f4ee';
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M39 15C44 18.5 56 18.5 61 15L58.5 20C54 22.2 46 22.2 41.5 20Z" fill="url(#${p.g}i)"/>`
  +`<path d="M39 15L34 25.5L47.5 24.5L49 20.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.05" stroke-linejoin="round"/>`
  +`<path d="M61 15L66 25.5L52.5 24.5L51 20.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.05" stroke-linejoin="round"/>`
  +`<path d="M34.5 26.5L47.5 25.5M65.5 26.5L52.5 25.5" stroke="${p.dp}" stroke-width="1.2" opacity=".18"/>`
  +`<rect x="48" y="21.5" width="4" height="66.2" fill="${p.li}" stroke="${p.ln}" stroke-width=".75" opacity=".9"/>`
  +`<path d="M52.8 22V87.5" stroke="${p.dp}" stroke-width="1.1" opacity=".14"/>`
  +[23.5,34,44.5,55,65.5,76].map(y=>_btn(50,y,1.3,pb)).join('')
  +`<path d="M26 20.5C29 28 29 36 28 43M74 20.5C71 28 71 36 72 43M27 25.5H36M64 25.5H73" fill="none" stroke="${p.ln}" stroke-width=".9" opacity=".42"/>`
  +`<path d="M56 35.5H66V44.5L61 47.5L56 44.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".85" opacity=".88"/>`
  +`<line x1="56.5" y1="38" x2="65.5" y2="38" stroke="${p.st}" stroke-width=".8"/>`
  +`<path d="M30 47C34 50 37 53 39 56M70 48C66 51 63 53 61 55M36 68C35 74 35 79 35.5 84M64 68C65 74 65 79 64.5 84" fill="none" stroke="${p.dp}" stroke-width="1.1" opacity=".15" stroke-linecap="round"/>`
  +`<path d="M10.2 66L20.5 67.2M89.8 66L79.5 67.2" stroke="${p.ln}" stroke-width=".95" opacity=".5"/>`
  +_btn(13.5,69.5,.9,pb)+_btn(86.5,69.5,.9,pb)+_btn(36.2,23.8,.7,pb)+_btn(63.8,23.8,.7,pb)},

tee:p=>{const d='M38 17C43 15 57 15 62 17L76 22C80 23.5 83 26.5 85 31L92.5 46.5C93.2 48.2 92.2 50.2 90.2 51L79.5 55C77.5 55.6 76 54.5 75.2 52.8L72 46.5V82C72 84.2 70 85.5 67 85.5H33C30 85.5 28 84.2 28 82V46.5L24.8 52.8C24 54.5 22.5 55.6 20.5 55L9.8 51C7.8 50.2 6.8 48.2 7.5 46.5L15 31C17 26.5 20 23.5 24 22Z';
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M38 17C43 15.2 57 15.2 62 17C58 24.5 42 24.5 38 17Z" fill="url(#${p.g}i)"/>`
  +`<rect x="47.2" y="16.5" width="5.6" height="2.6" rx=".7" fill="${p.hi}" opacity=".55"/>`
  +`<path d="M36.8 17.5C41.8 27 58.2 27 63.2 17.5" fill="none" stroke="${p.sh}" stroke-width="3.6" stroke-linecap="round"/>`
  +`<path d="M36.8 17.5C41.8 27 58.2 27 63.2 17.5" fill="none" stroke="${p.ln}" stroke-width="1"/>`
  +`<path d="M35.5 19C41 29.5 59 29.5 64.5 19" fill="none" stroke="${p.st}" stroke-width=".8" stroke-dasharray="1.5 1.5"/>`
  +`<path d="M25.5 22.5C28.5 30 29 38.5 28 46.5M74.5 22.5C71.5 30 71 38.5 72 46.5" fill="none" stroke="${p.ln}" stroke-width=".95" opacity=".45"/>`
  +`<path d="M29.5 48C33 52 37 55 41 56M70.5 48C67 52 63 55 59 56M35 66C34 72 34 77 35 81M64 67C65 73 65 77 64 81" fill="none" stroke="${p.dp}" stroke-width="1.25" opacity=".16" stroke-linecap="round"/>`
  +`<path d="M19 31L14 44M40 35C39 49 39 63 40 76" fill="none" stroke="${p.hi}" stroke-width="2" opacity=".32" stroke-linecap="round"/>`
  +`<path d="M9.5 47.5L22 52.2M90.5 47.5L78 52.2M29.5 81.8H70.5" stroke="${p.st}" stroke-width=".9" stroke-dasharray="1.8 1.5"/>`},

jeans:p=>{const d='M30 9C40 8 60 8 70 9L72 16C74 28 76 55 77 89C77 91 75 92 73 92H58C56 92 55 91 54.8 89L50.8 40C50.5 38.5 49.5 38.5 49.2 40L45.2 89C45 91 44 92 42 92H27C25 92 23 91 23 89C24 55 26 28 28 16Z';
  const tc=p.lum>.72?p.st:'#dca962';
  const wdef=`<defs><radialGradient id="${p.g}w" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${p.hi}" stop-opacity=".42"/><stop offset="100%" stop-color="${p.hi}" stop-opacity="0"/></radialGradient></defs>`;
  return p.defs+wdef+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<ellipse cx="37" cy="43" rx="8" ry="18" fill="url(#${p.g}w)"/><ellipse cx="63" cy="43" rx="8" ry="18" fill="url(#${p.g}w)"/>`
  +`<ellipse cx="35" cy="68" rx="6" ry="9" fill="url(#${p.g}w)" opacity=".6"/><ellipse cx="65" cy="68" rx="6" ry="9" fill="url(#${p.g}w)" opacity=".6"/>`
  +`<path d="M29.2 15C40 14.2 60 14.2 70.8 15" fill="none" stroke="${p.ln}" stroke-width="1.1"/>`
  +`<path d="M29.5 13.4C40 12.6 60 12.6 70.5 13.4" fill="none" stroke="${tc}" stroke-width=".85" stroke-dasharray="1.8 1.5"/>`
  +[31.5,41,50,59,68.5].map(x=>`<rect x="${x-1}" y="8.8" width="2" height="6.2" rx=".5" fill="${p.sh}" stroke="${p.ln}" stroke-width=".55"/>`).join('')
  +_btn(50,11.9,1.8,'#c48e4c')
  +`<path d="M28.2 23.5C34.5 23.2 38.8 20 39.8 15M71.8 23.5C65.5 23.2 61.2 20 60.2 15" fill="none" stroke="${tc}" stroke-width="1.05" stroke-dasharray="2 1.3"/>`
  +`<path d="M31 19.5C34.2 19.3 36.2 17.5 36.8 15.2" fill="none" stroke="${tc}" stroke-width=".85"/>`
  +`<path d="M50 15V28.5C50 32.2 47.6 33.5 45.2 33.5" fill="none" stroke="${tc}" stroke-width=".95" stroke-dasharray="2 1.3"/>`
  +`<line x1="50" y1="15" x2="50" y2="39" stroke="${p.ln}" stroke-width=".95"/>`
  +[[29,23.2],[39.5,16],[71,23.2],[60.5,16]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="#c9854c"/>`).join('')
  +`<path d="M39 27C43 26.5 46 27 48 28.5M39 30.5C42.5 30 45 30.5 47 31.8M61 27C57 26.5 54 27 52 28.5M61 30.5C57.5 30 55 30.5 53 31.8" fill="none" stroke="${p.dp}" stroke-width=".9" opacity=".24" stroke-linecap="round"/>`
  +`<path d="M29.5 64C33 63 36 63.5 39 65M70.5 64C67 63 64 63.5 61 65" fill="none" stroke="${p.dp}" stroke-width=".9" opacity=".2" stroke-linecap="round"/>`
  +`<path d="M25.2 88.8H43.5M56.5 88.8H74.8" stroke="${tc}" stroke-width="1" stroke-dasharray="2 1.4"/>`
  +`<path d="M49 41L45.2 87M51 41L54.8 87" stroke="${tc}" stroke-width=".75" stroke-dasharray="2 1.8" opacity=".65"/>`},

pants:p=>{const d='M31 9C41 8 59 8 69 9L71 15C74 28 75 56 76 89C76 91 74 92 72 92H57.5C55.5 92 54.5 91 54.3 89L50.8 40C50.5 38.5 49.5 38.5 49.2 40L45.7 89C45.5 91 44.5 92 42.5 92H28C26 92 24 91 24 89C25 56 26 28 29 15Z';
  const bf='#423026';
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M29.8 14.8C40 14 60 14 70.2 14.8" fill="none" stroke="${p.ln}" stroke-width="1.05"/>`
  +`<rect x="46.5" y="9.4" width="7.2" height="4.8" rx="1.2" fill="${p.li}" stroke="${p.ln}" stroke-width=".7"/>`
  +_btn(51.4,11.8,1.3,bf)
  +[32.5,41.5,58.5,67.5].map(x=>`<rect x="${x-.8}" y="9" width="1.6" height="5.6" rx=".4" fill="${p.sh}" opacity=".85"/>`).join('')
  +`<path d="M50 14.8V39M50 15V29.5C50 32 48.2 33 46.5 33" fill="none" stroke="${p.ln}" stroke-width=".9" opacity=".6"/>`
  +`<path d="M30 16L33.5 29M70 16L66.5 29" stroke="${p.ln}" stroke-width="1.05" opacity=".55"/>`
  +`<path d="M39 15L38.5 24M43 15L42.5 21M61 15L61.5 24M57 15L57.5 21" stroke="${p.dp}" stroke-width="1.1" opacity=".32" stroke-linecap="round"/>`
  +`<path d="M38.5 24L34.2 90M61.5 24L65.8 90" stroke="${p.dp}" stroke-width="1.2" opacity=".28"/>`
  +`<path d="M39.8 24L35.5 90M60.2 24L64.5 90" stroke="${p.hi}" stroke-width="1.4" opacity=".4"/>`
  +`<path d="M25.5 88.2H44.2M55.8 88.2H74.5" stroke="${p.st}" stroke-width=".9" stroke-dasharray="1.8 1.6"/>`},

shorts:p=>{const d='M29 22C40 21 60 21 71 22L73 29C76 42 79 58 81 74C81 76.2 79.2 78 77 78H58C56 78 55 77 54.4 75L50.8 54C50.5 52.5 49.5 52.5 49.2 54L45.6 75C45 77 44 78 42 78H23C20.8 78 19 76.2 19 74C21 58 24 42 27 29Z';
  const bf='#4e3a2c';
  return p.defs+_drop(d)+`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M27.8 28.2C40 27.4 60 27.4 72.2 28.2" fill="none" stroke="${p.ln}" stroke-width="1.05"/>`
  +[31.5,41,59,68.5].map(x=>`<rect x="${x-.9}" y="22.1" width="1.8" height="5.8" rx=".4" fill="${p.sh}" opacity=".85"/>`).join('')
  +_btn(50,25.1,1.6,bf)
  +`<path d="M50 28.2V53M50 28.5V41C50 43.8 48 45 46 45" fill="none" stroke="${p.ln}" stroke-width=".95" opacity=".55"/>`
  +`<path d="M28 29.5L32.5 42M72 29.5L67.5 42" stroke="${p.ln}" stroke-width="1.05" opacity=".55"/>`
  +`<path d="M39 28.5L38 38M61 28.5L62 38" stroke="${p.dp}" stroke-width="1.1" opacity=".28" stroke-linecap="round"/>`
  +`<path d="M37.5 40L34 70M62.5 40L66 70" stroke="${p.hi}" stroke-width="1.3" opacity=".32"/>`
  +`<path d="M19.8 71.8H46L45.5 75.5C45 77 44 77.6 42 77.6H23C21 77.6 19.6 76.2 19.6 74Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".95"/>`
  +`<path d="M54 71.8H80.2L80.4 74C80.4 76.2 79 77.6 77 77.6H58C56 77.6 55 77 54.5 75.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".95"/>`},

dress:p=>{const d='M38 11C42 10 58 10 62 11L73 16C77 18 80 23 81 29.5L72.5 32L69.5 26C68.5 32 67 37.5 65.5 42.5C73 57 79 74 82 88.5C70 92.2 30 92.2 18 88.5C21 74 27 57 34.5 42.5C33 37.5 31.5 32 30.5 26L27.5 32L19 29.5C20 23 23 18 27 16Z';
  return p.defs+_drop(d)+`<path d="M22 89C34 94 66 94 78 89Z" fill="${p.dp}" opacity=".4"/>`
  +`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M39.5 11C44 13.5 56 13.5 60.5 11L50 28.5Z" fill="url(#${p.g}i)"/>`
  +`<path d="M39.5 11L57.5 41.5M60.5 11L49 29.5" fill="none" stroke="${p.ln}" stroke-width="1" opacity=".6"/>`
  +`<path d="M39 44L29 89M47 44L44 90.5M55 44L59 90.5M62 44L72 88.5" stroke="${p.dp}" stroke-width="1.6" opacity=".18" stroke-linecap="round"/>`
  +`<path d="M41.5 44L33 89M50 44L49 90.5M58 44L63 90" stroke="${p.hi}" stroke-width="1.8" opacity=".28" stroke-linecap="round"/>`
  +`<path d="M34 40.5C44 41.5 56 41.5 66 40.5L65.5 44.5C56 45.5 44 45.5 34.5 44.5Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".95"/>`
  +`<path d="M56 44C54 50 52 55 50 58L53.5 59C55.5 55 57.5 50 58.5 44.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".85"/>`
  +`<path d="M59 44C61 49 62.5 53 64 56L61 57C59.5 54 58.2 50 57.2 44.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width=".85"/>`
  +`<circle cx="57.5" cy="43" r="2.2" fill="${p.sh}" stroke="${p.ln}" stroke-width=".85"/>`},

skirt:p=>{const d='M34 16C42 15 58 15 66 16L67 22.5C74 42 80 65 84 84C70 88.5 30 88.5 16 84C20 65 26 42 33 22.5Z';
  const pls=[0,1,2,3,4,5].map(i=>{const x1=33.5+i*5.5,x2=17+i*11,x3=x1+2.8,x4=x2+5.5;
    return`<polygon points="${x1},22.5 ${x3},22.5 ${x4},85 ${x2},84.5" fill="${i%2?p.hi:p.dp}" opacity="${i%2?.2:.18}"/><line x1="${x1}" y1="22.5" x2="${x2}" y2="84.5" stroke="${p.ln}" stroke-width=".9" opacity=".45"/>`}).join('');
  return p.defs+_drop(d)+`<path d="M20 84.5C34 90 66 90 80 84.5Z" fill="${p.dp}" opacity=".35"/>`
  +`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`+pls
  +`<path d="M34 16C42 15.2 58 15.2 66 16L67 22.5C58 23.2 42 23.2 33 22.5Z" fill="${p.sh}" stroke="${p.ln}" stroke-width="1"/>`
  +_btn(63,19.2,1,p.dp)},

snea:p=>{const up='M15 41C18 39 20 40 23 43C27 47 35 48 41 42C43 39 45 36 47 36C49 36 53 40 56 44C61 49 69 53 77 55C85 57 90 61 91 67C91 69 90 71 88 71H14C11 71 9 68 9 63C9 54 11 45 15 41Z';
  const suede=_mix(p.base,'#9c8d7a',p.lum>.75?.28:.22),heel=p.base.toLowerCase()==='#f5f2ec'?'#6f8c74':p.sh;
  const sole=p.base.toLowerCase()==='#f5f2ec'?'#b88852':_mix(p.dp,'#3a322c',.5);
  return p.defs+`<ellipse cx="50" cy="81.5" rx="43" ry="4.5" fill="url(#${p.g}s)"/>`
  +`<path d="M41.5 41C44 33 48 31 51.5 33C54.5 35 55.5 39 54 43.5Z" fill="${p.li}" stroke="${p.ln}" stroke-width="1.15"/>`
  +`<path d="${up}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M15 41C19 46.5 31 48.5 41 42C36.5 49.5 23.5 50.5 14 45.5Z" fill="${_mix(p.base,'#6e6760',p.lum>.7?.28:.45)}" stroke="${p.ln}" stroke-width=".85"/>`
  +`<path d="M13 43.5C11 49 10 55 10 61L20.5 60C21.5 54 20.5 49 18 44.5Z" fill="${heel}" stroke="${p.ln}" stroke-width=".95"/>`
  +`<path d="M73 54.2C84 56.2 90 61 91 67C91 69 90 71 88 71H70C69 65 70 59 73 54.2Z" fill="${suede}" stroke="${p.ln}" stroke-width=".95"/>`
  +`<path d="M25 68C35 61 47 54 59.5 51.5L62.5 54.8C50.5 57.5 39 63.5 29 70.5Z" fill="${suede}" stroke="${p.ln}" stroke-width=".8" opacity=".9"/>`
  +`<path d="M44 40C49 46 57 52 67 56" fill="none" stroke="${p.ln}" stroke-width="4.2" opacity=".1" stroke-linecap="round"/>`
  +[[48,40.5,52,38.5],[51.5,44,55.8,42],[55.5,47.5,59.8,45.5],[59.8,51,64,49]].map(([x1,y1,x2,y2])=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${p.ln}" stroke-width="3" stroke-linecap="round" opacity=".35"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fbfaf7" stroke-width="1.9" stroke-linecap="round"/>`).join('')
  +`<circle cx="52" cy="61.5" r=".75" fill="${p.ln}" opacity=".4"/><circle cx="56" cy="60.5" r=".75" fill="${p.ln}" opacity=".4"/><circle cx="60" cy="59.5" r=".75" fill="${p.ln}" opacity=".4"/>`
  +`<path d="M10 70H90.5C92 70 92 76.2 89 77H12C9 77 8.8 71 10 70Z" fill="#f7f5f0" stroke="${p.ln}" stroke-width="1.2"/>`
  +`<line x1="13" y1="73.2" x2="87.5" y2="73.2" stroke="#8a847c" stroke-width=".75" stroke-dasharray="2.2 1.8" opacity=".55"/>`
  +`<path d="M11 76.8H89.5C90 78.6 88.5 79.8 86 79.8H14C11.5 79.8 10.5 78.6 11 76.8Z" fill="${sole}" stroke="#3a2c22" stroke-width=".85"/>`},

shoe:p=>{const up='M15 44C18 42 20 44 23 47C28 51 36 51 42 46C44 43 46 41 48 41C51 41 56 46 61 50C68 55 78 57 86 60C91 62 93 66 91 70C90 72 88 73 84 73H14C11 73 9 70 9 65C9 57 11 48 15 44Z';
  return p.defs+`<ellipse cx="50" cy="81" rx="43" ry="4" fill="url(#${p.g}s)"/>`
  +`<path d="${up}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M15 44C19.5 49.5 31 51.5 41.5 46.2C36.5 53 23.5 53.5 14 48Z" fill="#b48a62" stroke="${p.ln}" stroke-width=".8"/>`
  +`<path d="M44 44.5C48 52 54 60 60 67.5L40 72.2C35 66 35 56 41 47.5Z" fill="${p.sh}" stroke="${p.ln}" stroke-width=".95" opacity=".75"/>`
  +`<path d="M73 56.2C75 61.5 75 67 74 72.2" fill="none" stroke="${p.ln}" stroke-width="1" opacity=".7"/>`
  +`<path d="M71.5 56.8C73.4 62 73.4 67 72.5 71.8" fill="none" stroke="${p.hi}" stroke-width=".75" stroke-dasharray="1.4 1.6" opacity=".45"/>`
  +`<path d="M62 54C71 57.5 80 59.5 87 63.2M13 55C12.5 60 12.8 64 14.5 67" fill="none" stroke="#fff8f0" stroke-width="2.1" opacity=".28" stroke-linecap="round"/>`
  +[[48,44,51.5,42.5],[51.8,47.5,55.2,46],[55.8,50.8,59.2,49.3]].map(([x1,y1,x2,y2])=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1c1614" stroke-width="1.9" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d8cfc4" stroke-width=".6" opacity=".4"/>`).join('')
  +`<path d="M10 72.5H90C91 74.5 89 76 85 76H36L33.5 79.8H13C10.5 79.8 9.8 78.2 10 75.5Z" fill="#2b1e1a" stroke="#160f0d" stroke-width="1.1"/>`
  +`<line x1="12" y1="73.2" x2="88" y2="73.2" stroke="#8a6544" stroke-width=".85" stroke-dasharray="2 1.4" opacity=".65"/>`
  +`<line x1="11.5" y1="76.5" x2="33" y2="76.5" stroke="#5b3e2b" stroke-width=".9"/>`},

boots:p=>{const up='M29 16C37 15 49 15 57 16L59 54C64 59 73 61 81 64C86 66 88 71 86 76C85 78 83 79 80 79H25C22 79 21 76 22 70C24 62 25 56 25 49Z';
  return p.defs+`<ellipse cx="53" cy="89" rx="35" ry="4" fill="url(#${p.g}s)"/>`
  +`<path d="M27.5 16.5C24.5 12 28.5 8.8 31.5 11.8L32.5 15.8M53.5 15.8L54.5 11.8C57.5 8.8 61.5 12 58.5 16.5" fill="none" stroke="#222026" stroke-width="2.6" stroke-linecap="round"/>`
  +`<path d="${up}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M36.5 18L49.5 18C50.5 36 49.5 48 43 53C36.5 48 35.5 36 36.5 18Z" fill="#232028" stroke="${p.ln}" stroke-width="1"/>`
  +[39,41.5,44,46.5].map(x=>`<line x1="${x}" y1="19.5" x2="${x}" y2="49.5" stroke="#4c4756" stroke-width=".85"/>`).join('')
  +`<path d="M53 20.5L54.8 51.5M63 60.5C71 62.5 78 64.5 83.5 68.5" fill="none" stroke="#fffaf2" stroke-width="2.4" opacity=".26" stroke-linecap="round"/>`
  +`<path d="M22.5 72.5C29 73.5 35 73.5 40 73M69 72.5C76 72 82 71.5 86 73.5" fill="none" stroke="${p.dp}" stroke-width="1.5" opacity=".4"/>`
  +`<path d="M22 78.5H86C87 82 85.5 84.5 82 84.5H50L45 87.5H24C21.8 87.5 21 85.2 21.5 81.5Z" fill="#1e1d22" stroke="#100f13" stroke-width="1.1"/>`
  +[52,58,64,70,76].map(x=>`<rect x="${x}" y="84.2" width="3.4" height="2.4" rx=".6" fill="#1e1d22"/>`).join('')
  +[24,30,36,41].map(x=>`<rect x="${x}" y="87" width="3" height="2" rx=".5" fill="#1e1d22"/>`).join('')
  +`<line x1="23.5" y1="79.5" x2="84.5" y2="79.5" stroke="#4c4954" stroke-width=".8"/>`},

boot:p=>{const up='M26 28H56C57 38 58 47 60 53C66 58 75 60 82 64C87 67 88 72 86 77C85 79 83 80 80 80H23C20 80 19 76 20 71C22 63 23 55 24 46Z';
  const cuff=p.base.toLowerCase()==='#5e3c29'?'#efe6d6':_mix(p.base,'#f2eadc',.72);
  return p.defs+`<ellipse cx="53" cy="89" rx="36" ry="4" fill="url(#${p.g}s)"/>`
  +`<path d="M25.5 22C21.5 18 24.5 14 28.5 17" fill="none" stroke="${p.dp}" stroke-width="2.6" stroke-linecap="round"/>`
  +`<path d="${up}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M25 20.5C35 16.5 49 16.5 58 20.5C60 25 58.2 29 55 30C46 28 36 28 26 30C23 28 23 24 25 20.5Z" fill="${cuff}" stroke="${p.ln}" stroke-width="1.15"/>`
  +`<path d="M27 25C36 23 47 23 55.5 25" fill="none" stroke="${p.dp}" stroke-width="1" stroke-dasharray="2.4 2" opacity=".25"/>`
  +`<path d="M22 63C29 63 36 67 40 79M44 29C43 44 45 55 56 64L53 79M70 59.5C73 65.5 73 72.5 71 79.2" fill="none" stroke="${p.ln}" stroke-width="1" opacity=".58"/>`
  +`<path d="M62 59C70 61.5 78 63.5 83.5 67.5M28 38C27.5 46 27 53 26.5 59" fill="none" stroke="#fff7ec" stroke-width="1.8" opacity=".24" stroke-linecap="round"/>`
  +[[51.5,33,57,33],[52.2,40,57.8,40],[53.2,47,59,47],[55.5,54,61.5,53.5],[59.5,59.5,65,58.5]].map(([x1,y1,x2,y2])=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#231915" stroke-width="2" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="1.25" fill="#c99c52" stroke="#3a2818" stroke-width=".45"/>`).join('')
  +`<path d="M20 79.5H86C87 83 85.2 85.5 81.5 85.5H49L44 88.2H22.5C20.2 88.2 19.5 86 20 82.5Z" fill="#261f1c" stroke="#140f0d" stroke-width="1.1"/>`
  +[51,57,63,69,75].map(x=>`<rect x="${x}" y="85" width="3.4" height="2.4" rx=".6" fill="#261f1c"/>`).join('')
  +`<line x1="22" y1="80.2" x2="84.5" y2="80.2" stroke="#a67c52" stroke-width="1" stroke-dasharray="2 1.5" opacity=".7"/>`},

bag:p=>{const d='M23 44C23 26 33 19 50 19C67 19 77 26 77 44L79 78C79 84 74 87 68 87H32C26 87 21 84 21 78Z';
  return p.defs+`<ellipse cx="50" cy="89" rx="31" ry="4" fill="url(#${p.g}s)"/>`
  +`<path d="M27 32C18.5 42 17.5 58 21 71M73 32C81.5 42 82.5 58 79 71" fill="none" stroke="${p.dp}" stroke-width="5.2" stroke-linecap="round"/>`
  +`<path d="M39 24C39 12 61 12 61 24" fill="none" stroke="${p.sh}" stroke-width="4.2" stroke-linecap="round"/>`
  +`<path d="M39 24C39 12 61 12 61 24" fill="none" stroke="${p.ln}" stroke-width="1.1" stroke-linecap="round"/>`
  +`<path d="${d}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3" stroke-linejoin="round"/>`
  +`<path d="M21.5 76C36 78 64 78 78.5 76L79 78C79 84 74 87 68 87H32C26 87 21 84 21 78Z" fill="${p.dp}" opacity=".75"/>`
  +`<path d="M26 39C31 27 40 24 50 24C60 24 69 27 74 39" fill="none" stroke="${p.ln}" stroke-width="1.6" stroke-linecap="round"/>`
  +`<path d="M27 40.5C32 29 40.5 26 50 26C59.5 26 68 29 73 40.5" fill="none" stroke="${p.hi}" stroke-width="1" stroke-dasharray="1.5 1.5" opacity=".45"/>`
  +`<rect x="44" y="37.5" width="12" height="5.5" rx="1.6" fill="#efe6d6" stroke="${p.ln}" stroke-width=".75"/>`
  +`<rect x="29.5" y="54.5" width="41" height="23.5" rx="8.5" fill="#1c1430" opacity=".1"/>`
  +`<rect x="29" y="53" width="42" height="23.5" rx="8.5" fill="${p.li}" stroke="${p.ln}" stroke-width="1.15"/>`
  +`<path d="M32 59.5C43 58 57 58 68 59.5" fill="none" stroke="${p.ln}" stroke-width="1.5"/>`
  +`<path d="M33 59.5C43.5 58.2 56.5 58.2 67 59.5" fill="none" stroke="#e4dfd6" stroke-width=".7" stroke-dasharray="1.4 1.4" opacity=".6"/>`
  +`<rect x="59.5" y="58.5" width="2.4" height="5" rx="1" fill="#4e3828" stroke="#e4dfd6" stroke-width=".4"/>`
  +`<path d="M30 35C28 45 27 56 27.5 68" fill="none" stroke="${p.hi}" stroke-width="1.8" opacity=".24" stroke-linecap="round"/>`},

scarf:p=>{const e1='M32 41L47 43L42 82L27 80Z',e2='M49 42L67 40L71 84L53 86Z',lp='M21 28C21 16 34 13 50 14C66 13 79 16 79 28C79 40 67 46 50 46C33 46 21 40 21 28Z';
  const fr=(x,y,dx,dy,n)=>Array.from({length:n},(_,i)=>`<line x1="${(x+i*dx).toFixed(1)}" y1="${(y+i*dy).toFixed(1)}" x2="${(x+i*dx-.4).toFixed(1)}" y2="${(y+i*dy+7).toFixed(1)}" stroke="${p.sh}" stroke-width="1.25" stroke-linecap="round"/>`).join('');
  return p.defs+_drop(e1)+_drop(e2)+_drop(lp)
  +fr(28.2,80.5,2.5,.32,6)+fr(54.2,86,2.8,-.3,6)
  +`<path d="${e1}" fill="${p.sh}" stroke="${p.ln}" stroke-width="1.2" stroke-linejoin="round"/>`
  +`<path d="${e2}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.25" stroke-linejoin="round"/>`
  +`<path d="M36 44L32 78M41 44L37 79M57 44L60 82M63 43L66 81" stroke="${p.dp}" stroke-width=".9" stroke-dasharray="2 2" opacity=".2"/>`
  +`<path d="${lp}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.3"/>`
  +`<path d="M33 24C39 19.5 61 19.5 67 24C61 29 39 29 33 24Z" fill="url(#${p.g}i)"/>`
  +`<path d="M25 32C35 38 56 39 74 31M29 22C40 18 60 18 71 22" fill="none" stroke="${p.dp}" stroke-width="1.3" opacity=".22" stroke-linecap="round"/>`
  +`<path d="M26 28C36 33 54 34 71 27M55 48L58 76" fill="none" stroke="${p.hi}" stroke-width="1.8" opacity=".28" stroke-linecap="round"/>`},

glass:p=>{const ldef=`<defs><linearGradient id="${p.g}l" x1="15%" y1="10%" x2="85%" y2="90%"><stop offset="0%" stop-color="#22262e" stop-opacity=".92"/><stop offset="60%" stop-color="#474240" stop-opacity=".86"/><stop offset="100%" stop-color="#6e5e50" stop-opacity=".78"/></linearGradient></defs>`;
  const frL='M10 38C16 34 33 34 42 38C45 40 46 44 45 50C44 60 36 66 26 66C16 66 10 59 10 49C10 44 8 40 10 38Z';
  const frR='M90 38C84 34 67 34 58 38C55 40 54 44 55 50C56 60 64 66 74 66C84 66 90 59 90 49C90 44 92 40 90 38Z';
  return p.defs+ldef+`<ellipse cx="50" cy="72" rx="39" ry="4" fill="url(#${p.g}s)"/>`
  +`<path d="M11 38L23 28.5L27 29.8L16.5 40Z" fill="${p.dp}" opacity=".75"/>`
  +`<path d="M89 38L77 28.5L73 29.8L83.5 40Z" fill="${p.dp}" opacity=".75"/>`
  +`<path d="M40 38.5C45 36.8 55 36.8 60 38.5L57 45C54 41.5 46 41.5 43 45Z" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.2"/>`
  +`<path d="${frL}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.25"/>`
  +`<path d="${frR}" fill="url(#${p.g}m)" stroke="${p.ln}" stroke-width="1.25"/>`
  +`<path d="M14.2 40.5C19 37.8 32 37.8 39 40.5C41 42 41.8 45 41 49.8C40 57.5 34 62 26.2 62C18.5 62 14 56.8 14 48.8C14 44.5 13 41.8 14.2 40.5Z" fill="url(#${p.g}l)"/>`
  +`<path d="M85.8 40.5C81 37.8 68 37.8 61 40.5C59 42 58.2 45 59 49.8C60 57.5 66 62 73.8 62C81.5 62 86 56.8 86 48.8C86 44.5 87 41.8 85.8 40.5Z" fill="url(#${p.g}l)"/>`
  +`<path d="M17.5 49L25.5 40.2M20.5 53.5L31 41.5M62.5 49L70.5 40.2M65.5 53.5L76 41.5" stroke="#fff" stroke-width="2" opacity=".26" stroke-linecap="round"/>`
  +`<path d="M13 37.5C21 34.8 32 35 40 37.8M60 37.8C68 35 79 34.8 87 37.5" fill="none" stroke="#fff8f0" stroke-width="1.3" opacity=".35" stroke-linecap="round"/>`
  +`<rect x="11.2" y="40" width="2.4" height="1.2" rx=".5" fill="#d9b97a"/><rect x="86.4" y="40" width="2.4" height="1.2" rx=".5" fill="#d9b97a"/>`}};
const svg=(k,c,v)=>{const p=_pal(c,'g'+(++_gid)),fn=S[v]||S[k]||S.tee;return`<svg viewBox="0 0 100 98" aria-hidden="true">${fn(p)}</svg>`};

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
const pic=p=>p.img?`<img src="${p.img}" alt="">`:svg(p.k,p.c,p.id);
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
  const add=(k,c,de,en,n,v)=>n>0&&list.push({k,c,n,x:L(de,en),id:de,v});
  add('coat',C.coat[2],'Wintermantel','Winter coat',cold?1:0,'coat');add('jacket',C.rain[2],'Regenjacke','Rain jacket',r&&!cold?1:0,'rain');add('jacket',C.jack[2],'Leichte Jacke','Light jacket',!r&&!cold&&t<=17?1:0,'jack');
  add('jacket',C.blaz[2],'Blazer','Blazer',m?1:0,'blaz');add('shirt',C.shirt[2],'Hemd oder Bluse','Shirt or blouse',Math.min(m,5),'shirt');add('tee',C.tee[2],'T-Shirt','T-shirt',free?Math.min(free,5):1,'tee');
  add('knit',C.jump[2],'Pullover','Jumper',t<=17?(d>5?2:1):0,'jump');add('pants',C.chino[2],'Stoffhose','Trousers',m?Math.ceil(m/4):0,'chino');add(t>=24?'shorts':'pants',t>=24?C.shorts[2]:C.jeans[2],t>=24?'Shorts':'Jeans',t>=24?'Shorts':'Jeans',free?Math.ceil(free/4):0,t>=24?'shorts':'jeans');
  add(r||cold?'boot':'shoe',r?C.boots[2]:cold?C.warm[2]:C.snea[2],r?'Wasserfeste Schuhe':cold?'Warme Schuhe':'Sneaker',r?'Waterproof shoes':cold?'Warm shoes':'Trainers',1,r?'boots':cold?'warm':'snea');add('shoe',C.leath[2],'Lederschuhe','Leather shoes',m?1:0,'leath');
  add('bag',C.bag[2],'Unterwäsche und Socken','Underwear and socks',d+1,'bag');add('glass',C.sun[2],'Sonnenbrille','Sunglasses',!r&&t>=20?1:0,'sun');
  $('pd').value=d;$('pt').value=t;$('pm').max=d;$('pm').value=m;$('pdo').textContent=d;$('pto').textContent=t+' °C';$('pmo').textContent=m;$('pr0').setAttribute('aria-pressed',!r);$('pr1').setAttribute('aria-pressed',!!r);
  $('pkt').textContent=d==1?L('Liste für 1 Tag','List for 1 day'):L(`Liste für ${d} Tage`,`List for ${d} days`);
  $('pl').innerHTML=list.map((p,i)=>`<li><label><input type="checkbox" id="pk${i}" data-k="${esc(p.id)}"${st.tick.includes(p.id)?' checked':''}>${svg(p.k,p.c,p.v)}<span>${esc(p.x)}</span><b>${p.n} ×</b></label></li>`).join('');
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
const here=()=>{const p=location.pathname.replace(/\/+$/,'')||'/';return ROUTES.find(r=>r[st.l]?.path==p)||ROUTES[0]};
function route(){const r=here(),o=st.l=='en'?'de':'en';$$('.view').forEach(x=>x.hidden=x.id!=r.view);document.title=r[st.l].title;document.querySelector('meta[name=description]').content=r[st.l].text;$('lang').href=r[o]?.path||(o=='en'?'/magazine':'/de/magazin');
  $$('#nav a').forEach(a=>{const p=a.getAttribute('href'),q=r[st.l].path;p==q||q.startsWith(p+'/')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  $('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false');
  const t=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();else scrollTo(0,0)}
addEventListener('popstate',route);
const open=p=>{if(location.pathname!=p||location.hash)history.pushState(null,'',p);route()};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;if(a.id=='lang'||!ROUTES.some(r=>r[st.l]?.path==a.pathname))return;e.preventDefault();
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
let testTo;
if($('testb'))$('testb').onclick=()=>{const m=$('testm');m.textContent=L('Danke! OOTD ist ein Prototyp. Wir speichern keine Daten.','Thank you! OOTD is a prototype. We do not store any data.');m.append(document.createElement('br'),document.createTextNode(L('Jetzt den KI-Stylisten ausprobieren …','Now try the AI stylist …')));m.hidden=false;clearTimeout(testTo);testTo=setTimeout(()=>{if(here().view=='v-start')open(ROUTES[1][st.l].path)},2000)};
load();start();route();
}
