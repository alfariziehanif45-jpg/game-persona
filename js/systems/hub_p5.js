/* =====================================================================
   HUB STYLE "P5 MENU"  (menu miring hitam-krem-merah, tab vertikal di kiri, judul raksasa)
   ---------------------------------------------------------------------
   File ini hanya MENGGANTI CSS hub, tidak mengubah logika game.
   Pasang di index.html (urutan bebas, sebelum atau sesudah main.js):
       <script src="js/systems/hub_p5.js"></script>
   Warna bisa diubah di objek C di bawah.
   ===================================================================== */
(()=>{
const C={cream:'#efe3c8',black:'#050505',red:'#e8112d',dred:'#a80f22',blue:'#0a5cff',yellow:'#ffd400'};
const nth=[...Array(14)].map((_,i)=>`#app .hb .hbp>.kc:nth-child(${i+1}){animation-delay:${i*.04}s}`).join('\n');
const tabs=[...Array(12)].map((_,i)=>`#app .hb .tb3:nth-child(${i+1}){margin-left:${(i%3)*16}px;transform:rotate(${i%2?-3.2:-4.2}deg)}
#app .hb .tb3:nth-child(${i+1}):hover{transform:rotate(${i%2?-3.2:-4.2}deg) translateX(14px)}
#app .hb .tb3.on:nth-child(${i+1}){transform:rotate(${i%2?-3.2:-4.2}deg) translateX(26px) scale(1.07)}`).join('\n');

const css=`
#app .hb,#app .hb :where(.hbbg,.hbt,.hbk,.tabs,.tb3,.yen,.hbm,.hbs,.hbh,.si,.si>b,.pw,.hbp,.wm,.kc,.kc>*,.bb,.hbf,.hbf button,.por,.bar,.bar i){all:unset;box-sizing:border-box}
/* ===== KERANGKA: kolom kiri = menu tab, kolom kanan = isi ===== */
#app .hb{position:relative;display:grid;grid-template-columns:clamp(300px,27vw,410px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;width:100%;height:100%;overflow:hidden;color:${C.cream};font-family:Impact,'Arial Narrow Bold','Haettenschweiler',sans-serif;font-style:normal;background:${C.black}}
#app .hb::after{content:"";position:absolute;right:-5%;top:-16%;width:52vh;height:52vh;background:${C.black};clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);opacity:.5;z-index:0;transform:rotate(14deg);pointer-events:none}
/* latar: sinar merah, irisan hitam miring dengan garis krem, titik halftone */
#app .hb .hbbg{position:absolute;inset:0;z-index:0;
 background:
  radial-gradient(circle,rgba(0,0,0,.34) 1.5px,transparent 2px) 0 0/10px 10px,
  linear-gradient(112deg,${C.black} 0 31%,${C.cream} 31% 31.7%,${C.black} 31.7% 36%,transparent 36%),
  repeating-conic-gradient(from 8deg at 74% 58%,${C.dred} 0 7deg,${C.red} 7deg 14deg);
 animation:hbDots 16s linear infinite}
@keyframes hbDots{to{background-position:100px 100px,0 0,0 0}}
/* ===== KOLOM KIRI: label chapter, tab vertikal, yen ===== */
#app .hb .hbt{position:relative;z-index:3;grid-column:1;grid-row:1/3;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:18px 0 22px;min-height:0;overflow:hidden}
#app .hb .hbk{display:block;align-self:flex-start;margin:0 0 4px 26px;max-width:calc(100% - 52px);background:${C.cream};color:${C.black};font-size:clamp(13px,2.1vh,19px);letter-spacing:1px;line-height:1.2;padding:5px 16px;transform:rotate(-3deg) skewX(-8deg);box-shadow:4px 4px 0 ${C.red};white-space:normal}
#app .hb .tabs{display:flex;flex-direction:column;gap:clamp(3px,.8vh,8px)}
#app .hb .tb3{display:block;position:relative;cursor:pointer;text-align:right;text-transform:uppercase;background:${C.black};color:${C.cream};font-size:clamp(20px,4.4vh,38px);letter-spacing:2px;line-height:1.05;padding:4px 44px 7px 28px;clip-path:polygon(12px 0,100% 0,100% 100%,0 88%,16px 46%);transform-origin:right center;transition:transform .14s,background .14s,color .14s}
#app .hb .tb3:hover{background:${C.cream};color:${C.black}}
#app .hb .tb3.on{background:linear-gradient(180deg,${C.red} 0 76%,${C.blue} 76%);color:${C.black};z-index:2}
${tabs}
#app .hb .yen{display:block;align-self:flex-start;margin:8px 0 0 30px;color:${C.cream};font-size:clamp(28px,6vh,54px);font-style:italic;letter-spacing:1px;text-shadow:3px 3px 0 ${C.red},-2px -2px 0 ${C.black};transform:rotate(-4deg);white-space:nowrap}
/* ===== KOLOM KANAN: daftar protagonis + kartu ===== */
#app .hb .hbm{position:relative;z-index:2;grid-column:2;grid-row:1;display:flex;min-height:0;min-width:0}
#app .hb .hbs{position:relative;z-index:1;display:flex;flex-direction:column;gap:10px;flex:none;width:250px;padding:24px 18px 20px 26px;overflow-y:auto;background:linear-gradient(90deg,rgba(5,5,5,.92),rgba(5,5,5,.6));border-right:3px solid ${C.cream}}
#app .hb .hbs:empty{display:none}
#app .hb .hbh{display:block;font-size:14px;letter-spacing:6px;padding-bottom:6px;border-bottom:4px solid ${C.red};color:${C.cream}}
#app .hb .si{display:flex;align-items:center;gap:10px;cursor:pointer;background:${C.black};color:${C.cream};font-size:21px;padding:6px 14px 6px 8px;border-left:8px solid ${C.red};transform:skewX(-8deg);transition:.14s}
#app .hb .si>b{font-weight:400}
#app .hb .si:hover{background:${C.cream};color:${C.black};transform:skewX(-8deg) translateX(8px)}
#app .hb .si.on{background:${C.cream};color:${C.black};border-left-color:${C.blue};transform:skewX(-8deg) translateX(14px);box-shadow:5px 5px 0 ${C.red}}
#app .hb .pw{display:block;flex:none;width:44px;height:44px;overflow:hidden;background:#222;border:2px solid ${C.cream};transform:skewX(8deg)}
#app .hb .pw>*{display:block;width:100%!important;height:100%!important;object-fit:cover}
#app .hb .por{display:block;flex:none;height:min(230px,28vh);margin-top:auto;overflow:hidden;background:#000;border:4px solid ${C.cream};box-shadow:8px 8px 0 ${C.red};transform:rotate(1.4deg)}
#app .hb .por>*{display:block;width:100%!important;height:100%!important;object-fit:cover;object-position:top}
#app .hb .hbp{position:relative;z-index:1;display:grid;flex:1;min-width:0;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:18px 22px;align-content:start;padding:24px 34px 24px 26px;overflow-y:auto;justify-content:start}
/* judul raksasa di belakang kartu (nama tab) */
#app .hb .wm{position:absolute;right:26px;bottom:-6px;z-index:0;font-size:clamp(110px,26vh,250px);letter-spacing:4px;line-height:1;color:transparent;-webkit-text-stroke:3px rgba(239,227,200,.28);text-shadow:8px 8px 0 rgba(0,0,0,.35);text-transform:uppercase;transform:rotate(-5deg);pointer-events:none;white-space:nowrap}
/* ===== KARTU ===== */
#app .hb .kc{position:relative;display:grid;grid-template-columns:62px 1fr;column-gap:14px;align-items:start;align-content:center;min-height:90px;padding:11px 18px 13px 0;background:rgba(5,5,5,.93);color:${C.cream};border:2px solid ${C.cream};border-left:8px solid ${C.red};box-shadow:7px 7px 0 rgba(0,0,0,.65);transform:skewX(-6deg);animation:hbIn .36s backwards;transition:.15s}
#app .hb .kc:hover{transform:skewX(-6deg) translate(-4px,-4px);box-shadow:11px 11px 0 ${C.red}}
#app .hb .kc.wide{grid-column:1/-1}
#app .hb .kc.eq{border-color:${C.yellow};border-left-color:${C.yellow};box-shadow:7px 7px 0 ${C.red}}
#app .hb .kc.eq:hover{box-shadow:11px 11px 0 ${C.yellow}}
#app .hb .kc.dim{opacity:.6}
#app .hb .kc>b{display:flex;align-items:center;justify-content:center;grid-column:1;grid-row:1/span 5;align-self:stretch;margin:-11px 0 -13px 0;background:${C.cream};color:${C.black};font-size:30px}
#app .hb .kc.eq>b{background:${C.yellow}}
#app .hb .kc>span{display:block;grid-column:2;font-size:23px;line-height:1.1;letter-spacing:1px;text-shadow:3px 3px 0 ${C.red};margin-bottom:3px;word-break:break-word}
#app .hb .kc>small{display:block;grid-column:2;margin-top:4px;font:700 13px/1.4 'Trebuchet MS',Arial,sans-serif;font-style:normal;color:#e6dcc4;word-break:break-word}
#app .hb .kc>div{grid-column:2;margin-top:10px;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:10px;align-items:center}
#app .hb .kc>.bb,#app .hb .kc>button{grid-column:2;margin-top:10px;justify-self:start}
#app .hb .bb{display:inline-block;justify-self:start;cursor:pointer;background:${C.red};color:${C.cream};font-size:19px;letter-spacing:1px;padding:5px 20px;border:2px solid ${C.cream};box-shadow:4px 4px 0 #000;transform:skewX(-10deg);transition:.12s}
#app .hb .bb:hover{background:${C.cream};color:${C.red};transform:skewX(-10deg) translate(-2px,-2px)}
#app .hb .bb.on{background:${C.cream};color:${C.black}}
#app .hb .bb.eqb{background:${C.yellow};color:${C.black};border-color:#000}
#app .hb .bb.eqb:hover{background:${C.cream};color:${C.red}}
#app .hb .bb:disabled{background:#3a3a3a;color:#999;border-color:#777;box-shadow:none;cursor:not-allowed;transform:skewX(-10deg)}
#app .hb .bar{display:block;height:13px;background:#1b1b1b;border:2px solid ${C.cream};transform:skewX(-20deg)}
#app .hb .bar i{display:block;height:100%;background:linear-gradient(90deg,${C.yellow},#ff8a00)}
#app .hb .bar.hp i{background:linear-gradient(90deg,#27d96a,#b6ff5a)}
#app .hb .bar.sp i{background:linear-gradient(90deg,#ff3fa4,#ff9ad0)}
#app .hb .bar.atk i{background:linear-gradient(90deg,#ff2b2b,#ff7b4a)}
#app .hb .bar.def i{background:linear-gradient(90deg,#2aa7ff,#8fe0ff)}
/* ===== FOOTER ===== */
#app .hb .hbf{position:relative;z-index:3;grid-column:2;grid-row:2;display:flex;justify-content:flex-end;align-items:center;gap:16px;padding:14px 34px 26px;background:linear-gradient(0deg,${C.black} 62%,transparent)}
#app .hb .hbf button{display:block;cursor:pointer;background:${C.cream};color:${C.black};font-size:23px;padding:8px 30px;transform:skewX(-14deg);box-shadow:5px 5px 0 ${C.red};transition:.12s}
#app .hb .hbf button:hover{background:${C.yellow};transform:skewX(-14deg) translate(-3px,-3px);box-shadow:8px 8px 0 ${C.red}}
#app .hb .hbf #go{background:${C.red};color:${C.cream};font-size:29px;padding:11px 46px;border:3px solid ${C.cream};box-shadow:5px 5px 0 ${C.black}}
#app .hb .hbf #go:hover{background:${C.cream};color:${C.red}}
#app .hb .hbf #lg{background:${C.yellow};font-size:19px;padding:9px 22px}
#app .hb ::-webkit-scrollbar{width:10px}#app .hb ::-webkit-scrollbar-track{background:#000}#app .hb ::-webkit-scrollbar-thumb{background:${C.red};border:2px solid #000}
@keyframes hbIn{from{opacity:0;translate:-60px 0}}
@media (max-width:900px){#app .hb{grid-template-columns:210px minmax(0,1fr)}#app .hb .hbs{width:190px}#app .hb .tb3{padding:3px 26px 5px 16px}}
${nth}`;

/* pakai id yang sama dengan main.js ('hub-p5'): kalau main.js sudah membuatnya, isinya diganti; kalau belum, main.js akan melewatinya */
let st=document.getElementById('hub-p5');
if(!st){st=document.createElement('style');st.id='hub-p5';document.head.appendChild(st)}
st.textContent=css;
})();