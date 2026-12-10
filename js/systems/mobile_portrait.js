/* =====================================================================
   MOBILE PORTRAIT + FULLSCREEN
   ---------------------------------------------------------------------
   1. Saat dibuka di HP (baik posisi portrait maupun landscape):
      - Mengunci ke tampilan portrait (mencoba orientation.lock('portrait')
        dan otomatis memutar body 90 derajat jika HP masih landscape)
      - Masuk fullscreen otomatis pada sentuhan pertama (jika didukung browser)
      - Mengunci halaman tepat 1 layar penuh (tidak perlu geser atas/bawah)
   2. Menata ulang semua layar (Menu, Hub, Fuse, Death World, Parallel World,
      Archive, Chapter Select, Dialog, Atur Tim, Battle, Finale, Ending)
      agar pas di layar HP tanpa bug, tanpa tombol terpotong/tumpang-tindih.
   ===================================================================== */
(()=>{
if(window.__mobilePortrait)return;window.__mobilePortrait=1;

/* ---------- 1. meta viewport: tanpa zoom, memenuhi area notch ---------- */
let vp=document.querySelector('meta[name=viewport]');
if(!vp){vp=document.createElement('meta');vp.name='viewport';document.head.appendChild(vp)}
vp.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';
[['mobile-web-app-capable','yes'],['apple-mobile-web-app-capable','yes'],['theme-color','#000000']].forEach(([n,c])=>{
 if(!document.querySelector(`meta[name="${n}"]`)){const m=document.createElement('meta');m.name=n;m.content=c;document.head.appendChild(m)}});

/* ---------- 2. CSS MOBILE PORTRAIT (memakai % dan --aw/--ah, bebas vw/vh agar aman saat rotasi) ---------- */
const css=`
html.mp,html.mp body{margin:0!important;padding:0!important;width:100%!important;height:100%!important;overflow:hidden!important;overscroll-behavior:none!important;background:#000!important;-webkit-text-size-adjust:100%;touch-action:manipulation}
html.mp body{position:fixed!important;top:0!important;left:0!important;right:auto!important;bottom:auto!important;width:var(--aw,100%)!important;height:var(--ah,100%)!important;max-width:none!important;max-height:none!important;overflow:hidden!important}
html.mp body::after{display:none!important}
/* HP dipegang landscape: putar seluruh body 90 derajat (termasuk #app dan semua popup fixed) */
html.mp.mpr body{transform-origin:0 0!important;transform:translateX(var(--ah,100vh)) rotate(90deg)!important}
html.mp #app{position:relative!important;inset:auto!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;transform:none!important;aspect-ratio:auto!important}
html.mp *{-webkit-tap-highlight-color:transparent}

/* ===== MENU UTAMA / DIFFICULTY / SLOT (.ttl) ===== */
html.mp body #app .ttl{width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow:hidden!important;box-sizing:border-box!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;align-items:stretch!important;gap:8px!important;padding:calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom))!important}
html.mp body #app .ttl .tr{width:100%!important;right:-16%!important;opacity:.72!important}
html.mp body #app .ttl .tt{justify-self:center!important;align-self:center!important;flex-wrap:wrap!important;justify-content:center!important;flex:0 0 auto!important;max-width:100%!important}
html.mp body #app .ttl .tt .rl{font-size:clamp(30px,calc(12 * var(--aw,360px) / 100),56px)!important;padding:0 .08em!important}
html.mp body #app .ttl .tb{align-self:center!important;margin-top:0!important;font-size:12px!important;padding:4px 12px!important;text-align:center!important;max-width:96%!important;flex:0 0 auto!important}
html.mp body #app .ttl .tm{flex:1 1 0!important;min-height:0!important;width:100%!important;max-width:100%!important;overflow-y:auto!important;overflow-x:hidden!important;justify-content:center!important;align-items:flex-start!important;gap:10px!important;padding:6px 4px!important;-webkit-overflow-scrolling:touch}
html.mp body #app .ttl .ti{display:flex!important;flex-wrap:wrap!important;align-items:center!important;white-space:normal!important;max-width:100%!important;margin:0!important;line-height:1.35!important}
html.mp body #app .ttl .ti:nth-child(2){margin-left:10px!important}
html.mp body #app .ttl .ti:nth-child(3){margin-left:4px!important}
html.mp body #app .ttl .ti:nth-child(4){margin-left:12px!important}
html.mp body #app .ttl .ti:hover:not(:disabled),html.mp body #app .ttl .ti:focus{transform:translateX(6px) scale(1.02)!important}
html.mp body #app .ttl .ti .rl{font-size:clamp(15px,calc(4.8 * var(--aw,360px) / 100),24px)!important;padding:0 4px!important;margin:1px!important}
html.mp body #app .ttl .ti .sp{width:7px!important}
html.mp body #app .ttl .tc{flex:0 0 auto!important;width:100%!important;max-width:100%!important}
html.mp body #app .ttl .tc .rl{font-size:16px!important;padding:0 4px!important}
html.mp body #app .ttl .tc small{font-size:12px!important;padding:5px 10px!important;margin-top:6px!important}
html.mp body #app .ttl .tp{display:none!important}

/* ===== HUB (.hb) - mengatasi grid dari hub_p5.js & #hub-top ===== */
html.mp body #app .hb{display:flex!important;flex-direction:column!important;width:100%!important;height:100%!important;overflow:hidden!important;grid-template-columns:none!important;grid-template-rows:none!important;border:0!important;box-shadow:none!important}
html.mp body #app .hb::after{display:none!important}
html.mp body #app .hb .hbt{grid-column:auto!important;grid-row:auto!important;flex:0 0 auto!important;width:100%!important;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;align-content:flex-start!important;justify-content:space-between!important;gap:5px 8px!important;padding:calc(6px + env(safe-area-inset-top)) 8px 7px!important;background:#000!important;box-shadow:0 3px 0 #fff,0 5px 0 #e60012!important;overflow:visible!important}
html.mp body #app .hb .hbk{margin:0!important;font-size:11px!important;line-height:1.2!important;padding:3px 9px!important;box-shadow:2px 2px 0 #e60012!important;white-space:normal!important;max-width:65%!important;transform:skewX(-10deg)!important}
html.mp body #app .hb .yen{margin:0 0 0 auto!important;font-size:15px!important;line-height:1.2!important;padding:2px 10px!important;background:#ffd400!important;color:#000!important;border:2px solid #000!important;box-shadow:2px 2px 0 #fff!important;text-shadow:none!important;transform:skewX(-10deg)!important}
html.mp body #app .hb .tabs{order:3!important;flex:0 0 100%!important;width:100%!important;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;align-content:flex-start!important;justify-content:flex-start!important;gap:4px!important;margin:0!important;padding:2px 0 0!important;max-height:none!important;overflow:visible!important;background:transparent!important}
html.mp body #app .hb .tb3,html.mp body #app .hb .tb3:nth-child(n){flex:1 0 auto!important;margin:0!important;margin-left:0!important;padding:4px 7px!important;font-size:11px!important;line-height:1.15!important;letter-spacing:.3px!important;text-align:center!important;clip-path:none!important;transform:skewX(-10deg)!important;border:1.5px solid #fff!important;background:#16161c!important;color:#fff!important;white-space:nowrap!important;border-radius:0!important}
html.mp body #app .hb .tb3:hover,html.mp body #app .hb .tb3:nth-child(n):hover{transform:skewX(-10deg)!important;background:#e60012!important;color:#fff!important}
html.mp body #app .hb .tb3.on,html.mp body #app .hb .tb3.on:nth-child(n){background:#fff!important;color:#000!important;box-shadow:2px 2px 0 #e60012!important;transform:skewX(-10deg)!important;z-index:2!important}

html.mp body #app .hb .hbm,html.mp body #app .hb .hbm.pgm{grid-column:auto!important;grid-row:auto!important;flex:1 1 0!important;min-height:0!important;width:100%!important;display:flex!important;flex-direction:column!important;overflow:hidden!important}
html.mp body #app .hb .hbs,html.mp body #app .hb .hbm.pgm>.hbs{flex:0 0 auto!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;gap:6px!important;padding:6px 8px!important;overflow-x:auto!important;overflow-y:hidden!important;border-right:0!important;border-bottom:2px solid rgba(255,255,255,.25)!important;-webkit-overflow-scrolling:touch}
html.mp body #app .hb .hbs:empty{display:none!important}
html.mp body #app .hb .hbs .por,html.mp body #app .hb .hbs .hbh,html.mp body #app .hb .hbm.pgm>.hbs .por,html.mp body #app .hb .hbm.pgm>.hbs .hbh{display:none!important}
html.mp body #app .hb .si{flex:0 0 auto!important;width:auto!important;font-size:12px!important;padding:3px 10px 3px 4px!important;gap:6px!important;border:1.5px solid #fff!important;border-left-width:5px!important;white-space:nowrap!important;transform:skewX(-8deg)!important}
html.mp body #app .hb .si.on,html.mp body #app .hb .si:hover{transform:skewX(-8deg)!important;box-shadow:2px 2px 0 #e60012!important}
html.mp body #app .hb .pw{width:24px!important;height:24px!important}

/* area isi hub */
html.mp body #app .hb .hbp{flex:1 1 0!important;min-height:0!important;width:100%!important;max-width:100%!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;padding:8px!important;align-content:start!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch}
html.mp body #app .hb .hbp.pg,html.mp body #app .hb .hbm.pgm>.hbp.pg{flex:1 1 0!important;min-height:0!important;width:100%!important;max-width:100%!important;display:grid!important;flex-direction:unset!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px!important;padding:8px!important;align-content:start!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch}
html.mp body #app .hb .hbp.pg>.pc{flex:none!important;width:100%!important;max-width:none!important;height:142px!important;margin:0!important;transform:skewX(-3deg)!important;border-width:2px!important;box-shadow:3px 3px 0 #000!important;animation:none!important}
html.mp body #app .hb .hbp.pg>.pc:nth-child(3n+2),html.mp body #app .hb .hbp.pg>.pc:hover{transform:skewX(-3deg)!important}
html.mp body #app .hb .hbp.pg>.pc.eq{box-shadow:3px 3px 0 #ffd400!important}
html.mp body #app .hb .pi{font-size:32px!important}
html.mp body #app .hb .pn{font-size:11px!important;height:25px!important;padding:3px 2px 0!important}
html.mp body #app .hb .ps{font-size:9px!important;letter-spacing:0!important}
html.mp body #app .hb .pm{font-size:8px!important}
html.mp body #app .hb .pk{font-size:8px!important;top:3px!important;left:3px!important;padding:0 5px!important}
html.mp body #app .hb .pa{min-height:22px!important;padding:0 3px 4px!important}
html.mp body #app .hb .pa .bb{font-size:10px!important;padding:1px 6px!important}
html.mp body #app .hb .hbp.pg>.dtl{grid-column:1/-1!important;position:sticky!important;top:0!important;z-index:6!important;font-size:11px!important;line-height:1.3!important;min-height:0!important;max-height:86px!important;overflow-y:auto!important;padding:5px 10px!important;border-width:2px!important;box-shadow:3px 3px 0 #e60012!important;transform:skewX(-4deg)!important}
html.mp body #app .hb .dtl b{font-size:15px!important}
html.mp body #app .hb .hbp.pg>.kc{grid-column:1/-1!important;width:100%!important}

/* kartu info */
html.mp body #app .hb .kc{grid-template-columns:36px 1fr!important;column-gap:8px!important;min-height:0!important;padding:8px 8px 8px 0!important;border-width:2px!important;box-shadow:3px 3px 0 #e60012!important;transform:skewX(-4deg)!important;animation:none!important}
html.mp body #app .hb .kc:hover{transform:skewX(-4deg)!important}
html.mp body #app .hb .kc.eq{box-shadow:3px 3px 0 #ffd400!important}
html.mp body #app .hb .kc>b{font-size:15px!important;margin:-8px 0 -8px 0!important}
html.mp body #app .hb .kc>span{font-size:14px!important;margin-bottom:2px!important}
html.mp body #app .hb .kc>small{font-size:11px!important;line-height:1.35!important;margin-top:2px!important}
html.mp body #app .hb .kc>div{gap:5px!important;margin-top:6px!important}
html.mp body #app .hb .kc.wide{grid-column:1/-1!important}
html.mp body #app .hb .bb{font-size:11px!important;padding:3px 10px!important;box-shadow:2px 2px 0 #000!important}
html.mp body #app .hb .bar{height:9px!important}
html.mp body #app .hb .wm{display:none!important}

/* footer hub */
html.mp body #app .hb .hbf{grid-column:auto!important;grid-row:auto!important;flex:0 0 auto!important;display:flex!important;flex-wrap:nowrap!important;justify-content:space-between!important;align-items:center!important;gap:6px!important;padding:7px 8px calc(7px + env(safe-area-inset-bottom))!important;background:#000!important;box-shadow:0 -3px 0 #fff,0 -5px 0 #e60012!important}
html.mp body #app .hb .hbf button{font-size:12px!important;padding:6px 10px!important;box-shadow:2px 2px 0 #e60012!important;white-space:nowrap!important}
html.mp body #app .hb .hbf #go{font-size:15px!important;padding:7px 12px!important;border-width:2px!important;box-shadow:2px 2px 0 #fff!important;flex:1 1 auto!important;text-align:center!important}
html.mp body #app .hb .hbf #lg{font-size:10px!important;padding:6px 8px!important;flex:0 1 auto!important;max-width:112px!important;overflow:hidden!important;text-overflow:ellipsis!important}

/* ===== FUSE TAB (.fz) ===== */
html.mp body #app .fz{gap:10px!important;font-size:12px!important}
html.mp body #app .fz .fz-top{gap:6px!important}
html.mp body #app .fz .fz-ttl{font-size:22px!important;padding:4px 12px!important}
html.mp body #app .fz .fz-who{font-size:14px!important;padding:5px 10px!important}
html.mp body #app .fz .fz-tabs{margin-left:0!important}
html.mp body #app .fz .fz-tab{font-size:13px!important;padding:6px 12px!important}
html.mp body #app .fz .fz-yen{font-size:16px!important;padding:4px 10px!important}
html.mp body #app .fz .fz-help{padding:7px 10px!important;font-size:11px!important}
html.mp body #app .fz .fz-bench{flex-direction:column!important;gap:10px!important}
html.mp body #app .fz .fz-slots{flex:0 0 auto!important;gap:8px!important;flex-wrap:nowrap!important}
html.mp body #app .fz .fz-slot{min-width:0!important;min-height:100px!important;padding:8px 4px!important;gap:4px!important}
html.mp body #app .fz .fz-slots .fz-slot+.fz-slot::before{left:-10px!important;font-size:18px!important;margin-top:-10px!important}
html.mp body #app .fz .fz-n{width:20px!important;height:20px!important;font-size:11px!important;line-height:20px!important;left:4px!important;top:4px!important}
html.mp body #app .fz .fz-ico{font-size:26px!important}
html.mp body #app .fz .fz-nm{font-size:13px!important}
html.mp body #app .fz .fz-arrow{display:none!important}
html.mp body #app .fz .fz-res{flex:0 0 auto!important;min-width:0!important;width:100%!important;padding:10px 12px!important;gap:6px!important}
html.mp body #app .fz .fz-rname{font-size:22px!important}
html.mp body #app .fz .fz-qq{font-size:34px!important}
html.mp body #app .fz .fz-go{font-size:18px!important;padding:8px 20px!important}
html.mp body #app .fz .fz-recs{grid-template-columns:1fr!important}
html.mp body #app .fz .fz-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
html.mp body #app .fz .fz-card{padding:8px 10px!important;gap:5px!important}
html.mp body #app .fz .fz-card .fz-ico{font-size:20px!important}
html.mp body #app .fz .fz-card .fz-nm{font-size:14px!important}
html.mp body #app .fz .fz-ord{right:-6px!important;top:-8px!important;width:22px!important;height:22px!important;font-size:13px!important;line-height:19px!important}

/* ===== ENDING / TAMAT (.end) ===== */
html.mp body #app .end{flex-direction:column!important;width:100%!important;height:100%!important;overflow:hidden!important}
html.mp body #app .end .endl{width:100%!important;flex:0 0 auto!important;gap:6px!important;padding:calc(10px + env(safe-area-inset-top)) 12px 6px!important}
html.mp body #app .end .endk{font-size:12px!important;padding:2px 12px!important}
html.mp body #app .end .endt{font-size:52px!important;text-shadow:4px 4px 0 #e60012,6px 6px 0 #000!important}
html.mp body #app .end .ends{font-size:11px!important;line-height:1.35!important;padding:6px 10px!important;max-width:100%!important}
html.mp body #app .end .menu{flex-direction:row!important;flex-wrap:wrap!important;gap:6px!important;margin:4px 0 0!important}
html.mp body #app .end .menu button{width:auto!important;flex:1 1 44%!important;font-size:14px!important;padding:6px 10px!important;text-align:center!important;box-shadow:3px 3px 0 #e60012!important;min-width:0!important}
html.mp body #app .end .endr{flex:1 1 0!important;min-height:0!important;width:100%!important;gap:8px!important;padding:6px 12px 10px!important;overflow-y:auto!important;align-content:start!important;-webkit-overflow-scrolling:touch}
html.mp body #app .end .endh{font-size:14px!important;padding:3px 12px!important}
html.mp body #app .end .er{padding:5px 10px!important;border-width:2px!important;box-shadow:3px 3px 0 #e60012!important;animation:none!important}
html.mp body #app .end .er small{font-size:9px!important}
html.mp body #app .end .er b{font-size:18px!important}
html.mp body #app .end .endf{position:relative!important;flex:0 0 auto!important;font-size:12px!important;padding:5px 0 calc(5px + env(safe-area-inset-bottom))!important}

/* ===== CHAPTER SELECT (.cs) ===== */
html.mp body #app .cs{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;gap:6px!important;overflow:hidden!important}
html.mp body #app .cs .cl{flex:0 0 auto!important;width:100%!important;min-width:0!important;max-height:28%!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch}
html.mp body #app .cs .cc{width:260px!important;height:260px!important;top:-40px!important;left:-60px!important}
html.mp body #app .cs .ci{padding:calc(8px + env(safe-area-inset-top)) 10px 6px!important}
html.mp body #app .cs .tb2{font-size:18px!important;padding:4px 14px!important;border-left-width:6px!important}
html.mp body #app .cs #cd{margin-top:8px!important;font-size:14px!important;padding:6px 10px!important;max-width:100%!important;box-shadow:4px 4px #e5173f!important}
html.mp body #app .cs #cd small{font-size:11px!important}
html.mp body #app .cs .cr{flex:1 1 0!important;min-height:0!important;width:100%!important;overflow-y:auto!important;overflow-x:hidden!important;gap:10px!important;padding:6px 10px calc(10px + env(safe-area-inset-bottom))!important;-webkit-overflow-scrolling:touch}
html.mp body #app .cs .cp{grid-template-columns:46px 1fr!important;padding:8px 10px!important;transform:skewX(-4deg)!important;box-shadow:4px 4px #e5173f!important}
html.mp body #app .cs .cp:hover:not(.lock){transform:skewX(-4deg)!important}
html.mp body #app .cs .cn{font-size:28px!important}
html.mp body #app .cs .ct{display:flex!important;flex-wrap:wrap!important;align-items:center!important;line-height:1.25!important}
html.mp body #app .cs .ct .rl{font-size:13px!important;padding:0 3px!important;margin:1px!important}
html.mp body #app .cs .ct .sp{width:6px!important}
html.mp body #app .cs .sb{gap:5px!important;margin-top:6px!important}
html.mp body #app .cs .sb button{font-size:11px!important;padding:5px 8px!important}
html.mp body #app .cs .eph{font-size:13px!important;margin:8px 0 2px!important;padding:3px 10px!important}
html.mp body #app .cs #bk{position:sticky!important;bottom:0!important;z-index:5!important;align-self:stretch!important;min-width:0!important;width:100%!important;text-align:center!important;font-size:16px!important;padding:10px!important;margin:4px 0 0!important;background:#e60012!important;color:#fff!important;border:2px solid #fff!important;clip-path:none!important}

/* ===== ATUR TIM SEBELUM BATTLE (.tpk) ===== */
html.mp body #app .tpk{width:100%!important;height:100%!important;overflow:hidden!important}
html.mp body #app .tpk-h{padding:calc(8px + env(safe-area-inset-top)) 12px 8px!important;gap:10px!important;box-shadow:0 3px 0 #fff,0 6px 0 #e60012!important}
html.mp body #app .tpk-h b{font-size:24px!important}
html.mp body #app .tpk-h span{font-size:14px!important;padding:2px 10px!important}
html.mp body #app .tpk-foe{padding:6px 12px!important;font-size:12px!important;max-height:52px!important;overflow-y:auto!important}
html.mp body #app .tpk-g{flex:1 1 0!important;min-height:0!important;grid-template-columns:1fr!important;gap:10px!important;padding:10px 12px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch}
html.mp body #app .tpk-c{padding:8px 10px!important;gap:10px!important;transform:skewX(-4deg)!important;box-shadow:4px 4px 0 #555!important}
html.mp body #app .tpk-c.on{box-shadow:4px 4px 0 #ffd400!important}
html.mp body #app .tpk-c:hover{transform:skewX(-4deg)!important}
html.mp body #app .tpk-p{width:54px!important;height:54px!important}
html.mp body #app .tpk-i b{font-size:18px!important}
html.mp body #app .tpk-i small{font-size:11px!important}
html.mp body #app .tpk-n{right:6px!important;top:-8px!important;min-width:26px!important;height:26px!important;font-size:13px!important}
html.mp body #app .tpk-f{padding:8px 12px calc(8px + env(safe-area-inset-bottom))!important;gap:10px!important;box-shadow:0 -3px 0 #fff,0 -6px 0 #e60012!important}
html.mp body #app .tpk-f #tpkm{font-size:11px!important;line-height:1.25!important}
html.mp body #app .tpk-f button{flex:0 0 auto!important;min-width:0!important;font-size:17px!important;padding:8px 18px!important;box-shadow:3px 3px 0 #fff!important}

/* ===== BATTLE P5 (.bt) - disusun ulang vertikal agar 100% muat tanpa tumpang tindih ===== */
html.mp body #app .bt{position:relative!important;width:100%!important;height:100%!important;min-height:0!important;border:0!important;box-shadow:none!important;display:flex!important;flex-direction:column!important;gap:4px!important;padding:calc(4px + env(safe-area-inset-top)) 6px calc(6px + env(safe-area-inset-bottom))!important;overflow:hidden!important}
html.mp body #app .bt .bkeys{display:none!important}
html.mp body #app .bt .bfloor{opacity:.35!important}
html.mp body #app .bt .bbar,html.mp body #app .bt .bbar.big{position:relative!important;order:1!important;flex:0 0 auto!important;top:auto!important;left:auto!important;right:auto!important;transform:none!important;width:100%!important;min-width:0!important;max-width:none!important;padding:2px 4px!important;z-index:4!important}
html.mp body #app .bt .bb-t{gap:6px!important;margin-bottom:2px!important}
html.mp body #app .bt .bb-t b,html.mp body #app .bt .bb-t b.lg{font-size:17px!important;letter-spacing:1px!important}
html.mp body #app .bt .bb-t span{font-size:12px!important}
html.mp body #app .bt .bb-ph i{font-size:11px!important;padding:0 6px!important}
html.mp body #app .bt .bb-hp{height:12px!important;border-width:2px!important;box-shadow:2px 2px 0 #000!important}
html.mp body #app .bt .bb-pn{font-size:11px!important}
html.mp body #app .bt .bb-w{font-size:10px!important;margin-top:2px!important}
html.mp body #app .bt .bb-l{font-size:10px!important;margin-top:2px!important}
html.mp body #app .bt .bb-u{font-size:11px!important;padding:1px 8px!important}

html.mp body #app .bt .aog{position:relative!important;order:2!important;flex:0 0 auto!important;top:auto!important;right:auto!important;left:auto!important;width:100%!important;display:flex!important;align-items:center!important;gap:8px!important;transform:none!important;padding:2px 4px!important;font-size:12px!important;z-index:4!important}
html.mp body #app .bt .aog b{font-size:12px!important;white-space:nowrap!important}
html.mp body #app .bt .aog .aob{flex:1 1 auto!important;height:10px!important;border-width:2px!important}
html.mp body #app .bt .aog span{font-size:11px!important;white-space:nowrap!important}
html.mp body #app .bt .aog br{display:none!important}
html.mp body #app .bt .aog .chp{margin-top:0!important;font-size:10px!important;padding:0 6px!important}

html.mp body #app .bt .bbn,html.mp body #app .bt .bbn.bs,html.mp body #app .bt .bbn.bs.bsx{position:relative!important;order:3!important;flex:0 0 auto!important;align-self:flex-start!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;zoom:1!important;padding:2px 14px 2px 10px!important;gap:6px!important;box-shadow:3px 3px #e5173f!important;transform:skewX(-10deg)!important;z-index:4!important;max-width:96%!important}
html.mp body #app .bt .bbn span{font-size:16px!important;padding:0 4px!important}
html.mp body #app .bt .bbn b{font-size:16px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}

html.mp body #app .bt .bfoes{position:relative!important;order:4!important;flex:0 1 auto!important;min-height:0!important;max-height:29%!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;display:flex!important;flex-wrap:wrap!important;justify-content:center!important;align-items:flex-start!important;gap:6px!important;padding:4px 2px!important;overflow-y:auto!important;overflow-x:hidden!important;z-index:3!important;-webkit-overflow-scrolling:touch}
html.mp body #app .bt .bf{flex:1 1 30%!important;min-width:96px!important;max-width:49%!important;width:auto!important;padding:3px!important}
html.mp body #app .bt .bf .em{font-size:40px!important;line-height:1.05!important;margin:0 auto!important}
html.mp body #app .bt .bf .hp{width:84%!important;max-width:110px!important;height:7px!important}
html.mp body #app .bt .bf .lock{width:50px!important;height:50px!important;margin-left:-25px!important;top:0!important;border-width:3px!important}
html.mp body #app .bt .bf.t .lock::after{font-size:22px!important;right:-12px!important;top:-6px!important}
html.mp body #app .bt .einf{white-space:normal!important;font-size:10px!important;line-height:1.25!important;margin-top:2px!important}
html.mp body #app .bt .einf u{font-size:10px!important;min-width:16px!important;padding:0 3px!important}
html.mp body #app .bt .dmg{font-size:18px!important;top:-4px!important;right:2px!important;padding:0 6px!important}

html.mp body #app .bt .blog{position:relative!important;order:5!important;flex:0 0 auto!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:100%!important;min-width:0!important;max-width:none!important;max-height:46px!important;overflow-y:auto!important;font-size:11px!important;line-height:1.25!important;padding:3px 8px!important;margin:0!important;z-index:4!important;-webkit-overflow-scrolling:touch}

html.mp body #app .bt .pmh,html.mp body #app .bt .pmh.cmp,html.mp body #app .bt .pmh.many,html.mp body #app .bt .pmh.many.cmp{position:relative!important;order:6!important;flex:0 0 auto!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:100%!important;max-height:84px!important;overflow-y:auto!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important;pointer-events:auto!important;z-index:5!important}
html.mp body #app .bt .pw{transform:none!important;overflow:visible!important}
html.mp body #app .bt .pw.on{transform:none!important}
html.mp body #app .bt .pw.on .pm{box-shadow:0 0 0 2px #ffd400,inset 0 2px 0 #ffd0e0!important}
html.mp body #app .bt .pm{height:38px!important;clip-path:none!important;border-radius:3px!important}
html.mp body #app .bt .pm-n{width:24px!important}
html.mp body #app .bt .pm-n b{width:18px!important;height:18px!important;font-size:11px!important}
html.mp body #app .bt .pm-p{display:block!important;width:32px!important;clip-path:none!important}
html.mp body #app .bt .pmh.many .pm-p{display:none!important}
html.mp body #app .bt .pm-b{padding:2px 4px!important}
html.mp body #app .bt .pm-nm{font-size:10px!important}
html.mp body #app .bt .pm-r i{height:10px!important;margin-top:1px!important}
html.mp body #app .bt .pm-r i b{font-size:9px!important;right:3px!important}

/* skill/persona info bar di battle: tampilkan ringkas tanpa .btp-bar desktop */
html.mp body #app .bt .btop{position:relative!important;order:7!important;flex:0 0 auto!important;zoom:1!important;top:auto!important;left:auto!important;right:auto!important;z-index:5!important}
html.mp body #app .bt .btop::before,html.mp body #app .bt .btp-bar{display:none!important}
html.mp body #app .bt .btp-info{position:relative!important;left:auto!important;top:auto!important;width:100%!important;padding:5px 10px!important;border-width:2px!important;box-shadow:3px 3px 0 #e60012!important;transform:skewX(-3deg)!important}
html.mp body #app .bt .btp-info h4{font-size:15px!important;margin:0 0 2px!important}
html.mp body #app .bt .btp-info p{font-size:11px!important;margin:0 0 4px!important;line-height:1.25!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
html.mp body #app .bt .btp-info .tags span{font-size:10px!important;padding:0 7px!important}

/* area tombol perintah (#cmd.bcl) */
html.mp body #app .bt #cmd.bcl{position:relative!important;order:8!important;flex:1 1 0!important;min-height:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:100%!important;height:auto!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;z-index:6!important}
html.mp body #app .bt #cmd .bcol.main{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:auto!important;zoom:1!important;flex:1 1 0!important;min-height:0!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important;align-content:start!important;overflow-y:auto!important;padding:2px!important;-webkit-overflow-scrolling:touch}
html.mp body #app .bt #cmd:has(.bcol.sub) .bcol.main{display:none!important}
html.mp body #app .bt #cmd .bcol.main button{position:relative!important;left:auto!important;top:auto!important;min-width:0!important;width:100%!important;margin:0!important;transform:none!important;padding:6px 8px!important;border:2px solid #fff!important;border-radius:4px!important;background:#16161c!important;clip-path:none!important;text-align:left!important;overflow:hidden!important}
html.mp body #app .bt #cmd .bcol.main button::before{inset:0!important;clip-path:none!important}
html.mp body #app .bt #cmd .bcol.main button:hover:not(:disabled){transform:none!important}
html.mp body #app .bt #cmd .bcol.main button b{font-size:15px!important;line-height:1.05!important;letter-spacing:.5px!important}
html.mp body #app .bt #cmd .bcol.main button i{font-size:10px!important;line-height:1.15!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}

html.mp body #app .bt #cmd .bcol.sub{position:relative!important;left:auto!important;bottom:auto!important;top:auto!important;width:100%!important;max-width:100%!important;max-height:100%!important;flex:1 1 0!important;min-height:0!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important;padding:4px!important;margin:0!important;border:0!important;background:transparent!important;transform:none!important;box-sizing:border-box!important;align-content:start!important;overflow-y:auto!important;overflow-x:hidden!important;animation:none!important;-webkit-overflow-scrolling:touch}
html.mp body #app .bt #cmd .bcol.sub .sk{width:100%!important;margin:0!important;margin-left:0!important;transform:none!important;padding:6px 8px 6px 26px!important;box-shadow:3px 3px 0 #000!important}
html.mp body #app .bt #cmd .bcol.sub .sk:hover:not(.off){transform:none!important}
html.mp body #app .bt #cmd .bcol.sub .sk em{width:20px!important;font-size:12px!important}
html.mp body #app .bt #cmd .bcol.sub .sk b{font-size:13px!important}
html.mp body #app .bt #cmd .bcol.sub .sk i{font-size:9.5px!important;line-height:1.2!important;word-break:break-word!important}
html.mp body #app .bt #cmd .bcol.sub .sk .cdb{right:2px!important;top:-5px!important;min-width:18px!important;height:18px!important;font-size:10px!important}
html.mp body #app .bt #cmd .bcol.sub .sk.back{grid-column:1/-1!important;text-align:center!important;padding:8px!important}

/* overlay battle */
html.mp body .bcast{top:6px!important}
html.mp body .bcast::before{height:76px!important}
html.mp body .bc-in{height:68px!important;gap:10px!important;padding:0 12px 8px!important}
html.mp body .bc-ic{width:42px!important;height:42px!important;font-size:22px!important}
html.mp body .bc-tx small{font-size:10px!important}
html.mp body .bc-tx b{font-size:20px!important;max-width:65%!important}
html.mp body .bc-k{font-size:10px!important;padding:2px 8px!important}
html.mp body .fwbox{width:92%!important;padding:10px 14px!important}
html.mp body .fwbox small{font-size:11px!important}
html.mp body .fwbox b{font-size:14px!important}
html.mp body .syspop{max-width:92%!important;font-size:15px!important;padding:6px 14px!important;text-align:center!important}
html.mp body .fakeov small{font-size:14px!important}
html.mp body .fakeov b{font-size:38px!important}
html.mp body .fakeov i{font-size:15px!important}
html.mp body .intro{font-size:28px!important}

/* ===== DIALOG / CERITA (.scene & #dlg) ===== */
html.mp body #app .scene{position:relative!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}
html.mp body #app .scene .pt{left:50%!important;transform:translateX(-50%)!important;bottom:calc(146px + env(safe-area-inset-bottom))!important;height:52%!important;max-height:380px!important;max-width:86%!important}
html.mp body #app .scene .pt img{max-width:100%!important;object-fit:contain!important;margin:0 auto!important}
html.mp body #app .scene .dlg{position:absolute!important;left:3%!important;right:3%!important;width:auto!important;max-width:none!important;transform:skewX(-2deg)!important;bottom:calc(12px + env(safe-area-inset-bottom))!important;min-height:118px!important;max-height:44%!important;padding:20px 14px 10px!important;border-width:3px!important;box-shadow:5px 5px #e5173f!important}
html.mp body #app .scene .dlg .who{font-size:16px!important;top:-16px!important;left:12px!important;padding:1px 14px!important}
html.mp body #app .scene .dlg p{font-size:15px!important;line-height:1.4!important;min-height:48px!important;max-height:140px!important;overflow-y:auto!important}
html.mp body #app .scene .dch{left:5%!important;right:5%!important;top:8%!important;max-height:54%!important;overflow-y:auto!important;gap:8px!important}
html.mp body #app .scene .dch button{font-size:15px!important;padding:10px 14px!important;min-width:0!important}
html.mp body #app .scene .dch button:hover{transform:skewX(-6deg)!important}

html.mp body #dlg .stage{bottom:150px!important}
html.mp body #dlg .sp{height:58%!important}
html.mp body #dlg .box{left:3%!important;right:3%!important;bottom:calc(12px + env(safe-area-inset-bottom))!important;min-height:118px!important;padding:20px 14px 12px!important}
html.mp body #dlg .name{font-size:16px!important;top:-16px!important;left:14px!important;padding:1px 14px!important}
html.mp body #dlg .txt{font-size:15px!important;min-height:48px!important;max-height:140px!important;overflow-y:auto!important}
html.mp body #dlg .choices{left:5%!important;right:5%!important;top:10%!important;gap:8px!important;max-height:55%!important;overflow-y:auto!important}
html.mp body #app #dlg .choices button,html.mp body #dlg .choices button{font-size:15px!important;padding:10px 14px!important;min-width:0!important}

/* ===== FINALE AUTHOR GOD (.fn / .fnf / .fnn / .fne) ===== */
html.mp body #app .fn{width:100%!important;height:100%!important;overflow:hidden!important}
html.mp body #app .fn .fnt{padding:calc(8px + env(safe-area-inset-top)) 12px 8px!important}
html.mp body #app .fn .fnt b{font-size:20px!important;margin-right:8px!important}
html.mp body #app .fn .fnt span{font-size:13px!important}
html.mp body #app .fn .fnl{padding:8px 12px!important;font-size:12.5px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch}
html.mp body #app .fn .fnp{padding:6px 10px!important;gap:8px!important}
html.mp body #app .fn .fc{min-width:0!important;flex:1 1 44%!important;padding:6px 8px!important;font-size:11px!important}
html.mp body #app .fn .fc b{font-size:16px!important}
html.mp body #app .fn .fnc{padding:8px 10px calc(8px + env(safe-area-inset-bottom))!important;gap:6px!important;min-height:0!important}
html.mp body #app .fn .fnc button{min-width:0!important;flex:1 1 30%!important;font-size:14px!important;padding:7px 10px!important;margin:0!important;clip-path:none!important}
html.mp body #app .fnf{font-size:42px!important;text-align:center!important}
html.mp body #app .fnn div{max-width:90%!important;padding:18px 20px!important;font-size:18px!important}
html.mp body .fne>div{width:92%!important;max-height:86%!important;overflow-y:auto!important;padding:18px 20px!important;font-size:14px!important}
html.mp body .fne h2{font-size:26px!important}
html.mp body .fne button{font-size:18px!important;padding:7px 18px!important;min-width:0!important}

/* ===== PARALLEL WORLD (.pws) ===== */
html.mp body #app .pws{width:100%!important;height:100%!important;overflow:hidden!important}
html.mp body #app .pws .pwt{padding:calc(8px + env(safe-area-inset-top)) 10px 8px!important;gap:6px!important}
html.mp body #app .pws .pwk{font-size:18px!important;padding:4px 12px!important}
html.mp body #app .pws .pwl{font-size:11px!important;padding:2px 8px!important;border-width:2px!important}
html.mp body #app .pws .pwp{grid-template-columns:1fr!important;gap:12px!important;padding:10px 12px!important;-webkit-overflow-scrolling:touch}
html.mp body #app .pws .pwx,html.mp body #app .pws .pwa{padding:8px 12px!important;transform:skewX(-3deg)!important}
html.mp body #app .pws .pwx b,html.mp body #app .pws .pwa b{font-size:16px!important}
html.mp body #app .pws .pwx button{font-size:13px!important;padding:4px 10px!important;min-width:0!important}
html.mp body #app .pws .pwc{padding:10px 14px!important;transform:skewX(-3deg)!important;box-shadow:4px 4px 0 #7a1fd1!important}
html.mp body #app .pws .pwc b{font-size:20px!important}
html.mp body #app .pws .pwc small{font-size:12px!important}
html.mp body #app .pws button{font-size:15px!important;padding:6px 14px!important;min-width:0!important}
html.mp body #app .pws .pwf{padding:8px 12px calc(8px + env(safe-area-inset-bottom))!important;gap:8px!important}
html.mp body #app .pws .pwf button{font-size:15px!important;padding:7px 16px!important}
html.mp body #app .pws.cr .pwp{padding:14px 16px!important}
html.mp body #app .pws .pwr{font-size:14px!important;margin-bottom:16px!important}
html.mp body #app .pws .pwend{font-size:24px!important}

/* ===== ARCHIVE MODAL & MA CORE (.ma-overlay / .p3a) ===== */
html.mp body .ma-panel{width:96%!important;height:92%!important;max-width:none!important;max-height:none!important}
html.mp body .ma-head{padding:8px 10px!important;gap:5px!important}
html.mp body .ma-head .ma-title{font-size:15px!important;letter-spacing:1px!important}
html.mp body .ma-tab{font-size:11px!important;padding:4px 10px!important;min-width:0!important}
html.mp body .ma-close{min-width:0!important;padding:4px 10px!important}
html.mp body .ma-box{width:92%!important}
html.mp body .ma-btn{min-width:0!important;font-size:12px!important}
html.mp body .p3a{padding:10px!important}
html.mp body .p3a-title{font-size:22px!important}
html.mp body .p3a-tab{font-size:11px!important;padding:5px 10px!important;min-width:0!important}
html.mp body .p3a-body{grid-template-columns:1fr!important;gap:10px!important}
html.mp body .p3a-list{max-height:28%!important}
html.mp body .p3a-item{padding:6px 10px!important;min-height:38px!important}
html.mp body .p3a-item.on{margin-left:4px!important}
html.mp body .p3a-item.on:before{display:none!important}
html.mp body .p3a-detail{min-height:140px!important;padding:12px!important}
html.mp body .p3a-port{width:60px!important;height:60px!important;font-size:30px!important}
html.mp body .p3a-dtitle{font-size:20px!important}
html.mp body .p3a-rank{font-size:28px!important}

/* ===== DEATH WORLD ENDING (#dwend) ===== */
html.mp body #dwend{font-size:28px!important;padding:16px!important}
html.mp body #dwend small{font-size:14px!important}
`;

const st=document.createElement('style');
st.id='mobile-portrait';
st.textContent=css;
document.head.appendChild(st);

/* Pastikan #mobile-portrait selalu berada di paling akhir <head> agar menang atas <style> dinamis */
const keepLast=()=>{if(st.parentNode&&st.nextSibling)document.head.appendChild(st)};
new MutationObserver(keepLast).observe(document.head,{childList:true});

/* ---------- 3. deteksi portrait + ukuran layar aktual ---------- */
const root=document.documentElement;
const lockPort=()=>{
 try{
  const o=screen.orientation;
  if(o&&typeof o.lock==='function')return o.lock('portrait').catch(()=>{});
 }catch(e){}
 return Promise.resolve();
};
const fit=()=>{
 const vv=window.visualViewport;
 const w=Math.round(vv?vv.width:window.innerWidth);
 const h=Math.round(vv?vv.height:window.innerHeight);
 const coarse=matchMedia('(pointer:coarse)').matches||(!matchMedia('(pointer:fine)').matches&&('ontouchstart' in window||navigator.maxTouchPoints>0));
 const phone=Math.min(w,h)<=650&&coarse;
 const land=w>h,rot=phone&&land;
 root.style.setProperty('--vh',h+'px');
 root.style.setProperty('--aw',(rot?h:w)+'px');
 root.style.setProperty('--ah',(rot?w:h)+'px');
 root.classList.toggle('mp',!land||rot);
 root.classList.toggle('mpr',rot);
 if(!land||rot){
  try{if(window.scrollX||window.scrollY)window.scrollTo(0,0)}catch(e){}
 }
 keepLast();
};
fit();
lockPort();
['resize','orientationchange'].forEach(e=>window.addEventListener(e,()=>{fit();setTimeout(fit,80);setTimeout(fit,250)}));
if(window.visualViewport){
 window.visualViewport.addEventListener('resize',fit);
 window.visualViewport.addEventListener('scroll',()=>{if(root.classList.contains('mp'))window.scrollTo(0,0)});
}
window.addEventListener('scroll',()=>{if(root.classList.contains('mp')&&(window.scrollX||window.scrollY))window.scrollTo(0,0)},{passive:true});

/* ---------- 4. fullscreen + kunci portrait pada sentuhan ---------- */
let lastFullTry=0;
const goFull=()=>{
 const now=Date.now();
 if(now-lastFullTry<800)return;
 lastFullTry=now;
 const d=document.documentElement;
 const rq=d.requestFullscreen||d.webkitRequestFullscreen||d.msRequestFullscreen;
 const canFull=document.fullscreenEnabled!==false&&document.webkitFullscreenEnabled!==false;
 const inFull=!!(document.fullscreenElement||document.webkitFullscreenElement);
 const after=()=>{lockPort();setTimeout(fit,60);setTimeout(fit,220)};
 if(rq&&canFull&&!inFull){
  try{
   const p=rq.call(d,{navigationUI:'hide'});
   if(p&&typeof p.then==='function')p.then(after).catch(()=>lockPort());
   else after();
  }catch(e){lockPort()}
 }else{
  lockPort();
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
