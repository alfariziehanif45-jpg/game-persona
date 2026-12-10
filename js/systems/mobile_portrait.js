/* =====================================================================
   MOBILE LANDSCAPE + FULLSCREEN  (selalu tampil miring/landscape di HP)
   ---------------------------------------------------------------------
   1. Saat dijalankan di HP:
      - Mengunci ke tampilan LANDSCAPE (miring), BUKAN portrait (tegak):
        * Mencoba screen.orientation.lock('landscape') saat load & fullscreen
        * Jika browser masih portrait (w <= h), memutar seluruh body 90 derajat
          secara otomatis (html.ml.mlr) agar game langsung tampil landscape penuh
      - Masuk fullscreen otomatis saat layar disentuh (bila browser mendukung)
      - Mengunci halaman tepat 1 layar penuh (tidak geser atas/bawah)
   2. Semua layar (Menu, Hub, Fuse, Death World, Parallel World, Archive,
      Chapter Select, Dialog, Atur Tim, Battle, Finale, Ending) ditata ulang
      untuk ukuran HP landscape agar tidak ada tombol/elemen yang tertutupi
      atau terpotong.
   ===================================================================== */
(()=>{
if(window.__mobilePortrait)return;window.__mobilePortrait=1;

/* ---------- 1. meta viewport: tanpa zoom, memenuhi area notch ---------- */
let vp=document.querySelector('meta[name=viewport]');
if(!vp){vp=document.createElement('meta');vp.name='viewport';document.head.appendChild(vp)}
vp.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';
[['mobile-web-app-capable','yes'],['apple-mobile-web-app-capable','yes'],['theme-color','#000000']].forEach(([n,c])=>{
 if(!document.querySelector(`meta[name="${n}"]`)){const m=document.createElement('meta');m.name=n;m.content=c;document.head.appendChild(m)}});

/* ---------- 2. CSS MOBILE LANDSCAPE (memakai % dan --aw/--ah, bebas vw/vh) ---------- */
const css=`
html.ml,html.ml body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;overflow:hidden!important;overscroll-behavior:none!important;background:#000!important;-webkit-text-size-adjust:100%;touch-action:manipulation}
html.ml body{position:fixed!important;top:0!important;left:0!important;right:auto!important;bottom:auto!important;width:var(--aw,100%)!important;height:var(--ah,100%)!important;max-width:none!important;max-height:none!important;overflow:hidden!important}
html.ml body::after{display:none!important}
/* HP masih portrait (w <= h): putar body 90 derajat agar tampilan tetap miring/landscape penuh */
html.ml.mlr body{transform-origin:0 0!important;transform:translateX(var(--ah,100%)) rotate(90deg)!important}
html.ml #app{position:relative!important;inset:auto!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;transform:none!important;aspect-ratio:auto!important}
html.ml *{-webkit-tap-highlight-color:transparent}
/* Matikan animasi wipe di HP agar tidak menutupi tombol/layar saat transisi */
html.ml body #app .wipe{display:none!important}

/* ===== MENU UTAMA / DIFFICULTY / SLOT (.ttl) ===== */
html.ml body #app .ttl{width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow:hidden!important;box-sizing:border-box!important;display:grid!important;grid-template-columns:1.1fr .9fr!important;grid-template-rows:auto auto 1fr!important;grid-template-areas:"menu title" "menu banner" "cap cap"!important;gap:4px 14px!important;padding:calc(8px + env(safe-area-inset-top)) calc(14px + env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) calc(14px + env(safe-area-inset-left))!important}
html.ml body #app .ttl .tr{width:64%!important;right:-4%!important;opacity:.8!important}
html.ml body #app .ttl .tt{grid-area:title!important;justify-self:end!important;align-self:start!important;max-width:100%!important}
html.ml body #app .ttl .tt .rl{font-size:clamp(26px,calc(5.6 * var(--aw,640px) / 100),48px)!important;padding:0 .08em!important}
html.ml body #app .ttl .tb{grid-area:banner!important;justify-self:end!important;align-self:start!important;margin-top:2px!important;font-size:11px!important;padding:3px 12px!important;max-width:100%!important}
html.ml body #app .ttl .tm{grid-area:menu!important;align-self:center!important;max-height:100%!important;overflow-y:auto!important;overflow-x:hidden!important;gap:7px!important;padding:4px 2px!important;-webkit-overflow-scrolling:touch}
html.ml body #app .ttl .ti{display:flex!important;flex-wrap:wrap!important;align-items:center!important;white-space:normal!important;max-width:100%!important;margin:0!important;line-height:1.25!important}
html.ml body #app .ttl .ti .rl{font-size:clamp(14px,calc(2.5 * var(--aw,640px) / 100),23px)!important;padding:0 3px!important;margin:.5px!important}
html.ml body #app .ttl .ti .sp{width:6px!important}
html.ml body #app .ttl .ti:nth-child(2){margin-left:10px!important}
html.ml body #app .ttl .ti:nth-child(3){margin-left:4px!important}
html.ml body #app .ttl .ti:nth-child(4){margin-left:12px!important}
html.ml body #app .ttl .ti:hover:not(:disabled),html.ml body #app .ttl .ti:focus{transform:translateX(8px) scale(1.03)!important}
html.ml body #app .ttl .tc{grid-area:cap!important;align-self:end!important;max-width:100%!important}
html.ml body #app .ttl .tc .rl{font-size:15px!important;padding:0 4px!important}
html.ml body #app .ttl .tc small{font-size:11px!important;padding:3px 10px!important;margin-top:4px!important}
html.ml body #app .ttl .tp{display:none!important}

/* ===== HUB (.hb) ===== */
html.ml body #app .hb{display:grid!important;grid-template-columns:188px minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr) auto!important;width:100%!important;height:100%!important;overflow:hidden!important;border:0!important;box-shadow:none!important}
html.ml body #app .hb::after{display:none!important}
html.ml body #app .hb .hbt{grid-column:1!important;grid-row:1/3!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;gap:5px!important;padding:calc(6px + env(safe-area-inset-top)) 6px calc(6px + env(safe-area-inset-bottom)) calc(6px + env(safe-area-inset-left))!important;overflow-y:auto!important;overflow-x:hidden!important;background:#000!important;box-shadow:3px 0 0 #e60012!important;-webkit-overflow-scrolling:touch}
html.ml body #app .hb .hbk{margin:0!important;font-size:10px!important;line-height:1.2!important;padding:3px 7px!important;box-shadow:2px 2px 0 #e60012!important;white-space:normal!important;max-width:100%!important;transform:skewX(-8deg)!important}
html.ml body #app .hb .tabs{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important;width:100%!important;flex:0 0 auto!important;margin:0!important;padding:0!important;max-height:none!important;overflow:visible!important;background:transparent!important}
html.ml body #app .hb .tb3,html.ml body #app .hb .tb3:nth-child(n){margin:0!important;margin-left:0!important;padding:4px 3px!important;font-size:9.5px!important;line-height:1.15!important;letter-spacing:.2px!important;text-align:center!important;clip-path:none!important;transform:skewX(-7deg)!important;border:1.5px solid #fff!important;background:#16161c!important;color:#fff!important;white-space:normal!important;word-break:break-word!important;border-radius:0!important}
html.ml body #app .hb .tb3:hover,html.ml body #app .hb .tb3:nth-child(n):hover{transform:skewX(-7deg)!important;background:#e60012!important;color:#fff!important}
html.ml body #app .hb .tb3.on,html.ml body #app .hb .tb3.on:nth-child(n){background:#fff!important;color:#000!important;box-shadow:2px 2px 0 #e60012!important;transform:skewX(-7deg)!important;z-index:2!important}
html.ml body #app .hb .yen{margin:auto 0 0!important;align-self:flex-start!important;font-size:14px!important;line-height:1.2!important;padding:2px 9px!important;background:#ffd400!important;color:#000!important;border:2px solid #000!important;box-shadow:2px 2px 0 #fff!important;text-shadow:none!important;transform:skewX(-8deg)!important}

html.ml body #app .hb .hbm,html.ml body #app .hb .hbm.pgm{grid-column:2!important;grid-row:1!important;display:flex!important;flex-direction:column!important;min-height:0!important;width:100%!important;overflow:hidden!important}
html.ml body #app .hb .hbs,html.ml body #app .hb .hbm.pgm>.hbs{flex:0 0 auto!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;gap:6px!important;padding:5px 8px!important;overflow-x:auto!important;overflow-y:hidden!important;border-right:0!important;border-bottom:2px solid rgba(255,255,255,.25)!important;-webkit-overflow-scrolling:touch}
html.ml body #app .hb .hbs:empty{display:none!important}
html.ml body #app .hb .hbs .por,html.ml body #app .hb .hbs .hbh,html.ml body #app .hb .hbm.pgm>.hbs .por,html.ml body #app .hb .hbm.pgm>.hbs .hbh{display:none!important}
html.ml body #app .hb .si{flex:0 0 auto!important;width:auto!important;font-size:12px!important;padding:3px 9px 3px 4px!important;gap:5px!important;border:1.5px solid #fff!important;border-left-width:5px!important;white-space:nowrap!important;transform:skewX(-8deg)!important}
html.ml body #app .hb .si.on,html.ml body #app .hb .si:hover{transform:skewX(-8deg)!important;box-shadow:2px 2px 0 #e60012!important}
html.ml body #app .hb .pw{width:22px!important;height:22px!important}

/* area isi hub */
html.ml body #app .hb .hbp{flex:1 1 0!important;min-height:0!important;width:100%!important;max-width:100%!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;padding:8px 10px!important;align-content:start!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch}
html.ml body #app .hb .hbp.pg,html.ml body #app .hb .hbm.pgm>.hbp.pg{flex:1 1 0!important;min-height:0!important;width:100%!important;max-width:100%!important;display:grid!important;flex-direction:unset!important;grid-template-columns:repeat(auto-fill,minmax(118px,1fr))!important;gap:7px!important;padding:8px 10px!important;align-content:start!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch}
html.ml body #app .hb .hbp.pg>.pc{flex:none!important;width:100%!important;max-width:none!important;height:132px!important;margin:0!important;transform:skewX(-3deg)!important;border-width:2px!important;box-shadow:3px 3px 0 #000!important;animation:none!important}
html.ml body #app .hb .hbp.pg>.pc:nth-child(3n+2),html.ml body #app .hb .hbp.pg>.pc:hover{transform:skewX(-3deg)!important}
html.ml body #app .hb .hbp.pg>.pc.eq{box-shadow:3px 3px 0 #ffd400!important}
html.ml body #app .hb .pi{font-size:30px!important}
html.ml body #app .hb .pn{font-size:11px!important;height:24px!important;padding:3px 2px 0!important}
html.ml body #app .hb .ps{font-size:9px!important;letter-spacing:0!important}
html.ml body #app .hb .pm{font-size:8px!important}
html.ml body #app .hb .pk{font-size:8px!important;top:3px!important;left:3px!important;padding:0 5px!important}
html.ml body #app .hb .pa{min-height:22px!important;padding:0 3px 4px!important}
html.ml body #app .hb .pa .bb{font-size:10px!important;padding:1px 6px!important}
html.ml body #app .hb .hbp.pg>.dtl{grid-column:1/-1!important;position:sticky!important;top:0!important;z-index:6!important;font-size:11px!important;line-height:1.25!important;min-height:0!important;max-height:66px!important;overflow-y:auto!important;padding:4px 10px!important;border-width:2px!important;box-shadow:3px 3px 0 #e60012!important;transform:skewX(-4deg)!important}
html.ml body #app .hb .dtl b{font-size:14px!important}
html.ml body #app .hb .hbp.pg>.kc{grid-column:1/-1!important;width:100%!important}

/* kartu info */
html.ml body #app .hb .kc{grid-template-columns:34px 1fr!important;column-gap:8px!important;min-height:0!important;padding:6px 8px 6px 0!important;border-width:2px!important;box-shadow:3px 3px 0 #e60012!important;transform:skewX(-4deg)!important;animation:none!important}
html.ml body #app .hb .kc:hover{transform:skewX(-4deg)!important}
html.ml body #app .hb .kc.eq{box-shadow:3px 3px 0 #ffd400!important}
html.ml body #app .hb .kc>b{font-size:14px!important;margin:-6px 0 -6px 0!important}
html.ml body #app .hb .kc>span{font-size:14px!important;margin-bottom:2px!important}
html.ml body #app .hb .kc>small{font-size:10.5px!important;line-height:1.3!important;margin-top:2px!important}
html.ml body #app .hb .kc>div{gap:5px!important;margin-top:5px!important}
html.ml body #app .hb .kc.wide{grid-column:1/-1!important}
html.ml body #app .hb .bb{font-size:11px!important;padding:3px 9px!important;box-shadow:2px 2px 0 #000!important}
html.ml body #app .hb .bar{height:8px!important}
html.ml body #app .hb .wm{display:none!important}

/* footer hub: semua tombol pas 1 baris dan tidak ada yang terpotong */
html.ml body #app .hb .hbf{grid-column:2!important;grid-row:2!important;display:flex!important;flex-wrap:wrap!important;justify-content:flex-end!important;align-items:center!important;gap:5px!important;padding:5px calc(8px + env(safe-area-inset-right)) calc(5px + env(safe-area-inset-bottom)) 8px!important;background:#000!important;box-shadow:0 -3px 0 #fff!important}
html.ml body #app .hb .hbf button{font-size:11px!important;padding:5px 9px!important;box-shadow:2px 2px 0 #e60012!important;white-space:nowrap!important;flex:0 1 auto!important}
html.ml body #app .hb .hbf #go{font-size:13px!important;padding:5px 12px!important;border-width:2px!important;box-shadow:2px 2px 0 #fff!important;flex:1 1 auto!important;min-width:90px!important;text-align:center!important}
html.ml body #app .hb .hbf #lg{font-size:10px!important;padding:5px 7px!important;flex:0 1 auto!important;max-width:105px!important;overflow:hidden!important;text-overflow:ellipsis!important}

/* ===== FUSE TAB (.fz) ===== */
html.ml body #app .fz{gap:10px!important;font-size:12px!important}
html.ml body #app .fz .fz-top{gap:6px!important}
html.ml body #app .fz .fz-ttl{font-size:20px!important;padding:4px 12px!important}
html.ml body #app .fz .fz-who{font-size:13px!important;padding:4px 10px!important}
html.ml body #app .fz .fz-tabs{margin-left:0!important}
html.ml body #app .fz .fz-tab{font-size:12px!important;padding:5px 12px!important}
html.ml body #app .fz .fz-yen{font-size:15px!important;padding:4px 10px!important}
html.ml body #app .fz .fz-help{padding:6px 10px!important;font-size:11px!important}
html.ml body #app .fz .fz-bench{flex-direction:column!important;gap:8px!important}
html.ml body #app .fz .fz-slots{flex:0 0 auto!important;gap:8px!important;flex-wrap:nowrap!important}
html.ml body #app .fz .fz-slot{min-width:0!important;min-height:86px!important;padding:6px 4px!important;gap:4px!important}
html.ml body #app .fz .fz-slots .fz-slot+.fz-slot::before{left:-10px!important;font-size:16px!important;margin-top:-10px!important}
html.ml body #app .fz .fz-n{width:18px!important;height:18px!important;font-size:10px!important;line-height:18px!important;left:4px!important;top:4px!important}
html.ml body #app .fz .fz-ico{font-size:22px!important}
html.ml body #app .fz .fz-nm{font-size:12px!important}
html.ml body #app .fz .fz-arrow{display:none!important}
html.ml body #app .fz .fz-res{flex:0 0 auto!important;min-width:0!important;width:100%!important;padding:8px 10px!important;gap:5px!important}
html.ml body #app .fz .fz-rname{font-size:20px!important}
html.ml body #app .fz .fz-qq{font-size:28px!important}
html.ml body #app .fz .fz-go{font-size:16px!important;padding:7px 18px!important}
html.ml body #app .fz .fz-recs{grid-template-columns:1fr!important}
html.ml body #app .fz .fz-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
html.ml body #app .fz .fz-card{padding:7px 9px!important;gap:4px!important}
html.ml body #app .fz .fz-card .fz-ico{font-size:18px!important}
html.ml body #app .fz .fz-card .fz-nm{font-size:13px!important}
html.ml body #app .fz .fz-ord{right:-5px!important;top:-7px!important;width:20px!important;height:20px!important;font-size:12px!important;line-height:17px!important}

/* ===== ENDING / TAMAT (.end) ===== */
html.ml body #app .end{flex-direction:row!important;flex-wrap:wrap!important;width:100%!important;height:100%!important;overflow:hidden!important}
html.ml body #app .end .endl{width:46%!important;flex:none!important;gap:6px!important;padding:10px 14px 36px!important;overflow-y:auto!important;max-height:100%!important}
html.ml body #app .end .endk{font-size:12px!important;padding:2px 12px!important}
html.ml body #app .end .endt{font-size:48px!important;text-shadow:4px 4px 0 #e60012,6px 6px 0 #000!important}
html.ml body #app .end .ends{font-size:11px!important;line-height:1.35!important;padding:6px 10px!important;max-width:100%!important}
html.ml body #app .end .menu{flex-direction:row!important;flex-wrap:wrap!important;gap:6px!important;margin:4px 0 0!important}
html.ml body #app .end .menu button{width:auto!important;flex:1 1 44%!important;font-size:13px!important;padding:6px 10px!important;text-align:center!important;box-shadow:3px 3px 0 #e60012!important;min-width:0!important}
html.ml body #app .end .endr{flex:1 1 0!important;min-height:0!important;width:auto!important;gap:8px!important;padding:8px 12px 38px!important;overflow-y:auto!important;align-content:start!important;-webkit-overflow-scrolling:touch}
html.ml body #app .end .endh{font-size:14px!important;padding:3px 12px!important}
html.ml body #app .end .er{padding:5px 10px!important;border-width:2px!important;box-shadow:3px 3px 0 #e60012!important;animation:none!important}
html.ml body #app .end .er small{font-size:9px!important}
html.ml body #app .end .er b{font-size:18px!important}
html.ml body #app .end .endf{position:absolute!important;left:0!important;right:0!important;bottom:0!important;font-size:12px!important;padding:4px 0 calc(4px + env(safe-area-inset-bottom))!important}

/* ===== CHAPTER SELECT (.cs) ===== */
html.ml body #app .cs{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;gap:10px!important;overflow:hidden!important}
html.ml body #app .cs .cl{flex:0 0 240px!important;width:240px!important;min-width:0!important;height:100%!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch}
html.ml body #app .cs .cc{width:220px!important;height:220px!important;top:-40px!important;left:-60px!important}
html.ml body #app .cs .ci{padding:calc(8px + env(safe-area-inset-top)) 10px 6px!important}
html.ml body #app .cs .tb2{font-size:17px!important;padding:4px 12px!important;border-left-width:6px!important}
html.ml body #app .cs #cd{margin-top:8px!important;font-size:13px!important;padding:6px 10px!important;max-width:100%!important;box-shadow:4px 4px #e5173f!important}
html.ml body #app .cs #cd small{font-size:11px!important}
html.ml body #app .cs .cr{flex:1 1 0!important;min-height:0!important;width:auto!important;overflow-y:auto!important;overflow-x:hidden!important;gap:10px!important;padding:8px 10px calc(10px + env(safe-area-inset-bottom))!important;-webkit-overflow-scrolling:touch}
html.ml body #app .cs .cp{grid-template-columns:46px 1fr!important;padding:7px 10px!important;transform:skewX(-4deg)!important;box-shadow:4px 4px #e5173f!important}
html.ml body #app .cs .cp:hover:not(.lock){transform:skewX(-4deg)!important}
html.ml body #app .cs .cn{font-size:24px!important}
html.ml body #app .cs .ct{display:flex!important;flex-wrap:wrap!important;align-items:center!important;line-height:1.25!important}
html.ml body #app .cs .ct .rl{font-size:12px!important;padding:0 3px!important;margin:1px!important}
html.ml body #app .cs .ct .sp{width:6px!important}
html.ml body #app .cs .sb{gap:5px!important;margin-top:5px!important}
html.ml body #app .cs .sb button{font-size:11px!important;padding:4px 8px!important}
html.ml body #app .cs .eph{font-size:13px!important;margin:6px 0 2px!important;padding:3px 10px!important}
html.ml body #app .cs #bk{position:sticky!important;bottom:0!important;z-index:5!important;align-self:stretch!important;min-width:0!important;width:100%!important;text-align:center!important;font-size:14px!important;padding:7px!important;margin:4px 0 0!important;background:#e60012!important;color:#fff!important;border:2px solid #fff!important;clip-path:none!important}

/* ===== ATUR TIM SEBELUM BATTLE (.tpk) ===== */
html.ml body #app .tpk{width:100%!important;height:100%!important;overflow:hidden!important}
html.ml body #app .tpk-h{padding:calc(6px + env(safe-area-inset-top)) 12px 6px!important;gap:10px!important;box-shadow:0 3px 0 #fff,0 6px 0 #e60012!important}
html.ml body #app .tpk-h b{font-size:22px!important}
html.ml body #app .tpk-h span{font-size:13px!important;padding:2px 10px!important}
html.ml body #app .tpk-foe{padding:5px 12px!important;font-size:12px!important;max-height:42px!important;overflow-y:auto!important}
html.ml body #app .tpk-g{flex:1 1 0!important;min-height:0!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;padding:10px 12px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch}
html.ml body #app .tpk-c{padding:8px 10px!important;gap:10px!important;transform:skewX(-4deg)!important;box-shadow:4px 4px 0 #555!important}
html.ml body #app .tpk-c.on{box-shadow:4px 4px 0 #ffd400!important}
html.ml body #app .tpk-c:hover{transform:skewX(-4deg)!important}
html.ml body #app .tpk-p{width:48px!important;height:48px!important}
html.ml body #app .tpk-i b{font-size:16px!important}
html.ml body #app .tpk-i small{font-size:11px!important}
html.ml body #app .tpk-n{right:6px!important;top:-8px!important;min-width:24px!important;height:24px!important;font-size:12px!important}
html.ml body #app .tpk-f{padding:6px 12px calc(6px + env(safe-area-inset-bottom))!important;gap:10px!important;box-shadow:0 -3px 0 #fff,0 -6px 0 #e60012!important}
html.ml body #app .tpk-f #tpkm{font-size:11px!important;line-height:1.25!important}
html.ml body #app .tpk-f button{flex:0 0 auto!important;min-width:0!important;font-size:16px!important;padding:6px 18px!important;box-shadow:3px 3px 0 #fff!important}

/* ===== BATTLE P5 (.bt) - tata letak 2 kolom landscape penuh ===== */
html.ml body #app .bt{position:relative!important;width:100%!important;height:100%!important;min-height:0!important;border:0!important;box-shadow:none!important;display:grid!important;grid-template-columns:1.05fr 1fr!important;grid-template-rows:auto auto minmax(0,1fr) auto!important;gap:4px 8px!important;padding:calc(4px + env(safe-area-inset-top)) calc(8px + env(safe-area-inset-right)) calc(4px + env(safe-area-inset-bottom)) calc(8px + env(safe-area-inset-left))!important;overflow:hidden!important}
html.ml body #app .bt .bkeys{display:none!important}
html.ml body #app .bt .bfloor{opacity:.35!important}

html.ml body #app .bt .bbar,html.ml body #app .bt .bbar.big{grid-column:1/-1!important;grid-row:1!important;position:relative!important;top:auto!important;left:auto!important;right:auto!important;transform:none!important;width:100%!important;min-width:0!important;max-width:none!important;padding:2px 4px!important;z-index:4!important}
html.ml body #app .bt .bb-t{gap:6px!important;margin-bottom:2px!important}
html.ml body #app .bt .bb-t b,html.ml body #app .bt .bb-t b.lg{font-size:16px!important;letter-spacing:1px!important}
html.ml body #app .bt .bb-t span{font-size:12px!important}
html.ml body #app .bt .bb-ph i{font-size:11px!important;padding:0 6px!important}
html.ml body #app .bt .bb-hp{height:10px!important;border-width:2px!important;box-shadow:2px 2px 0 #000!important}
html.ml body #app .bt .bb-pn{font-size:11px!important}
html.ml body #app .bt .bb-w{font-size:10px!important;margin-top:2px!important}
html.ml body #app .bt .bb-l{font-size:10px!important;margin-top:2px!important}
html.ml body #app .bt .bb-u{font-size:11px!important;padding:1px 8px!important}

html.ml body #app .bt .aog{grid-column:2!important;grid-row:2!important;position:relative!important;top:auto!important;right:auto!important;left:auto!important;width:100%!important;display:flex!important;align-items:center!important;gap:6px!important;transform:none!important;padding:2px 4px!important;font-size:11px!important;z-index:4!important}
html.ml body #app .bt .aog b{font-size:11px!important;white-space:nowrap!important}
html.ml body #app .bt .aog .aob{flex:1 1 auto!important;height:9px!important;border-width:2px!important}
html.ml body #app .bt .aog span{font-size:10px!important;white-space:nowrap!important}
html.ml body #app .bt .aog br{display:none!important}
html.ml body #app .bt .aog .chp{margin-top:0!important;font-size:10px!important;padding:0 5px!important}

html.ml body #app .bt .bbn,html.ml body #app .bt .bbn.bs,html.ml body #app .bt .bbn.bs.bsx{grid-column:1!important;grid-row:2!important;position:relative!important;align-self:center!important;justify-self:start!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;zoom:1!important;padding:2px 12px 2px 8px!important;gap:6px!important;box-shadow:3px 3px #e5173f!important;transform:skewX(-10deg)!important;z-index:4!important;max-width:96%!important}
html.ml body #app .bt .bbn span{font-size:14px!important;padding:0 4px!important}
html.ml body #app .bt .bbn b{font-size:15px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}

html.ml body #app .bt .bfoes{grid-column:1!important;grid-row:3!important;position:relative!important;min-height:0!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;display:flex!important;flex-wrap:wrap!important;justify-content:center!important;align-content:center!important;gap:6px!important;padding:2px!important;overflow-y:auto!important;overflow-x:hidden!important;z-index:3!important;-webkit-overflow-scrolling:touch}
html.ml body #app .bt .bf{flex:1 1 30%!important;min-width:90px!important;max-width:48%!important;width:auto!important;padding:3px!important}
html.ml body #app .bt .bf .em{font-size:38px!important;line-height:1.05!important;margin:0 auto!important}
html.ml body #app .bt .bf .hp{width:84%!important;max-width:110px!important;height:7px!important}
html.ml body #app .bt .bf .lock{width:46px!important;height:46px!important;margin-left:-23px!important;top:0!important;border-width:3px!important}
html.ml body #app .bt .bf.t .lock::after{font-size:20px!important;right:-12px!important;top:-6px!important}
html.ml body #app .bt .einf{white-space:normal!important;font-size:10px!important;line-height:1.25!important;margin-top:2px!important}
html.ml body #app .bt .einf u{font-size:10px!important;min-width:16px!important;padding:0 3px!important}
html.ml body #app .bt .dmg{font-size:18px!important;top:-4px!important;right:2px!important;padding:0 6px!important}

html.ml body #app .bt .blog{grid-column:1!important;grid-row:4!important;position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:100%!important;min-width:0!important;max-width:none!important;max-height:44px!important;overflow-y:auto!important;font-size:11px!important;line-height:1.25!important;padding:3px 8px!important;margin:0!important;z-index:4!important;-webkit-overflow-scrolling:touch}

html.ml body #app .bt .pmh,html.ml body #app .bt .pmh.cmp,html.ml body #app .bt .pmh.many,html.ml body #app .bt .pmh.many.cmp{grid-column:2!important;grid-row:4!important;position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:100%!important;max-height:76px!important;overflow-y:auto!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important;pointer-events:auto!important;z-index:5!important}
html.ml body #app .bt .pw{transform:none!important;overflow:visible!important}
html.ml body #app .bt .pw.on{transform:none!important}
html.ml body #app .bt .pw.on .pm{box-shadow:0 0 0 2px #ffd400,inset 0 2px 0 #ffd0e0!important}
html.ml body #app .bt .pm{height:34px!important;clip-path:none!important;border-radius:3px!important}
html.ml body #app .bt .pm-n{width:22px!important}
html.ml body #app .bt .pm-n b{width:16px!important;height:16px!important;font-size:10px!important}
html.ml body #app .bt .pm-p{display:none!important}
html.ml body #app .bt .pm-b{padding:2px 4px!important}
html.ml body #app .bt .pm-nm{font-size:10px!important}
html.ml body #app .bt .pm-r i{height:9px!important;margin-top:1px!important}
html.ml body #app .bt .pm-r i b{font-size:8.5px!important;right:3px!important}

html.ml body #app .bt .btop{display:none!important}

html.ml body #app .bt #cmd.bcl{grid-column:2!important;grid-row:3!important;position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:100%!important;height:100%!important;min-height:0!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;z-index:6!important}
html.ml body #app .bt #cmd .bcol.main{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:auto!important;zoom:1!important;flex:1 1 0!important;min-height:0!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important;align-content:start!important;overflow-y:auto!important;padding:2px!important;-webkit-overflow-scrolling:touch}
html.ml body #app .bt #cmd:has(.bcol.sub) .bcol.main{display:none!important}
html.ml body #app .bt #cmd .bcol.main button{position:relative!important;left:auto!important;top:auto!important;min-width:0!important;width:100%!important;margin:0!important;transform:none!important;padding:4px 7px!important;border:2px solid #fff!important;border-radius:4px!important;background:#16161c!important;clip-path:none!important;text-align:left!important;overflow:hidden!important}
html.ml body #app .bt #cmd .bcol.main button::before{inset:0!important;clip-path:none!important}
html.ml body #app .bt #cmd .bcol.main button:hover:not(:disabled){transform:none!important}
html.ml body #app .bt #cmd .bcol.main button b{font-size:13px!important;line-height:1.05!important;letter-spacing:.5px!important}
html.ml body #app .bt #cmd .bcol.main button i{font-size:9px!important;line-height:1.15!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}

html.ml body #app .bt #cmd .bcol.sub{position:relative!important;left:auto!important;bottom:auto!important;top:auto!important;width:100%!important;max-width:100%!important;max-height:100%!important;flex:1 1 0!important;min-height:0!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important;padding:2px!important;margin:0!important;border:0!important;background:transparent!important;transform:none!important;box-sizing:border-box!important;align-content:start!important;overflow-y:auto!important;overflow-x:hidden!important;animation:none!important;-webkit-overflow-scrolling:touch}
html.ml body #app .bt #cmd .bcol.sub .sk{width:100%!important;margin:0!important;margin-left:0!important;transform:none!important;padding:5px 6px 5px 24px!important;box-shadow:3px 3px 0 #000!important}
html.ml body #app .bt #cmd .bcol.sub .sk:hover:not(.off){transform:none!important}
html.ml body #app .bt #cmd .bcol.sub .sk em{width:20px!important;font-size:12px!important}
html.ml body #app .bt #cmd .bcol.sub .sk b{font-size:13px!important}
html.ml body #app .bt #cmd .bcol.sub .sk i{font-size:9.5px!important;line-height:1.2!important;word-break:break-word!important}
html.ml body #app .bt #cmd .bcol.sub .sk .cdb{right:2px!important;top:-5px!important;min-width:18px!important;height:18px!important;font-size:10px!important}
html.ml body #app .bt #cmd .bcol.sub .sk.back{grid-column:1/-1!important;text-align:center!important;padding:7px!important}

/* overlay battle */
html.ml body .bcast{top:6px!important}
html.ml body .bcast::before{height:68px!important}
html.ml body .bc-in{height:60px!important;gap:10px!important;padding:0 14px 8px!important}
html.ml body .bc-ic{width:38px!important;height:38px!important;font-size:20px!important}
html.ml body .bc-tx small{font-size:10px!important}
html.ml body .bc-tx b{font-size:22px!important;max-width:65%!important}
html.ml body .bc-k{font-size:10px!important;padding:2px 8px!important}
html.ml body .fwbox{width:84%!important;padding:10px 14px!important}
html.ml body .fwbox small{font-size:11px!important}
html.ml body .fwbox b{font-size:14px!important}
html.ml body .syspop{max-width:88%!important;font-size:15px!important;padding:6px 14px!important;text-align:center!important}
html.ml body .fakeov small{font-size:14px!important}
html.ml body .fakeov b{font-size:40px!important}
html.ml body .fakeov i{font-size:15px!important}
html.ml body .intro{font-size:28px!important}

/* ===== DIALOG / CERITA (.scene & #dlg) ===== */
html.ml body #app .scene{position:relative!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
html.ml body #app .scene .pt{left:4%!important;bottom:86px!important;height:72%!important;max-height:260px!important}
html.ml body #app .scene .pt img{max-width:100%!important;object-fit:contain!important}
html.ml body #app .scene .dlg{position:absolute!important;left:3%!important;right:3%!important;width:auto!important;max-width:none!important;transform:skewX(-2deg)!important;bottom:calc(8px + env(safe-area-inset-bottom))!important;min-height:84px!important;max-height:46%!important;padding:16px 14px 8px!important;border-width:3px!important;box-shadow:5px 5px #e5173f!important}
html.ml body #app .scene .dlg .who{font-size:15px!important;top:-15px!important;left:12px!important;padding:1px 14px!important}
html.ml body #app .scene .dlg p{font-size:15px!important;line-height:1.4!important;min-height:38px!important;max-height:110px!important;overflow-y:auto!important}
html.ml body #app .scene .dch{left:20%!important;right:6%!important;top:8%!important;max-height:54%!important;overflow-y:auto!important;gap:8px!important}
html.ml body #app .scene .dch button{font-size:14px!important;padding:8px 14px!important;min-width:0!important}
html.ml body #app .scene .dch button:hover{transform:skewX(-6deg)!important}

html.ml body #dlg .stage{bottom:110px!important}
html.ml body #dlg .sp{height:68%!important}
html.ml body #dlg .box{left:3%!important;right:3%!important;bottom:calc(8px + env(safe-area-inset-bottom))!important;min-height:84px!important;padding:16px 14px 8px!important}
html.ml body #dlg .name{font-size:15px!important;top:-15px!important;left:14px!important;padding:1px 14px!important}
html.ml body #dlg .txt{font-size:15px!important;min-height:38px!important;max-height:100px!important;overflow-y:auto!important}
html.ml body #dlg .choices{left:14%!important;right:10%!important;top:10%!important;gap:8px!important;max-height:55%!important;overflow-y:auto!important}
html.ml body #app #dlg .choices button,html.ml body #dlg .choices button{font-size:14px!important;padding:8px 14px!important;min-width:0!important}

/* ===== FINALE AUTHOR GOD (.fn / .fnf / .fnn / .fne) ===== */
html.ml body #app .fn{width:100%!important;height:100%!important;overflow:hidden!important}
html.ml body #app .fn .fnt{padding:calc(6px + env(safe-area-inset-top)) 12px 6px!important}
html.ml body #app .fn .fnt b{font-size:19px!important;margin-right:8px!important}
html.ml body #app .fn .fnt span{font-size:12px!important}
html.ml body #app .fn .fnl{padding:6px 12px!important;font-size:12px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch}
html.ml body #app .fn .fnp{padding:5px 10px!important;gap:8px!important}
html.ml body #app .fn .fc{min-width:0!important;flex:1 1 44%!important;padding:5px 8px!important;font-size:11px!important}
html.ml body #app .fn .fc b{font-size:15px!important}
html.ml body #app .fn .fnc{padding:6px 10px calc(6px + env(safe-area-inset-bottom))!important;gap:6px!important;min-height:0!important}
html.ml body #app .fn .fnc button{min-width:0!important;flex:1 1 18%!important;font-size:14px!important;padding:6px 10px!important;margin:0!important;clip-path:none!important}
html.ml body #app .fnf{font-size:40px!important;text-align:center!important}
html.ml body #app .fnn div{max-width:86%!important;padding:16px 20px!important;font-size:18px!important}
html.ml body .fne>div{width:88%!important;max-height:86%!important;overflow-y:auto!important;padding:16px 20px!important;font-size:14px!important}
html.ml body .fne h2{font-size:24px!important}
html.ml body .fne button{font-size:17px!important;padding:7px 18px!important;min-width:0!important}

/* ===== PARALLEL WORLD (.pws) ===== */
html.ml body #app .pws{width:100%!important;height:100%!important;overflow:hidden!important}
html.ml body #app .pws .pwt{padding:calc(6px + env(safe-area-inset-top)) 10px 6px!important;gap:6px!important}
html.ml body #app .pws .pwk{font-size:17px!important;padding:4px 12px!important}
html.ml body #app .pws .pwl{font-size:11px!important;padding:2px 8px!important;border-width:2px!important}
html.ml body #app .pws .pwp{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;padding:10px 14px!important;-webkit-overflow-scrolling:touch}
html.ml body #app .pws .pwx,html.ml body #app .pws .pwa{padding:8px 12px!important;transform:skewX(-3deg)!important}
html.ml body #app .pws .pwx b,html.ml body #app .pws .pwa b{font-size:15px!important}
html.ml body #app .pws .pwx button{font-size:12px!important;padding:4px 10px!important;min-width:0!important}
html.ml body #app .pws .pwc{padding:10px 14px!important;transform:skewX(-3deg)!important;box-shadow:4px 4px 0 #7a1fd1!important}
html.ml body #app .pws .pwc b{font-size:18px!important}
html.ml body #app .pws .pwc small{font-size:11.5px!important}
html.ml body #app .pws button{font-size:14px!important;padding:5px 14px!important;min-width:0!important}
html.ml body #app .pws .pwf{padding:6px 12px calc(6px + env(safe-area-inset-bottom))!important;gap:8px!important}
html.ml body #app .pws .pwf button{font-size:14px!important;padding:5px 16px!important}
html.ml body #app .pws.cr .pwp{display:block!important;padding:14px 16px!important}
html.ml body #app .pws .pwr{font-size:14px!important;margin-bottom:14px!important}
html.ml body #app .pws .pwend{font-size:24px!important}

/* ===== ARCHIVE MODAL & MA CORE (.ma-overlay / .p3a) ===== */
html.ml body .ma-panel{width:96%!important;height:92%!important;max-width:none!important;max-height:none!important}
html.ml body .ma-head{padding:6px 10px!important;gap:5px!important}
html.ml body .ma-head .ma-title{font-size:15px!important;letter-spacing:1px!important}
html.ml body .ma-tab{font-size:11px!important;padding:4px 10px!important;min-width:0!important}
html.ml body .ma-close{min-width:0!important;padding:4px 10px!important}
html.ml body .ma-box{width:88%!important}
html.ml body .ma-btn{min-width:0!important;font-size:12px!important}
html.ml body .p3a{padding:10px!important}
html.ml body .p3a-title{font-size:20px!important}
html.ml body .p3a-tab{font-size:11px!important;padding:4px 10px!important;min-width:0!important}
html.ml body .p3a-body{grid-template-columns:220px 1fr!important;gap:10px!important}
html.ml body .p3a-list{max-height:190px!important}
html.ml body .p3a-item{padding:5px 10px!important;min-height:36px!important}
html.ml body .p3a-item.on{margin-left:4px!important}
html.ml body .p3a-item.on:before{display:none!important}
html.ml body .p3a-detail{min-height:130px!important;padding:10px!important}
html.ml body .p3a-port{width:54px!important;height:54px!important;font-size:26px!important}
html.ml body .p3a-dtitle{font-size:18px!important}
html.ml body .p3a-rank{font-size:24px!important}

/* ===== DEATH WORLD ENDING (#dwend) ===== */
html.ml body #dwend{font-size:28px!important;padding:16px!important}
html.ml body #dwend small{font-size:14px!important}
`;

const st=document.createElement('style');
st.id='mobile-portrait';
st.textContent=css;
document.head.appendChild(st);

/* Pastikan #mobile-portrait selalu berada di paling akhir <head> */
const keepLast=()=>{if(st.parentNode&&st.nextSibling)document.head.appendChild(st)};
new MutationObserver(keepLast).observe(document.head,{childList:true});

/* ---------- 3. deteksi HP + paksa landscape (miring) ---------- */
const root=document.documentElement;
const lockLand=()=>{
 try{
  const o=screen.orientation;
  if(o&&typeof o.lock==='function')return o.lock('landscape').catch(()=>{});
 }catch(e){}
 return Promise.resolve();
};
const fit=()=>{
 const vv=window.visualViewport;
 const w=Math.round(vv?vv.width:window.innerWidth);
 const h=Math.round(vv?vv.height:window.innerHeight);
 const coarse=matchMedia('(pointer:coarse)').matches||(!matchMedia('(pointer:fine)').matches&&('ontouchstart' in window||navigator.maxTouchPoints>0));
 const phone=Math.min(w,h)<=650&&coarse;
 const port=h>w;
 const rot=phone&&port; /* HP dipegang tegak -> putar 90 derajat agar tetap miring/landscape */
 root.style.setProperty('--vh',h+'px');
 root.style.setProperty('--aw',(rot?h:w)+'px');
 root.style.setProperty('--ah',(rot?w:h)+'px');
 root.classList.toggle('ml',phone);
 root.classList.toggle('mlr',rot);
 root.classList.remove('mp','mpr');
 if(phone){
  try{if(window.scrollX||window.scrollY)window.scrollTo(0,0)}catch(e){}
 }
 keepLast();
};
fit();
lockLand();
['resize','orientationchange'].forEach(e=>window.addEventListener(e,()=>{fit();setTimeout(fit,80);setTimeout(fit,250)}));
if(window.visualViewport){
 window.visualViewport.addEventListener('resize',fit);
 window.visualViewport.addEventListener('scroll',()=>{if(root.classList.contains('ml'))window.scrollTo(0,0)});
}
window.addEventListener('scroll',()=>{if(root.classList.contains('ml')&&(window.scrollX||window.scrollY))window.scrollTo(0,0)},{passive:true});

/* ---------- 4. fullscreen + kunci landscape pada sentuhan ---------- */
let lastFullTry=0;
const goFull=()=>{
 const now=Date.now();
 if(now-lastFullTry<800)return;
 lastFullTry=now;
 const d=document.documentElement;
 const rq=d.requestFullscreen||d.webkitRequestFullscreen||d.msRequestFullscreen;
 const canFull=document.fullscreenEnabled!==false&&document.webkitFullscreenEnabled!==false;
 const inFull=!!(document.fullscreenElement||document.webkitFullscreenElement);
 const after=()=>{lockLand();setTimeout(fit,60);setTimeout(fit,220)};
 if(rq&&canFull&&!inFull){
  try{
   const p=rq.call(d,{navigationUI:'hide'});
   if(p&&typeof p.then==='function')p.then(after).catch(()=>lockLand());
   else after();
  }catch(e){lockLand()}
 }else{
  lockLand();
 }
};
['touchend','click'].forEach(ev=>document.addEventListener(ev,()=>{
 if(!(document.fullscreenElement||document.webkitFullscreenElement))goFull();
},{passive:true}));
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{
 fit();
 setTimeout(fit,100);
 setTimeout(fit,300);
}));

/* cegah pull-to-refresh, pinch-zoom, dan geser halaman; scroll di dalam area konten tetap jalan */
document.addEventListener('touchmove',e=>{
 if(e.touches&&e.touches.length>1){e.preventDefault();return}
 let n=e.target;
 while(n&&n!==document.body&&n!==document.documentElement){
  if(n.scrollHeight>n.clientHeight+1||n.scrollWidth>n.clientWidth+1){
   const o=getComputedStyle(n);
   if(/(auto|scroll)/.test(o.overflowY+o.overflowX))return;
  }
  n=n.parentNode;
 }
 e.preventDefault();
},{passive:false});
['gesturestart','gesturechange','dblclick'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault()));
document.addEventListener('contextmenu',e=>e.preventDefault());
})();
