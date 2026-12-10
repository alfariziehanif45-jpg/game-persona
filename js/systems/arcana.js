/* =====================================================================
   ARCANA SYSTEM v4  (ULTIMATE bertema kartu TAROT + KARTU REMI)
   ---------------------------------------------------------------------
   - Tiap protagonis hanya boleh MEMBAWA 2 Arcana        (G.ARCANA.max)
   - Setelah dipakai, Arcana itu COOLDOWN 7 TURN           (G.ARCANA.cd)
   - Damage jauh di atas skill / persona biasa
   - Arcana = koleksi BERSAMA (dibeli sekali). Tapi satu Arcana hanya bisa
     dibawa SATU karakter: kalau sudah dipakai karakter lain, harus
     dipindahkan dulu (tidak bisa sama).
   - Data save: G.state.arc = {own:[id...], eq:{idKarakter:[id...]}}
     (save versi lama otomatis dimigrasi)
   - Diatur di HUB lewat tab ARCANA, dipakai di battle lewat tombol ARCANA

   TAMPILAN TAB ARCANA v4: memakai sistem kartu .pc milik main.js (sama persis
   seperti tab SHOP / SKILL / PERSONA): kartu berjejer kiri -> kanan, panel detail
   muncul di atas saat kursor diarahkan. TIDAK perlu mengubah main.js / style.css.

   URUTAN script di index.html:  Battle.js -> arcana.js -> main.js
   ===================================================================== */
