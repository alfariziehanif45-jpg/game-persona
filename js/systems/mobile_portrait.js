/* =====================================================================
   MOBILE PORTRAIT + FULLSCREEN  (file terpisah, tidak mengubah main.js)
   ---------------------------------------------------------------------
   Fungsi:
   1. Layar penuh (fullscreen) otomatis saat layar pertama kali disentuh
   2. Mengunci orientasi ke portrait (kalau browser mengizinkan)
   3. Halaman TIDAK bisa digeser atas/bawah (html/body dikunci setinggi layar)
   4. Hub, menu, ending, dan chapter select disusun ulang agar muat 1 layar
      di hape portrait. Hanya daftar kartu (skill/persona/shop) yang scroll
      di dalam areanya sendiri, karena isinya memang terlalu banyak.

   CARA PASANG (index.html), taruh SETELAH main.js:
       <script src="js/systems/mobile_portrait.js"></script>
   ===================================================================== */
(()=>{
if(window.__mobilePortrait)return;window.__mobilePortrait=1;

/* ---------- 1. meta viewport: tanpa zoom, memenuhi area notch ---------- */
let vp=document.querySelector('meta[name=viewport]');
if(!vp){vp=document.createElement('meta');vp.name='viewport';document.head.appendChild(vp)}
vp.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';
[['mobile-web-app-capable','yes'],['apple-mobile-web-app-capable','yes'],['theme-color','#000000']].forEach(([n,c])=>{
 if(!document.querySelector(`meta[name="${n}"]`)){const m=document.createElement('meta');m.name=n;m.content=c;document.head.appendChild(m)}});

/* ---------- 2. CSS (aktif hanya saat html punya class "mp" = layar portrait) ---------- */
const css=`
html,body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;overflow:hidden!important;overscroll-behavior:none!important;background:#000!important;-webkit-text-size-adjust:100%;touch-action:manipulation}
html.mp body{position:fixed!important;inset:0!important}
html.mp #app{position:fixed!important;top:0!important;left:0!important;right:auto!important;bottom:auto!important;inset:auto!important;top:0!important;left:0!important;width:var(--aw,100vw)!important;height:var(--ah,100vh)!important;max-width:none!important;max-height:none!important;margin:0!important;overflow:hidden!important;transform:none!important;aspect-ratio:auto!important}
/* HP dipegang landscape: putar seluruh game 90 derajat supaya tetap tampil portrait */
html.mp.mpr #app{transform-origin:0 0!important;transform:translateX(var(--ah,100vw)) rotate(90deg)!important}
html.mp *{-webkit-tap-highlight-color:transparent}

/* ===== HUB ===== */
html.mp body #app .hb{width:100%!important;height:100%!important}
html.mp body #app .hb .hbt{flex-wrap:wrap!important;gap:6px 8px!important;padding:calc(6px + env(safe-area-inset-top)) 8px 8px!important;align-items:center!important;box-shadow:0 3px 0 #fff,0 6px 0 #e60012!important}
html.mp body #app .hb .hbk{font-size:11px!important;padding:4px 10px!important;box-shadow:3px 3px 0 #e60012!important;white-space:normal!important;max-width:62%}
html.mp body #app .hb .yen{font-size:15px!important;padding:2px 10px!important;margin-left:auto!important;border-width:2px!important;box-shadow:2px 2px 0 #fff!important}
html.mp body #app .hb .tabs{order:3!important;flex:0 0 100%!important;display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:5px!important;margin:0!important;max-height:none!important;overflow:visible!important}
html.mp body #app .hb .tb3{font-size:11px!important;letter-spacing:0!important;padding:5px 0!important;text-align:center!important;border-width:1px!important}
html.mp body #app .hb .tb3.on{transform:skewX(-14deg) scale(1.04)!important;box-shadow:3px 3px 0 #e60012!important}

html.mp body #app .hb .hbm,html.mp body #app .hb .hbm.pgm{flex-direction:column!important;flex:1 1 0!important;min-height:0!important;width:100%!important}
html.mp body #app .hb .hbs,html.mp body #app .hb .hbm.pgm>.hbs{flex:0 0 auto!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;gap:6px!important;padding:6px 8px!important;overflow-x:auto!important;overflow-y:hidden!important}
html.mp body #app .hb .hbs .por,html.mp body #app .hb .hbm.pgm>.hbs .por{display:none!important}
html.mp body #app .hb .hbs .hbh,html.mp body #app .hb .hbm.pgm>.hbs .hbh{display:none!important}
html.mp body #app .hb .si{flex:0 0 auto!important;font-size:13px!important;padding:3px 10px 3px 4px!important;gap:6px!important;border-width:1px!important;white-space:nowrap}
html.mp body #app .hb .si.on{transform:skewX(-10deg)!important;box-shadow:3px 3px 0 #e60012!important}
html.mp body #app .hb .si:hover{transform:skewX(-10deg)!important}
html.mp body #app .hb .pw{width:26px!important;height:26px!important}

/* area isi: satu-satunya bagian yang boleh scroll (di dalam dirinya sendiri) */
html.mp body #app .hb .hbp{flex:1 1 0!important;min-height:0!important;width:100%!important;max-width:100%!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px 10px!important;padding:8px 10px 10px!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch}
html.mp body #app .hb .hbp.pg{display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:8px!important;padding:8px 10px 10px!important;align-content:flex-start!important}
html.mp body #app .hb .hbp.pg>.pc{flex:0 0 calc(33.333% - 6px)!important;width:calc(33.333% - 6px)!important;max-width:calc(33.333% - 6px)!important;height:150px!important;border-width:2px!important;box-shadow:3px 3px 0 #000!important}
html.mp body #app .hb .hbp.pg>.pc.eq{box-shadow:3px 3px 0 #ffd400!important}
html.mp body #app .hb .hbp.pg>.pc:hover{transform:skewX(-4deg) scale(1.02)!important}
html.mp body #app .hb .pi{font-size:34px!important}
html.mp body #app .hb .pn{font-size:11px!important;height:26px!important;padding:3px 2px 0!important}
html.mp body #app .hb .ps{font-size:9px!important;letter-spacing:0!important}
html.mp body #app .hb .pm{font-size:8px!important}
html.mp body #app .hb .pk{font-size:8px!important;top:3px!important;left:3px!important;padding:0 5px!important}
html.mp body #app .hb .pa{min-height:22px!important;padding:0 3px 4px!important}
html.mp body #app .hb .pa .bb{font-size:10px!important;padding:1px 6px!important}
html.mp body #app .hb .dtl{font-size:11px!important;min-height:0!important;padding:4px 10px 6px!important;border-width:2px!important;box-shadow:3px 3px 0 #e60012!important}
html.mp body #app .hb .dtl b{font-size:16px!important}

/* kartu info (status, team, dll) */
html.mp body #app .hb .kc{grid-template-columns:38px 1fr!important;column-gap:10px!important;min-height:0!important;padding:8px 10px 8px 0!important;border-width:2px!important;box-shadow:4px 4px 0 #e60012!important}
html.mp body #app .hb .kc.eq{box-shadow:4px 4px 0 #ffd400!important}
html.mp body #app .hb .kc>b{font-size:16px!important;margin:-8px 0 -8px -2px!important}
html.mp body #app .hb .kc>span{font-size:15px!important;margin-bottom:2px!important}
html.mp body #app .hb .kc>small{font-size:10px!important;margin-top:2px!important}
html.mp body #app .hb .kc>div{gap:5px!important;margin-top:6px!important}
html.mp body #app .hb .kc.wide{grid-column:1/-1!important}
html.mp body #app .hb .bb{font-size:11px!important;padding:3px 10px!important;box-shadow:2px 2px 0 #000!important}
html.mp body #app .hb .bar{height:9px!important}
html.mp body #app .hb .wm{display:none!important}

/* tombol bawah */
html.mp body #app .hb .hbf{flex:0 0 auto!important;justify-content:space-between!important;gap:6px!important;padding:8px 8px calc(8px + env(safe-area-inset-bottom))!important;box-shadow:0 -3px 0 #fff,0 -6px 0 #e60012!important}
html.mp body #app .hb .hbf button{font-size:13px!important;padding:6px 12px!important;box-shadow:3px 3px 0 #e60012!important}
html.mp body #app .hb .hbf #go{font-size:17px!important;padding:7px 16px!important;border-width:2px!important;box-shadow:3px 3px 0 #fff!important;flex:1 1 auto}
html.mp body #app .hb .hbf #lg{font-size:11px!important;padding:6px 8px!important}

/* ===== ENDING / TAMAT ===== */
html.mp body #app .end{flex-direction:column!important;width:100%!important;height:100%!important}
html.mp body #app .end .endl{width:100%!important;flex:0 0 auto!important;gap:8px!important;padding:calc(16px + env(safe-area-inset-top)) 16px 6px!important}
html.mp body #app .end .endk{font-size:14px!important}
html.mp body #app .end .endt{font-size:64px!important;text-shadow:4px 4px 0 #e60012,7px 7px 0 #000!important}
html.mp body #app .end .ends{font-size:11px!important;padding:6px 10px!important;max-width:100%!important}
html.mp body #app .end .menu{flex-direction:row!important;flex-wrap:wrap!important;gap:8px!important;margin:4px 0 0!important}
html.mp body #app .end .menu button{width:auto!important;flex:1 1 40%!important;font-size:15px!important;padding:6px 10px!important;text-align:center!important;box-shadow:3px 3px 0 #e60012!important}
html.mp body #app .end .endr{flex:1 1 0!important;min-height:0!important;width:100%!important;gap:8px 10px!important;padding:6px 16px calc(46px + env(safe-area-inset-bottom))!important;overflow-y:auto!important;align-content:start!important}
html.mp body #app .end .endh{font-size:14px!important;padding:3px 14px!important}
html.mp body #app .end .er{padding:5px 10px 6px!important;border-width:2px!important;box-shadow:4px 4px 0 #e60012!important}
html.mp body #app .end .er small{font-size:9px!important}
html.mp body #app .end .er b{font-size:20px!important}
html.mp body #app .end .endf{font-size:13px!important;padding:6px 0 calc(6px + env(safe-area-inset-bottom))!important}

/* ===== MENU UTAMA (.ttl) & CHAPTER SELECT (.cs) ===== */
html.mp body #app .ttl,html.mp body #app .cs{width:100%!important;height:100%!important;max-height:100%!important;overflow:hidden!important;box-sizing:border-box!important}
html.mp body #app .ttl .tt{font-size:clamp(40px,16vw,90px)!important;line-height:1!important}
html.mp body #app .ttl .tm{max-width:94%!important}
html.mp body #app .ttl .ti{font-size:clamp(18px,6vw,28px)!important}
html.mp body #app .cs{display:flex!important;flex-direction:column!important}
html.mp body #app .cs .cl{flex:0 0 auto!important;width:100%!important;max-height:22%!important;overflow:hidden!important}
html.mp body #app .cs .cr{flex:1 1 0!important;min-height:0!important;width:100%!important;overflow-y:auto!important;padding:8px 10px calc(10px + env(safe-area-inset-bottom))!important;box-sizing:border-box!important}
html.mp body #app .cs .cp{flex-wrap:wrap!important}
html.mp body #app .cs .eph{font-size:14px!important;margin:10px 0 2px 4px!important;padding:2px 12px!important}

/* ===== UMUM: #app dari style.css punya padding & min-height 100vh ===== */
html.mp body #app{padding:calc(6px + env(safe-area-inset-top)) 8px calc(6px + env(safe-area-inset-bottom))!important;min-height:0!important}
html.mp body #app .hb{margin:calc(-6px - env(safe-area-inset-top)) -8px calc(-6px - env(safe-area-inset-bottom))!important;width:calc(100% + 16px)!important;height:calc(100% + 12px + env(safe-area-inset-top) + env(safe-area-inset-bottom))!important}
html.mp body #app button{min-width:0!important;font-size:15px!important;padding:8px 18px 8px 12px!important;margin:2px!important}
html.mp body #app .hb button,html.mp body #app .end button,html.mp body #app .cs button{margin:0}
html.mp body #app .logo{font-size:clamp(44px,18vw,90px)!important;margin:16px 0 0!important}
html.mp body #app .sub{font-size:13px!important;margin:4px 0 14px!important}
html.mp body #app .banner{font-size:20px!important;padding:4px 16px!important}

/* ===== BATTLE (.stage / .foes / .hud) ===== */
html.mp body #app .stage{height:100%!important;min-height:0!important;justify-content:space-between!important;gap:4px!important;overflow:hidden!important}
html.mp body #app .foes{flex-wrap:wrap!important;gap:6px!important;margin-top:4px!important;flex:1 1 auto;align-content:center!important;min-height:0}
html.mp body #app .foe{flex:1 1 28%!important;min-width:0!important;max-width:48%!important;margin-top:46px!important;padding:6px 8px!important;border-bottom-width:5px!important}
html.mp body #app .foe .tag{font-size:14px!important}
html.mp body #app .fs{width:96px!important;height:120px!important;margin:-54px auto 4px!important}
html.mp body #app .em{font-size:56px!important;margin:-44px auto 4px!important}
html.mp body #app .dmg{font-size:22px!important}
html.mp body #app .log{font-size:11px!important;min-height:0!important;height:16vh!important;max-height:16vh!important;overflow-y:auto!important;margin:4px 0!important;padding:4px 10px!important}
html.mp body #app .hud{flex-direction:column!important;align-items:stretch!important;flex-wrap:nowrap!important;gap:6px!important}
html.mp body #app .cmd{flex-direction:row!important;flex-wrap:wrap!important;gap:4px!important;width:100%!important}
html.mp body #app .cmd button{flex:1 1 30%!important;font-size:14px!important;padding:8px 6px!important;text-align:center!important;clip-path:none!important;margin:0!important}
html.mp body #app .cmd button:first-child{flex:1 1 100%!important;font-size:18px!important;min-width:0!important}
html.mp body #app .cmd button:hover:not(:disabled){transform:none!important}
html.mp body #app .party{display:flex!important;flex-wrap:wrap!important;gap:4px!important;min-width:0!important;width:100%!important}
html.mp body #app .pc{flex:1 1 46%!important;max-width:49%!important;margin:0!important;padding:3px 8px!important;font-size:12px!important;border-left-width:6px!important}
html.mp body #app .pc.on{transform:skew(-8deg)!important;box-shadow:0 0 0 2px #fff}
html.mp body #app .pc small{font-size:10px!important}
html.mp body #app .spr.pt{width:34px!important;height:34px!important;margin-right:6px!important}
html.mp body #app .card{max-width:100%!important;font-size:13px!important;padding:4px 10px!important}

/* ===== DIALOG / CERITA (.scene / .dlg / .dp) ===== */
html.mp body #app .scene{min-height:0!important;height:100%!important}
html.mp body #app .dlg{width:96vw!important;max-width:96vw!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;min-height:0!important;padding:22px 14px 10px!important;border-width:3px!important;box-shadow:5px 5px #e5173f!important}
html.mp body #app .dlg .who,html.mp .dlg .who{font-size:15px!important;top:-16px!important;left:12px!important;padding:1px 16px!important}
html.mp body .dlg p{font-size:15px!important;min-height:48px!important}
html.mp body .dlg{width:96vw!important;max-width:96vw!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;padding:22px 14px 10px!important;min-height:0!important}
html.mp body #app .dp{left:0!important;bottom:calc(150px + env(safe-area-inset-bottom))!important;width:70vw!important;height:min(48vh,460px)!important}
html.mp body #app .dp:not(.ok){width:110px!important;height:140px!important}
`;
const st=document.createElement('style');st.id='mobile-portrait';st.textContent=css;document.head.appendChild(st);

/* ---------- 3. deteksi portrait + tinggi layar sebenarnya ---------- */
const root=document.documentElement;
const fit=()=>{
 const h=window.innerHeight,w=window.innerWidth;
 const phone=Math.min(w,h)<=600&&(matchMedia('(pointer:coarse)').matches||'ontouchstart' in window);
 const land=w>h,rot=phone&&land;           /* HP + landscape = putar game 90 derajat */
 root.style.setProperty('--vh',h+'px');
 root.style.setProperty('--aw',(rot?h:w)+'px');   /* lebar game */
 root.style.setProperty('--ah',(rot?w:h)+'px');   /* tinggi game */
 root.classList.toggle('mp',!land||rot);   /* mode portrait (asli atau hasil putar) */
 root.classList.toggle('mpr',rot);
 /* pindahkan style ke paling akhir <head> supaya tetap menang atas CSS lain */
 if(st.parentNode&&st.nextSibling)document.head.appendChild(st)};
fit();
['resize','orientationchange'].forEach(e=>window.addEventListener(e,()=>setTimeout(fit,60)));
if(window.visualViewport)window.visualViewport.addEventListener('resize',fit);

/* ---------- 4. fullscreen + kunci portrait pada sentuhan pertama ---------- */
const goFull=()=>{
 const d=document.documentElement,rq=d.requestFullscreen||d.webkitRequestFullscreen||d.msRequestFullscreen;
 const done=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('portrait').catch(()=>{})}catch(e){}setTimeout(fit,150)};
 if(rq&&!document.fullscreenElement&&!document.webkitFullscreenElement){
  try{const p=rq.call(d,{navigationUI:'hide'});p&&p.then?p.then(done).catch(()=>{}):done()}catch(e){}
 }else done()};
const once=()=>{goFull();
 /* kalau user keluar fullscreen (tombol back), masuk lagi di sentuhan berikutnya */
};
['pointerdown','touchend','click'].forEach(e=>document.addEventListener(e,()=>{
 if(!document.fullscreenElement&&!document.webkitFullscreenElement)once()},{passive:true}));

/* cegah pull-to-refresh, pinch-zoom, dan scroll halaman; scroll di dalam area kartu tetap jalan */
document.addEventListener('touchmove',e=>{
 if(e.touches&&e.touches.length>1){e.preventDefault();return}
 let n=e.target;
 while(n&&n!==document.body){
  if(n.scrollHeight>n.clientHeight+1||n.scrollWidth>n.clientWidth+1){
   const o=getComputedStyle(n);if(/(auto|scroll)/.test(o.overflowY+o.overflowX))return}
  n=n.parentNode}
 e.preventDefault()},{passive:false});
['gesturestart','gesturechange','dblclick'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault()));
document.addEventListener('contextmenu',e=>e.preventDefault());
})();