(()=>{
window.G=window.G||{};
G.ARCANA={max:2,cd:7,start:10,scale:1,starter:'fool'};
/* scale = pengali damage global Arcana (ubah kalau terlalu kuat / lemah)
   start = cooldown AWAL di tiap battle: Arcana baru bisa dipakai pertama kali setelah sekian turn
   cd    = cooldown SESUDAH Arcana dipakai */

const EL={phys:'Fisik',fire:'Api',ice:'Es',elec:'Petir',wind:'Angin',light:'Cahaya',dark:'Gelap'};
const MAP={light:'bless',dark:'curse'};   /* elemen Arcana -> elemen Battle.js */
const SRC={tarot:'TAROT',remi:'KARTU REMI'};
const TG={one:'1 musuh',all:'Semua musuh',multi:'Serangan acak'};
const FX={exec:'Damage x2 pada musuh HP<30%',rand:'Damage acak 0.4x-3x',ramp:'+25% damage tiap Arcana dipakai di battle ini',
 drain:'Pulihkan HP pemakai 25% dari damage',bj:'Tiap hit 21% peluang crit x2.1',yen:'Bonus Yen 5% dari damage'};

/* id, nama, emoji, sumber, elemen, power, target, hits, efek, harga, deskripsi */
const L=(id,n,e,src,kd,pow,tg,hits,fx,price,d)=>({id,n,e,src,kd,pow,tg,hits,fx,price,d});
G.ARC_LIST=[
 /* ===== TAROT (Major Arcana) ===== */
 L('fool','The Fool','\u{1F31F}','tarot','wind',170,'one',1,null,0,'Awal perjalanan. Lompatan nekat tanpa rasa takut ke satu musuh.'),
 L('magician','The Magician','\u{1F3A9}','tarot','light',260,'one',1,'ramp',900,'Sulap tanpa batas. Makin sering Arcana dipakai, makin dahsyat.'),
 L('priestess','The High Priestess','\u{1F319}','tarot','ice',150,'all',1,null,1100,'Rahasia bulan. Gelombang es dingin menyapu seluruh musuh.'),
 L('empress','The Empress','\u{1F451}','tarot','light',230,'one',1,'drain',1200,'Sang Ibu Alam. Menghantam sambil menyembuhkan pemakai.'),
 L('emperor','The Emperor','\u{1F3DB}\uFE0F','tarot','phys',300,'one',1,null,1400,'Titah mutlak sang kaisar. Satu pukulan penguasa.'),
 L('lovers','The Lovers','\u{1F49E}','tarot','light',170,'all',1,null,1300,'Ikatan dua jiwa. Cahaya cinta membakar seluruh musuh.'),
 L('chariot','The Chariot','\u{1F6DE}','tarot','phys',90,'multi',4,null,1500,'Kereta perang menerjang. 4 tabrakan beruntun ke musuh acak.'),
 L('strength','Strength','\u{1F981}','tarot','phys',320,'one',1,null,1500,'Kekuatan hati menjinakkan singa. Cakaran penghancur.'),
 L('hermit','The Hermit','\u{1F3EE}','tarot','ice',280,'one',1,'exec',1500,'Cahaya lentera sang pertapa. Mengakhiri musuh yang sudah lemah.'),
 L('wheel','Wheel of Fortune','\u{1F3A1}','tarot','elec',200,'one',1,'rand',1600,'Roda takdir berputar. Bisa receh, bisa jackpot.'),
 L('justice','Justice','\u2696\uFE0F','tarot','light',290,'one',1,'exec',1700,'Timbangan menghukum. Vonis mati untuk musuh yang sekarat.'),
 L('death','Death','\u{1F480}','tarot','dark',340,'one',1,'exec',1900,'Sang Maut menjemput. Tidak ada yang kebal dari kematian.'),
 L('devil','The Devil','\u{1F608}','tarot','dark',190,'all',1,'drain',1800,'Rantai nafsu. Menghisap kehidupan seluruh musuh.'),
 L('tower','The Tower','\u{1F5FC}','tarot','elec',240,'all',1,null,2000,'Menara runtuh disambar petir. Kehancuran massal.'),
 L('star','The Star','\u2B50','tarot','light',210,'all',1,null,1900,'Hujan bintang harapan menghantam seluruh musuh.'),
 L('moon','The Moon','\u{1F315}','tarot','dark',200,'all',1,null,1900,'Ilusi bulan purnama. Bayangan menggerogoti semua musuh.'),
 L('sun','The Sun','\u2600\uFE0F','tarot','fire',230,'all',1,null,2100,'Matahari terik. Api surya menyapu seluruh medan.'),
 L('judgement','Judgement','\u{1F4EF}','tarot','light',300,'all',1,null,2600,'Terompet hari penghakiman. Cahaya suci ke seluruh musuh.'),
 L('world','The World','\u{1F30D}','tarot','light',380,'all',1,null,3500,'Kartu terakhir Major Arcana. Kesempurnaan, damage terbesar.'),
 /* ===== KARTU REMI ===== */
 L('ace_spades','Ace of Spades','\u2660\uFE0F','remi','dark',360,'one',1,'exec',2400,'As Sekop, kartu maut. Eksekusi satu musuh.'),
 L('king_hearts','King of Hearts','\u2665\uFE0F','remi','fire',300,'one',1,'drain',2000,'Raja Hati. Serangan membara yang menyembuhkan pemakainya.'),
 L('queen_diamonds','Queen of Diamonds','\u2666\uFE0F','remi','light',280,'one',1,'yen',1800,'Ratu Wajik. Serangan berkilau yang menjatuhkan Yen.'),
 L('jack_clubs','Jack of Clubs','\u2663\uFE0F','remi','phys',80,'multi',5,null,1700,'Jack Keriting. 5 tebasan cepat ke musuh acak.'),
 L('joker','Joker','\u{1F0CF}','remi','dark',220,'all',1,'rand',2800,'Kartu liar. Kacau, tidak terduga, mengenai semua musuh.'),
 L('blackjack','Blackjack 21','\u{1F3B4}','remi','elec',140,'multi',3,'bj',2200,'Total 21! 3 hit, tiap hit bisa crit x2.1.'),
 L('four_aces','Four Aces','\u{1F0A1}','remi','fire',140,'multi',4,null,3000,'Empat As sekaligus. 4 ledakan ke musuh acak.'),
 L('royal_flush','Royal Flush','\u{1F451}','remi','light',120,'multi',5,'ramp',4200,'Sekuens tertinggi 10-J-Q-K-A. 5 hit yang makin ganas.')
];

/* ---------- CSS kecil: warna gambar kartu TAROT & REMI (sisanya memakai gaya .pc milik main.js) ---------- */
const GRID_CSS=`
#app .hb .pc.c-tarot .pi{background:radial-gradient(circle at 50% 38%,#6a4be8,#0d0a30)}
#app .hb .pc.c-remi .pi{background:radial-gradient(circle at 50% 38%,#1fae66,#04180d)}`;
const cssOnce=()=>{if(document.getElementById('arcGridCss'))return;const s=document.createElement('style');s.id='arcGridCss';s.textContent=GRID_CSS;(document.head||document.documentElement).appendChild(s)};

/* ---------- INTI ---------- */
const AR=G.arcana={
 _info:[],
 def(id){return G.ARC_LIST.find(x=>x.id==id)},
 nm(k){return(G.CHARS&&G.CHARS[k]&&G.CHARS[k].n)||k},
 /* state global + migrasi dari format lama (per karakter) */
 st(){const S=G.state;if(!S)return null;let a=S.arc;
  if(a&&Array.isArray(a.own)&&a.eq&&!Array.isArray(a.eq))return a;
  const n={own:[G.ARCANA.starter],eq:{},init:0};
  if(a&&typeof a=='object')Object.keys(a).forEach(ch=>{const d=a[ch];if(!d||typeof d!='object')return;
   (d.own||[]).forEach(id=>{if(!n.own.includes(id))n.own.push(id)});
   (d.eq||[]).forEach(id=>{const taken=Object.keys(n.eq).some(k=>n.eq[k].includes(id));const l=n.eq[ch]=n.eq[ch]||[];
    if(!taken&&n.own.includes(id)&&l.length<G.ARCANA.max)l.push(id)});n.init=1});
  S.arc=n;return n},
 /* starter (The Fool) dipasang sekali ke Kael (atau karakter pertama yang dicek) supaya tidak ada yang kosong dari awal */
 boot(ch){const a=this.st();if(!a||a.init)return a;a.init=1;
  if(!this.owner(G.ARCANA.starter)){const t=(G.CHARS&&G.CHARS.kael&&G.state.lv&&G.state.lv.kael)?'kael':ch;a.eq[t]=[G.ARCANA.starter]}
  return a},
 eqOf(ch){const a=this.boot(ch);if(!a)return[];const l=a.eq[ch]=(a.eq[ch]||[]).filter(i=>a.own.includes(i)).slice(0,G.ARCANA.max);return l},
 owner(id){const a=this.st();return a?Object.keys(a.eq).find(k=>a.eq[k].includes(id))||null:null},
 /* dipakai Battle.js: Arcana yang DIBAWA karakter ini, siap jadi "move" (id unik + cd 7) */
 list(ch){return this.eqOf(ch).map(id=>{const x=this.def(id);if(!x)return null;
  return{id:'arc_'+x.id,aid:x.id,n:x.n,e:x.e,src:SRC[x.src],el:MAP[x.kd]||x.kd,elN:EL[x.kd],pow:x.pow,tg:x.tg,tgN:TG[x.tg]+(x.hits>1?' x'+x.hits:''),
   hits:x.hits,fx:x.fx,fxN:x.fx?FX[x.fx]:'',cd:G.ARCANA.cd,sp:0,d:x.d}}).filter(Boolean)},
 buy(id){const S=G.state,x=this.def(id),a=this.st();
  if(!x||a.own.includes(id))return{ok:false,msg:'Sudah dimiliki.'};
  if((S.yen||0)<x.price)return{ok:false,msg:'Yen tidak cukup.'};
  S.yen-=x.price;a.own.push(id);return{ok:true}},
 toggle(ch,id){const a=this.st(),l=this.eqOf(ch),i=l.indexOf(id),o=this.owner(id);
  if(!a.own.includes(id))return{ok:false,msg:'Arcana belum dimiliki.'};
  if(i>=0){l.splice(i,1);return{ok:true}}
  if(o&&o!=ch)return{ok:false,msg:'Arcana ini sedang dipakai '+this.nm(o)+'. Pakai tombol PINDAHKAN.'};
  if(l.length>=G.ARCANA.max)return{ok:false,msg:'Maksimal '+G.ARCANA.max+' Arcana per karakter. Lepas salah satu dulu.'};
  l.push(id);return{ok:true}},
 move(ch,id){const a=this.st(),l=this.eqOf(ch),o=this.owner(id);
  if(!o||o==ch)return this.toggle(ch,id);
  if(l.length>=G.ARCANA.max)return{ok:false,msg:this.nm(ch)+' sudah membawa '+G.ARCANA.max+' Arcana. Lepas salah satu dulu.'};
  const ol=a.eq[o];ol.splice(ol.indexOf(id),1);l.push(id);return{ok:true}},
 /* ===== EKSEKUSI DI BATTLE =====
    c = {p,m,e,enemies,alive,dealE,healX,say,S,power}  (memakai dealE milik Battle: weakness/resist/crit/gauge ALL-OUT ikut bekerja) */
 fire(c){const{p,m,e,enemies,alive,dealE,healX,say,S,power}=c;
  p.arcN=p.arcN||0;const ramp=1+.25*p.arcN;let total=0,hits=0;
  const strike=t=>{if(!t||t.hp<=0)return;let k=1;
   if(m.fx=='exec'&&t.hp<=t.max*.3)k*=2;
   if(m.fx=='rand')k*=.4+Math.random()*2.6;
   if(m.fx=='ramp')k*=ramp;
   if(m.fx=='bj'&&Math.random()<.21){k*=2.1;say('BLACKJACK! 21!')}
   total+=dealE(t,power*k,m.el,p).d;hits++};
  if(m.tg=='one')strike(e.hp>0?e:alive(enemies)[0]);
  else if(m.tg=='all')alive(enemies).forEach(strike);
  else for(let i=0;i<m.hits;i++){const l=alive(enemies);if(!l.length)break;strike(l[Math.floor(Math.random()*l.length)])}
  p.arcN++;
  let extra='';
  if(m.fx=='drain'){const h=healX(p,Math.round(total*.25));extra=` (+${h} HP)`}
  if(m.fx=='yen'){const y=Math.round(total*.05);S.yen=(S.yen||0)+y;extra=` (+\u00a5${y})`}
  say(`${m.e} ARCANA ${m.n.toUpperCase()}! ${p.n}: total -${total}${hits>1?` (${hits} hit)`:''}${extra}`);
  return total},
 /* ===== TAB ARCANA di HUB (dipanggil dari main.js) =====
    kc & bar = fungsi pembuat kartu / bar milik hub().
    Kartu Arcana memakai markup .pc yang sama dengan tab SHOP/SKILL/PERSONA (gambar, nama, bintang, tombol). */
 hubCards(ch,kc,bar){cssOnce();
  const S=G.state,a=this.st(),mine=this.eqOf(ch),max=G.ARCANA.max,lv=S.lv[ch].l;
  const head=kc('\u2605',`SLOT ARCANA ${mine.length}/${max}`,`Arcana = ULTIMATE dengan cooldown ${G.ARCANA.cd} turn. Dibeli sekali, tapi SATU Arcana hanya bisa dibawa SATU karakter. Kartu yang dipakai karakter lain bisa kamu PINDAHKAN ke sini.`,bar(mine.length,max),1,mine.length>=max?'eq':'');
  const crew=Object.keys(G.CHARS).filter(k=>S.lv[k]);
  const asg=kc('--','SUSUNAN ARCANA TIM',crew.map(k=>`<b>${this.nm(k)}</b>: ${(a.eq[k]||[]).map(i=>(this.def(i)||{n:i}).n).join(', ')||'-'}`).join(' &bull; '),'',1);
  const dtl='<div class="dtl" id="dtl"><b>ARAHKAN KURSOR</b>Pilih sebuah kartu untuk melihat detailnya.</div>';
  const rank=x=>{const o=this.owner(x.id);return a.own.includes(x.id)?(o==ch?0:!o?1:2):3};
  const items=G.ARC_LIST.slice().sort((p,q)=>rank(p)-rank(q)||p.price-q.price);
  const stars=v=>{const n=v>=340?5:v>=280?4:v>=220?3:v>=160?2:1;return'\u2605'.repeat(n)+'\u2606'.repeat(5-n)};
  const info=this._info=[];
  const card=x=>{const own=a.own.includes(x.id),o=this.owner(x.id),me=o==ch,pw=Math.round(x.pow*(1+.13*(lv-1))),hh=x.hits>1?' x'+x.hits:'';let btn;
   if(!own)btn=`<button class="bb" data-arc="buy:${x.id}">BELI \u00a5${x.price}</button>`;
   else if(me)btn=`<button class="bb eqb" data-arc="eq:${x.id}">\u2713 DIBAWA</button>`;
   else if(!o)btn=`<button class="bb" data-arc="eq:${x.id}">BAWA</button>`;
   else btn=`<button class="bb" data-arc="move:${x.id}">PINDAHKAN</button>`;
   const st=own?(o?'Dipakai: '+this.nm(o):'Dimiliki \u2022 belum dipakai'):'Harga \u00a5'+x.price;
   info.push(`<b>${x.e} ${x.n}</b><br>${SRC[x.src]} \u2022 ${EL[x.kd]} \u2022 ${TG[x.tg]}${hh} \u2022 Power ${pw}${x.hits>1?'/hit':''} \u2022 CD ${G.ARCANA.cd}<br>${x.d}`+(x.fx?`<br>\u2605 ${FX[x.fx]}`:'')+`<br>${st}`);
   return `<div class="pc c-${x.src} ${me?'eq':'dim'}" data-ai="${info.length-1}"><i class="pk">${SRC[x.src]}</i><div class="pi">${x.e}</div><div class="pn">${x.n}</div><div class="ps">${stars(x.pow*(x.hits>1?x.hits*.8:1))}</div><div class="pm">${EL[x.kd]} \u00b7 PWR ${pw}${x.hits>1?'/hit':''}</div><div class="pa">${btn}</div></div>`};
  return head+asg+dtl+items.map(card).join('')},
 /* pasang tombol di tab ARCANA. q = fungsi q(selector,fn) dari hub(), rr = fungsi render ulang hub */
 hubBind(q,ch,rr){
  /* tab ARCANA memakai tata letak yang sama dengan SHOP/SKILL/PERSONA: menu di atas, kartu berjejer kiri -> kanan */
  if(G.ui&&G.ui.tab=='arcana'){const m=document.querySelector('#app .hb .hbm'),p=document.querySelector('#app .hb .hbp');m&&m.classList.add('pgm');p&&p.classList.add('pg')}
  const info=this._info||[];
  q('.pc[data-ai]',e=>{const sh=()=>{const d=document.getElementById('dtl');if(d)d.innerHTML=info[+e.dataset.ai]||''};e.onmouseenter=sh;e.onclick=sh});
  q('[data-arc]',b=>b.onclick=()=>{const[act,id]=b.dataset.arc.split(':');
  const r=act=='buy'?this.buy(id):act=='move'?this.move(ch,id):this.toggle(ch,id);
  if(!r.ok)alert(r.msg);else G.save&&G.save();rr()})}
};
})();

/* =====================================================================
   AUTO-PATCH Battle.js  (tidak perlu edit manual Battle.js)
   Membaca kode G.battle, menyisipkan tombol ARCANA + submenu + cooldown, lalu memasangnya kembali.
   SYARAT URUTAN di index.html:
       Battle.js  ->  arcana.js  ->  main.js   (arcana.js HARUS sebelum main.js)
   Kalau ada bagian yang tidak cocok, muncul alert berisi daftar bagian yang gagal.
   ===================================================================== */
(()=>{
 const f=G.battle;
 if(typeof f!='function'){alert('[Arcana] G.battle tidak ditemukan. Muat arcana.js SESUDAH Battle.js.');return}
 if(f.__arcP)return;
 let s=f.toString();
 if(s.includes('castArc')){console.warn('[Arcana] Battle.js sudah berisi patch manual, auto-patch dilewati. Kalau tombol tidak muncul, kembalikan Battle.js ke versi asli lalu muat ulang.');f.__arcP=1;return}
 if(f.__kael||f.__arc){alert('[Arcana] G.battle sudah dibungkus file lain (main.js?). Pindahkan <script> arcana.js ke SESUDAH Battle.js dan SEBELUM main.js.');return}
 const bad=[];
 const R=(label,a,b)=>{if(!s.includes(a)){bad.push(label);return}s=s.split(a).join(b)};
 /* menu 8 tombol dikecilkan (zoom) supaya tinggi visualnya tetap muat di panel asli 392px, tidak menutupi banner boss */
 R('CSS .bcol.main','#cmd .bcol.main{position:absolute;left:0;top:0;width:340px;height:392px}','#cmd .bcol.main{position:absolute;left:0;top:0;width:340px;height:448px;zoom:.86}');
 R('CSS .bcol.sub','#cmd .bcol.sub{position:absolute;left:340px;','#cmd .bcol.sub{position:absolute;left:306px;');
 /* posisi tombol ke-8 */
 R('posisi tombol (MP)','[100,280,5],[40,336,-6]];','[100,280,5],[40,336,-6],[110,392,5]];');
 /* gaya tombol emas + perapian bar keyboard & log */
 R('CSS tombol arc','#cmd button.ao.rdy{animation:aoBlink .5s infinite}',
  `#cmd button.ao.rdy{animation:aoBlink .5s infinite}
 #cmd button.arc{background:linear-gradient(90deg,#ffd400,#ff8a00)!important;border:2px solid #fff!important;color:#000!important}
 #cmd button.arc b,#cmd button.arc i{color:#000!important;text-shadow:none!important}
 #cmd button.arc:disabled{filter:grayscale(1) brightness(.6)}
 .bkeys{display:flex!important;flex-wrap:nowrap!important;gap:4px!important;overflow:hidden;white-space:nowrap}
 .bkeys span{flex:none!important;font-size:12px!important;padding:2px 9px!important;margin:0!important}
 .blog{left:36%!important;right:25%!important;bottom:62px!important;top:auto!important;width:auto!important;max-height:86px;overflow:hidden;font-size:13px!important;line-height:1.35!important;padding:4px 10px!important;background:rgba(0,0,0,.6)!important}`);
 /* fungsi pakai Arcana */
 R('fungsi castArc','/* ganti anggota (memakai giliran) */',
  `const arcL=G.arcana?G.arcana.list(p.id):[];
 /* cooldown AWAL tiap battle: Arcana tidak bisa langsung dipakai, harus menunggu G.ARCANA.start turn */
 try{p.arcS=p.arcS||{};arcL.forEach(m=>{if(!p.arcS[m.id]){p.arcS[m.id]=1;if(!cdLeft(p,m))setCd(p,Object.assign({},m,{cd:G.ARCANA.start}))}})}catch(er){console.warn('[Arcana] cooldown awal gagal',er)}
 const castArc=m=>{if(cdLeft(p,m)>0){say(m.n+' masih cooldown ('+cdLeft(p,m)+')');return draw()}
  menu=null;p.more=0;setCd(p,m);track('arcana');
  bannerTxt('ARCANA',m.n.toUpperCase(),m.e+' '+p.n+' \\u00b7 '+m.src);
  const ro=RO(p);
  G.arcana.fire({p,m,e,enemies,alive,dealE,healX,say,S,power:Math.round(m.pow*(1+.13*(p.l-1))*(ro.atk||1)*G.ARCANA.scale)});
  end()};
 /* ganti anggota (memakai giliran) */`);
 /* tombol ARCANA di menu utama */
 R('tombol ARCANA','if(aoReady)bO.classList.add(\'rdy\');',
  `if(aoReady)bO.classList.add('rdy');
 const arcRdy=arcL.some(m=>!cdLeft(p,m));
 const bA=btn(main,'ARCANA',arcL.length?(arcRdy?'ULTIMATE &bull; '+arcL.length+' kartu siap':'Semua Arcana cooldown'):(G.arcana?'Belum membawa Arcana':'arcana.js belum dimuat'),()=>open('arcana'),!arcL.length);
 bA.classList.add('arc');`);
 /* submenu Arcana */
 R('submenu Arcana',"else if(menu=='scan')enemies.forEach((x,k)=>{",
  `else if(menu=='arcana')arcL.forEach(m=>subs.push(btn(sub,m.e+' '+m.n.toUpperCase(),m.src+' &bull; '+m.elN+' '+m.tgN+' &bull; Power '+m.pow+(cdLeft(p,m)?' &bull; \\u23f3 COOLDOWN '+cdLeft(p,m):' &bull; CD '+m.cd),()=>castArc(m),cdLeft(p,m)>0,0,cdLeft(p,m)?'cd':'',cdLeft(p,m)||0)));
  else if(menu=='scan')enemies.forEach((x,k)=>{`);
 R('CMDN',"ao:'ALL-OUT'};","ao:'ALL-OUT',arcana:'ARCANA'};");
 R('keyboard R',"else if(k=='o')clk(bO)}}","else if(k=='o')clk(bO);else if(k=='r')clk(bA)}}");
 R('petunjuk keyboard','<span>O All-Out</span>','<span>O All-Out</span><span>R Arcana</span>');
 /* Time Sand tidak mereset cooldown Arcana */
 R('Time Sand',"P.concat(R).forEach(u=>{u.cds={}});say('Semua cooldown direset!')",
  "P.concat(R).forEach(u=>{const k={};Object.keys(u.cds||{}).forEach(z=>{if(z.indexOf('arc_')==0)k[z]=u.cds[z]});u.cds=k});say('Semua cooldown direset! (Arcana tidak ikut)')");
 if(bad.length){alert('[Arcana] Auto-patch GAGAL, bagian ini tidak cocok dengan Battle.js-mu:\n- '+bad.join('\n- ')+'\n\nKirim Battle.js terbaru supaya disesuaikan.');return}
 try{
  if(typeof FOE_DMG=='undefined')window.FOE_DMG=1.2;
  if(typeof FOE_HEAVY=='undefined')window.FOE_HEAVY=2;
  const n=(0,eval)('('+s+')');n.__arcP=1;G.battle=n;
  console.log('[Arcana] G.battle berhasil dipatch: tombol ARCANA aktif.');
 }catch(err){alert('[Arcana] Gagal memasang patch: '+err.message);console.error(err)}
})();