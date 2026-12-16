// Trusted, local source code bundled at build time. No HTML fetch or dynamic script execution.
(() => {
  "use strict";
  const dgHost = document.getElementById("dom-garri-preview");
  if (!dgHost || dgHost.shadowRoot || !dgHost.attachShadow) return;
  const dgCSS = document.createElement("style");
  dgCSS.textContent = "@font-face{font-family:DomGarriManrope;src:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/manrope.woff2\") format(\"woff2\");font-weight:200 800;font-display:swap}\n@font-face{font-family:DomGarriManor;src:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/cormorantgaramond.woff2\") format(\"woff2\");font-weight:300 700;font-display:swap}\n@font-face{font-family:DomGarriInk;src:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/ink.woff2\") format(\"woff2\");font-display:swap}" + "\nhtml:has(#dom-garri-preview[data-dg-modal]){overflow:hidden}";
  dgHost.append(dgCSS);
  const dgRoot = dgHost.attachShadow({mode: "open"});
  const dgStyle = document.createElement("style");
  dgStyle.textContent = ".dg-page{all:initial;display:block;direction:ltr}\n\n\n\n*{box-sizing:border-box}\n.dg-page{--night:#040e19;--gold:#edc580;--warm:#ffe0a6;--paper:#fff6e3;--edge:clamp(22px,5.4vw,112px);--ease:cubic-bezier(.22,1,.36,1);color-scheme:dark;scroll-behavior:smooth}\n.dg-document{margin:0;background:var(--night);color:var(--paper);font:500 16px/1.5 DomGarriManrope,sans-serif}\n.dg-page:has(dialog[open]){overflow:hidden}\n.dg-document,button,a{-webkit-tap-highlight-color:transparent}\nbutton,a{color:inherit;font:inherit;cursor:pointer;touch-action:manipulation}\nbutton{border:0;background:none;padding:0}\na{text-decoration:none}\nbutton:focus-visible,a:focus-visible{outline:2px solid #ffc756;outline-offset:6px}\nbutton:active,a:active{filter:brightness(.88)}\np,h1,h2{margin:0}\nimg{display:block;max-width:100%;height:auto}\n.defs{position:absolute;width:0;height:0}\n.icon{width:24px;height:24px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}\n.skip,.noscript{position:fixed;top:14px;left:15px;z-index:20;background:#18364c;padding:12px}\n.skip:not(:focus){transform:translateY(-165%)}\n.hero{height:100vh;height:100svh;min-height:640px;position:relative;overflow:hidden;isolation:isolate;background:#021120}\n.landscape,.shade,#sky{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.landscape{z-index:-3}\n#sky{z-index:-1;width:100%;height:100%}\n#castle{position:absolute;max-width:none;top:8%;width:100%;height:94%;object-fit:cover;object-position:68% 0;mask-image:linear-gradient(180deg,transparent,#000 6%)}\n.shade{background:linear-gradient(180deg,rgba(0,8,18,.74),rgba(2,13,25,.25) 13%,transparent 27%,transparent 73%,rgba(1,10,19,.3) 87%,var(--night) 100%),linear-gradient(90deg,rgba(0,9,20,.43) 0%,rgba(1,12,25,.31) 35%,transparent 63%)}\n.mast,.bar,.tools,.brand,.mast nav,.switches,.address,#sound,.wave,.outline,.gold,.motif,.end,.more,.end a{display:flex;align-items:center}\n.mast,.bar{position:absolute;left:var(--edge);right:var(--edge);justify-content:space-between;z-index:3}\n.mast{top:0;height:clamp(86px,11.8svh,124px)}\n.brand{gap:12px;font:700 clamp(20px,1.53vw,26px)/.93 DomGarriManor,serif;text-transform:uppercase;letter-spacing:.045em}\n.brand img{width:clamp(42px,3.55vw,65px)}\n.mast nav,.down{position:absolute;left:50%;transform:translateX(-50%)}\n.mast nav{gap:clamp(14px,1.9vw,38px);font-size:clamp(14px,1.05vw,18px)}\n.mast nav .icon{width:10px;height:15px;color:var(--gold)}\n.mast nav button,.mast nav a,.bar button{padding-block:12px;transition:color .25s}\n.mast nav :is(a,button):hover,.bar button:hover,.end a:hover{color:var(--gold)}\n.outline,.gold,.cardlink{\n --cut:polygon(0 10px,10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px));\n position:relative;isolation:isolate;justify-content:center;gap:12px;clip-path:var(--cut);font-weight:700;transition:transform .35s var(--ease),filter .3s\n}\n.outline{padding:14px clamp(21px,1.9vw,32px);font-size:clamp(14px,1.06vw,18px);color:var(--warm);background:var(--gold)}\n.outline:before{content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--cut);background:#071827;transition:background .3s}\n.outline:hover:before{background:#193446}\n.outline .icon{width:21px;transform:rotate(-16deg)}\n.hamburger{display:none}\n.cover{position:absolute;left:5.25%;width:42%;max-width:850px;top:49.9%;transform:translateY(-50%);display:flex;align-items:center;flex-direction:column;text-align:center}\n.cover h1{width:min(100%,78svh);position:relative;filter:drop-shadow(0 8px 17px #0007)}\n.cover h1 img{width:100%}\n.glint{position:absolute;inset:0;overflow:hidden;mask:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/title.webp\") center/100% 100%}\n.glint:after{content:\"\";position:absolute;inset:-40% -50%;background:linear-gradient(106deg,transparent 37%,#fff5ce2b 44%,#fffbd9cc 49%,#fffddd47 51%,transparent 58%);animation:sheen 9s ease-in-out infinite}\n@keyframes sheen{0%{transform:translateX(-45%)}26%,100%{transform:translateX(51%)}}\n.cover p{font:500 clamp(22px,1.93vw,35px)/1.21 DomGarriManor,serif;letter-spacing:.005em;color:#fff4df;margin:clamp(10px,1.7svh,24px) auto clamp(23px,3.9svh,52px);text-shadow:0 2px 6px #000,0 1px 15px #03101a}\n.gold,.cardlink{width:max-content;padding:clamp(17px,2.1svh,26px) clamp(30px,2.75vw,57px);font-size:clamp(15px,1.16vw,20px);color:#281801;gap:21px;line-height:1.5;background:linear-gradient(113deg,#ba8645,#f7d99b 21%,#ffe4a8 47%,#dba857 88%,#f6d590)}\n.gold:before,.gold:after,.cardlink:before,.cardlink:after{content:\"\";position:absolute;inset:4px;clip-path:var(--cut);background:#805222b0;z-index:-1}\n.gold:after,.cardlink:after{inset:5px;background:inherit}\n.gold .icon,.cardlink .icon{width:28px;transition:transform .45s var(--ease)}\n.gold:hover,.cardlink:hover{transform:translateY(-3px);filter:brightness(1.09)}\n.gold:hover .icon,.cardlink:hover .icon,.program:hover .more .icon{transform:translateX(6px)}\n.outline:focus-visible,.gold:focus-visible,.cardlink:focus-visible{outline:3px solid #fff;outline-offset:-7px}\n#letter{position:absolute;left:68%;top:78%;width:clamp(126px,12.1vw,232px);aspect-ratio:1.65;transform:translate(-50%,-50%);perspective:700px}\n.envelope{display:block;position:relative;animation:hovering 6s ease-in-out infinite;filter:drop-shadow(0 8px 12px #0009)}\n.envelope img{transition:transform .5s var(--ease),filter .5s}\n#letter:hover img,#letter:focus-visible img{transform:scale(1.13) rotate(5deg);filter:brightness(1.1)}\n.envelope i{position:absolute;top:55%;left:51%;width:5%;height:8%;border-radius:50%;animation:pulse 3s ease-in-out infinite;background:#fff2cd;box-shadow:0 0 17px 7px #ffc644}\n@keyframes pulse{0%,32%,100%{opacity:0}15%{opacity:.9}}\n@keyframes hovering{0%,100%{transform:translateY(4px) rotate(-8deg) rotateY(8deg)}50%{transform:translateY(-9px) rotate(-4deg) rotateY(-7deg)}}\n.script{position:absolute;top:63%;left:108%;white-space:nowrap;font:400 clamp(22px,1.7vw,34px)/1.2 DomGarriInk,cursive;color:#ffe9bb;text-shadow:0 2px 6px black;transform:rotate(-7deg)}\n.script svg{position:absolute;top:88%;left:-22%;width:36%}\n.bar{bottom:clamp(19px,3.5svh,43px);font-size:clamp(13px,1vw,16px);font-weight:600;color:#f4ead7}\n.address,#sound{gap:10px}\n.address .icon{color:var(--gold);width:20px}\n.metro{display:none}\n.down{width:54px;height:54px;color:var(--gold)}\n.down svg{animation:drift 3s ease-in-out infinite}\n@keyframes drift{50%{transform:translateY(6px)}}\n.switches{gap:20px}\n.wave{height:24px;gap:3px}\n.wave i{background:var(--gold);width:2px;height:6px;border-radius:4px}\n.wave i:nth-child(even){height:13px;animation-delay:-.5s!important}\n.wave i:nth-child(3){height:21px;animation-delay:-.25s!important}\n.wave i:nth-child(5){height:17px;animation-delay:-.8s!important}\n#sound[aria-pressed=true] i{animation:play 1.15s ease-in-out infinite alternate}\n@keyframes play{from{transform:scaleY(.35)}to{transform:scaleY(1.2)}}\n#motion{position:relative;display:grid;place-items:center;min-height:44px;width:44px;border-radius:50%;border:1px solid #e6ca9266;color:var(--gold)}\n#motion span{width:9px;height:13px;border-inline:3px solid currentColor}\n#motion[aria-pressed=true] span{border:7px solid transparent;border-left:10px solid;width:0;height:0;transform:translateX(5px)}\n\n\n.programs{position:relative;padding:clamp(55px,6.8vw,130px) var(--edge) 0;background:radial-gradient(ellipse at 50% 47%,#122b3b,transparent 71%);outline:none}\n.motif{justify-content:center;gap:12px;color:var(--gold);margin-bottom:20px}\n.motif b{width:clamp(56px,8vw,140px);height:1px;background:linear-gradient(90deg,transparent,#b8965a)}\n.motif b:last-child{transform:rotate(180deg)}\n.motif svg:nth-of-type(odd){width:8px}\nh2{font:500 clamp(43px,5.1vw,99px)/1.04 DomGarriManor,serif;text-align:center;letter-spacing:-.025em;text-wrap:balance}\n.collection{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,2.1vw,44px);max-width:1750px;margin:clamp(44px,5vw,97px) auto 0}\n.program{align-self:start;display:flex;flex-direction:column;align-items:center;position:relative;transition:transform .65s var(--ease);width:100%;isolation:isolate}\n.door-0{--place:0 0}.door-1{--place:100% 0}.door-2{--place:0 100%}.door-3{--place:100% 100%}\n.portal{display:block;width:100%;aspect-ratio:1/1.26;position:relative;border-radius:48% 48% 4px 4px/39% 39% 4px 4px;overflow:hidden;background:#102537}\n.picture,.arch,.portal:after{position:absolute;inset:0}\n.picture{background-image:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/stories.webp\");background-size:202% 202%;background-position:var(--place);aspect-ratio:1;height:100%;left:50%;transform:translateX(-50%);transition:transform 1.15s var(--ease),filter .65s}\n.portal:after{content:\"\";background:linear-gradient(transparent 53%,rgba(4,14,25,.35) 70%,var(--night) 100%)}\n.arch{z-index:1;inset:7px;border-radius:inherit;border:1px solid #ffdc97b0;mask-image:linear-gradient(black 42%,transparent 93%)}\n.portal:before{content:\"\";inset:0;position:absolute;border-radius:inherit;border:1px solid #d6ae6e;mask-image:linear-gradient(black 42%,transparent 93%);z-index:1}\n.crest{position:absolute;z-index:2;bottom:8%;display:grid;place-items:center;left:50%;width:44px;height:44px;color:#ffe1a3;background:#06131ff2;transform:translateX(-50%) rotate(45deg);border:1px solid #d0a25d}\n.crest svg{transform:rotate(-45deg);stroke-width:1.35}\n.caption{display:flex;align-items:center;position:relative;flex-direction:column;gap:8px;line-height:1.3;font-size:clamp(14px,1.05vw,19px);color:#bfced7}\n.caption strong{font:600 clamp(26px,2.46vw,51px)/1.15 DomGarriManor,serif;letter-spacing:-.025em;color:var(--paper)}\n.more{gap:16px;margin-top:12px;color:var(--gold);font-size:clamp(15px,1.15vw,20px)}\n.more svg{transition:transform .5s var(--ease)}\n@media(hover:hover){\n .program:hover{transform:translateY(-8px)}\n .program:hover .picture{transform:translateX(-50%) scale(1.075);filter:brightness(1.16)}\n}\n.end{justify-content:space-between;gap:15px;max-width:1750px;border-top:1px solid #dbcc9a36;padding:23px 0 32px;margin:clamp(60px,6vw,112px) auto 0;color:#acbdc8;font-size:13px}\n.end a{min-height:44px;gap:10px}\n.end .icon{width:16px;transform:rotate(-45deg)}\n.end a:last-child .icon{transform:rotate(-90deg)}\ndialog{background:transparent;padding:0;max-width:none;max-height:none;overflow:visible;width:min(528px,93vw);border:none;color:var(--paper);margin:auto}\ndialog::backdrop{background:#000911cb;backdrop-filter:blur(7px)}\n.sheet{position:relative;max-height:90svh;overflow:auto;overscroll-behavior:contain;background:#0b1c2a;border:1px solid #dbb977bb;outline:1px solid #ddbd784a;outline-offset:-7px;scrollbar-width:thin}\n#body{padding:61px clamp(27px,4vw,47px) 46px;line-height:1.65;text-align:center;text-wrap:pretty}\n#body h2{font-size:clamp(35px,4.2vw,51px);font-weight:600;margin-bottom:19px}\n#body p+p{margin-top:14px}\n#body h2+strong{display:block;color:var(--gold);margin:-7px auto 18px;font-size:16px}\n#body .art{position:relative;overflow:hidden;margin:-61px clamp(-47px,-4vw,-27px) 4px;height:clamp(135px,26svh,240px);mask-image:linear-gradient(#000 60%,transparent)}\n#body .art .picture{height:auto;width:100%;top:47%;transform:translate(-50%,-50%)}\n#body .out{display:block;font-size:13px;color:#bccee1;margin:20px 0 0}\n.cardlink{margin:28px auto 0;display:flex;padding:17px 30px;font-size:15px;max-width:100%;gap:13px}\n.close{z-index:2;display:grid;place-items:center;width:44px;height:44px;position:absolute;top:14px;right:14px;border:1px solid #d4b37a88;border-radius:50%;background:#02101edb;color:#ffdfa8}\n.close:hover{background:#244159}\n#body .sheet-mark{width:54px;margin:-20px auto 18px}\n#body .options{display:grid;margin-top:26px;gap:2px}\n#body .options>*{display:flex;align-items:center;text-align:left;justify-content:space-between;gap:14px;min-height:50px;border-bottom:1px solid #ffebb22e;font-weight:600;padding:12px 0}\n#body .options .icon{color:var(--gold)}\n#body .options>*:hover{color:var(--gold)}\n#body .options small{font-weight:500;display:block;font-size:13px}\n#dialog[data-page=\"letter\"] .sheet{background:radial-gradient(ellipse at center,#fff6db,#efddbb 76%,#cea162);color:#301c0e;border:2px solid #95662d;outline:3px double #95662d;outline-offset:-12px}\n#dialog[data-page=\"letter\"] .close{background:transparent;color:inherit;border:0}\n#dialog[data-page=\"letter\"] .sheet-mark{filter:brightness(.38)}\n#dialog[data-page=\"letter\"] h2{font:400 clamp(35px,3.8vw,50px)/1 DomGarriInk,cursive;color:#732617}\n#dialog[data-page=\"letter\"] p{font:600 clamp(20px,1.8vw,24px)/1.21 DomGarriManor,serif}\n#dialog[data-page=\"letter\"] .cardlink{color:#fff3ce;background:#6c201b}\n#dialog[data-page=\"letter\"] .cardlink:before{background:#d19554}\n#dialog[data-page=\"letter\"] .cardlink:after{background:#6c201b}\n#status:not(:empty){position:fixed;bottom:7%;left:50%;transform:translateX(-50%);color:var(--warm);background:#071c2a;padding:14px 18px;z-index:10}\n@media(min-aspect-ratio:19/10) and (min-width:1100px){\n #castle{width:auto;left:auto;right:0;height:96%;top:6%;mask-image:linear-gradient(90deg,transparent,#000 22%),linear-gradient(180deg,transparent,#000 7%);mask-composite:intersect}\n .cover{left:8%}.cover p{font-size:min(3.55svh,33px)}\n}\n@media(max-width:1020px){\n .mast nav{gap:12px}.mast nav .icon{width:6px}\n .cover{left:3%;width:47%}.collection{grid-template-columns:repeat(2,minmax(0,1fr));gap:46px 32px;max-width:775px}\n .caption strong{font-size:34px}.mast{height:88px}.outline{padding:12px 17px}\n .programs{padding-top:48px}#letter{top:78%;left:68%}\n .script{top:110%;left:21%}.script svg{top:-58%;left:-24%}\n}\n@media(max-width:880px){\n .mast nav{display:none}.hamburger{display:grid;place-items:center;min-height:44px;width:44px;margin-right:-7px}.tools{gap:18px}\n #castle{height:89%;width:100%;top:9%;object-position:58% top}\n .shade{background:linear-gradient(0deg,#040e19,transparent 28%),linear-gradient(90deg,#010c1999,transparent 70%)}\n .bar{bottom:22px}.street{display:none}.metro{display:inline}\n}\n@media(max-width:680px),(max-aspect-ratio:4/5){\n .hero{min-height:675px}\n .mast{height:75px}.brand{gap:7px;font-size:17px}.brand img{width:37px}.tools{gap:10px}\n .outline{gap:8px;font-size:13px;padding:12px 16px}.outline .icon{width:18px;height:19px}\n #castle{inset:6.5% 0 auto;width:100%;height:55%;object-position:89% 0;mask-image:linear-gradient(transparent,#000 11%,#000 67%,transparent 100%)}\n .shade{background:linear-gradient(0deg,#040e19 0%,#051626 28%,transparent 55%,transparent 78%,#010b17bb)}\n .cover{width:100%;max-width:none;left:0;top:auto;bottom:12%;transform:none}\n .cover h1{width:min(82vw,41svh)}\n .cover p{font-size:clamp(20px,2.85svh,29px);line-height:1.15;margin:1.5svh auto 2.5svh}\n .cover .gold{padding:16px 27px;gap:17px;font-size:15px}\n #letter{left:21%;top:33%;width:clamp(88px,24vw,140px)}\n .script{font-size:clamp(18px,4vw,23px);left:9%;top:108%}\n .script svg{display:none}\n .bar{font-size:12px;bottom:15px}.switches{gap:9px}.word{display:none}.address{gap:6px}.address .icon{width:16px}\n .wave{gap:2px}#sound{min-width:44px;justify-content:center}\n .down{width:36px;height:40px}\n .collection{gap:33px 16px}.caption{font-size:14px;gap:4px}.caption strong{font-size:clamp(22px,4.8vw,31px)}\n .crest{width:32px;height:32px;bottom:12%}.crest .icon{width:19px}\n .more{font-size:14px;gap:9px;margin-top:6px}.more .icon{width:18px}\n .programs{padding-inline:4.7vw;padding-top:34px}.motif{margin-bottom:13px}.collection{margin-top:32px}\n .end{font-size:12px;text-align:left;padding-block:12px;margin-top:48px}.end a:first-child{max-width:180px}.end a:last-child{white-space:nowrap}\n .end .icon{flex-shrink:0}\n}\n@media(max-width:535px){\n .programs h2{font-size:clamp(36px,10.4vw,52px);max-width:9em;margin:auto}\n .caption>span:nth-child(2){font-size:13px;max-width:13ch;min-height:2.6em;text-wrap:balance}\n .portal{aspect-ratio:1/1.4}.picture{background-size:202% 202%}.arch{inset:5px}\n #body{font-size:15px}.cardlink{font-size:14px;padding:15px 20px}\n}\n@media(max-width:375px){\n .dg-page{--edge:15px}.brand{font-size:15px}.brand img{width:31px}.outline{font-size:12px;padding:12px}\n .mast{height:64px}.switches{gap:0}.address{font-size:11px}.cover h1{width:min(81vw,270px)}\n .caption strong{font-size:clamp(19px,5.7vw,22px)}.more{font-size:13px}.collection{gap:32px 10px}\n .cover p{font-size:19px;margin:12px 0 18px}.hero{min-height:630px}\n}\n@media(max-height:650px) and (min-width:681px){.hero{min-height:545px}.cover h1{width:min(100%,395px)}.mast{height:76px}.bar{bottom:12px}.cover p{margin:9px 0 17px}.gold{padding:15px 32px}}\n@media(prefers-reduced-motion:reduce){.dg-page{scroll-behavior:auto}*,*::before,*::after{transition:none!important}}\n.dg-page.still{scroll-behavior:auto}\n.still *,.still *::before,.still *::after{animation-play-state:paused!important;transition:none!important}\n.still .glint,.still .envelope i{display:none}\n\n#home,#halls,#visit,#answers,#where{outline:none}\nh2,#heading{color:#fff3dc}\n.end{color:#d2dde6}\n.gold:focus-visible,.cardlink:focus-visible,#dialog[data-page=letter] .close:focus-visible{outline-color:#341f0c}\n#dialog[data-page=letter] .cardlink:focus-visible{outline-color:#fff}\n.mast nav{white-space:nowrap;gap:clamp(12px,1.35vw,29px)}\n.chapter,.programs,footer{background-color:var(--night)}\n.chapter{position:relative;isolation:isolate;overflow:hidden}\n.chapter h2{font-weight:550}\n.halls{margin-top:clamp(100px,10.5vw,214px);text-align:center}\n.house-tabs,.controls,.hall-links,.hall-links a,.types,.dates,.times,.step,.step>div,.stub,.foot-top,.foot-top div a,.preferences label span,.controls button,#visit-cta{display:flex;align-items:center}\n.house-tabs{gap:clamp(20px,4vw,82px);justify-content:center;margin:32px auto}\n.house-tabs button{font:600 clamp(21px,1.8vw,33px)/1.15 DomGarriManor,serif;position:relative;color:#c7cbd0;padding:13px 0;transition:color .25s}\n.house-tabs i{display:inline-block;width:10px;height:10px;background:var(--flag);transform:rotate(45deg);margin-right:15px;outline:1px solid #e6c27a70;outline-offset:3px}\n.house-tabs [data-hall=\"0\"]{--flag:#cb393c}\n.house-tabs [data-hall=\"1\"]{--flag:#26a786}\n.house-tabs [data-hall=\"2\"]{--flag:#478adf}\n.house-tabs [data-hall=\"3\"]{--flag:#fdbe3b}\n.house-tabs button:is([aria-pressed=true],:hover){color:var(--warm)}\n.house-tabs [aria-pressed=true] i{outline-color:var(--gold)}\n.house-tabs [aria-pressed=true]:after{content:\"\";position:absolute;inset:auto 0 0;height:1px;background:var(--gold)}\n.theatre{position:relative;height:clamp(480px,48vw,79svh);max-height:900px;isolation:isolate;overflow:hidden;touch-action:pan-y pinch-zoom}\n.rooms,.room,.lit,.embers,.theatre:after,.door-scene,.door-scene:after{position:absolute;inset:0;pointer-events:none}\n.rooms{z-index:-3}\n.room{overflow:hidden;opacity:0}\n.room.active,.theatre[data-room=\"0\"] .room0{opacity:1}\n.room i{position:absolute;top:50%;left:50%;width:100%;height:auto;min-width:854px;aspect-ratio:16/9;transform:translate(-50%,-50%);background:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/halls.webp\") 0 0/201% 201%}\n.room1 i{background-position:100% 0}\n.room2 i{background-position:0 100%}\n.room3 i{background-position:100% 100%}\n.theatre:after{content:\"\";z-index:-1;background:linear-gradient(180deg,var(--night) 0,transparent 16%,transparent 42%,#04101b99 74%,var(--night) 100%),linear-gradient(60deg,#040e19b8 0%,transparent 48%)}\n.lit{background:radial-gradient(ellipse at 18% 55%,#fc8c352e,transparent 28%);mix-blend-mode:screen;animation:flicker 2.4s ease-in-out infinite alternate}\n[data-room=\"1\"] .lit{background:radial-gradient(ellipse at 64% 38%,#46ffcb47,transparent 42%)}\n[data-room=\"2\"] .lit{background:radial-gradient(ellipse at 65% 40%,#ffc5685c,transparent 17%)}\n[data-room=\"3\"] .lit{background:radial-gradient(ellipse at 29% 42%,#fff5b447,transparent 29%)}\n@keyframes flicker{0%,32%,80%{opacity:.42}22%,60%,100%{opacity:.92}}\n.embers{overflow:hidden}\n.embers i{position:absolute;left:var(--x);bottom:0;background:#ffdd85;width:var(--size);height:var(--size);border-radius:50%;box-shadow:0 0 8px 2px #ffc14c8c;animation:rise var(--time) var(--delay) linear infinite;opacity:0}\n@keyframes rise{0%{transform:translate(0,0)}10%,40%{opacity:.8}30%,70%{opacity:.31}50%{transform:translate(var(--drift),-23vh)}100%{transform:translate(10px,-52vh);opacity:0}}\n.scene-text{position:absolute;left:calc(var(--edge)*1.32);bottom:10%;max-width:510px;text-align:left;text-shadow:0 1px 15px #03101a}\n.scene-text h3{margin:0 0 16px;font:600 clamp(59px,6.6vw,120px)/.95 DomGarriManor,serif}\n.scene-text p,.directions p{font-size:clamp(16px,1.23vw,22px);max-width:26em;line-height:1.55;text-wrap:pretty}\n.controls{position:absolute;bottom:10%;right:calc(var(--edge)*1.32);gap:22px}\n.controls button{justify-content:center;border:1px solid var(--gold);color:var(--warm);width:56px;height:56px;border-radius:50%;background:#08142091;transition:background .3s}\n.controls button:hover{background:#885425}\n#prev svg{transform:rotate(180deg)}\n#counter{font:600 22px/1 DomGarriManor,serif}\n.hall-links{justify-content:space-between;margin:0 calc(var(--edge)*1.32);font-size:13px;gap:12px;color:#b1c2ce}\n.hall-links a{gap:10px;min-height:44px;color:var(--warm)}\n.hall-links .icon,.foot-top .icon{width:17px;transform:rotate(-45deg)}\n.visit{padding:clamp(86px,9vw,162px) var(--edge) 60px;text-align:center;background:radial-gradient(ellipse at 50% 58%,#183140,transparent 68%)}\n.visit>p{margin-top:17px;color:#d4dee8;font-size:clamp(16px,1.27vw,22px)}\n.ticket-sheet{display:grid;grid-template-columns:1.45fr 1fr;max-width:1090px;margin:48px auto 0;color:#321b11;text-align:left;filter:drop-shadow(0 18px 26px #0005)}\n.preferences,.stub{background-color:#f6dfb4;background-image:repeating-linear-gradient(45deg,#93673209,#93673209 1px,transparent 1px,transparent 4px),linear-gradient(103deg,#c2945a73,#fff3d4a3 32%,#f7eac466 73%,#d1a96a7d);outline:3px double #936334;outline-offset:-12px;padding:48px 50px;mask:radial-gradient(circle at 0 0,transparent 15px,#000 16px) top left,radial-gradient(circle at 100% 0,transparent 15px,#000 16px) top right,radial-gradient(circle at 0 100%,transparent 15px,#000 16px) bottom left,radial-gradient(circle at 100% 100%,transparent 15px,#000 16px) bottom right;mask-size:51% 51%;mask-repeat:no-repeat}\n.preferences{display:grid;gap:24px}\n.preferences fieldset{margin:0;padding:0;border:0;min-width:0}\n.preferences legend,.step>span{font:700 25px/1.1 DomGarriManor,serif;letter-spacing:-.02em;padding:0}\n.preferences legend{margin-bottom:12px}\n.preferences label{position:relative;flex:1}\n.preferences label span{cursor:pointer;min-height:46px;justify-content:center;text-align:center;border:1px solid #89653eaa;font-weight:700;font-size:15px;padding:6px;transition:background .3s,color .3s}\n.preferences input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;margin:0}\n.preferences input:checked+span,#visit-cta{background:#692419;color:#fff4d8;border-color:#692419}\n.preferences input:focus-visible+span,.ticket-sheet :is(button,a):focus-visible{outline:2px solid #301505;outline-offset:2px}\n.types,.dates{gap:8px}.types label:last-child{flex:1.4}\n.step{justify-content:space-between;gap:10px}\n.step>div{gap:8px}\n.step button{width:44px;height:44px;border-radius:50%;border:1px solid #805333;font-size:24px}\n.step button:disabled{opacity:.44;cursor:default}\n.step button:not(:disabled):hover{background:#daa66570}\n#count{min-width:2ch;text-align:center;font-size:18px;font-weight:700}\n.ticket-sheet small{font-size:13px;line-height:1.46;color:#5a3620}\n.stub{border-left:2px dashed #996a40;flex-direction:column;justify-content:center;gap:17px;text-align:center;position:relative}\n.stub img{filter:brightness(.34)}\n.stub h3{font:700 34px/1.1 DomGarriManor,serif;margin:0 0 8px}\n.calculation>span{font-size:15px}\n.sum{margin-top:14px;font:700 49px/1 DomGarriManor,serif;font-variant-numeric:lining-nums;color:#732617}\n#visit-cta{padding:15px 26px;gap:18px;font-size:16px;font-weight:700}\n#visit-cta:hover{background:#8c3224}\n.answers{display:grid;grid-template-columns:.94fr 1fr;align-items:center;gap:7%;padding:clamp(74px,7vw,154px) 8% clamp(90px,9vw,170px);max-width:1740px;margin:auto}\n.volume{position:relative;isolation:isolate}\n.volume img{position:relative;animation:floatBook 8s ease-in-out infinite}\n.volume .embers{inset:-28% 5% 29%}\n@keyframes floatBook{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}\n.rings{position:absolute;inset:-4%;border:1px solid #ecc36950;border-radius:50%;background:radial-gradient(ellipse,#86502e4d,transparent 69%);animation:orbit 76s linear infinite}\n.rings:before,.rings:after{content:\"\";position:absolute;inset:4%;border-radius:50%;border:1px dashed #ecc36970}\n.rings:after{inset:-1.3% 48% auto;background:var(--gold);border:0;aspect-ratio:1;clip-path:polygon(50% 0,60% 41%,100% 50%,60% 59%,50% 100%,40% 59%,0 50%,40% 41%)}\n@keyframes orbit{to{transform:rotate(1turn)}}\n.questions h2,.directions h2{text-align:left;margin-bottom:32px}\ndetails{border-bottom:1px solid #e9c17745}\nsummary{display:flex;gap:16px;justify-content:space-between;align-items:center;font:600 clamp(22px,1.8vw,34px)/1.15 DomGarriManor,serif;list-style:none;padding-block:21px;cursor:pointer}\nsummary::-webkit-details-marker{display:none}\nsummary:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\nsummary i{width:20px;height:20px;position:relative;flex-shrink:0;transition:transform .35s var(--ease)}\nsummary i:before,summary i:after{content:\"\";position:absolute;left:0;top:9px;width:100%;height:1.5px;background:var(--gold)}\nsummary i:after{transform:rotate(90deg)}\ndetails[open] i{transform:rotate(45deg)}\ndetails[open] summary,summary:hover{color:var(--gold)}\ndetails p{line-height:1.65;color:#d5e0e9;padding:0 24px 24px 0}\n.arrival{display:flex;align-items:center;min-height:max(660px,52vw);padding:100px 8%}\n.door-scene{background:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/door.webp\") 68% 50%/cover;z-index:-1;mask-image:linear-gradient(transparent,black 15%,black 85%,transparent)}\n.door-scene:after{content:\"\";background:linear-gradient(90deg,#010911b0,transparent 70%)}\n.door-scene i{position:absolute;inset:0;background:radial-gradient(circle at 77% 60%,#ffb12741,transparent 16%);mix-blend-mode:screen;animation:flicker 3.8s linear infinite}\n.door-scene .embers{left:54%;right:8%}\n.directions p{margin:15px 0}\n.directions p:first-of-type{font:600 clamp(24px,2.1vw,39px)/1.1 DomGarriManor,serif;color:var(--warm)}\n.times{gap:32px;color:#c8d6dd;font-size:14px;margin:28px 0 35px}\n.times b{display:block;color:#ffdea2;font-size:18px;margin-top:3px}\n.directions .gold{gap:12px}\nfooter{padding:72px var(--edge) 0}\n.foot-top{align-items:flex-start;justify-content:space-between;gap:24px;max-width:1750px;margin:auto}\n.foot-top div a{gap:9px;min-height:41px;font-size:15px;color:#d7e2e8}\n.foot-top div a:hover,.hall-links a:hover{color:var(--gold);text-decoration:underline}\n.foot-top div .phone{font:600 26px/1.15 DomGarriManor,serif;color:var(--warm);font-variant-numeric:lining-nums}\n.legal{margin-top:32px;display:flex;flex-wrap:wrap;gap:7px 30px;color:#cfdae1;font-size:13px}\n.legal a{padding:10px 0;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#edc58075}\n.legal a:hover{color:var(--gold)}\nfooter .end{margin-top:16px}\n@media(max-width:1050px){\n .mast nav{gap:10px}\n .preferences,.stub{padding:38px 29px}.preferences label span{font-size:14px}\n .theatre{height:56vw}\n .scene-text{max-width:53%}.scene-text h3{font-size:50px}\n .foot-top{display:grid;grid-template-columns:1fr 1fr;gap:32px}\n .foot-top>div:last-child{grid-row:1;grid-column:2}\n .arrival{padding:90px var(--edge)}.directions{max-width:55%}\n}\n@media(max-width:825px){\n .mast nav{display:none}.answers{gap:6%;padding-inline:6%;grid-template-columns:.72fr 1fr}\n .ticket-sheet{grid-template-columns:1fr;max-width:565px}\n .stub{border-left:0;border-top:2px dashed #936334;padding:30px}\n .stub img{display:none}.sum{font-size:40px}\n .theatre{height:510px}.room i{min-width:914px}\n .house-tabs{gap:18px}.house-tabs button{font-size:20px}\n .hall-links{margin:5px var(--edge);text-align:left}\n .controls{right:5%;gap:13px}.scene-text{left:5%}\n .directions{max-width:62%}.arrival{background:#040e19}.door-scene:after{background:linear-gradient(90deg,#020b17ee,#020b1796 54%,transparent 75%)}\n}\n@media(max-width:680px){\n .chapter h2{font-size:clamp(36px,10.4vw,52px);padding-inline:8px}\n .house-tabs{display:grid;grid-template-columns:auto auto;gap:6px 26px;margin:23px auto 8px;width:fit-content}\n .house-tabs button{text-align:left;min-height:47px;font-size:20px}\n .house-tabs i{width:8px;height:8px;margin-right:12px}\n .halls h2{max-width:9em;margin:auto}\n .theatre{height:clamp(400px,61svh,575px)}\n .room i{height:100%;width:auto;min-width:0}\n .controls{left:0;right:0;bottom:4%;justify-content:center;gap:25px}\n .controls button{width:46px;height:46px}\n .theatre:after{background:linear-gradient(180deg,var(--night),transparent 14%,transparent 29%,#040e19ba 58%,var(--night) 98%)}\n .scene-text{left:5%;right:5%;bottom:22%;text-align:center;max-width:none}\n .scene-text h3{font-size:clamp(41px,10.7vw,58px);margin-bottom:11px}\n .scene-text p{font-size:15px;margin:auto}\n .hall-links{flex-direction:column;gap:0;line-height:1.4;font-size:12px;text-align:center}\n .visit{padding:70px 4% 12px}.visit h2{max-width:9em;margin:auto}\n .visit>p{max-width:23em;text-wrap:balance;margin:14px auto 0}\n .ticket-sheet{margin-top:27px}.preferences{padding:32px 23px;gap:20px}\n .preferences legend,.step>span{font-size:21px}.types{gap:4px}.types label:last-child{flex:1.62}\n .types label span{font-size:clamp(12px,3.2vw,15px);padding:5px 1px}\n .step>div{gap:3px}.step button{font-size:22px}\n .ticket-sheet small{font-size:12px}.stub{gap:12px}.stub h3{font-size:31px}\n .answers{display:flex;flex-direction:column;align-items:stretch;gap:40px;padding-top:74px;padding-bottom:42px}\n .questions h2{text-align:center;margin-bottom:14px}\n .volume{margin:auto;width:min(64%,295px)}summary{font-size:22px;padding-block:18px}\n details p{font-size:15px;padding-right:4px}\n .arrival{display:block;padding:clamp(275px,78vw,440px) 6% 38px;min-height:0}\n .door-scene{bottom:auto;height:clamp(340px,93vw,530px);background-position:89% 55%;mask-image:linear-gradient(transparent,#000 16%,#000 60%,transparent)}\n .door-scene:after{display:none}\n .directions{text-align:center;max-width:none}.directions h2{text-align:center;margin-bottom:23px}\n .directions p{font-size:15px;max-width:27em;margin:15px auto;text-wrap:balance}\n .directions p:first-of-type{font-size:22px}.times{justify-content:center;margin:23px auto}.directions .gold{margin:auto}\n footer{padding-top:42px}.foot-top{gap:19px 13px}.foot-top div a{font-size:clamp(12px,3.25vw,16px);min-height:44px}\n .foot-top div .phone{font-size:clamp(16px,4.7vw,24px);white-space:nowrap}\n .foot-top .brand{align-self:center}\n footer .end{margin-top:19px}.end{font-size:12px}\n}\n@media(max-width:365px){.preferences{padding-inline:19px}.types label span{font-size:11.5px}.step>span{font-size:19px}.house-tabs{gap:4px 17px}}\n@media(prefers-reduced-motion:reduce){.embers i{display:none}}\n.still .embers i{display:none}\n\n/* Prologue: fog parts around the lettering; navigation is available throughout. */\n.mist{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.mist:before,.mist:after{content:\"\";position:absolute;inset:-25%;opacity:0;background:radial-gradient(ellipse at 32% 51%,#3b5c72e6,transparent 36%),radial-gradient(ellipse at 59% 21%,#344557,transparent 32%),radial-gradient(ellipse at 70% 59%,#62808f99,transparent 23%),radial-gradient(ellipse at 40% 74%,#0d2941,transparent 52%),#061322be}\n@media(prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .mist:before{animation:clearing 2.45s cubic-bezier(.36,0,.25,1) both}\n .dg-page:not(.still) .mist:after{animation:clearing 2.15s cubic-bezier(.36,0,.25,1) both;--to:38%;--up:-17%}\n}\n@keyframes clearing{0%{opacity:.91;transform:scale(.91)}100%{opacity:0;transform:translate(var(--to,-33%),var(--up,21%)) scale(1.34)}}\n.passage:not([hidden]){position:fixed;top:0;inset-inline:0;z-index:10;display:flex;justify-content:space-between;align-items:center;padding:8px var(--edge);background:linear-gradient(100deg,#030d17,#0b1925,#050d18);border-bottom:1px solid #dcb27170;color:var(--paper);animation:enter-bar .42s var(--ease)}\n.passage[hidden]{display:none}\n.passage [data-call=menu]{display:flex;align-items:center;gap:12px;padding:12px 0;font:600 23px/1 DomGarriManor,serif}\n.passage [data-call=menu]:hover{color:var(--gold)}\n.passage a{position:absolute;left:50%;transform:translateX(-50%);padding:4px 10px}\n.passage img{height:41px;width:auto}\n.passage .outline{padding:10px 24px;color:#fff4d5}\n.passage .outline:before{background:linear-gradient(135deg,#73271e,#912c23,#5c1516)}\n.passage .outline:hover:before{background:#a33c23}\n.passage .outline:focus-visible{background:white}\n@keyframes enter-bar{from{transform:translateY(-100%)}to{transform:none}}\n#programs,.chapter{scroll-margin-top:74px}\n.dg-page{scroll-padding-bottom:12px}\n.turn,.faces{display:block;width:100%;position:relative}\n.turn{perspective:1300px}\n.faces{transform-style:preserve-3d;transition:transform .91s cubic-bezier(.18,.61,.23,1)}\n.portal,.reverse{backface-visibility:hidden;-webkit-backface-visibility:hidden}\n.reverse{position:absolute;inset:0;transform:rotateY(-180deg);display:flex;flex-direction:column;justify-content:center;align-items:center;border-radius:48% 48% 4px 4px/39% 39% 4px 4px;gap:clamp(15px,1.4vw,27px);padding:13% 10% 5%;font:600 clamp(20px,1.67vw,32px)/1.17 DomGarriManor,serif;text-align:center;text-wrap:balance;color:#fff2cf;background:radial-gradient(ellipse at 44% 15%,#943b2b,#451619 78%,#2c1213);border:1px solid #d9b677}\n.reverse:before{content:\"\";position:absolute;inset:7px;border-radius:inherit;border:1px solid #c6945980}\n.reverse .icon{color:var(--gold);width:clamp(23px,2.1vw,39px);height:clamp(23px,2.1vw,39px)}\n@media(min-width:1021px) and (max-width:1220px){.reverse{font-size:18px;gap:12px;padding:14% 9% 5%}}\n@media(min-width:1021px){\n .theatre{height:clamp(446px,min(48vw,100svh - 312px),875px)}\n .scene-text h3{font-size:clamp(56px, min(6.6vw,10svh),110px)}\n .house-tabs{margin:26px auto}\n}\n@media(min-width:721px) and (max-width:1020px){.reverse{padding-inline:13%;font-size:24px}}\n@media(max-width:680px){#visit[data-dg-target]{scroll-margin-top:44px}}\n\n.reverse b{font:700 clamp(13px,1vw,17px)/1.3 DomGarriManrope,sans-serif;color:#ffe1a0;border-bottom:1px solid #d2a35a;padding-bottom:4px}\n@media(hover:hover) and (pointer:fine) and (min-width:720px) and (prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .program:hover .faces{transition-delay:.19s;transform:rotateY(180deg)}\n}\n.flight{position:relative;height:clamp(134px,12vw,200px);pointer-events:none;overflow:hidden;margin:12px 0 0}\n.route{position:absolute;inset:0;mask-image:linear-gradient(90deg,transparent 0%,black 22%,black 77%,transparent)}\n.dotted{stroke:#d9b472;opacity:.63}\n.trace{stroke:#ffe5a0;stroke-dasharray:.052 1;filter:drop-shadow(0 1px 5px #ffd070)}\n.flying{width:clamp(100px,9vw,162px);position:absolute;left:0;top:0;filter:drop-shadow(0 8px 11px #d9943038)}\n.flying svg{display:block;width:100%;height:auto;transform-origin:50% 46%;animation:tilt-key 3.3s ease-in-out infinite alternate}\n.flutter{animation:beat .39s ease-in-out infinite alternate;transform-origin:0 -4px}\n@keyframes beat{0%{transform:scaleY(.21)}100%{transform:scaleY(1.03)}}\n@keyframes tilt-key{from{transform:translateY(3%) rotate(-12deg)}to{transform:translateY(-5%) rotate(9deg)}}\n.halls{margin-top:0}\n.house-tabs [aria-pressed=true] i{outline:2px solid #edc580;outline-offset:3px}\n.directions p{color:#f3eee6;text-shadow:0 2px 6px #020913}\n.room-fire{position:absolute;inset:0;pointer-events:none;width:100%;height:100%;z-index:0}\n.theatre .scene-text,.theatre .controls{z-index:1}\n@media(max-width:720px){\n .passage:not([hidden]){padding:6px 5%}\n .passage [data-call=menu]{font-size:19px;gap:5px}\n .passage .outline{gap:7px;padding:10px 15px;font-size:13px}\n .passage img{height:36px}\n .passage a{left:44%}\n .flight{height:114px;margin-top:8px}\n .flying{width:86px}\n #programs,.chapter{scroll-margin-top:62px}\n}\n@media(max-width:380px){.passage .outline .icon{display:none}.passage .outline{padding:13px 15px}.passage a{left:43%}}\n@media(prefers-reduced-motion:reduce){\n .mist,.trace{display:none}\n .flutter,.flying svg,.passage:not([hidden]){animation:none}\n}\n.still .trace,.still .mist{display:none}\n.still .passage:not([hidden]){animation:none}\n.still .flutter,.still .flying svg{animation:none}\n\n\n/* Additional chapters designed for a full-width HTML block. */\n#occasions,#places,#guests{outline:none}\n.from,.questions details a{color:var(--warm);text-decoration:underline;text-underline-offset:.2em;text-decoration-color:#c08e53bb}\n.from{white-space:nowrap;display:inline-block;position:relative;font-variant-numeric:lining-nums;font-weight:600}\n.from:after{content:\"\";position:absolute;inset:-8px 0}\n.from:hover,.questions details a:hover{color:white;text-decoration-color:var(--warm)}\n.hall-links a{min-height:44px}\n.hall-links a[href=\"#visit\"]{font-weight:700;color:var(--warm);font-size:16px}\n.hall-links a[href=\"#visit\"] .icon{transform:rotate(90deg)}\n.hall-links a[href=\"#visit\"]:hover{color:white}\n.passage [hidden],#adults[hidden]{display:none}\n.passage a.order-now{position:relative;left:auto;transform:none;font-variant-numeric:tabular-nums;font-size:15px;min-height:44px;white-space:nowrap}\n.passage a.order-now:focus-visible{background:var(--warm)}\n.stub{gap:13px}.stub img{width:49px}\n#math{display:block;color:#542919;font-weight:600;margin-top:8px;font-size:15px}\n#visit-info{max-width:31ch}\n#chaperones{min-width:2ch;text-align:center;font-size:18px;font-weight:700}\n#adults small{font:600 13px/1.45 DomGarriManrope,sans-serif;display:block;margin-top:5px}\n.preferences{gap:21px}\n.preferences label span{border-color:#795636}\n.caption small{font-size:clamp(13px,.95vw,17px)}\n@media(min-width:1500px){.scene-text{max-width:min(640px,62vw)}}\n#visit{padding-top:clamp(48px,5vw,86px)}\n#visit .ticket-sheet{margin-top:32px}\n#dialog[data-page=\"menu\"] #body{padding:42px 36px 29px}\n#dialog[data-page=\"menu\"] .options>*{min-height:46px;padding:12px 0}\n#dialog[data-page=\"menu\"] .options{margin-top:14px}\n#dialog[data-page=\"tickets\"] .options{margin-top:10px}\n#dialog[data-page=\"tickets\"] .options>*{padding-block:12px}\n#dialog[data-page=\"tickets\"] #body{padding-block:42px 34px}\n#dialog[data-page=\"tickets\"] .sheet-mark{width:41px;margin-bottom:12px}\n.direct,.gold-link,.direct a,.guest-links{display:flex;align-items:center}\n.gold-link,.direct a{gap:12px;min-height:46px;font-weight:700;font-size:16px;color:var(--warm);text-decoration:underline;text-decoration-color:#a38050;text-underline-offset:6px}\n.gold-link{width:max-content;max-width:100%}\n.gold-link svg,.direct svg{width:18px;transform:rotate(-44deg);transition:transform .32s}\n.gold-link[href^=\"#\"] svg{transform:rotate(90deg)}\n.gold-link:hover,.direct a:hover{color:white;text-decoration-color:currentColor}\n.gold-link:hover svg{transform:translateX(4px)}\n.direct{flex-wrap:wrap;gap:0 25px;margin-top:24px}\n.direct a{font-size:15px}\n.direct a:first-child{font-size:18px;font-variant-numeric:lining-nums}\n.foot-top div a{min-height:44px}\n.guests{padding:24px var(--edge) clamp(55px,7vw,122px);text-align:center}\n.guests h2{font-size:clamp(42px,4.6vw,82px)}\n.guests p,.gazette>p{font-size:clamp(16px,1.17vw,21px);line-height:1.55;color:#d9e3ed;text-wrap:pretty}\n.guests p{max-width:52ch;margin:22px auto 16px;text-wrap:balance}\n.guest-links{justify-content:center;gap:4px 38px;flex-wrap:wrap}\n.feast{position:relative;display:grid;align-items:center;padding:clamp(88px,8vw,164px) 7%;min-height:clamp(660px,48vw,950px);margin-top:44px}\n.banquet,.banquet:after,.lanterns,.banquet img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.banquet{z-index:-1;mask-image:linear-gradient(transparent,#000 15%,#000 85%,transparent);overflow:hidden}\n.banquet img{object-fit:cover;object-position:61% 57%}\n.banquet:after{content:\"\";background:linear-gradient(90deg,#030d17f2 0%,#030f19ba 31%,#030f1900 64%),linear-gradient(0deg,#020913aa,transparent 28%)}\n.oc-body{width:min(47vw,714px)}\n.oc-body h2,.gazette h2{text-align:left;line-height:.98}\n.oc-tabs{display:grid;grid-template-columns:max-content max-content;gap:0 34px;margin:32px 0 23px;width:fit-content}\n.oc-tabs button,.streets button{display:flex;align-items:center;gap:12px;text-align:left;position:relative;font-weight:600;font-size:clamp(16px,1.17vw,23px);color:#e1e7eb;min-height:48px;padding:12px 0;transition:color .25s}\n.oc-tabs button:before,.streets button:before{content:\"\";display:block;width:9px;height:9px;flex-shrink:0;transform:rotate(45deg);border:1px solid #d5b686}\n.oc-tabs button[aria-pressed=true]:before,.streets button[aria-pressed=true]:before{background:#ffde9e;outline:1px solid #d5b686;outline-offset:3px}\n.oc-tabs button[aria-pressed=true],.streets button[aria-pressed=true],.oc-tabs button:hover,.streets button:hover{color:var(--warm)}\n.event-copy{max-width:39ch;min-height:10em;font-size:clamp(16px,1.22vw,21px);line-height:1.52;color:#fff4e3;text-shadow:0 2px 6px #030d17}\n.event-copy p,.place-info p{text-wrap:pretty}\n.event-copy strong,.place-info strong{display:block;font:600 clamp(26px,2.1vw,39px)/1.08 DomGarriManor,serif;font-variant-numeric:lining-nums;color:var(--warm)}\n.event-copy strong{margin:21px 0 29px}\n#event-go{max-width:100%}\n.lanterns i{position:absolute;width:clamp(10px,1vw,20px);height:clamp(50px,5vw,98px);border-radius:40% 40% 17% 12%/7% 7% 3% 3%;background:linear-gradient(180deg,#fff1bc,#ffc56790 20%,#84350f12 52%,#65250973),linear-gradient(90deg,#85552b,#ffe4b2 32%,#dd9b50 62%,#7e3917);animation:sway var(--period) ease-in-out var(--d) infinite alternate;transform:scale(var(--sz))}\n.lanterns i:after,.lanterns i:before{content:\"\";position:absolute;left:50%}\n.lanterns i:before{width:56%;height:30%;bottom:96%;border-radius:70% 30% 50% 50%/80% 75% 25% 20%;background:radial-gradient(ellipse at 50% 78%,white 8%,#ffe593 38%,#ff962f 72%);transform-origin:center bottom;animation:candle .57s ease-in-out var(--d) infinite alternate}\n.lanterns i:after{width:960%;aspect-ratio:1;transform:translate(-50%,-55%);background:radial-gradient(#ffe49c88,#ff962f35 23%,transparent 67%);mix-blend-mode:screen}\n@keyframes candle{from{transform:translateX(-50%) rotate(-7deg) scaleY(.88)}to{transform:translateX(-50%) rotate(9deg) scaleY(1.09)}}\n@keyframes sway{from{transform:translateY(-13px) rotate(-3deg) scale(var(--sz))}to{transform:translateY(15px) rotate(3deg) scale(var(--sz))}}\n.atlas{display:grid;grid-template-columns:1.14fr 1fr;align-items:center;gap:4%;padding:clamp(50px,6.8vw,140px) 7% 42px 4%;max-width:1990px;margin:auto}\n.town{position:relative;align-self:center;isolation:isolate}\n.town img{width:100%;mask-image:radial-gradient(ellipse 75% 69% at 50% 43%,#000 81%,transparent 97%);mix-blend-mode:lighten}\n.town:after{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,#040e19,transparent 19%,transparent 92%,#040e19)}\n.magic-ink,.town-light{position:absolute;pointer-events:none;z-index:1}\n.magic-ink{inset:0;width:100%;height:100%;overflow:visible}\n.magic-ink>path{fill:none;stroke:#ffdd9c;stroke-width:1.7;stroke-dasharray:2 8}\n.track path{opacity:0;fill:#fff0a1;stroke:#491b09;stroke-width:1.1;animation:steps-ink 9s linear infinite}\n@keyframes steps-ink{0%,30%,100%{opacity:0}2%,17%{opacity:1}}\n.town-light{left:49%;top:40%;width:17%;aspect-ratio:1;background:radial-gradient(#fffde6 0%,#ffcb5b88 17%,#ffc43235 35%,transparent 67%);translate:-50% -50%;transition:left 1s var(--ease),top 1s var(--ease);animation:beacon 2s ease-in-out infinite alternate}\n@keyframes beacon{to{scale:.68;opacity:.65}}\n.dormant *,.dormant *:before{animation-play-state:paused!important}\n.gazette>p{margin:19px 0 27px;max-width:42ch}\n.streets button{width:100%;border-bottom:1px solid #d6bd853e;padding:16px 3px;gap:15px}\n.streets button span{font:600 clamp(22px,1.92vw,37px)/1.17 DomGarriManor,serif}\n.streets button small{margin-left:auto;font-size:clamp(13px,1vw,18px);font-weight:500;white-space:nowrap;color:#c1ced7}\n.place-info{margin-top:29px;min-height:7em}\n.place-info p{max-width:42ch;line-height:1.55;margin-top:11px;color:#e3e7ea}\n.still .track,.still .lanterns i:before{animation:none}\n.still .lanterns i:before{transform:translateX(-50%)}\n@media(min-width:881px) and (max-width:1150px){\n .mast nav{gap:10px;font-size:13px}\n .mast nav .icon{width:6px}\n .mast nav button:first-child,.mast nav svg:first-of-type{display:none}\n}\n@media(max-width:1050px){\n .atlas{padding:65px 6% 40px 2%;gap:3%;grid-template-columns:.94fr 1fr}\n .oc-body{width:51vw}.banquet img{object-position:58% 50%}\n .preferences{padding-inline:29px}\n .streets button{gap:10px}\n .streets button span{font-size:22px}\n .streets button small{font-size:13px}\n .direct{display:grid;gap:0}\n}\n@media(max-width:825px){\n .atlas{display:flex;flex-direction:column;align-items:stretch;padding-inline:7%}\n .town{width:min(89%,460px);margin:0 auto -4%}\n .gazette h2{text-align:center}.gazette>p{text-align:center;max-width:40ch;margin-inline:auto}\n .gazette{position:relative;z-index:2;max-width:540px;width:100%;margin:auto}\n .feast{display:flex;flex-direction:column;padding:0 6%;min-height:auto;margin-top:56px}\n .banquet{position:relative;width:114%;height:clamp(278px,64vw,506px);mask-image:linear-gradient(transparent,#000 14%,#000 69%,transparent)}\n .banquet img{object-position:95% 50%}.banquet:after{display:none}\n .oc-body{width:100%;max-width:485px;margin-top:-32px}\n .oc-body h2,.event-copy{text-align:center}.oc-body h2 br{display:none}.oc-body h2 br:after{content:\" \"}\n .oc-body h2{line-height:1.07}.oc-tabs{margin:20px auto 18px}\n .event-copy{min-height:0;margin-inline:auto;max-width:41ch;text-wrap:balance}\n .event-copy strong{margin:16px 0 24px}\n #event-go{margin:auto}\n #visit{padding:33px 4% 5px}\n #visit>.motif,#visit>p{display:none}\n #visit .ticket-sheet{margin-top:23px}\n .preferences{padding:27px 25px;gap:15px}\n .preferences legend{margin-bottom:8px}\n .stub{gap:8px;padding:22px 24px 23px}\n .stub .calculation{width:100%;display:grid;grid-template-columns:minmax(0,1fr) max-content;align-items:center;column-gap:4px;row-gap:2px;text-align:left}\n .stub h3{margin:0;font-size:24px}\n .stub #duration{font-size:13px;grid-column:1}\n .stub .sum{grid-column:2;grid-row:1/3;font-size:clamp(28px,8.5vw,38px);margin:0}\n #math{grid-column:1/3;font-size:13px;margin:3px 0}\n #visit-cta{width:100%;padding:12px 16px;justify-content:center}\n #visit-info{max-width:46ch}\n .guests{padding-top:36px}\n}\n@media(max-width:680px){\n .oc-tabs{column-gap:22px}\n .oc-tabs button{font-size:15px;gap:10px}\n #adults small{font-size:12px}\n .step>span{font-size:20px}\n .step>div{flex-shrink:0}\n .preferences{gap:12px;padding:25px 22px}\n #visit h2{max-width:none;font-size:clamp(28px,8.6vw,43px)}\n #visit .ticket-sheet{margin-top:16px}\n .passage a.order-now{font-size:13px;padding:12px 14px}\n .passage:has(.order-now:not([hidden])) a[href=\"#home\"]{left:39%}\n .guest-links{flex-direction:column}\n .guests p{margin-block:15px}\n .hall-links{display:flex;flex-wrap:wrap;justify-content:center;gap:0 20px}\n .hall-links span{width:100%;text-align:center}\n .hall-links a,.hall-links a[href=\"#visit\"]{font-size:13px}\n .direct{justify-items:center;margin-top:12px}\n .town{width:108%;margin:0 -4% -6%}\n .gazette>p{font-size:15px;margin-bottom:14px}\n .streets button{padding:14px 2px;gap:10px}\n .streets button span{font-size:clamp(19px,5.25vw,24px)}\n .streets button small{font-size:12px}\n .place-info{min-height:0;margin-top:23px}\n .place-info strong{font-size:23px}\n .place-info p{margin:9px 0;font-size:15px}\n .foot-top div a{overflow-wrap:anywhere}\n #dialog[data-page=\"tickets\"] #body{padding:36px 23px 27px}\n}\n@media(max-width:380px){\n .oc-tabs button{font-size:14px}.oc-tabs{column-gap:14px}\n .preferences{padding-inline:18px}.step>span{font-size:18px}\n .step>div{gap:0}.step{gap:4px}\n #visit{padding-top:18px}#visit .ticket-sheet{margin-top:11px}\n .preferences{padding-block:18px;gap:8px}.stub{padding-block:16px;gap:6px}\n .stub{padding-inline:19px}.stub h3{font-size:20px}\n .stub .sum{font-size:26px}\n .passage:has(.order-now:not([hidden])) a[href=\"#home\"]{visibility:hidden}\n .places,.gazette{min-width:0}\n .streets button{flex-wrap:wrap;gap:6px 9px}\n .streets button small{white-space:normal}\n .foot-top div .phone{font-size:15px}\n .hall-links{column-gap:8px}\n .hall-links a,.hall-links a[href=\"#visit\"]{font-size:12px;gap:3px}\n}\n@media(max-height:700px){\n #body .art{height:92px}#body h2{margin-bottom:10px;font-size:32px}\n .sheet #body p{font-size:14px;line-height:1.44}\n .sheet #body .out{margin:11px 0 0}.sheet #body{padding-bottom:25px}\n .sheet #body .cardlink{margin-top:16px;padding:13px 15px}\n #dialog[data-page=\"tickets\"] .sheet-mark{display:none}\n #dialog[data-page=\"menu\"] .options>*{padding:9px 0}\n}\n@media(prefers-reduced-motion:reduce){.track{display:none}.lanterns i:before{animation:none;transform:translateX(-50%)}}\n\n\n#courier,#replay[hidden],.still #replay{display:none}\n#replay{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px;color:#ffe0ab}\n#replay svg{flex:none;transition:transform .65s var(--ease)}\n#replay:hover svg,#replay:focus-visible svg{transform:rotate(-225deg)}\n#replay span{font-size:14px}\n.cover p{line-height:1.32}\n#letter.postal .envelope{animation:none;transform:rotate(-5deg)}\n#letter.postal .envelope img{transform-origin:50% 12%}\n#letter.postal:hover img,#letter.postal:focus-visible img{transform:scale(1.055) rotate(3deg)}\n.arena{position:relative;isolation:isolate;width:100%;height:clamp(275px,34vw,670px);overflow:hidden;pointer-events:none;mask-image:linear-gradient(transparent,#000 17%,#000 85%,transparent);margin:18px auto 42px}\n.arena img,#race{position:absolute;inset:0;width:100%;height:100%}\n.arena img{object-fit:cover;object-position:70% 50%}\n@media(max-width:1100px){#replay span{display:none}}\n@media(max-width:680px),(max-aspect-ratio:4/5){\n .cover p{line-height:1.29}.switches{gap:4px}#sound{min-width:44px;justify-content:center}\n .arena{margin:0 auto 20px}\n}\n@media(max-width:380px){.switches{gap:0}.bar{left:4%;right:4%}.bar .down{display:none}.cover p{line-height:1.25}}\n@media(prefers-reduced-motion:reduce){#replay{display:none}}\n@media(max-width:380px),(max-height:700px){\n #dialog[data-page=\"tickets\"] #body{padding-top:59px}\n}\n@media(orientation:landscape) and (max-height:500px) and (min-width:560px){\n .hero{min-height:320px}\n .mast{height:56px}.mast nav{display:none}.brand,.mast .outline{font-size:13px}.brand img{width:29px;height:40px}\n .mast .outline{padding:10px 15px}.tools{gap:9px}\n .hamburger{display:grid;place-items:center;min-height:44px;width:44px}\n #castle{top:6%;width:100%;height:90%;object-position:70% 0;mask-image:linear-gradient(transparent,#000 17%,#000 85%,transparent)}\n .shade{background:linear-gradient(90deg,#010b18bd,transparent 58%),linear-gradient(0deg,#020b19,transparent 20%)}\n .cover{top:51%;left:3%;width:44%;bottom:auto;transform:translateY(-50%)}\n .cover h1{width:min(90%,57svh)}.cover p{font-size:clamp(15px,4.7svh,20px);line-height:1.15;margin:5px auto 10px}\n .cover .gold{font-size:12px;padding:12px 19px;min-height:40px}\n #letter{top:69%;left:68%;width:min(15vw,26svh)}\n .script{font-size:16px;left:103%;top:68%}.script svg{display:none}\n .bar{bottom:1px;font-size:11px}.bar .word,#replay span,.street{display:none}.metro{display:inline}\n .switches{gap:4px}.down{width:32px;height:34px}.bar .address{gap:6px}\n}\n\n#letter.postal:before{content:\"\";position:absolute;left:22%;bottom:87%;height:94%;width:55%}\n#sound{min-width:44px;justify-content:center}\n@media (max-width:535px) and (max-height:700px){\n .hero{min-height:568px}\n .cover{bottom:68px}.cover h1{width:min(77vw,39svh)}.cover p{font-size:clamp(17px,3.2svh,21px);margin:7px 0 11px}\n .cover .gold{padding:12px 21px;min-height:46px}\n #letter{top:33%;width:clamp(78px,23vw,100px)}\n .bar{bottom:6px}\n}\n\n\n/* Stage controls stay outside the masked image and clear of touch gestures. */\n.match{position:relative;isolation:isolate;margin:18px auto 42px;scroll-margin-top:94px}\n.match .arena{margin:0}\n.match-tools:not([hidden]){display:flex;align-items:center;justify-content:center;gap:14px;position:relative;margin:-33px auto 0;width:fit-content}\n.match-tools button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;color:var(--warm);font-size:15px;font-weight:650;transition:color .25s,background .25s}\n#race-again{gap:10px;padding:8px 4px 8px 10px}\n#race-again svg{transition:transform .65s var(--ease)}\n#race-again:is(:hover,:focus-visible) svg{transform:rotate(-225deg)}\n#race-hold{width:46px;border:1px solid #e8ca8e88;border-radius:50%;background:#030e1bd9}\n#race-hold[aria-pressed=false] path:nth-child(2),#race-hold[aria-pressed=true] path:first-child,.still #race-again{display:none}\n.match-tools button:is(:hover,:focus-visible){color:#fff7d9}\n#race-hold:is(:hover,:focus-visible){background:#403627}\n@media(max-width:680px){.match{margin:0 auto 18px}.match-tools:not([hidden]){margin-top:-17px}}\n@media(prefers-reduced-motion:reduce){.match-tools:not([hidden]){display:none}}\n.itinerary{width:min(1040px,93%);margin:clamp(22px,2.1vw,38px) auto 0;color:var(--paper)}\n.itinerary h2{font-size:clamp(32px,3vw,54px);line-height:1.12;margin:0 auto}\n.time-route{display:flex;justify-content:center;align-items:center;margin:15px auto 0;gap:clamp(15px,2.6vw,47px)}\n.time-route a{display:flex;gap:clamp(12px,1.3vw,23px);align-items:center;text-align:left;padding:9px 10px 12px;position:relative;color:var(--warm);line-height:1.45}\n.time-route a+a:before{content:\"\";position:absolute;left:clamp(-25px,-1.3vw,-7px);top:14%;height:72%;width:1px;background:linear-gradient(transparent,#b693548f,transparent)}\n.time-route .pocket{width:clamp(43px,4vw,70px);flex:none;overflow:visible}\n.pocket .hand{transform-origin:32px 38px;transform:rotate(var(--sweep))}\n.time-route strong{display:block;font:600 clamp(26px,2.1vw,38px)/1.2 DomGarriManor,serif;color:#fff4db}\n.time-route a span span{display:inline-flex;align-items:center;gap:9px;font-size:clamp(14px,1vw,17px)}\n.time-route .icon{width:17px;height:17px}\n.time-route a:is(:hover,:focus-visible) span span{text-decoration:underline;text-underline-offset:5px}\n@media(prefers-reduced-motion:no-preference){\n .match.visible-time .hand{animation:wind-watch 1.35s var(--ease) backwards}\n .match.visible-time .time-route a:nth-child(2) .hand{animation-delay:.11s}\n .match.visible-time .time-route a:nth-child(3) .hand{animation-delay:.22s}\n .match.visible-time .time-route a:is(:hover,:focus-visible) .hand{animation:turn-watch .82s var(--ease)}\n .time-route .icon{transition:transform .35s var(--ease)}\n .time-route a:is(:hover,:focus-visible) .icon{transform:translateX(4px)}\n .still .match .hand{animation:none!important}\n @keyframes wind-watch{from{transform:rotate(0)}}\n @keyframes turn-watch{from{transform:rotate(calc(var(--sweep) - 360deg))}}\n}\n@media(max-width:740px){\n .time-route{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:8px}\n .itinerary{width:98%}\n .time-route a{flex-direction:column;justify-content:center;gap:6px;padding:8px 0 10px;text-align:center}\n .time-route strong{font-size:clamp(21px,5.6vw,29px)}\n .time-route a span span{font-size:clamp(12px,3.2vw,15px);letter-spacing:-.02em;text-decoration:underline;text-decoration-color:#bb955a8a;text-underline-offset:4px}\n .time-route a+a:before{left:0}\n .time-route .icon{display:none}\n .itinerary h2{font-size:clamp(27px,7vw,36px)}\n}\n.scene-ink{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}\n.portal .scene-ink{mix-blend-mode:screen}\n.banquet .scene-ink{z-index:1}\n.town .scene-ink,.volume .scene-ink{z-index:2}\n.door-scene .scene-ink{z-index:1}\n.still .scene-ink{display:none}\n@media(prefers-reduced-motion:reduce){.scene-ink{display:none}}\n.gallery{padding:clamp(72px,7vw,140px) var(--edge) 10px;text-align:center;scroll-margin-top:70px}\n.gallery h2{margin:auto;line-height:1.04;text-wrap:balance}\n.wall{margin:clamp(35px,4.2vw,86px) auto 0;max-width:1280px;display:grid;grid-template-columns:1fr .74fr 1fr;align-items:center;gap:clamp(18px,4vw,82px);position:relative}\n.wall:before{content:\"\";position:absolute;inset:-10% -14%;z-index:-1;background:repeating-linear-gradient(90deg,transparent 0 42px,#deb66312 43px,transparent 44px 48px),linear-gradient(180deg,#302125,#110f17);mask-image:radial-gradient(ellipse,black 30%,transparent 71%)}\n.portrait{position:relative;display:grid;justify-items:center;width:100%;isolation:isolate}\n.frame{width:100%;position:relative;padding:4.7%;border:1px solid #c2924d;background:linear-gradient(134deg,#512c1a 3%,#e0ad5d 15%,#663914 40%,#4c230c 60%,#c48633 74%,#281606 98%);box-shadow:0 12px 25px #000b,inset 0 0 0 3px #44220e,inset 0 0 0 4px #bf9251,inset 0 0 0 6px #231206}\n.frame:before,.frame:after{content:\"\";position:absolute;pointer-events:none}\n.frame:before{inset:2.4%;border:2px dotted #e8ba74;outline:1px solid #593c1c;outline-offset:1px}\n.frame:after{inset:4%;border:2px ridge #aa7831;box-shadow:inset 0 2px 16px #000c;z-index:2}\n.painting{display:block;position:relative;width:100%;aspect-ratio:672/700;overflow:hidden;background:#241912}\n.painting img{display:block;position:absolute;inset:0 auto auto 0;width:200%;max-width:none;height:108%;top:-2.57%;object-fit:fill;pointer-events:none}\n[data-portrait=\"2\"] .painting img{left:-100%}\n.painting canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.frame:after{z-index:2}\n.portrait:focus-visible{outline-offset:7px}\n.portrait .brass{display:block;position:relative;padding:7px 18px;font:700 clamp(17px,1.5vw,25px)/1.28 DomGarriManor,serif;color:#ffdea6;background:linear-gradient(90deg,#211308,#573617 48%,#23130b);border:1px solid #c59b5e;outline:1px solid #2e1b09;box-shadow:0 3px 8px #0009;z-index:2;margin-top:-3%}\n.portrait:is(:hover,:focus-visible) .brass{color:#fffce2;border-color:#fff1b3}\n.orrery{width:100%;aspect-ratio:1;align-self:center;position:relative;z-index:3}\n.dial{display:block;width:100%;height:auto}\n#whisper{margin:26px auto 0;min-height:2.6em;font:500 clamp(20px,1.8vw,30px)/1.3 DomGarriManor,serif;font-style:italic;max-width:39em;color:#ffe1ab;text-wrap:balance}\n@media(max-width:720px){\n .gallery{padding:60px 4% 2px}\n .gallery h2{max-width:11em}\n .wall{grid-template-columns:1fr 1fr;gap:14px 10px}\n .portrait{grid-row:1}\n .orrery{grid-row:2;grid-column:1/-1;width:clamp(106px,32vw,160px);justify-self:center}\n .portrait .brass{padding:6px 3px;font-size:clamp(13px,3.8vw,18px);width:94%;margin-top:0}\n .frame{padding:5.7%;box-shadow:0 5px 16px #0008,inset 0 0 0 2px #402008}\n .frame:before{border-width:1px}.frame:after{inset:4.6%}\n #whisper{font-size:20px;margin-top:12px;min-height:4em}\n}\n.banquet img{object-position:72% 45%}\n.banquet:after{background:linear-gradient(92deg,#030b17f9 2%,#030f19dc 28%,#030f199e 42%,transparent 67%),linear-gradient(0deg,#020913b8,transparent 30%)}\n@media(max-width:760px){.banquet img{object-position:77% 42%}.banquet:after{background:none}}\n@media(max-width:1024px) and (min-width:761px){.banquet:after{background:linear-gradient(93deg,#030b17f7 4%,#030f19c9 46%,transparent 83%)}}\n@media(prefers-reduced-motion:no-preference){\n .chapter:not(.onscreen) .volume img,.chapter:not(.onscreen) .rings,.chapter:not(.onscreen) .door-scene i{animation-play-state:paused}\n}\n.souvenir,.enclosure{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:44px;font-weight:600;line-height:1.55;font-size:clamp(14px,1.14vw,18px);color:var(--warm);padding:10px 12px}\n.souvenir:is(:hover,:focus-visible),.enclosure:is(:hover,:focus-visible){text-decoration:underline;text-underline-offset:5px}\n.souvenir svg{flex:none}\n.enclosure{color:#62211b;margin:7px auto -12px;font-size:15px}\n#dialog[data-page=\"souvenir\"]{width:min(94vw,103svh,950px)}\n#dialog[data-page=\"souvenir\"] #body{padding:19px 18px 13px}\n#dialog[data-page=\"souvenir\"] #body h2{padding:0 50px;font-size:clamp(24px,3vw,36px);line-height:1.16;margin-bottom:16px}\n#dialog[data-page=\"souvenir\"] .gold-link{justify-content:center;margin:8px auto 0;min-height:42px}\n.keepsake{width:100%;height:auto;display:block}\n@media(max-height:500px){#dialog[data-page=\"souvenir\"]{width:92svh}#dialog[data-page=\"souvenir\"] #body{padding:12px}#dialog[data-page=\"souvenir\"] #body h2{font-size:20px;margin:6px auto 16px}}\n@media(max-width:540px){#dialog[data-page=\"souvenir\"] #body h2{padding-inline:29px}#dialog[data-page=\"souvenir\"] .close{top:8px;right:9px}.souvenir{gap:9px;padding-inline:0}}\n\n/* Motion follows visible sections only. All content is visible without scripts. */\n@media(prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .hero .glint:after{animation:none;transform:translateX(-45%)}\n .dg-page:not(.still) .hero.in-light .glint:after{animation:sheen 9s 1.15s ease-in-out both;background:linear-gradient(107deg,transparent 39%,#ffda8544 46%,#fffde5e6 49%,#fff2b577 50%,transparent 52%,#fff2b54d 54%,transparent 57%)}\n .dg-page:not(.still) .house-tabs i{transition:transform .28s var(--ease)}\n .dg-page:not(.still) .house-tabs [aria-pressed=true] i{transform:rotate(135deg);box-shadow:0 0 15px var(--flag)}\n .dg-page:not(.still) .theatre.in-light :is(.room.active,.room0:first-child:not(.active)) i{animation:dg-settle 4.8s var(--ease) both}\n .dg-page:not(.still) .theatre:not(.in-light) .lit{animation-play-state:paused}\n .dg-page:not(.still) .town.atlas-lit .town-light{display:none}\n .dg-page:not(.still) .volume .scene-ink{animation:floatBook 8s ease-in-out infinite}\n .dg-page:not(.still) .chapter:not(.onscreen) .volume .scene-ink{animation-play-state:paused}\n .dg-page:not(.still) .stub:before{content:\"\";position:absolute;inset:0;pointer-events:none;transform:translateX(-70%);background:linear-gradient(115deg,transparent 36%,#ffe4a890 47%,#fff9e7ad 49%,transparent 51%,#fffcdd66 55%,transparent 61%)}\n .dg-page:not(.still) .stub>*{position:relative}\n .dg-page:not(.still) .stub.in-light.stamped:before{animation:dg-foil .68s ease both}\n .dg-page:not(.still) .step button{transition:transform .14s var(--ease)}\n .dg-page:not(.still) .step button:active{transform:scale(.92)}\n .dg-page:not(.still) .guests .motif .icon{width:24px}\n .dg-page:not(.still) .guests.in-light .motif .icon{animation:dg-star 1.5s var(--ease) both}\n .dg-page:not(.still) .guests.in-light .motif b{animation:dg-draw 1.3s var(--ease) both}\n .dg-page:not(.still) .guest-links .gold-link{position:relative}\n .dg-page:not(.still) .guest-links .gold-link:after{content:\"\";position:absolute;inset:auto 0 5px;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,var(--warm));transform:scaleX(.12);transform-origin:left;opacity:0;transition:opacity .2s,transform .28s var(--ease)}\n .dg-page:not(.still) .guest-links .gold-link:focus-visible:after{transform:none;opacity:1}\n .dg-page:not(.still) footer .end{position:relative;overflow:hidden}\n .dg-page:not(.still) footer .end.in-light:before{content:\"\";position:absolute;top:0;width:25%;left:0;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,#ffe8aa);animation:dg-return 1.7s ease both}\n .dg-page:not(.still) footer .end a:last-child .icon{transition:transform .25s var(--ease)}\n .dg-page:not(.still) footer .end a:last-child:focus-visible .icon{transform:translateY(-5px) rotate(-90deg)}\n}\n@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .guest-links .gold-link:hover:after{transform:none;opacity:1}\n .dg-page:not(.still) footer .end a:last-child:hover .icon{transform:translateY(-5px) rotate(-90deg)}\n}\n@keyframes dg-settle{from{transform:translate(-50%,-50%) scale(1.055)}to{transform:translate(-50%,-50%)}}\n@keyframes dg-star{from{opacity:.35;transform:rotate(-120deg) scale(.92)}52%{transform:rotate(12deg) scale(1.18)}to{opacity:1;transform:none}}\n@keyframes dg-draw{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0)}}\n@keyframes dg-foil{from{transform:translateX(-79%)}to{transform:translateX(79%)}}\n@keyframes dg-return{0%{opacity:0;transform:translateX(-100%)}20%,82%{opacity:1}100%{opacity:0;transform:translateX(310%)}}\r\n";
  dgRoot.innerHTML = "<div class=\"dg-page\"><div class=\"dg-document\">\n<svg class=\"defs\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs>\n<symbol id=\"i-spark\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" stroke=\"none\" d=\"M12 0C13 10 14 11 22 12 14 13 13 14 12 24 11 14 10 13 2 12 10 11 11 10 12 0Z\"/></symbol>\n<symbol id=\"i-watch\" viewBox=\"0 0 64 68\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\"><path d=\"M25 10a7 7 0 1 1 14 0m-9 2V7h4v5M27 7h10M4 39H0m60 0h4M32 63v4\"/><circle cx=\"32\" cy=\"38\" r=\"26\"/><circle cx=\"32\" cy=\"38\" r=\"23\" stroke-width=\".65\"/><circle cx=\"32\" cy=\"38\" r=\"19.8\" stroke-dasharray=\".1 5.08\" stroke-width=\"1.45\"/><path d=\"M32 18v4m0 32v4M12 38h4m32 0h4M32 35l-1-8 1-3 1 3-1 8m-2 2-7-5\"/><path d=\"M27 38l4-1 1-4 1 4 4 1-4 1-1 4-1-4Z\" fill=\"currentColor\"/></g></symbol>\n<symbol id=\"i-ticket\" viewBox=\"0 0 24 24\"><path d=\"M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6ZM15 5v2m0 3v1m0 2v1m0 3v2\"/><path d=\"m9 8 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z\" stroke-width=\".8\" fill=\"currentColor\"/></symbol>\n<symbol id=\"i-pin\" viewBox=\"0 0 24 24\"><path d=\"M19.5 9.5c0 5-7.5 12.5-7.5 12.5S4.5 14.5 4.5 9.5a7.5 7.5 0 1 1 15 0Z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.7\"/></symbol>\n<symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14m0-14L5 19\"/></symbol>\n<symbol id=\"i-arrow\" viewBox=\"0 0 24 24\"><path d=\"M2 12h20m-7-6q1 4 7 6-6 2-7 6\"/></symbol>\n<symbol id=\"i-menu\" viewBox=\"0 0 24 24\"><path d=\"M2 6h20M2 12h20M8 18h14\"/></symbol>\n<symbol id=\"i-star\" viewBox=\"0 0 24 24\"><path d=\"M12 0 14 9 23 12 14 15 12 24 10 15 1 12 10 9Z\" stroke-width=\"1\"/><path d=\"m4 4 16 16M4 20 20 4\" stroke-width=\".8\"/></symbol>\n<symbol id=\"i-book\" viewBox=\"0 0 24 24\"><path d=\"M12 7C9 4.5 6 4 2 4v14q7 0 10 3 3-3 10-3V4q-6 0-10 3v14M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1\"/></symbol>\n<symbol id=\"i-key\" viewBox=\"0 0 24 24\"><path d=\"m10 14-8 8m2-2 2 2m1-5 2 2m2-6q-5-6 3-7 1-7 6-3t-2 7q-1 8-7 3Z\"/><circle cx=\"16\" cy=\"8\" r=\"1.5\"/></symbol>\n<symbol id=\"i-potion\" viewBox=\"0 0 24 24\"><path d=\"M8 3h8v3H8zM10 6v4a6.6 6.6 0 1 0 4 0V6M6 15q3-2 6 0t6 0M12 18v1m8-13v5m-2-2h4M4 5v3M2 7h4\"/></symbol>\n<symbol id=\"i-party\" viewBox=\"0 0 24 24\"><path d=\"M3 19V9h18v10l-18 0ZM2 22h20M3 12c0 5 6 5 6 0 0 5 6 5 6 0 0 5 6 5 6 0M8 9V6m4 3V5m4 4V6M8 3v.1M12 2v.1M16 3v.1\"/></symbol>\n</defs></svg>\n<a class=\"skip\" href=\"#programs\">Перейти к программам</a>\n<main>\n<section class=\"hero\" id=\"home\" tabindex=\"-1\" aria-label=\"Дом Гарри в Москве\">\n  <div class=\"landscape\" aria-hidden=\"true\">\n    <img id=\"castle\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/castle.webp\" alt=\"\" width=\"1672\" height=\"941\" fetchpriority=\"high\">\n    <div class=\"shade\"></div><div class=\"mist\"></div>\n  </div>\n  <img id=\"courier\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/courier.webp\" width=\"512\" height=\"768\" alt=\"\" hidden>\n  <canvas id=\"sky\" aria-hidden=\"true\"></canvas>\n  <header class=\"mast\">\n    <a class=\"brand\" href=\"#home\" aria-label=\"Дом Гарри, в начало\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/tower.svg\" alt=\"\" width=\"53\" height=\"61\"><span>Дом<br>Гарри</span></a>\n    <nav aria-label=\"Главное меню\">\n      <button data-open=\"about\">О доме</button><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg>\n      <a href=\"#programs\">Программы</a><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg>\n      <a href=\"#halls\">Залы</a><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg>\n      <a href=\"#visit\">Цены</a><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg>\n      <a href=\"#where\">Как добраться</a>\n    </nav>\n    <div class=\"tools\">\n      <button class=\"outline\" data-open=\"tickets\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-ticket\"/></svg><span>Купить билет</span></button>\n      <button class=\"hamburger\" data-open=\"menu\" aria-label=\"Открыть меню\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-menu\"/></svg></button>\n    </div>\n  </header>\n  <div class=\"cover\">\n    <h1><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/title.webp\" width=\"1250\" height=\"640\" alt=\"Мир Гарри Поттера\" fetchpriority=\"high\"><span class=\"glint\"></span></h1>\n    <p>Экскурсии, квесты и&nbsp;праздники<br> в Москве · <a href=\"#visit\" class=\"from\">Билеты от 890 ₽</a></p>\n    <a href=\"#programs\" class=\"gold\">Выбрать приключение <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n  </div>\n  <button id=\"letter\" aria-label=\"Открыть письмо из Дома Гарри\" data-open=\"letter\">\n    <span class=\"envelope\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/invitation.webp\" alt=\"\" width=\"450\" height=\"250\"><i></i></span>\n    <span class=\"script\">Вам письмо<svg viewBox=\"0 0 56 32\" fill=\"none\" aria-hidden=\"true\"><path d=\"M52 27C8 36 4 14 23 15 42 17 26 36 5 3M5 3l1 11M5 3l11 1\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.7\"/></svg></span>\n  </button>\n  <div class=\"bar\">\n    <button class=\"address\" data-open=\"where\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg><span>Москва<span class=\"street\">, Верхняя Масловка, 21</span><span class=\"metro\"> · м. Динамо</span></span></button>\n    <a class=\"down\" href=\"#programs\" aria-label=\"Перейти к программам\"><svg viewBox=\"0 0 56 52\" fill=\"none\" stroke=\"currentColor\" aria-hidden=\"true\"><path d=\"m3 17 25 14 25-14M14 30l14 8 14-8M28 0v19\"/><path d=\"m28 7 4 7-4 8-4-8Z\" fill=\"currentColor\"/></svg></a>\n    <div class=\"switches\">\n      <button id=\"replay\" type=\"button\" aria-label=\"Повторить полёт совы\" title=\"Повторить полёт совы\" hidden><svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><path d=\"M3.3 10a9 9 0 1 1 1.8 7.7M3.3 4v6h6\"/><path d=\"m9.5 13 3.4-3.5 3.4 3.5-3.4 3.5z\" fill=\"currentColor\" stroke-width=\".5\"/></svg><span>Полёт совы</span></button>\n      <button id=\"sound\" aria-label=\"Включить звук\" aria-pressed=\"false\"><span class=\"wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class=\"word\">Включить звук</span></button>\n      <button id=\"motion\" aria-label=\"Остановить анимацию\" aria-pressed=\"false\" title=\"Остановить анимацию\"><span></span></button>\n    </div>\n  </div>\n</section>\n<section class=\"programs\" id=\"programs\" aria-labelledby=\"heading\" tabindex=\"-1\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><b></b></div>\n  <h2 id=\"heading\">Выберите приключение</h2>\n  <div class=\"collection\">\n    <button type=\"button\" class=\"program door-0\" data-open=\"0\" aria-haspopup=\"dialog\">\n      <span class=\"turn\"><span class=\"faces\"><span class=\"portal\"><span class=\"picture\"></span><span class=\"arch\"></span><span class=\"crest\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-book\"/></svg></span></span><span class=\"reverse\" aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-star\"/></svg><span>Примерьте мантию и прогуляйтесь по гостиным четырёх факультетов.</span><b>Подробнее</b></span></span></span>\n      <span class=\"caption\"><strong>Экскурсии</strong><span>Четыре зала факультетов</span><span class=\"more\">от&nbsp;1&nbsp;390&nbsp;₽<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></span><small>за гостя · 1 час</small></span>\n    </button>\n    <button type=\"button\" class=\"program door-1\" data-open=\"1\" aria-haspopup=\"dialog\">\n      <span class=\"turn\"><span class=\"faces\"><span class=\"portal\"><span class=\"picture\"></span><span class=\"arch\"></span><span class=\"crest\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-key\"/></svg></span></span><span class=\"reverse\" aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-star\"/></svg><span>Найдите потайные ключи и откройте последний замок вместе с командой.</span><b>Подробнее</b></span></span></span>\n      <span class=\"caption\"><strong>Квесты</strong><span>Тайны за семью замками</span><span class=\"more\">от&nbsp;5&nbsp;900&nbsp;₽<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></span><small>за команду</small></span>\n    </button>\n    <button type=\"button\" class=\"program door-2\" data-open=\"2\" aria-haspopup=\"dialog\">\n      <span class=\"turn\"><span class=\"faces\"><span class=\"portal\"><span class=\"picture\"></span><span class=\"arch\"></span><span class=\"crest\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-potion\"/></svg></span></span><span class=\"reverse\" aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-star\"/></svg><span>Выберите палочку, зелья или древние руны для своего первого урока.</span><b>Подробнее</b></span></span></span>\n      <span class=\"caption\"><strong>Мастер-классы</strong><span>Зелья, палочки и руны</span><span class=\"more\">от&nbsp;1&nbsp;890&nbsp;₽<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></span><small>за гостя · 45 минут</small></span>\n    </button>\n    <button type=\"button\" class=\"program door-3\" data-open=\"3\" aria-haspopup=\"dialog\">\n      <span class=\"turn\"><span class=\"faces\"><span class=\"portal\"><span class=\"picture\"></span><span class=\"arch\"></span><span class=\"crest\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-party\"/></svg></span></span><span class=\"reverse\" aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-star\"/></svg><span>Пригласите друзей на день рождения за праздничным столом.</span><b>Подробнее</b></span></span></span>\n      <span class=\"caption\"><strong>Праздники</strong><span>День рождения в Хогвартсе</span><span class=\"more\">от&nbsp;19&nbsp;900&nbsp;₽<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></span><small>за праздник</small></span>\n    </button>\n  </div>\n</section>\n<div class=\"flight\" aria-hidden=\"true\">\n  <svg class=\"route\" width=\"100%\" height=\"100%\" fill=\"none\"><path class=\"dotted\" stroke-width=\"1.5\" stroke-dasharray=\"4 9\" stroke-linecap=\"round\"/><path class=\"trace\" stroke-width=\"2\" stroke-linecap=\"round\" pathLength=\"1\"/></svg>\n  <div class=\"flying\"><svg viewBox=\"-80 -50 160 110\" width=\"160\" height=\"110\" fill=\"none\">\n    <defs>\n      <linearGradient id=\"metal\" x2=\".28\" y2=\"1\"><stop stop-color=\"#ab5f1a\"/><stop offset=\".24\" stop-color=\"#ffe39b\"/><stop offset=\".38\" stop-color=\"#fff5c3\"/><stop offset=\".66\" stop-color=\"#b36720\"/><stop offset=\".82\" stop-color=\"#ffe180\"/><stop offset=\"1\" stop-color=\"#9f5319\"/></linearGradient>\n      <g id=\"plume\" stroke=\"#ba8035\" stroke-width=\".85\" stroke-linejoin=\"round\">\n        <path d=\"M5-5Q28-8 39-21Q51-28 76-43Q71-29 56-23L71-28Q66-19 51-14L62-16Q53-6 44-6L53-7Q43 1 32-1L39 2Q24 10 5 1Z\" fill=\"url(#metal)\"/>\n        <path d=\"M6-3Q37-3 72-40M19-4Q29 4 41-1M29-9L48-10M38-14L56-19M48-20L62-26M25-7L37-19M36-11L46-23\" stroke=\"#814314\"/>\n        <path d=\"M8-7Q18-14 30-13Q27-9 22-8Q18 0 10 2Z\" fill=\"url(#metal)\"/>\n      </g>\n    </defs>\n    <g class=\"flutter\"><use href=\"#plume\"/><use href=\"#plume\" transform=\"scale(-1 1)\"/></g>\n    <g transform=\"rotate(-27)\" stroke=\"url(#metal)\" stroke-width=\"5\" stroke-linejoin=\"round\">\n      <path d=\"M0 10V46M0 34H13V43H9M-6 17H6M-5 25H5\"/><path d=\"M0-15C-10-28-19-10-12-6C-22 4-6 14 0 7C6 14 22 4 12-6C19-10 10-28 0-15Z\" fill=\"#391319\"/>\n      <path d=\"m0-14 8 10-8 10-8-10Z\" fill=\"#a32413\" stroke-width=\"2\"/><path d=\"m-4-4 4-6\" stroke=\"#fff9cd\" stroke-width=\"1.5\"/>\n    </g>\n    <path d=\"M-25 16q0 12 10 12-10 0-10 12 0-12-10-12 10 0 10-12M32-27q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8\" fill=\"#fff9cc\"/>\n  </svg></div>\n</div>\n<section class=\"halls chapter\" id=\"halls\" aria-labelledby=\"halls-title\" tabindex=\"-1\">\n  <h2 id=\"halls-title\">Четыре зала факультетов</h2>\n  <div class=\"house-tabs\" role=\"group\" aria-label=\"Выберите зал\">\n  <button data-hall=\"0\" aria-pressed=\"true\"><i></i>Гриффиндор</button>\n  <button data-hall=\"1\" aria-pressed=\"false\"><i></i>Слизерин</button>\n  <button data-hall=\"2\" aria-pressed=\"false\"><i></i>Когтевран</button>\n  <button data-hall=\"3\" aria-pressed=\"false\"><i></i>Пуффендуй</button>\n  </div>\n  <div class=\"theatre\" data-room=\"0\">\n    <div class=\"rooms\" aria-hidden=\"true\"><div class=\"room room0\"><i></i></div><div class=\"room room1\"><i></i></div><div class=\"room room2\"><i></i></div><div class=\"room room3\"><i></i></div></div>\n    <div class=\"lit\" aria-hidden=\"true\"></div>\n    <div class=\"embers\" aria-hidden=\"true\"></div>\n    <div class=\"scene-text\" aria-live=\"polite\">\n      <h3>Гриффиндор</h3><p>Устройтесь у камина и придумайте пароль для входа в гостиную. Его знают только свои.</p>\n    </div>\n    <div class=\"controls\"><button aria-label=\"Предыдущий зал\" id=\"prev\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></button><span id=\"counter\">01 / 04</span><button aria-label=\"Следующий зал\" id=\"next\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></button></div>\n  </div>\n  <div class=\"hall-links\"><span>Художественные образы залов</span><a href=\"#visit\">Подобрать билет <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\">Реальные фотографии <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</section>\n<section class=\"chapter gallery\" id=\"portraits\" tabindex=\"-1\" aria-labelledby=\"gallery-title\">\n  <h2 id=\"gallery-title\">Галерея живых портретов</h2>\n  <div class=\"wall\" id=\"paintings\">\n    <button class=\"portrait\" data-portrait=\"1\" type=\"button\" aria-label=\"Спросить Гарри Поттера\" aria-controls=\"whisper\">\n      <span class=\"frame\"><span class=\"painting\" aria-hidden=\"true\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/masters.webp\" width=\"1344\" height=\"756\" alt=\"\" decoding=\"async\" loading=\"lazy\"></span></span>\n      <span class=\"brass\">Гарри Поттер</span>\n    </button>\n    <button class=\"orrery\" type=\"button\" aria-label=\"Перевести волшебные часы\" aria-controls=\"whisper\">\n      <canvas class=\"dial\" width=\"520\" height=\"520\" aria-hidden=\"true\"></canvas>\n    </button>\n    <button class=\"portrait\" data-portrait=\"2\" type=\"button\" aria-label=\"Спросить Альбуса Дамблдора\" aria-controls=\"whisper\">\n      <span class=\"frame\"><span class=\"painting\" aria-hidden=\"true\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/masters.webp\" width=\"1344\" height=\"756\" alt=\"\" decoding=\"async\" loading=\"lazy\"></span></span>\n      <span class=\"brass\">Альбус Дамблдор</span>\n    </button>\n  </div>\n  <p id=\"whisper\" aria-live=\"polite\" aria-atomic=\"true\">Коснитесь портрета, чтобы прочитать его совет</p>\n  <button type=\"button\" class=\"souvenir\" data-open=\"souvenir\" aria-haspopup=\"dialog\">\n    <svg aria-hidden=\"true\" viewBox=\"0 0 34 25\" width=\"31\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"><rect x=\"1\" y=\"2\" width=\"32\" height=\"21\" rx=\"1\"/><path d=\"M1 3l16 12L33 3M1 22l12-10m8 0 12 10\"/><circle cx=\"17\" cy=\"14\" r=\"3\" fill=\"#762217\"/></svg>\n    Открытка с Гарри и Дамблдором\n  </button>\n</section>\n<section id=\"visit\" class=\"visit chapter\" aria-labelledby=\"visit-title\" tabindex=\"-1\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><b></b></div>\n  <h2 id=\"visit-title\">Ваш билет в Хогвартс</h2>\n  <p>Рассчитайте стоимость и перейдите к выбору даты.</p>\n  <div class=\"ticket-sheet\">\n    <div class=\"preferences\">\n      <fieldset><legend>Формат посещения</legend>\n      <div class=\"types\">\n      <label><input type=\"radio\" name=\"format\" value=\"0\" checked><span>С гидом</span></label><label><input type=\"radio\" name=\"format\" value=\"1\"><span>Без гида</span></label><label><input type=\"radio\" name=\"format\" value=\"2\"><span>Мастер-класс</span></label>\n      </div></fieldset>\n      <fieldset><legend>Когда придёте?</legend>\n      <div class=\"dates\"><label><input type=\"radio\" name=\"day\" value=\"0\" checked><span>В будни</span></label><label><input type=\"radio\" name=\"day\" value=\"1\"><span>В выходные</span></label></div></fieldset>\n      <div class=\"step\"><span>Полные билеты</span><div><button id=\"minus\" aria-label=\"Убрать полный билет\" disabled>−</button><output id=\"count\" aria-label=\"Полных билетов\">1</output><button id=\"plus\" aria-label=\"Добавить полный билет\">+</button></div></div>\n      <div class=\"step\" id=\"adults\"><span>Сопровождающие<small>Взрослый с ребёнком 4–14 лет · 500 ₽</small></span><div><button id=\"less\" aria-label=\"Убрать сопровождающего\" disabled>−</button><output id=\"chaperones\" aria-label=\"Сопровождающих\">0</output><button id=\"more\" aria-label=\"Добавить сопровождающего\">+</button></div></div>\n      <small id=\"rules\">До 15 мест. Группам от 10 человек доступен отдельный тариф по запросу.</small>\n    </div>\n    <div class=\"stub\">\n      <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/tower.svg\" alt=\"\" width=\"58\" height=\"66\">\n      <div class=\"calculation\" aria-live=\"polite\" aria-atomic=\"true\">\n        <h3 id=\"visit-name\">Экскурсия</h3><span id=\"duration\">1 час · Будни</span>\n        <div class=\"sum\" id=\"sum\">1 390 ₽</div><small id=\"math\"></small>\n      </div>\n      <a id=\"visit-cta\" href=\"https://qtickets.ru/event/215202?base_color=1481a8\" target=\"_blank\" rel=\"noopener noreferrer\">Купить на Qtickets <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n      <small id=\"visit-info\">Укажите дату и билеты на Qtickets. Расчёт предварительный.</small>\n    </div>\n  </div>\n</section>\n<section class=\"chapter feast\" id=\"occasions\" aria-labelledby=\"oc-title\" tabindex=\"-1\">\n  <div class=\"banquet\" aria-hidden=\"true\">\n    <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/hall.webp\" loading=\"lazy\" decoding=\"async\" alt=\"\" width=\"1942\" height=\"809\">\n    <div class=\"lanterns\"></div>\n  </div>\n  <div class=\"oc-body\">\n    <h2 id=\"oc-title\">По особому <br>поводу</h2>\n    <div class=\"oc-tabs\" role=\"group\" aria-label=\"Событие\">\n      <button data-occasion=\"0\" aria-pressed=\"true\">День рождения</button>\n      <button data-occasion=\"1\" aria-pressed=\"false\">Свидание</button>\n      <button data-occasion=\"2\" aria-pressed=\"false\">Аренда зала</button>\n      <button data-occasion=\"3\" aria-pressed=\"false\">С классом</button>\n    </div>\n    <div class=\"event-copy\" aria-live=\"polite\" aria-atomic=\"true\">\n      <p>Соберите друзей за праздничным столом. Добавьте к чаепитию квест или урок зельеварения. Угощение можно принести с собой.</p>\n      <strong>от 19 900 ₽ за праздник</strong>\n    </div>\n    <a class=\"gold\" id=\"event-go\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/event\"><span>Подобрать праздник</span><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n  </div>\n</section>\n<section class=\"chapter atlas\" id=\"places\" tabindex=\"-1\" aria-labelledby=\"places-title\">\n  <div class=\"town\">\n    <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/atlas.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Сказочная миниатюра Москвы на карте из пергамента\" width=\"1254\" height=\"1254\">\n    <svg viewBox=\"0 0 1000 1000\" class=\"magic-ink\" aria-hidden=\"true\"><path d=\"M491 408 Q336 434 304 389 T309 279 Q372 258 414 373 C448 493 296 469 219 565 S402 642 500 600 S681 638 788 482\"/><g class=\"track\"></g></svg>\n    <div class=\"town-light\" aria-hidden=\"true\"></div>\n  </div>\n  <div class=\"gazette\">\n    <h2 id=\"places-title\">Волшебная Москва</h2>\n    <p>У каждой двери своя история. Выберите место, чтобы узнать, что ждёт внутри.</p>\n    <div class=\"streets\" role=\"group\" aria-label=\"Площадки в Москве\">\n      <button data-place=\"0\" aria-pressed=\"true\"><span>Дом Гарри</span><small>Динамо</small></button>\n      <button data-place=\"1\" aria-pressed=\"false\"><span>Музей Гарри Поттера</span><small>ВДНХ</small></button>\n      <button data-place=\"2\" aria-pressed=\"false\"><span>Подземелье Слизерин</span><small>Проспект Мира</small></button>\n      <button data-place=\"3\" aria-pressed=\"false\"><span>Кофейня «Три метлы»</span><small>ЗИЛ</small></button>\n    </div>\n    <div class=\"place-info\" aria-live=\"polite\" aria-atomic=\"true\"><strong>ул. Верхняя Масловка, 21</strong><p>Четыре гостиные факультетов, мантии и настольные игры за чашкой чая.</p></div>\n    <a class=\"gold-link\" id=\"place-go\" href=\"#where\"><span>Найти вход</span><svg aria-hidden=\"true\" class=\"icon\"><use href=\"#i-arrow\"/></svg></a>\n  </div>\n</section>\n<section id=\"answers\" class=\"answers chapter\" aria-labelledby=\"answers-title\" tabindex=\"-1\">\n  <div class=\"volume\" aria-hidden=\"true\"><div class=\"rings\"></div><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/book.webp\" loading=\"lazy\" width=\"830\" height=\"830\" alt=\"\"><div class=\"embers\"></div></div>\n  <div class=\"questions\">\n    <h2 id=\"answers-title\">Перед визитом</h2>\n    <details><summary>Как подтвердить запись?<i></i></summary><p>Для самостоятельной прогулки или урока укажите формат и дату в <a href=\"https://xn--80afcsrlra.xn--p1ai/#bron\" target=\"_blank\" rel=\"noopener noreferrer\">форме Дома Гарри</a>. Дождитесь сообщения или звонка администратора. Билет на экскурсию с гидом можно купить на Qtickets.</p></details>\n    <details><summary>Что входит в визит без гида?<i></i></summary><p>За полчаса можно примерить мантию, выбрать палочку, поиграть в настольные игры или выпить чаю с печеньем. Требуется предварительная запись.</p></details>\n    <details><summary>Можно совместить экскурсию с уроком?<i></i></summary><p>Да, в Доме Гарри есть совместная программа от 2 590 ₽. Можно выбрать зельеварение, рунологию или создание волшебной палочки. Уточните стоимость на выбранную дату у администратора.</p></details>\n    <details><summary>Где купить сувениры?<i></i></summary><p>На площадках есть мантии, шарфы, волшебные палочки и сувениры ручной работы. Наличие конкретной вещи уточните перед поездкой.</p></details>\n    <details><summary>Что входит в билет на экскурсию?<i></i></summary><p>Полчаса с гидом и ещё полчаса для самостоятельной прогулки. Можно взять мантию и палочку, сделать снимки и выпить чаю с печеньем.</p></details>\n    <details><summary>Можно ли прийти с ребёнком?<i></i></summary><p>Детям от 4 до 14 лет нужен сопровождающий взрослый. На экскурсии и мастер-классе его билет стоит 500 ₽. На самостоятельное посещение дети младше трёх лет проходят бесплатно со взрослым.</p></details>\n    <details><summary>Можно ли фотографировать?<i></i></summary><p>Да, для фотографий можно взять мантии и палочки. В доме есть лампа для селфи. Для отдельной фотосессии можно арендовать зал.</p></details>\n    <details><summary>Как устроить день рождения?<i></i></summary><p>Выберите программу и согласуйте время с администратором. Залы для праздников лучше бронировать за 3–4 недели. Можно принести угощение и безалкогольные напитки.</p></details>\n    <details><summary>Что взять с собой?<i></i></summary><p>Возьмите сменную обувь, если так удобнее. В доме также есть тапочки и бахилы.</p></details>\n  </div>\n</section>\n<div class=\"match\" id=\"stadium\" role=\"group\" aria-label=\"Полёт над стадионом\">\n  <div class=\"arena\" aria-hidden=\"true\">\n    <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/arena.webp\" width=\"2172\" height=\"724\" alt=\"\" loading=\"eager\" decoding=\"async\">\n    <canvas id=\"race\"></canvas>\n  </div>\n  <div class=\"match-tools\" hidden>\n    <button id=\"race-again\" type=\"button\"><svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><path d=\"M3.3 10a9 9 0 1 1 1.8 7.7M3.3 4v6h6\"/><path d=\"m9.5 13 3.4-3.5 3.4 3.5-3.4 3.5z\" fill=\"currentColor\" stroke-width=\".5\"/></svg>Повторить погоню</button>\n    <button id=\"race-hold\" type=\"button\" aria-label=\"Остановить анимацию\" title=\"Остановить анимацию\" aria-pressed=\"false\">\n      <svg aria-hidden=\"true\" width=\"18\" height=\"18\" viewBox=\"0 0 18 18\" fill=\"currentColor\"><path d=\"M4 3h3v12H4zm7 0h3v12h-3z\"/><path d=\"m4 2 11 7-11 7z\"/></svg>\n    </button>\n  </div>\n  <div class=\"itinerary\">\n    <h2 id=\"time-title\">Сколько у вас времени?</h2>\n    <nav class=\"time-route\" aria-labelledby=\"time-title\">\n      <a href=\"#visit\" data-minutes=\"1\" style=\"--sweep:180deg\" aria-label=\"30 минут. Без гида. Рассчитать стоимость\">\n        <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\n        <span><strong>30 минут</strong><span>Без гида <svg aria-hidden=\"true\" class=\"icon\"><use href=\"#i-arrow\"/></svg></span></span>\n      </a>\n      <a href=\"#visit\" data-minutes=\"2\" style=\"--sweep:270deg\" aria-label=\"45 минут. Мастер-класс. Рассчитать стоимость\">\n        <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\n        <span><strong>45 минут</strong><span>Мастер-класс <svg aria-hidden=\"true\" class=\"icon\"><use href=\"#i-arrow\"/></svg></span></span>\n      </a>\n      <a href=\"#visit\" data-minutes=\"0\" style=\"--sweep:360deg\" aria-label=\"1 час. С гидом. Рассчитать стоимость\">\n        <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\n        <span><strong>1 час</strong><span>С гидом <svg aria-hidden=\"true\" class=\"icon\"><use href=\"#i-arrow\"/></svg></span></span>\n      </a>\n    </nav>\n  </div>\n</div>\n<section id=\"guests\" class=\"chapter guests\" tabindex=\"-1\" aria-labelledby=\"guest-heading\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\"><use href=\"#i-star\"/></svg><b></b></div>\n  <h2 id=\"guest-heading\">Дом глазами гостей</h2>\n  <p>Посмотрите, как выглядят настоящие залы, и прочитайте впечатления тех, кто уже побывал за красной дверью.</p>\n  <div class=\"guest-links\">\n    <a class=\"gold-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/#otzyv\">Отзывы посетителей <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n    <a class=\"gold-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\">Фотографии залов <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n  </div>\n</section>\n<section id=\"where\" class=\"arrival chapter\" aria-labelledby=\"address-title\" tabindex=\"-1\">\n  <div class=\"door-scene\" aria-hidden=\"true\"><i></i><div class=\"embers\"></div></div>\n  <div class=\"directions\">\n    <h2 id=\"address-title\">Ищите красную<br>дверь с метлой</h2>\n    <p>Москва, ул. Верхняя Масловка, 21</p>\n    <p>5 минут от м. «Петровский парк», выход № 4.<br>8 минут от м. «Динамо», выход № 1.</p>\n    <p>Войдите во двор и пройдите между вторым и третьим подъездами. Во дворе есть бесплатная парковка.</p>\n    <div class=\"times\"><span>Будни<b>12:00–22:00</b></span><span>Выходные<b>10:00–21:00</b></span></div>\n    <a class=\"gold\" href=\"https://yandex.ru/maps/org/dom_garri/217734579381/\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg> Открыть на карте</a>\n    <div class=\"direct\"><a href=\"tel:+79309374704\">+7 (930) 937-47-04</a><a href=\"https://t.me/MirGarry\" target=\"_blank\" rel=\"noopener noreferrer\">Написать в Telegram <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n  </div>\n</section>\n</main>\n<div class=\"passage\" hidden>\n  <button data-call=\"menu\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-menu\"/></svg>Меню</button>\n  <a href=\"#home\" aria-label=\"В начало страницы\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/tower.svg\" width=\"36\" height=\"40\" alt=\"\"></a>\n  <a href=\"#visit\" class=\"outline order-now\" id=\"quick-order\" target=\"_blank\" rel=\"noopener noreferrer\" hidden>Билеты</a>\n  <button class=\"outline\" data-call=\"tickets\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-ticket\"/></svg>Купить билет</button>\n</div>\n<footer>\n  <div class=\"foot-top\">\n   <a class=\"brand\" href=\"#home\" aria-label=\"Дом Гарри, в начало\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/tower.svg\" alt=\"\" width=\"53\" height=\"61\"><span>Дом<br>Гарри</span></a>\n   <div><a href=\"#halls\">Залы факультетов</a><a href=\"#portraits\">Живые портреты</a><a href=\"#programs\">Программы</a><a href=\"#visit\">Билеты и запись</a><a href=\"#occasions\">Особые события</a><a href=\"#answers\">Вопросы и ответы</a></div>\n   <div><a href=\"#places\">Все площадки</a><a href=\"https://xn--80afcsrlra.xn--p1ai/museum\" target=\"_blank\" rel=\"noopener noreferrer\">Музей на ВДНХ</a><a href=\"https://xn--80afcsrlra.xn--p1ai/slytherin\" target=\"_blank\" rel=\"noopener noreferrer\">Подземелье Слизерин</a><a href=\"https://xn--80afcsrlra.xn--p1ai/cafe\" target=\"_blank\" rel=\"noopener noreferrer\">Кофейня «Три метлы»</a><a href=\"https://xn--80afcsrlra.xn--p1ai/halls\" target=\"_blank\" rel=\"noopener noreferrer\">Аренда залов</a></div>\n   <div><a class=\"phone\" href=\"tel:+79309374704\">+7 (930) 937-47-04</a><a href=\"mailto:domgarry@yandex.ru\">domgarry@yandex.ru</a><a href=\"#where\">Как добраться</a><a href=\"#guests\">Отзывы и фото</a><a href=\"https://xn--80afcsrlra.xn--p1ai/#phone\" target=\"_blank\" rel=\"noopener noreferrer\">Все контакты <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n  </div>\n  <div class=\"legal\"><a href=\"https://xn--80afcsrlra.xn--p1ai/oferta\" target=\"_blank\" rel=\"noopener noreferrer\">Договор оферты</a><a href=\"https://xn--80afcsrlra.xn--p1ai/policy\" target=\"_blank\" rel=\"noopener noreferrer\">Политика конфиденциальности</a></div>\n  <div class=\"end\" style=\"color:#e1ebf2;background-color:#040e19\"><a href=\"https://xn--80afcsrlra.xn--p1ai/\" rel=\"noopener noreferrer\" target=\"_blank\">Дизайн-концепция · Официальный сайт <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a href=\"#home\">Наверх <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</footer>\n<dialog id=\"dialog\" aria-labelledby=\"dialog-name\">\n  <div class=\"sheet\"><button type=\"button\" class=\"close\" aria-label=\"Закрыть\" autofocus><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-x\"/></svg></button><div id=\"body\"></div></div>\n</dialog>\n<div id=\"status\" role=\"status\" aria-live=\"polite\"></div>\n<audio id=\"score\" preload=\"none\" loop src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/waltz.mp3\"></audio>\n<noscript><a class=\"noscript\" href=\"https://xn--80afcsrlra.xn--p1ai/\">Программы и билеты на сайте Дома Гарри</a></noscript>\n</div></div>";
  dgRoot.prepend(dgStyle);
  const dgPage = dgRoot.querySelector(".dg-page");
  const dgSyncDialog = () => dgHost.toggleAttribute("data-dg-modal", !!dgRoot.querySelector("dialog[open]"));
  new MutationObserver(dgSyncDialog).observe(dgPage, {subtree: true, attributeFilter: ["open"]});
  const dgAnchor = (scroll, hash = location.hash) => {
    dgRoot.querySelector("[data-dg-target]")?.removeAttribute("data-dg-target");
    const target = dgRoot.getElementById(hash.slice(1));
    if (!target || !target.hasAttribute("tabindex")) return;
    target.setAttribute("data-dg-target", "");
    if (scroll) {
      target.focus({preventScroll: true});
      target.scrollIntoView({behavior: "instant"});
    }
  };
  window.addEventListener("hashchange", () => dgAnchor(true));
  dgRoot.addEventListener("click", e => {
    if (e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const link = e.target.closest('a[href^="#"]');
    if (link) dgAnchor(false, link.hash);
  });
  // scene.js
/* One canvas for atmospheric light. All coordinates refer to the uncut landscape. */
(()=>{
'use strict';
const q=s=>dgRoot.querySelector(s), hero=q('.hero'),sky=q('#sky'), ctx=sky.getContext('2d'),
      img=q('#castle'), post=q('#letter'), pause=q('#motion'), root=dgPage;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let still=reduce.matches, visible=true, suspended=false, w,h,iw,ih,ix,iy,ex,ey,small,dpr;
let t=0,last=0,departure=0,frameId=0,p={x:0,y:0,dx:0,dy:0}, trail=[], burst=[];
const {PI,sin,cos,pow,min,max,random:r}=Math, range=(a,b)=>a+r()*(b-a),clamp=x=>max(0,min(1,x));
function bloom(stops) {
 const c=document.createElement('canvas');c.width=c.height=128;
 const b=c.getContext('2d'),g=b.createRadialGradient(64,64,0,64,64,64);
 stops.forEach(([s,v])=>g.addColorStop(s,v));b.fillStyle=g;b.fillRect(0,0,128,128);return c;
}
const light=bloom([[0,'#fffae7'],[.065,'#fff7c0'],[.15,'#ffce5cbd'],[.37,'#ff922f45'],[1,'#ff700000']]),
 moon=bloom([[0,'#c7e9ffc7'],[.25,'#9cdcff68'],[1,'#92c4ff00']]),
 fog=bloom([[0,'#92d1df8c'],[1,'#55859900']]);
const dust=Array.from({length:190},()=>[r(),r(),r(),r(),r()]),
 stars=Array.from({length:155},()=>[r(),r()*.46,r(),r()]),
 glimmers=Array.from({length:105},()=>[range(.838,.99),[.565,.60,.684,.696,.717,.765,.8,.814,.85,.872,.908][Math.floor(r()*11)]+range(-.014,.014),r(),r()]),
 clouds=Array.from({length:34},()=>[range(.0,1.08),range(.59,.84),r(),r()]),
 lamps=[[.737,.27],[.669,.33],[.786,.414],[.689,.46],[.714,.467],[.565,.517],[.581,.454],[.508,.526],[.64,.52],[.752,.609],[.77,.68],[.814,.733],[.867,.524],[.972,.45]];
function point(x,y,s,a,b=light) {
 if(a<=0||x < -s || x>w+s || y< -s||y>h+s)return;
 ctx.globalAlpha=min(1,a);ctx.drawImage(b,x-s,y-s,2*s,2*s)
}
function star(x,y,z,a){
 point(x,y,z*1.6,a);
 ctx.globalAlpha=clamp(a);ctx.fillStyle='#ffefb6';ctx.beginPath();
 ctx.moveTo(x,y-z);ctx.lineTo(x+.11*z,y-.1*z);ctx.lineTo(x+.68*z,y);
 ctx.lineTo(x+.11*z,y+.1*z);ctx.lineTo(x,y+z);ctx.lineTo(x-.11*z,y+.1*z);
 ctx.lineTo(x-.68*z,y);ctx.lineTo(x-.11*z,y-.1*z);ctx.fill();
}
function measure(){
 let rect=hero.getBoundingClientRect(),ar=img.getBoundingClientRect(),b=post.getBoundingClientRect();
 w=rect.width;h=rect.height;dpr=min(devicePixelRatio||1,w>1500?1.25:1.55);
 sky.width=Math.round(w*dpr);sky.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 const scale=max(ar.width/1672,ar.height/941),hold=parseFloat(getComputedStyle(img).objectPosition)/100;
 iw=1672*scale;ih=941*scale;iy=ar.top-rect.top;ix=ar.left-rect.left+(ar.width-iw)*hold;
 ex=b.left+b.width*.50-rect.left;ey=b.top+b.height*.50-rect.top;small=ex<w*.5;
 if(still) render()
}
function place(x,y){return [ix+x*iw,iy+y*ih]}
function atmosphere(){
 for(const [x,y,z,j] of stars){
  const u=x*w,v=y*h, phase=pow(.5+.5*cos(t*(.7+z)+j*145),7);
  const a=(.26+phase*.7)*clamp((.47-y)*8);
  if(z>.958)star(u,v,2.4+phase*4,a);else point(u,v,1.9+z*2.7,a,moon)
 }
 const lunar=place(.823,.263);
 point(...lunar,ih*.22,.19+.06*sin(t),moon);
 for(const [x,y,z,k] of clouds){
  const u=ix+iw*(x+.04*sin(.16*t+40*k)),v=iy+ih*(y+.012*sin(.22*t+z*38)),sw=iw*(.08+z*.10);
  if(u+sw<0||u-sw>w)continue;
  ctx.globalAlpha=(.038+k*.155)*(.65+.25*sin(t*.4+z*55));
  ctx.drawImage(fog,u-sw,v-ih*.063,sw*2,ih*.126)
 }
 for(const [x,y] of lamps)point(...place(x,y),ih*.055,.18+.12*sin(2*t+x*72)+.05*cos(t*4+y*74));
 if(!small)for(const [y,x,z,k] of glimmers){
   const u=ix+iw*(x+.004*sin(3*t+k*35)),v=iy+ih*(y+.002*cos(2*t+z*31));
   const a=pow((.5+.5*sin(t*(1.9+z*2)+k*75)),3);
   ctx.globalAlpha=clamp(.65*a*(1-y)*6);ctx.drawImage(light,u-12-14*z,v-2,24+28*z,4)
 }
 const n=small?85:dust.length;
 for(let i=0;i<n;i++){
   let [x,y,z,k,l]=dust[i];const v=h*((y+2-(t*(.014+.033*z))%1)%1),u=w*x+22*sin(t*(.3+k*.8)+l*55)+p.x*z*14;
   let a=(.38+.6*sin(1.7*t+k*61))*(z*.75+.18)*clamp(v/h*5)*clamp((1-v/h)*7);
   if(small&&v>h*.54)a*=.53;
   point(u,v,(3+z*z*9)*(small?.75:1),a);
 }
 for(let i=0;i<38;i++){
   let [x,y,z,k]=dust[i];let a=t*(.25+.46*z)+k*30,rad=post.offsetWidth*(.54+x*.38);
   point(ex+cos(a)*rad,ey+sin(a)*rad*.39-cos(a)*rad*.22,3+6*z,(.4+.5*sin(t*2+y*32)))
 }
}
/* A wand stroke swept from the highest spire to the letter, followed by ballistic sparks. */
function fly(u){
 const [x0,y0]=place(.735,.055);
 const f=1-u,X=w*(small?.18:.098),Y=h*(small?.047:.079);
 return [x0*f+ex*u-X*sin(u*PI)*(.94+1.23*sin(u*PI*2)),y0*f+ey*u-Y*sin(2.8*u*PI)*sin(u*PI)]
}
function spell(){
 const s=(t+.25-departure)%12.8, u=min(s/3.15,1);if(s>4.5)return;
 const power=clamp((4.5-s)*1.5)*clamp(s*2.7),scale=small?.69:1;
 if(u>0){
  for(let j=0;j<3;j++){
   ctx.beginPath();
   for(let i=0;i<=84;i++){
    let b=i/84, [x,y]=fly(max(0,u-(1-b)*.34));
    ctx.lineTo(x+j*5*sin(9*b+t*2)*(1-b),y+j*10*(1-b)*cos(8*b+t*4))
   }
   ctx.lineWidth=j?.68:1.65;
   ctx.globalAlpha=power*(j?.24:.74);
   const from=fly(max(0,u-.34)),to=fly(u),g=ctx.createLinearGradient(...from,...to);
   g.addColorStop(0,'#ffbb5900');g.addColorStop(.76,'#ffc25288');g.addColorStop(1,'#ffffcd');ctx.strokeStyle=g;ctx.stroke()
  }
  for(const [x,y,z,k] of dust){
   let age=(u+z*15)%1,b=u-age*.42;
   if(b<0)continue;
   let [a,c]=fly(b);
   point(a+age*62*(x-.5)*scale,c+age*(y-.5)*61*scale+age*age*22,scale*(3+7*k),power*(1-age)*(.48+k))
  }
  star(...fly(u),scale*(17+4*cos(16*t)),power);
  point(...fly(u),54*scale,power*.85)
 }
}
/* A small flock banks across the moon. Each bird has two articulated wings. */
function flock(){
 const phase=t%16;
 if(still||phase>9.5)return;
 ctx.save();ctx.globalCompositeOperation='source-over';ctx.fillStyle='#061320';
 for(let i=0;i<7;i++){
  const u=(phase-i*.27)/7.6;if(u<0||u>1)continue;
  const z=1+.25*sin(5*i),x=.63+.43*u,y=.328-.14*u+.033*sin(i*3.4+u*5)-.048*sin(PI*u);
  const [a,b]=place(x,y),size=ih*(small?.011:.0087)*z;
  ctx.save();ctx.translate(a,b);ctx.rotate(-.24+.38*sin(u*6+i));ctx.scale(size,size);
  ctx.globalAlpha=.92*clamp(u*8)*clamp((1-u)*7);
  const beat=sin(t*(6.6+i*.28)+i*4.3)*(.64+.3*sin(u*14)),stretch=1-.28*Math.abs(beat);
  ctx.beginPath();
  ctx.moveTo(-.19,.07);ctx.quadraticCurveTo(-.44,-.38+beat*.6,-1.25*stretch,-.43+beat*.81);
  ctx.quadraticCurveTo(-.43,-.62+beat*.75,.04,-.11);
  ctx.quadraticCurveTo(.47,-.57+beat*.73,1.22*stretch,-.55+beat*.94);
  ctx.quadraticCurveTo(.52,-.35+beat*.63,.15,.06);
  ctx.lineTo(-.07,.2);ctx.lineTo(-.26,.24);ctx.closePath();ctx.fill();ctx.restore()
 }
 ctx.restore()
}
function render(){
 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';atmosphere();flock();
 if(!still&&(!hero.courier||t-departure>7.3))spell();
 if(hero.courier){
  ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  hero.courier({ctx,t:t-departure,still,w,h,small,ex,ey,lunar:place(.823,.263),pointer:p,point,star});
  ctx.restore()
 }
 for(const pt of trail){
  const a=(t-pt.b)/.77;
  if(a<1)point(pt.x+pt.vx*a,pt.y+pt.vy*a+28*a*a,pt.s*(1-a*.68),clamp(1-a))
 }
 for(const pt of burst){
   let a=(t-pt.b)/1.2;
   if(a<=1)star(pt.x+pt.vx*(1-pow(1-a,3)),pt.y+pt.vy*(1-pow(1-a,3))+a*a*46,pt.s*(1-a),.9*(1-a))
 }
 ctx.globalAlpha=1;
}
function tick(now){
 frameId=0;
 if(still||!visible||document.hidden||suspended)return;
 const delta=last?min(.06,(now-last)/1000):0;
 last=now;t+=delta;p.x+=(p.dx-p.x)*delta*4;p.y+=(p.dy-p.y)*delta*4;
 trail=trail.filter(pt=>pt.b>t-.8);burst=burst.filter(pt=>pt.b>t-1.21);
 render();frameId=requestAnimationFrame(tick)
}
function sync(){
 last=0;
 if(still||suspended||!visible||document.hidden){cancelAnimationFrame(frameId);frameId=0}
 else if(!frameId)frameId=requestAnimationFrame(tick);
}
function setStill(v){
 still=v;root.classList.toggle('still',v);pause.setAttribute('aria-pressed',String(v));
 pause.title=v?'Включить анимацию':'Остановить анимацию';pause.setAttribute('aria-label',pause.title);
 dgRoot.querySelectorAll('.hero *, .programs *, #dialog *').forEach(el=>el.getAnimations().forEach(a=>{if(a instanceof Animation && !('animationName' in a))a.cancel()}));
 if(v){trail=[];burst=[];render()}sync();
}
hero.addEventListener('pointermove',ev=>{
 if(still||ev.pointerType==='touch')return;
 const y=ev.clientY-hero.getBoundingClientRect().top,x=ev.clientX;
 p.dx=x/w-.5;p.dy=y/h-.5;
 if(trail.length<90)trail.push({x,y,vx:range(-21,21),vy:range(-32,14),s:range(3,10),b:t})
});
function flash(){
 if(still)return;
 burst=Array.from({length:46},()=>({x:ex,y:ey,vx:range(-120,120),vy:range(-106,52),b:t,s:range(4,13)}))
}
post.addEventListener('pointerenter',flash);post.addEventListener('focus',flash);
pause.addEventListener('click',()=>setStill(!still));reduce.addEventListener('change',ev=>setStill(ev.matches));
new ResizeObserver(measure).observe(hero);img.addEventListener('load',measure);
window.addEventListener('resize',measure);
new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()}).observe(hero);
document.addEventListener('visibilitychange',sync);
new MutationObserver(()=>{suspended=q('dialog').open;sync()}).observe(q('dialog'),{attributes:true,attributeFilter:['open']});
hero.addEventListener('postflight',()=>{departure=t;measure();if(!still)sync()});
measure();setStill(still);
if(!still){
 const ease='cubic-bezier(.18,.8,.24,1)';
 q('.cover h1').animate([{opacity:.55,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:1150,easing:ease});
 post.animate([{opacity:.55},{opacity:1}],{duration:860,easing:ease})
}
const cards=new IntersectionObserver(entries=>{
 entries.forEach(e=>{
  if(!e.isIntersecting)return;
  cards.unobserve(e.target);
  if(!still)e.target.animate([{transform:'translateY(31px)',opacity:.23},{transform:'none',opacity:1}],{duration:720,delay:Number(e.target.dataset.open)*95,easing:'cubic-bezier(.17,.8,.24,1)',fill:'backwards'})
 })
},{threshold:.08});
dgRoot.querySelectorAll('.program').forEach(el=>cards.observe(el));
})();

;
// house.js
(()=>{
'use strict';
const q=s=>dgRoot.querySelector(s), modal=q('#dialog'), content=q('#body'), close=q('.close');
const arrow='<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
const mark='<img class="sheet-mark" src="https://andrrreyiv.github.io/portfolio-andrey/dom-garri/tower.svg" alt="">';
const home='https://xn--80afcsrlra.xn--p1ai/', booking=home+'#bron', tour='https://qtickets.ru/event/215202?base_color=1481a8';
const programs=[
 ['Экскурсия по дому','1 час · от 1 390 ₽ за гостя','Первые полчаса гид проведёт вас по залам четырёх факультетов. Следующие полчаса оставьте на фотографии в мантии и чай с печеньем.','По будням 1 390 ₽, по выходным 1 490 ₽. Дети от 4 до 14 лет приходят со взрослым.','Выбрать сеанс',tour,'Продажа билетов на Qtickets'],
 ['Квесты','от 5 900 ₽ за команду','Соберите команду и ищите подсказки среди волшебных вещей. В одном из квестов юным волшебникам предстоит разгадать тайну четырёх факультетов.','У каждого сюжета свои площадка, возраст и размер команды. Сравните их перед записью.','Выбрать квест',home+'kvest'],
 ['Мастер-классы','45 минут · от 1 890 ₽ за гостя','Что вам ближе? Создать свою первую волшебную палочку, сварить зелье или разобраться в древних рунах?','По будням 1 890 ₽, по выходным 2 090 ₽. Можно объединить занятие с экскурсией.','Записаться',booking,'Предварительная запись на сайте Дома Гарри'],
 ['Праздники','от 19 900 ₽ за праздник','Соберите друзей за праздничным столом. Выберите площадку, добавьте волшебный урок или квест для всей компании.','Стоимость зависит от площадки, программы и числа гостей. На сайте можно сравнить варианты и согласовать дату.','Подобрать праздник',home+'event']
];
const option=(text,note,to)=>'<a target="_blank" rel="noopener noreferrer" href="'+to+'"><span>'+text+'<small>'+note+'</small></span>'+arrow+'</a>';
const page=(title,body,cta='',url='',sub='')=>{
 let link=url.startsWith('#')?'<a class="cardlink" href="'+url+'">'+cta+arrow+'</a>':url?'<a class="cardlink" target="_blank" rel="noopener noreferrer" href="'+url+'">'+cta+arrow+'</a>':'';
 return '<h2 id="dialog-name">'+title+'</h2>'+body+link+(sub?'<small class="out">'+sub+'</small>':'')
};
function view(kind){
 if(kind==='souvenir')return '<h2 id="dialog-name">Открытка на память</h2><img class="keepsake" width="1248" height="832" src="https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/souvenir.webp" alt="Юный волшебник с письмом и седобородый наставник у окна библиотеки"><a href="https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/souvenir.webp" class="gold-link" target="_blank" rel="noopener noreferrer">Открыть в полном размере'+arrow+'</a>';
 if(kind==='letter')return mark+page('Вам пришло письмо!','<p>Дорогой гость!</p><p>В Москве есть дверь, которую легко пропустить. Во дворе дома № 21 на Верхней Масловке ищите красную дверь с метлой.</p><p>За ней вас ждут четыре зала факультетов. Мантию мы приготовили. Осталось решить, с чего начнётся ваше приключение.</p>','Выбрать приключение','#programs')+'<button type="button" class="enclosure" data-open="souvenir">Открыть вложенную открытку</button>';
 if(kind==='menu')return page('Дом Гарри','<div class="options"><a href="#programs">Программы'+arrow+'</a><a href="#halls">Залы факультетов'+arrow+'</a><a href="#portraits">Живые портреты'+arrow+'</a><a href="#visit">Билеты и цены'+arrow+'</a><a href="#occasions">Праздники и свидания'+arrow+'</a><a href="#places">Все площадки'+arrow+'</a><a href="#answers">Вопросы и ответы'+arrow+'</a><a href="#guests">Отзывы и фото'+arrow+'</a><a href="#where">Как добраться'+arrow+'</a><button data-open="tickets">Запись онлайн'+arrow+'</button></div>');
 if(kind==='about')return mark+page('Дом Гарри','<p>Недалеко от метро «Динамо» спрятался дом с четырьмя залами по мотивам факультетов Хогвартса.</p><p>Примерьте мантию, выберите волшебную палочку и отправляйтесь на экскурсию. А если хотите исследовать комнаты в своём темпе, запишитесь на самостоятельное посещение.</p>','Посмотреть программы','#programs');
 if(kind==='where')return mark+page('Как добраться','<p>Москва, ул. Верхняя Масловка, 21</p><p>От метро «Петровский парк» около 5 минут пешком, выход № 4. От «Динамо» около 8 минут, выход № 1.</p><p>Войдите во двор и найдите красную дверь с метлой между вторым и третьим подъездами.</p>','Открыть на карте','https://yandex.ru/maps/org/dom_garri/217734579381/');
 if(kind==='tickets')return mark+page('Билеты и запись','<div class="options">'+option('Экскурсия с гидом','Купить на Qtickets · от 1 390 ₽',tour)+option('Самостоятельный визит','Заявка на сайте · от 890 ₽',booking)+option('Мастер-класс','Заявка на сайте · от 1 890 ₽',booking)+'<a href="#visit">Рассчитать стоимость'+arrow+'</a><a href="#occasions">Праздники и группы'+arrow+'</a></div>','','','Предварительную запись подтверждает администратор.');
 const [name,price,first,last,label,link,sub]=programs[Number(kind)];
 return '<div class="art door-'+kind+'" aria-hidden="true"><div class="picture"></div></div>'+page(name,'<strong>'+price+'</strong><p>'+first+'</p><p>'+last+'</p>',label,link,sub||'На официальном сайте Дома Гарри');
}
function motion(){return !dgPage.classList.contains('still')}
function show(kind){
 const before=q('#letter').getBoundingClientRect();
 const wasOpen=modal.open;modal.dataset.page=kind;content.innerHTML=view(kind);
 if(!wasOpen)modal.showModal();close.focus({preventScroll:true});q('.sheet').scrollTop=0;
 modal.getAnimations({subtree:true}).forEach(a=>a.cancel());
 if(!motion()||kind==='souvenir')return;
 const sheet=q('.sheet'),ease='cubic-bezier(.18,.8,.25,1)';
 if(kind==='letter'){
  const dest=sheet.getBoundingClientRect(),dx=before.x+before.width/2-dest.x-dest.width/2,dy=before.y+before.height/2-dest.y-dest.height/2;
  sheet.animate([{transform:'perspective(1200px) translate('+dx+'px,'+dy+'px) rotateZ(-11deg) rotateX(47deg) scale(.27)',clipPath:'inset(34% 0)',opacity:.3},{transform:'perspective(1200px) translate(0,0) rotateZ(2deg) rotateX(9deg) scale(.94)',clipPath:'inset(24% 0)',opacity:1,offset:.46},{transform:'perspective(1200px) rotateX(0deg)',clipPath:'inset(0% 0)',opacity:1}],{duration:860,easing:'cubic-bezier(.3,.02,.1,1)'});
  [...content.children].forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:400,delay:345+i*70,easing:ease,fill:'backwards'}));
  bells([554.37,830.61,1108.73]);
 }else{sheet.animate([{opacity:.18,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:400,easing:ease});bells([554.37,830.61])}
}
function hide(){modal.close()}
close.addEventListener('click',hide);
modal.addEventListener('click',ev=>{if(ev.target===modal)hide()});
dgRoot.addEventListener('click',ev=>{
 const trigger=ev.target.closest('[data-open]');
 if(trigger){show(trigger.dataset.open);return}
 const link=ev.target.closest('a[href^="#"]');
 if(!link)return;
 const target=q(link.hash);if(!target)return;
 if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
 if(modal.open)hide();
 ev.preventDefault();
 if(location.hash!==link.hash){try{history.pushState(history.state,'',link.hash)}catch{}}
 target.focus({preventScroll:true});target.scrollIntoView({behavior:motion()?'smooth':'instant'});
 if(target.id==='programs')bells([440,659.26,880])
});
const sound=q('#sound'), track=q('#score'), word=q('.word'),status=q('#status');
let on=false,ac,fadeId,seq=0;
function bells(notes){
 if(!ac||!on||ac.state!=='running')return;
 notes.forEach((f,i)=>{
  const osc=ac.createOscillator(),gain=ac.createGain(),now=ac.currentTime+i*.12;
  osc.frequency.value=f;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.011/(1+i*.35),now+.023);gain.gain.exponentialRampToValueAtTime(.0001,now+1.6);
  osc.connect(gain);gain.connect(ac.destination);osc.start(now);osc.stop(now+1.65)
 })
}
function state(v){
 on=v;sound.setAttribute('aria-pressed',String(v));sound.setAttribute('aria-label',v?'Выключить звук':'Включить звук');word.textContent=v?'Выключить звук':'Включить звук'
}
sound.addEventListener('click',async()=>{
 const id=++seq;cancelAnimationFrame(fadeId);
 if(on){state(false);track.pause();return}
 state(true);track.volume=.01;
 try{
  if(window.AudioContext){ac=ac||new AudioContext();ac.resume().catch(()=>{})}
  await track.play();if(seq!==id)return;
  const now=performance.now();
  function fade(stamp){if(id!==seq)return;const u=Math.max(0,Math.min(1,(stamp-now)/50));track.volume=.01+u*.61;if(u<1)fadeId=requestAnimationFrame(fade)}
  fadeId=requestAnimationFrame(fade)
 }catch(e){if(id===seq){state(false);status.textContent='Не удалось загрузить музыку. Попробуйте ещё раз.';setTimeout(()=>status.textContent='',4000)}}
});
dgRoot.querySelectorAll('[data-call]').forEach(b=>b.onclick=()=>show(b.dataset.call));
dgRoot.addEventListener('magic-chime',()=>bells([440,659.26,880]));
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&on)track.pause();
 else if(on)track.play().catch(()=>state(false))
});
})();

;
// chapters.js
(() => {
'use strict';
const q=s=>dgRoot.querySelector(s), all=s=>Array.from(dgRoot.querySelectorAll(s));
const moving=()=>!dgPage.classList.contains('still') && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const chime=()=>dgRoot.dispatchEvent(new Event('magic-chime'));
const animations=new Set();
function play(element,frames,duration=700,delay=0){
 if(!moving()||!element.animate)return;
 const a=element.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.18,.7,.21,1)'});
 animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a);
 return a
}
new MutationObserver(()=>{if(!moving())animations.forEach(a=>a.cancel())}).observe(dgPage,{attributes:true,attributeFilter:['class']});
const tabs=all('[data-hall]'),stage=q('.theatre'),rooms=all('.room'),copy=q('.scene-text');
const descriptions=[copy.querySelector('p').textContent,
 'За высокими окнами зеленеет озеро. Приглядитесь к бликам на стенах. Кто проплыл мимо?',
 'В этой башне легко засидеться за книгами до рассвета. С какой полки начнёте?',
 'Поставьте чайник и найдите самое уютное кресло среди сотен горшков с травами.'
];
let current=0,swipe=null,changes=[];
function openHall(index){
 const next=(index+rooms.length)%rooms.length;
 if(next===current)return;
 changes.forEach(a=>a?.cancel());
 const before=rooms[current],after=rooms[next];
 stage.dataset.room=String(next);
 tabs.forEach((tab,i)=>{tab.setAttribute('aria-pressed',String(i===next));rooms[i].classList.toggle('active',i===next)});
 copy.querySelector('h3').textContent=tabs[next].textContent;
 copy.querySelector('p').textContent=descriptions[next];
 q('#counter').textContent='0'+(next+1)+' / 04';
 changes=[
  play(before,[{opacity:1},{opacity:1,offset:.46},{opacity:0}],1040),
  play(after,[{clipPath:'circle(0% at 50% 46%)',zIndex:2},{clipPath:'circle(88% at 50% 46%)',zIndex:2}],1050),
  play(q('.lit'),[{opacity:0},{opacity:1,offset:.34},{opacity:.4}],1060),
  play(copy,[{opacity:0,transform:'translateY(17px)'},{opacity:1,transform:'none'}],620,105)
 ];
 current=next;chime()
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>openHall(i));
 tab.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();openHall(e.key==='Home'?0:e.key==='End'?3:i+(e.key==='ArrowRight'?1:-1));tabs[current].focus({preventScroll:true})
 })
});
q('#next').onclick=()=>openHall(current+1);
q('#prev').onclick=()=>openHall(current-1);
stage.addEventListener('pointerdown',e=>{if(e.isPrimary&&!e.target.closest('button'))swipe=[e.clientX,e.clientY]});
stage.addEventListener('pointercancel',()=>swipe=null);
stage.addEventListener('pointerup',e=>{
 if(!swipe||!e.isPrimary)return;
 const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null;
 if(Math.abs(dx)>Math.max(46,Math.abs(dy)*1.5))openHall(current+(dx<0?1:-1))
});
const rates=[['Экскурсия','1 час',1390,1490],['Без гида','30 минут',890,990],['Мастер-класс','45 минут',1890,2090]];
const minus=q('#minus'),plus=q('#plus'),less=q('#less'),more=q('#more'),cta=q('#visit-cta'),tickets=cta.href,quick=q('#quick-order');
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
let count=1,adults=0,flip;
function calc(){
 const type=Number(q('[name="format"]:checked').value),day=Number(q('[name="day"]:checked').value),rate=rates[type];
 const hadFocus=dgRoot.activeElement,unit=rate[2+day];
 if(type===1)adults=0;
 const total=count*unit+adults*500,group=type===0&&count>=10;
 q('#count').value=count;
 q('#adults').hidden=type===1;q('#chaperones').value=adults;
 minus.disabled=count<=1;less.disabled=adults===0;plus.disabled=more.disabled=count+adults>=15;
 if(hadFocus?.disabled){
  const next=hadFocus===minus?plus:hadFocus===plus?minus:hadFocus===more?less:more;
  if(!next.disabled)next.focus({preventScroll:true});else (minus.disabled?less:minus).focus({preventScroll:true})
 }
 q('#visit-name').textContent=rate[0];
 q('#duration').textContent=rate[1]+' · '+(day?'Выходные':'Будни');
 q('#sum').textContent=money(total);
 q('#math').textContent=count+' × '+money(unit)+(adults?' + '+adults+' × 500 ₽':'');
 q('#rules').textContent=type===1?'Стоимость за 30 минут. Дети до 3 лет со взрослым проходят бесплатно. С 4 до 14 лет нужен взрослый.':type===2?'Выберите зельеварение, рунологию или создание палочки. Взрослый участник оплачивает полный билет.':group?'Здесь показана цена без скидки. От 10 участников есть групповой тариф от 1 190 ₽ на человека.':'До 15 мест. Группам от 10 участников доступен отдельный тариф по запросу.';
 const book=type!==0||group;
 cta.href=book?'https://xn--80afcsrlra.xn--p1ai/#bron':tickets;
 cta.firstChild.nodeValue=group?'Уточнить тариф ':book?'Перейти к записи ':'Купить на Qtickets ';
 q('#visit-info').textContent=book?'Укажите формат и дату на сайте Дома Гарри. Дождитесь подтверждения администратора.':'Расчёт предварительный. Дату и билеты выберите на Qtickets.';
 quick.href=cta.href;
 quick.textContent=(group?'Запросить тариф':(book?'Запись':'Билеты')+' · '+money(total));
 quick.setAttribute('aria-label',quick.textContent+'. '+rate[0]+'. '+cta.textContent.trim()+'. Откроется в новой вкладке');
 flip?.cancel();flip=play(q('#sum'),[{transform:'translateY(3px)',opacity:.8},{transform:'none',opacity:1}],190)
}
minus.onclick=()=>{count=Math.max(1,count-1);calc()};
plus.onclick=()=>{count=Math.min(15-adults,count+1);calc()};
less.onclick=()=>{adults=Math.max(0,adults-1);calc()};
more.onclick=()=>{adults=Math.min(15-count,adults+1);calc()};
q('.preferences').addEventListener('change',()=>{calc();chime()});calc();
addEventListener('pageshow',calc);
// The three pocket watches reuse the real fare table and preserve the chosen day.
all('.time-route a[data-minutes]').forEach(link=>link.addEventListener('click',ev=>{
 if(ev.button||ev.altKey||ev.metaKey||ev.ctrlKey||ev.shiftKey)return;
 const option=q('input[name="format"][value="'+link.dataset.minutes+'"]');
 if(!option)return;
 option.checked=true;
 option.dispatchEvent(new Event('change',{bubbles:true}))
}));
const regular=q('[data-call="tickets"]');
function showTotal(){
 const bounds=q('.ticket-sheet').getBoundingClientRect();
 const inView=bounds.top<=innerHeight*.63&&bounds.bottom>104;
 if(quick.hidden===!inView)return;
 quick.hidden=!inView;regular.hidden=inView
}
addEventListener('scroll',showTotal,{passive:true});
addEventListener('resize',showTotal);showTotal();
all('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)play(el.querySelector('p'),[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],450)}));
for(const area of all('.embers')){
 const n=area.closest('.theatre')?45:24;
 for(let j=0;j<n;j++){
  const light=document.createElement('i');
  light.style.cssText='--x:'+Math.random()*100+'%;--size:'+(1+Math.random()*2.2)+'px;--time:'+(4+Math.random()*8)+'s;--delay:-'+Math.random()*12+'s;--drift:'+(Math.random()-.5)*140+'px';
  area.appendChild(light)
 }
}
if('IntersectionObserver' in window){
 const once=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const node=entry.target;
   once.unobserve(node);
   if(node.matches('.theatre,.door-scene')){
    play(node,[{opacity:.24,clipPath:'inset(5% 13% round 28%)'},{opacity:1,clipPath:'inset(0 0 round 0%)'}],1450)
   }else if(node.matches('.stub')){
    play(node,[{transform:'perspective(850px) rotateY(-70deg)',transformOrigin:'left center',opacity:.1},{transform:'none',transformOrigin:'left center',opacity:1}],1040,80)
   }else{
    play(node,[{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],850)
   }
  }
 },{threshold:.12});
 all('.chapter h2,.theatre,.preferences,.stub,.volume,.questions details,.door-scene,.directions p').forEach(node=>once.observe(node));
 const nearby=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.querySelectorAll('.embers i').forEach(i=>i.style.animationPlayState=e.isIntersecting?'':'paused')}),{rootMargin:'140px'});
 all('.theatre,.door-scene,.volume').forEach(node=>nearby.observe(node))
}
})();

;
// journey.js
/* The route is measured in CSS pixels. Its path, key and highlight share one curve. */
(()=>{
'use strict';
const q=selector=>dgRoot.querySelector(selector);
const root=dgPage, curtain=q('.passage'), hero=q('#home'), flight=q('.flight');
const dotted=q('.dotted'),trace=q('.trace'),key=q('.flying');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const calm=()=>root.classList.contains('still')||reduce.matches;
const limit=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
let trigger=75,length=0,request=0,point=.52,goal=.52,entered=false,previous=0;
function drawKey(p){
 const pos=dotted.getPointAtLength(p*length);
 key.style.transform='translate3d('+pos.x+'px,'+pos.y+'px,0) translate(-50%,-46%)';
 trace.style.strokeDashoffset=String(.055-p)
}
function tick(t){
 request=0;const dt=Math.min(50,t-previous);previous=t;
 point+= (goal-point)*(1-Math.exp(-dt/120));drawKey(point);
 if(Math.abs(goal-point)>.0005)request=requestAnimationFrame(tick)
}
function move(){
 const bounds=flight.getBoundingClientRect();
 const sticky=hero.getBoundingClientRect().bottom<=trigger;
 if(sticky===curtain.hidden){
  if(!sticky&&curtain.contains(dgRoot.activeElement))hero.focus({preventScroll:true});
  curtain.hidden=!sticky
 }
 if(calm()){
  cancelAnimationFrame(request);request=0;point=.5;drawKey(point);return
 }
 const h=innerHeight;
 if(bounds.top>h||bounds.bottom<0){entered=false;return}
 goal=.065+.875*limit((h-bounds.top-bounds.height*.46)/h);
 if(!entered){point=goal;entered=true;drawKey(point)}
 if(!request){previous=performance.now();request=requestAnimationFrame(tick)}
}
function size(){
 trigger=parseFloat(getComputedStyle(q('#programs')).scrollMarginTop)+1;
 const w=flight.clientWidth,h=flight.clientHeight;
 const path='M0 '+h*.68+' C'+w*.21+' '+h*.98+' '+w*.2+' '+(-h*.2)+' '+w*.35+' '+h*.33+
  ' S'+w*.58+' '+h*.86+' '+w*.72+' '+h*.44+' S'+w*.88+' '+h*.17+' '+w+' '+h*.52;
 [dotted,trace].forEach(el=>el.setAttribute('d',path));
 length=dotted.getTotalLength();drawKey(point);move()
}
addEventListener('scroll',move,{passive:true});
addEventListener('resize',size);new ResizeObserver(size).observe(flight);size();
addEventListener('pageshow',move);
addEventListener('popstate',()=>{
 if(q('#dialog').open)q('#dialog').close();
 const to=dgRoot.getElementById(location.hash.slice(1));
 if(to)to.focus({preventScroll:true})
});
new MutationObserver(move).observe(root,{attributes:true,attributeFilter:['class']});
})();

;
// wonder.js
(() => {
 'use strict';
 const q=s=>dgRoot.querySelector(s),all=s=>[...dgRoot.querySelectorAll(s)];
 const root=dgPage;
 const reduced=()=>root.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const home='https://xn--80afcsrlra.xn--p1ai/';
 const occasions=[
  [q('.event-copy p').textContent,'от 19 900 ₽ за праздник','Подобрать праздник','event'],
  ['Квест для двоих, полчаса с фотографом и подарок для пары. Вся встреча занимает один час.','14 900 ₽ за двоих','Записаться вдвоём','#bron'],
  ['Соберите друзей в отдельной гостиной или устройте фотосессию. Зал для торжества лучше выбрать за три или четыре недели.','Стоимость зависит от зала','Посмотреть залы','halls'],
  ['Соберите от 10 участников на групповую экскурсию. На одном сеансе до 15 мест. Время и состав группы согласуйте с администратором.','от 1 190 ₽ с участника','Оставить заявку','#bron']
 ];
 const places=[
  ['ул. Верхняя Масловка, 21',q('.place-info p').textContent,'Найти вход','#where','49%','40%'],
  ['проспект Мира, 119, стр. 519','Загляните в кабинеты профессоров и большой зал. После прогулки можно попробовать сливочное пиво.','Зайти в музей',home+'museum','31%','28%'],
  ['ул. Каланчёвская, 32','Спуститесь в подземелье и разыщите кабинет зельеварения.','Исследовать подземелье',home+'slytherin','22%','55%'],
  ['ул. Автозаводская, 23Б, корпус 2','Попробуйте волшебные десерты и сливочное пиво. Для фотографий в кофейне есть реквизит.','Заглянуть в кофейню',home+'cafe','79%','48%']
 ];
 const running=new Map();
 function reveal(el){
  running.get(el)?.cancel();
  if(reduced()||!el.animate)return;
  running.set(el,el.animate([{opacity:.34,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'ease-out'}))
 }
 new MutationObserver(()=>{if(reduced())running.forEach(a=>a.cancel())}).observe(root,{attributes:true,attributeFilter:['class']});
 function switcher(selector,arr,update){
  const buttons=all(selector);
  buttons.forEach((b,i)=>{
   b.onclick=()=>{
    if(b.getAttribute('aria-pressed')==='true')return;
    buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
    update(arr[i]);dgRoot.dispatchEvent(new Event('magic-chime'))
   };
   b.onkeydown=e=>{
    const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
    if(!d)return;e.preventDefault();
    const next=buttons[(i+d+buttons.length)%buttons.length];next.focus({preventScroll:true});next.click()
   }
  })
 }
 switcher('[data-occasion]',occasions,([desc,cost,label,slug])=>{
  q('.event-copy p').textContent=desc;q('.event-copy strong').textContent=cost;
  q('#event-go span').textContent=label;q('#event-go').href=home+slug;
  reveal(q('.event-copy'))
 });
 switcher('[data-place]',places,([addr,desc,label,href,x,y])=>{
  q('.place-info strong').textContent=addr;q('.place-info p').textContent=desc;
  const link=q('#place-go');link.querySelector('span').textContent=label;
  link.setAttribute('href',href);
  if(href.startsWith('#')){link.removeAttribute('target');link.removeAttribute('rel')}
  else{link.target='_blank';link.rel='noopener noreferrer'}
  const lantern=q('.town-light');lantern.style.left=x;lantern.style.top=y;
  reveal(q('.place-info'))
 });
 /* Small alternating footprints follow the curved ink line on the miniature. */
 const line=q('.magic-ink path'),total=line.getTotalLength(),track=q('.track');
 for(let i=0;i<34;i++){
  const t=(i+1)*total/35,pt=line.getPointAtLength(t),next=line.getPointAtLength(t+3);
  const a=Math.atan2(next.y-pt.y,next.x-pt.x)*180/Math.PI;
  const foot=document.createElementNS('http://www.w3.org/2000/svg','path');
  foot.setAttribute('d','M-5-3Q-7 0-5 3L-9 3Q-11 0-9-3ZM-3-3C2-3 3-6 8-4Q13 1 8 4Q4 6-3 3Z');
  foot.setAttribute('transform','translate('+pt.x+' '+pt.y+') rotate('+a+') translate(0 '+(i%2?7:-7)+')');
  foot.style.animationDelay=(i*.185)+'s';track.appendChild(foot)
 }
 /* Individual floating tapers are composited in front of the feast. */
 const candles=q('.lanterns');
 [[48,17,.64,0],[54,25,.82,1],[58,8,.53,2],[63,16,.47,1.3],[72,10,.65,1.9],[95,24,.82,.4]].forEach(([x,y,s,t])=>{
  const c=document.createElement('i');
  c.style.cssText='left:'+x+'%;top:'+y+'%;--sz:'+s+';--d:-'+t+'s;--period:'+(4+t)+'s';candles.appendChild(c)
 });
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{
   for(const e of entries)e.target.classList.toggle('dormant',!e.isIntersecting)
  },{rootMargin:'60px'});
  all('.banquet,.town').forEach(el=>io.observe(el))
 }
})();

;
// courier.js
/* Mail by moonlight. Flight is computed in body lengths and seconds.
 * Each wing has three articulated bones. Project the fan and covert rows
 * from the current skeleton instead of scaling a painted wing. */
(()=>{
'use strict';
const q=s=>dgRoot.querySelector(s), hero=q('.hero'),owl=q('#courier'),post=q('#letter'),replay=q('#replay');
const {sin,cos,PI,max,min,exp,abs,pow}=Math;
const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
let seed=3401;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
// Paint the pennaceous vanes once, leaving the edge translucent like down.
function vane(n){
 const c=document.createElement('canvas');c.width=92;c.height=288;
 const a=c.getContext('2d'),d=n%4,blue=(n%8)>3,shadow=n>=8;
 const ramp=a.createLinearGradient(0,0,89,0);
 [blue?['#554338','#a68457','#dec7a4','#fff4dc','#e2ddd0','#a6b0bd','#effbff']:
 ['#533524','#a06d43','#e4ba83','#fff0d4','#ffdeaa','#d49a5d','#fff3bf']][0].forEach((col,i)=>ramp.addColorStop([0,.15,.37,.45,.67,.91,1][i],col));
 a.beginPath();a.moveTo(46,1);a.bezierCurveTo(30,13,-4,88,7,209);
 a.quadraticCurveTo(13,282,37,285);a.bezierCurveTo(71,275,93,198,84,108);a.quadraticCurveTo(77,28,46,1);a.clip();
 a.fillStyle=ramp;a.fillRect(0,0,92,288);
 for(let i=0;i<(shadow?2:4);i++){
  const y=91+i*52+7*d;
  a.fillStyle=['#603e2967','#633e2850','#4b392f33','#82553b3e'][d];
  a.beginPath();a.moveTo(0,y-18);a.quadraticCurveTo(32,y-9,43,y+3);
  a.lineTo(91,y-13);a.lineTo(85,y+4);a.lineTo(45,y+11);a.quadraticCurveTo(12,y-5,0,y+7);a.fill()
 }
 for(let i=0;i<230;i++){
  const y=rand()*280;
  a.strokeStyle=rand()<.52?'#fffbd73d':'#3e2f261c';a.lineWidth=.2+rand()*1.5;
  a.beginPath();a.moveTo(0,y+19);a.quadraticCurveTo(23,y+12,43,y);a.quadraticCurveTo(65,y+10,92,y+24);a.stroke()
 }
 for(let i=0;i<27;i++){
  const x=5+81*rand(),y=30+248*rand();
  a.fillStyle='#42281988';a.beginPath();a.ellipse(x,y,rand()*2.2,1.7+rand()*3,.34,0,7);a.fill()
 }
 a.strokeStyle='#6b492b7f';a.lineWidth=1.6;a.beginPath();a.moveTo(45,0);a.quadraticCurveTo(50,139,36,279);a.stroke();
 a.strokeStyle='#feedd2bb';a.lineWidth=1.4;a.stroke();
 const edge=a.createLinearGradient(0,0,0,288);
 edge.addColorStop(0,'#1f1314c4');edge.addColorStop(.4,'#65362027');edge.addColorStop(.94,'#461f0e12');edge.addColorStop(1,'#ffffe8e8');a.fillStyle=edge;a.fillRect(0,0,92,288);
 if(shadow){
  const tone=a.createLinearGradient(0,0,45,282);
  tone.addColorStop(0,blue?'#3a394ac9':'#5f3415bb');
  tone.addColorStop(.58,blue?'#4436329b':'#773b1caa');tone.addColorStop(1,'#97582c50');
  a.fillStyle=tone;a.fillRect(0,0,92,288)
 }
 return c
}
let vanes=[],sparkles=[],prior=0,wasFlying=false;
const ramp=(t,a,b)=>ease((t-a)/(b-a));
const bell=(t,c,r)=>exp(-(((t-c)/r)**2));
// Rigid sections of the existing portrait. Neck and hip rotate independently.
// The wings, fan and flight silhouette are built directly in camera space.
function cut(path){
 const c=document.createElement('canvas');c.width=512;c.height=768;
 const g=c.getContext('2d');g.clip(new Path2D(path));g.drawImage(owl,0,0,512,768);
 return c
}
let head,breast,feet;
function rig(){
 head=cut('M0 0H512V220L408 214Q352 292 258 296Q135 282 85 213H0Z');
 breast=cut('M0 248L110 202Q262 154 395 198L512 240V550L350 547Q300 584 257 580Q186 566 159 547L0 534Z');
 feet=cut('M169 504Q198 493 224 532L221 568L240 608L231 646L200 639L204 655L130 655L126 607L164 572Z M294 507L329 507L339 567L368 602L367 652L290 656L304 632L273 640L258 615L280 577Z');
}
function plume(g,index,x,y,u,v,width){
 const dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
 if(len<.007)return;
 g.save();g.transform(dy/len,-dx/len,dx/len,dy/len,x,y);
 g.drawImage(vanes[index],-width*.5,-len*.032,width,len*1.04);g.restore()
}
// Positive y points down and positive z away from the viewer. During recovery
// the elbow sweeps aft while the wrist leads and the outer fingers trail.
function wing(g,side,phase,beat,bank,yaw,brake,fold,small){
 g.save();g.scale(side,1);
 const turn=side*yaw, inner=side*bank;
 // The near wing presents its full span on approach. The far one sweeps back.
 const swept=small&&side<0?.58*brake*(1-fold):0;
 const p=phase+.07*side+inner*.24;
 const recovery=beat*pow(.5-.5*cos(p-.21),2);
 const stroke=(lag)=>beat*sin(p-lag)*(1+.29*inner);
 const root=[.125,0,.03];
 function joint(base,l,r,s){
  const pitch=mix(r,.27,fold),sweep=mix(s+swept,1.52,fold);
  return [base[0]+l*cos(pitch)*cos(sweep),base[1]+l*sin(pitch),base[2]+l*cos(pitch)*sin(sweep)]
 }
 const elbow=joint(root,.39,stroke(0)*.62-.14-.22*brake,.32+.65*recovery);
 const wrist=joint(elbow,.46,stroke(.41)*.88-.17-.27*brake,-.38-.26*recovery+swept*.66);
 const hand=joint(wrist,.32,stroke(.85)*1.01+.045-.14*brake,.16+.6*recovery);
 const bones=[root,elbow,wrist,hand];
 function project(x,y,z){
  const k=1/(1+.24*(z*cos(turn)-x*sin(turn)));
  return [(x*cos(turn)+z*sin(turn))*k,(y+.18*z)*k]
 }
 function edge(u){
  const j=min(2,Math.floor(u*3)),a=bones[j],b=bones[j+1],f=u*3-j;
  return [mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)]
 }
 const rows=small?[17,18,21]:[19,21,23,24];
 for(let row=0;row<rows.length;row++){
  const n=rows[row],ratio=(small?[1,.66,.36]:[1,.74,.5,.31])[row];
  for(let i=n-1;i>=0;i--){
   const f=i/(n-1),fan=ease((f-.47)/.53);
   const v=edge(f*(.82+.048*row));
   const chord=(.553+.085*sin(PI*f)+.155*fan+.014*sin(i*1.35))*ratio;
   const theta=.15+.22*f+1.01*fan+.028*sin(2.42*i);
   const flex=mix(.96*stroke(.61+f*.79)+.13-.23*brake,.28,fold);
   const sweep=mix(.1+.54*recovery*fan+swept,1.6,fold);
   const twist=.39+.29*brake+.13*stroke(1.33)-.13*recovery;
   const outward=chord*sin(theta),back=chord*cos(theta);
   const a=project(v[0],v[1]-.04+.006*row,v[2]);
   const b=project(v[0]+outward*cos(flex)*cos(sweep),
      v[1]+outward*sin(flex)+back*sin(twist),
      v[2]+back*cos(twist)+outward*cos(flex)*sin(sweep));
   const width=(.197-.034*f+.019*fan)*(1-row*.075)*(1-.29*fold);
   plume(g,(i+2*row)%4+(side>0?4:0)+(row>=2?8:0),...a,...b,width)
  }
 }
 for(let j=20;j>=0;j--){
  const v=edge(.96*j/20),o=project(v[0],v[1]-.055,v[2]);
  plume(g,8+j%4+(side===1?4:0),...o,o[0]+.04,o[1]+.09,.135)
 }
 g.restore()
}
function body(g,u,bank,yaw,brake,fold,reach,impact,live,pointer){
 const hover=(1-brake);
 const nod=live*(.009*sin(u*2.7)+.014*bell(u,5.35,.17));
 const look=live*(.15*bell(u,5.58,.32)+.096*sin(u*.87)**9-.13*pointer.x);
 // The tail opens into the slipstream as the feet come down.
 const fan=.2+.37*brake-.45*fold;
 for(let j=-5;j<=5;j++){
  const r=j/5,theta=fan*r-yaw*.57;
  const length=(.163+.29*brake-.112*fold-.043*r*r);
  plume(g,(j+9)%4+8,.081*r,.087,.064*r+length*sin(theta),.087+length*cos(theta),.134)
 }
 function layer(image,x,y,angle,scale,cx,cy){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale/768,scale/768);
  g.drawImage(image,-cx,-cy);g.restore()
 }
 // Feet lock in world space at contact. Chest settles against bent knees.
 function talons(){if(reach>0){
  g.save();g.globalAlpha*=ease(reach*2.5);
  layer(feet,0,.356-.2*(1-reach),-.125*reach,.85+.15*reach,250,610);g.restore()}
 }
 g.save();g.translate(0,impact+nod);
 const core=1-.09*hover;
 layer(breast,-.038*yaw,-.031*hover,-yaw*.24,core,256,342);

 const tilt=.178*hover-.83*bank+.25*yaw+look-.08*bell(u,4.59,.18);
 layer(head,.17*yaw,-.235+.103*hover+impact*.42+nod,tilt,1-.036*hover,250,161);
 g.restore();talons()
}
function flight({ctx:g,t,still,w,h,small,ex,ey,lunar,pointer,point,star}){
 const u=still?8:t,land=4.44;
 if(u<.015)return;
 const width=post.offsetWidth;
 const rest=min(width*.86,h*(small?.115:.166));
 const xEnd=ex-.015*width,yEnd=ey-.249*width;
 const glide=ramp(u,1.26,1.81)*(1-ramp(u,2.88,3.54));
 const brake=ramp(u,3.31,4.27),reach=ramp(u,3.73,4.29);
 const contact=ramp(u,4.14,land),fold=ramp(u,4.38,5.19);
 const live=still?0:ramp(u,4.84,5.27);
 const since=max(u-land,0);
 const impact=.114*sin(since*12.7)*exp(-since*6.38);
 const s=ramp(u,.05,land);
 const turn=bell(u,1.49,.89)-.42*bell(u,3.46,.65);
 const bank=(-.37*turn+.038*sin(4*u))*(1-contact);
 const yaw=(.069-.28*bell(u,2.26,1.08))*(1-brake)+(small?.28*brake*(1-fold):0);
 const peak=sin(PI*s);
 const startX=min(w*.865,max(w*.57,lunar[0]));
 const x=mix(startX,xEnd,s)+w*peak*(small?.088+.021*sin(1.7*u):.032+.046*sin(1.75*u));
 const maxSize=small?min(w*.216,h*.115):min(w*.115,h*.238);
 const size=mix(rest*.113,rest,ramp(u,0,3.3))+(maxSize-rest)*ramp(u,.8,2.56)*(1-ramp(u,3,4.4));
 const phase=(u<3.12?u*12.53+.47*sin(u*3.86)+.05:38.91+(u-3.12)*9.44-2.65*max(0,u-3.63)**2);
 const beat=(.95-.9*glide)*(1-ramp(u,4.4,4.85));
 const height=mix(lunar[1],yEnd-size*.356,s)+peak*h*(small?-.016:.028)*sin(2.48*u)
   -rest*(.31*bell(u,4.06,.33)+.093)*(1-contact);
 const center=height+.049*size*beat*(-sin(phase-.83))*(1-contact);
 const dt=min(.055,max(0,t-prior));prior=t;
 if(still)sparkles=[];
 if(!still&&u<land){
   const n=Math.floor(dt*58+rand());
   for(let j=0;j<n;j++){
    const side=rand()<.5?1:-1,l=rand(),v=rand();
    sparkles.push({x:x+size*side*l,y:center+size*(.018+v*.17+side*l*bank),vx:(rand()-.5)*size*.6,vy:(rand()-.56)*size*.39,b:t,d:.42+.98*rand(),z:1.4+rand()*size*.029})
   }
 }
 if(!still&&u>=land&&wasFlying){
  for(let j=0;j<36;j++){
   const k=2*PI*rand(),v=width*(.32+rand()*.77);
   sparkles.push({x:x+3*cos(k),y:yEnd,vx:v*cos(k),vy:v*sin(k)*.57,b:t,d:.5+rand()*.91,z:1.8+rand()*4})
  }
 }
 wasFlying=u<land;
 if(sparkles.length){
  g.save();g.globalCompositeOperation='lighter';
  sparkles=sparkles.filter(m=>t-m.b<m.d&&t>=m.b);
  for(const m of sparkles){
   const b=(t-m.b)/m.d,l=1-exp(-b*1.4);
   const X=m.x+m.vx*l,Y=m.y+m.vy*l+b*b*34;
   const A=(1-b)*(.75+.23*sin(b*14+m.vx));
   if(m.z>4.1)star(X,Y,m.z*(1.3-b),A);
   else point(X,Y,m.z*1.5,A)
  }
  g.restore()
 }
 g.save();g.globalCompositeOperation='lighter';point(x,center-size*.11,size*.84,.23*ease(u*2)*(1-.43*contact));g.restore();
 g.save();g.globalAlpha=ease(u*2.3);g.translate(x,center);g.scale(size,size);g.rotate(bank);
 if(fold<1){
  g.save();g.translate(0,impact);
  g.globalAlpha*=1-ramp(fold,.77,1);
  wing(g,-1,phase,beat,bank,yaw,brake,fold,small);
  wing(g,1,phase,beat,bank,yaw,brake,fold,small);
  g.restore()
 }
 body(g,u,bank,yaw,brake,fold,reach,impact,live,pointer);
 g.restore()
}

function restart(){
 prior=0;sparkles=[];wasFlying=false;
 hero.dispatchEvent(new Event('postflight'))
}
function ready(){
 if(!owl.naturalWidth||hero.courier)return;
 rig();vanes=Array.from({length:16},(_,n)=>vane(n));
 post.classList.add('postal');hero.courier=flight;
 replay.hidden=false;replay.addEventListener('click',restart);
 restart()
}
if(owl.complete)ready();else owl.addEventListener('load',ready,{once:true})
})();

;
// spell.js
(()=>{
'use strict';
const stage=dgRoot.querySelector('.theatre');
if(!stage||stage.querySelector('.spell'))return;
const root=dgPage,reduce=matchMedia('(prefers-reduced-motion: reduce)');
const calm=()=>root.classList.contains('still')||reduce.matches;
const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
if(!c)return;
canvas.className='spell';canvas.setAttribute('aria-hidden','true');
canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
canvas.hidden=true;stage.appendChild(canvas);
const clamp=x=>Math.max(0,Math.min(x,1));
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
const palettes=['#ff5831','#2cfdc4','#52acff','#ffa727'];
// A flame, a wave, a feather and a shoot. Coordinates are relative to the seal.
const runes=[
 'M-42 54 Q-72 26 -41 -23 Q-39 -2 -24 4 Q10 -24 -2 -84 C60 -30 11 -26 39 -4 Q54 -15 53 -31 C84 30 33 69 -8 68 C-52 60 -11 17 2 7 Q3 43 20 45',
 'M-69 27 C-18 25 -17 -87 47 -52 C87 -26 21 28 -10 -4 S-61 -17 -45 25 C-28 68 23 73 45 38 Q60 17 74 28',
 'M-69 63 Q-7 12 51 -46 M-37 33 Q-60 -37 15 -53 L8 -37 Q30 -64 68 -70 Q69 -33 42 -5 L53 -10 Q38 26 -18 31 L-3 19 Q-11 20 -37 33',
 'M-5 72 Q-22 -13 40 -59 M-12 40 Q-67 31 -67 -16 Q-11 -7 -12 40 M-6 10 Q-34 -58 62 -73 Q58 -15 -6 10 M-10 54 Q3 11 67 6 Q48 57 -10 54'
];
function surface(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')
}
// Cache a turned walnut shaft with hairline grain, spiralling flutes and chased brass.
function carve(){
 const g=surface(1260,108);g.scale(2,2);g.translate(5,27);
 function gradient(a,b,...stops){
  const color=g.createLinearGradient(0,a,0,b);
  stops.forEach((v,i)=>color.addColorStop(i/(stops.length-1),v));return color
 }
 const brass=gradient(-13,15,'#744222','#fff6bc','#d59a50','#4d220e','#dca763','#432110');
 const cut=new Path2D('M0 0 Q0 -3 8 -3 L278 -10 Q310 -10 324 -16 L365 -14 Q410 -22 495 -14 L620 -19 V19 L495 14 Q410 22 365 14 L324 16 Q310 10 278 10 L8 3 Q0 3 0 0');
 g.save();g.clip(cut);
 g.fillStyle=gradient(-17,17,'#af7141','#472417','#1e0e0b','#8b5636','#32170f','#11090a','#080509','#75442a');
 g.fillRect(0,-24,620,48);
 for(let i=0;i<560;i++){
  const x=Math.random()*600,y=Math.random()*40-20;
  g.strokeStyle=i%3?'#1a06083d':'#edb97455';
  g.lineWidth=.2+Math.random()*.7;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+45,y+Math.sin(x)*4,x+118,y+Math.sin(y)*2);g.stroke()
 }
 for(let x=108;x<628;x+=x<310?38:27){
  g.beginPath();g.moveTo(x-25,-22);g.bezierCurveTo(x+16,-12,x+11,12,x+40,19);
  g.strokeStyle='#160b07';g.lineWidth=x<310?2:6;g.stroke();
  g.lineWidth=x<310?.8:3;g.strokeStyle=brass;g.stroke()
 }
 g.restore();
 for(const [x,r,b] of [[15,3.8,2],[97,6,2],[103,6,1],[271,11,3],[280,12,5],[320,17,7],[331,18,3],[337,18,3],[360,16,6],[490,16,7]]){
  g.fillStyle=brass;g.beginPath();g.roundRect(x,-r,b,r*2,b/2);g.fill()
 }
 return g.canvas
}
function aura(color){
 const g=surface(192,192),gradient=g.createRadialGradient(96,96,0,96,96,96);
 for(const [f,a] of [[0,'ff'],[.08,'c2'],[.23,'67'],[.59,'18'],[1,'00']])gradient.addColorStop(f,color+a);
 g.fillStyle=gradient;g.fillRect(0,0,192,192);return g.canvas
}
let wand,gold,visible=false,entered=false,frame=0;
function stop(){
 cancelAnimationFrame(frame);frame=0;canvas.hidden=true;
 if(canvas.width>1)canvas.width=canvas.height=1
}
function cast(change){
 stop();
 if(calm()||!visible||document.hidden)return;
 entered=true;
 const w=stage.clientWidth,h=stage.clientHeight,small=w<=680;
 const key=Number(stage.dataset.room),color=palettes[key];
 const cap=stage.querySelector('.scene-text'),button=stage.querySelector('.controls');
 const floor=(small?cap:button).offsetTop-8;
 const cx=w*(small?.49:w<=1050?.61:.54),cy=Math.min(h*.37,floor*.54);
 const scale=Math.min(w*(small?.00265:.00147),floor*.004,1.35);
 if(scale<=0)return;
 // Keep the gallery's original animation and anchor its iris on the first spark.
 if(change)for(const room of stage.querySelectorAll('.room')){
  for(const a of room.getAnimations?.()||[]){
   const effect=a.effect;
   if(!effect?.getKeyframes().some(f=>f.clipPath)){
    if(effect?.getKeyframes().some(f=>f.opacity==='0'))effect.updateTiming({delay:320,duration:960,easing:'linear'});
    continue
   }
   const center=(cx/w*100)+'% '+(cy/h*100)+'%';
   effect.setKeyframes([0,105].map(r=>({clipPath:'circle('+r+'% at '+center+')',zIndex:2})));
   effect.updateTiming({delay:320,duration:960,easing:'cubic-bezier(.49,.03,.19,1)'})
  }
 }
 const dpr=Math.min(devicePixelRatio,1.75,1500/w);
 canvas.width=w*dpr;canvas.height=h*dpr;canvas.hidden=false;
 c.scale(dpr,dpr);c.lineJoin=c.lineCap='round';
 wand=wand||carve();gold=gold||aura('#ffae34');
 const tint=aura(color),glyph=new Path2D(runes[key]);
 const mask=c.createLinearGradient(0,floor-Math.min(60,floor*.23),0,floor);
 mask.addColorStop(0,'#000');mask.addColorStop(1,'#0000');
 const captionY=cap.offsetTop,captionRight=cap.offsetLeft+cap.offsetWidth+20;
 const caption=c.createLinearGradient(0,captionY-50,0,captionY);
 caption.addColorStop(0,'#0000');caption.addColorStop(1,'#000');
 // A single continuous stroke, measured once so the bright head never slips off the tip.
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 path.setAttribute('d','M176 -35 C120 -145 -139 -95 -104 18 S150 119 100 -13 C57 -106 -83 -107 -145 56 C-67 -12 42 17 170 40');
 const length=path.getTotalLength(),line=Array.from({length:181},(_,i)=>{
  const p=path.getPointAtLength(i*length/180);return [cx+p.x*scale,cy+p.y*scale]
 });
 const sparks=Array.from({length:small?112:206},(_,i)=>{
  const a=Math.random()*6.28,dist=(.25+Math.random()**2)*scale;
  const n=Math.floor(Math.random()*180),burst=i%3===0;
  return {x:burst?cx:line[n][0],y:burst?cy:line[n][1],start:burst?1.06+Math.random()*.14:.42+n/180*.8,
   vx:Math.cos(a)*dist*(burst?440:130),vy:Math.sin(a)*dist*(burst?300:115),
   life:.4+Math.random()*.78,size:.65+Math.random()**4*2.15}
 });
 function glow(img,x,y,r,alpha,ry=r){
  c.globalAlpha=clamp(alpha);c.drawImage(img,x-r,y-ry,r*2,ry*2)
 }
 const start=performance.now();
 function paint(ts){
  const t=(ts-start)/1000;
  if(t>2.42||!visible||calm()||document.hidden){stop();return}
  c.clearRect(0,0,w,h);
  const approach=smooth(t/.42),leave=smooth((t-1.22)/.69);
  const n=Math.round(clamp((t-.42)/.8)*180),[px,py]=line[n];
  const x=px+(w*1.1-px)*(1-approach+leave),y=py+(floor-py)*(1-approach+leave)-scale*68*Math.sin(Math.PI*approach)+scale*18*Math.sin(Math.PI*leave);
  const pulse=Math.exp(-((t-1.1)**2)/.024),ink=smooth((t-.46)/.6)*(1-smooth((t-1.25)/.77));
  c.globalCompositeOperation='lighter';
  glow(tint,cx,cy,310*scale,.45*ink+.38*pulse);
  if(n){
   c.beginPath();c.moveTo(...line[0]);
   for(let j=1;j<=n;j++)c.lineTo(...line[j]);
   const fade=1-smooth((t-1.04)/.68);
   for(const [size,paint,opacity] of [[22,color,.067],[10,color,.16],[4,'#ffb039',.5],[1.45,'#fff6b8',.97]]){
    c.globalAlpha=opacity*fade;c.strokeStyle=paint;c.lineWidth=size*scale;c.stroke()
   }
  }
  c.save();c.translate(cx,cy);c.scale(scale,scale);c.rotate(-.16*(1-ink));
  c.setLineDash([900,900]);c.lineDashOffset=900*(1-smooth((t-.57)/.58));
  for(const [width,col,opacity] of [[14,color,.19],[5,'#ff9b2b',.5],[2,'#fff8cd',1]]){
   c.strokeStyle=col;c.lineWidth=width;c.globalAlpha=ink*opacity;c.stroke(glyph)
  }
  c.restore();
  for(const s of sparks){
   const f=t-s.start;if(f<0||f>s.life)continue;
   const u=1-Math.exp(-f*3.1),a=s.x+s.vx*u,b=s.y+s.vy*u+82*f*f;
   const alpha=(1-f/s.life)*(.8+.2*Math.cos(f*23+s.x)),r=s.size;
   if(r>1.3)glow(r>2?tint:gold,a,b,r*7,alpha);
   c.globalAlpha=alpha;c.lineWidth=r;c.strokeStyle=r>1?'#fff5b4':color;
   c.beginPath();c.moveTo(a,b);c.lineTo(a-s.vx*(1-u)*.044,b-s.vy*(1-u)*.044-4*f);c.stroke()
  }
  if(leave<1){
   c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.translate(x,y);
   const dx=Math.max(1,w*1.02-x),dy=floor-y;
   c.rotate(Math.atan2(dy,dx));c.scale(Math.hypot(dx,dy)/460,Math.max(.58,scale));
   c.drawImage(wand,-5,-27,630,54);c.restore();
   const light=approach*(1-leave);
   glow(tint,x,y,117*scale,.86*light);glow(gold,x,y,53*scale,light);
   glow(gold,x,y,93*scale,light,4);glow(gold,x,y,4,light,46*scale)
  }
  c.globalCompositeOperation='destination-in';c.globalAlpha=1;c.fillStyle=mask;c.fillRect(0,0,w,h);
  if(!small){
   c.globalCompositeOperation='destination-out';c.fillStyle=caption;c.fillRect(0,0,captionRight,h)
  }
  frame=requestAnimationFrame(paint)
 }
 frame=requestAnimationFrame(paint)
}
new MutationObserver(()=>cast(true)).observe(stage,{attributes:true,attributeFilter:['data-room']});
function check(){
 if(document.hidden||calm())stop();
 else if(visible&&!entered)cast(false)
}
new MutationObserver(check).observe(root,{attributes:true,attributeFilter:['class']});
reduce.addEventListener?.('change',check);
document.addEventListener('visibilitychange',check);
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{
  const e=entries[entries.length-1];visible=e.isIntersecting;
  if(!visible)stop();else if(e.intersectionRatio>=.38)check()
 },{threshold:[0,.38]});
 io.observe(stage)
}else{visible=true;check()}
})();

;
// race.js
(() => {
  'use strict';
  const canvas = dgRoot.querySelector('#race');
  if (!canvas) return;
  const g = canvas.getContext('2d');
  if (!g) return;
  const root = dgPage;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI,min,max,exp,abs} = Math;
  const tau = 2*PI, period = 13.2;
  const phase = t => t - Math.floor(t/period)*period;
  const clamp = x => min(1,max(0,x));
  let seed=6082;
  const random = () => (seed=seed*16807%2147483647)/2147483647;
  const samples = n => Array.from({length:n},()=>[random(),random(),random(),random()]);
  const dust=samples(116), crowd=samples(240), twigs=samples(116);
  const lamp=document.createElement('canvas');
  lamp.width=lamp.height=96;
  const l=lamp.getContext('2d');
  const stops=(grad,colors)=>{
    colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));
    return grad;
  };
  l.fillStyle=stops(l.createRadialGradient(48,48,0,48,48,48),
    ['#fff8c7','#ffc55280','#ff902430','#fa69100e','#f9480800']);
  l.fillRect(0,0,96,96);
  const shine=(x,y,r,s=r)=>g.drawImage(lamp,x-r,y-s,2*r,2*s);
  function spark(x,y,r) {
    shine(x,y,r*5);
    g.fillStyle='#fff7cc';
    g.fillRect(x-r*.5,y-r,r,2*r);
    g.fillRect(x-r,y-r*.35,2*r,.7*r);
  }
  function line(color,width,...pts) {
    g.beginPath();
    g.moveTo(...pts[0]);
    if(pts.length===4) g.bezierCurveTo(...pts[1],...pts[2],...pts[3]);
    else if(pts.length===3) g.quadraticCurveTo(...pts[1],...pts[2]);
    else g.lineTo(...pts[1]);
    g.strokeStyle=color;g.lineWidth=width;g.stroke();
  }
  let w,h,unit,rx,ry,radius,ball,flight,time=0,frame=0,last=0,visible=false;
  // Time-keyed Hermite curves. Off-screen breaks jump only while the props
  // and their trails are clear of the crop. Endpoints share a tangent.
  function curve(keys) {
    const n=keys.length-1;
    const slopes=keys.map((p,i)=>{
      const a=keys[i===0?n-1:i-1],b=keys[i===n?1:i+1];
      const dt=b[0]-a[0]+((i===0||i===n)?period:0);
      return p.map((v,k)=>(b[k]-a[k])/dt);
    });
    return t=>{
      t=phase(t);
      let i=0;
      while(i<n-1 && t>=keys[i+1][0]) i++;
      const a=keys[i],b=keys[i+1],dt=b[0]-a[0],u=(t-a[0])/dt,v=1-u;
      const at=k=>a[k]+(b[k]-a[k])*u*u*(3-2*u)+dt*u*v*(slopes[i][k]*v-slopes[i+1][k]*u);
      return {x:w*at(1),y:h*at(2),size:unit*at(3),yaw:a.length>4?at(4):0};
    };
  }
  function resize() {
    w=canvas.clientWidth;h=canvas.clientHeight;
    if(!w||!h) return;
    const d=min(devicePixelRatio,2,2880/w);
    canvas.width=w*d;canvas.height=h*d;
    g.setTransform(d,0,0,d,0,0);
    g.lineJoin=g.lineCap='round';
    const k=max(w/2172,h/724);
    rx=.7*w+(1651-2172*.7)*k;ry=.5*h-96*k;radius=47*k;
    unit=min(w*.79,h*1.52);
    const goal=rx/w;
    ball=curve([
      [0,.725,.34,.8],[.63,.812,.268,.51],[1.24,.937,.43,.32],
      [1.73,.94,.495,.21],[2.30,goal,ry/h,.19],[2.86,.579,.275,.25],
      [3.7,.32,.49,.33],[4.4,.103,.38,.43],[4.86,.12,.43,.51],
      [5.48,.336,.655,.67],[6.26,.627,.372,.85],[6.92,.78,.284,1.19],
      [7.56,1.121,.6,1.88],[8,1.58,.78,2],[8.65,1.6,.57,.4],
      [9.58,1.24,.35,.3],[10.26,.755,.45,.365],[11.28,.208,.25,.42],
      [11.77,.164,.39,.59],[12.35,.355,.57,.75],[period,.725,.34,.8]
    ]);
    // Radius of turn and timing differ from the ball. The handle aims into
    // the bend while the brush is still travelling along its old heading.
    flight=curve([
      [0,.372,.525,.815,.18],[.8,.634,.365,.54,.49],
      [1.42,.84,.443,.29,.88],[2.07,.913,.57,.212,1.62],
      [2.91,goal,ry/h,.192,2.95],[3.57,.515,.36,.243,3.2],
      [4.57,.234,.476,.353,3.49],[5.16,.135,.469,.448,4.14],
      [5.51,.138,.545,.56,4.93],[6.22,.334,.588,.702,5.97],
      [6.97,.497,.428,.924,6.17],[7.38,.614,.415,1.13,6.1],
      [8.14,1.54,.668,1.89,6.22],[8.76,2.58,.6,2.01,6.25],
      [9.4,2.62,.73,1.8,6.24],[10.17,-1.23,.77,.27,.1],
      [10.8,-1.13,.77,.28,-.35],[11.5,-.35,.47,.42,-.45],
      [12.13,.011,.526,.588,-.43],[12.65,.18,.62,.768,-.14],
      [period,.372,.525,.815,.18]
    ]);
    sync();
  }
  // Local camera basis for the handle, brass hoops and the willow bundle.
  // Normal and binormal exchange depth on a turn so the shaft never flips.
  function pose(t) {
    if(phase(t)>9.35 && phase(t)<10.3) return null;
    const p=flight(t);
    if(p.x<-.75*p.size||p.x>w+.75*p.size) return null;
    const a=flight(t-.14), b=flight(t+.24);
    const pitch=Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,.068*w))*.86;
    const sy=sin(p.yaw),cy=cos(p.yaw),cp=cos(pitch),sp=sin(pitch);
    const s=p.size/680*(.65+.08*clamp((720-w)/400));
    const project=(x,y=0,z=0)=>{
      const u=x*cp-y*sp;
      const k=s/(1+(sy*u+cy*z)*.00044);
      return [p.x+k*(cy*u-sy*z),p.y+k*(x*sp+y*cp)];
    };
    const lag=flight(t-.22), lead=flight(t+.22);
    const flex=(lead.y+lag.y-2*p.y)/h;
    const tip=project(-321,12+132*flex,51*sin(lag.yaw-p.yaw));
    return {...p,s,project,tip,flex,sy,cy,lag};
  }
  const gold=['#613612','#e4a247','#fff6bd','#b56925','#55301b','#f2bf6a','#632c0e'];
  const hide=['#291622','#9c4920','#c88341','#72301d','#37161b','#6d3021','#231419'];
  const bark=['#321721','#53241b','#73301e','#894024','#a75b2c','#c17b3d','#ebb566'];
  const blend=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  function broom(p,t) {
    const {s,project:P,flex,sy,yaw,lag}=p;
    const fine=s>.35;
    function brush() {
      const sway=51*sin(lag.yaw-yaw), bend=132*flex;
      // The dense inner bundle carries the shadow. Longer switch tips split
      // into separate sprays, lagging slightly behind the binding on a turn.
      const base=P(-110,1), top=P(-191,-54), foot=P(-191,42);
      g.fillStyle=stops(g.createLinearGradient(...top,...foot),
        ['#a45222','#62311e','#3d1c19','#220f18','#763820']);
      g.beginPath();g.moveTo(...base);
      g.bezierCurveTo(...P(-166,-41),...P(-206,-53+bend*.3,sway*.4),...P(-293,12+bend*.81,sway*.85));
      g.bezierCurveTo(...P(-223,44+bend*.5,sway*.5),...P(-178,32),...base);
      g.fill();
      for(let j=0;j<(fine?twigs.length:52);j++) {
        const [a,b,c,d]=twigs[j], u=2*a-1, z=(2*b-1)*Math.sqrt(1-u*u);
        const outer=j%7===0, r=outer?1.17:.96;
        const x=-267-76*c+18*abs(u)-(outer?13:0);
        const wind=sin(23*tau*t/period+10*d)*(outer?6:3);
        const y=16+u*(52-27*c)*r+wind+bend-15*c*c;
        const A=P(-107,1+u*11,z*10), B=P(-167,-20+u*49*r,z*39);
        const C=P(-205,-13+u*64*r+19*d+bend*.5,z*43+sway*.5), D=P(x,y,z*22+sway);
        const shade=min(6,max(0,Math.floor(2.5-u*1.95+d*2.7-1.6*b)));
        const width=s*(1.9+2.2*b)*(fine?1:1.55);
        line('#240f18b0',width+.38*s,A,B,C,D);
        line(bark[shade],width*.76,A,B,C,D);
        if(!fine && d>.68) line('#f8c07199',1.14*s,A,B,C,D);
        if(fine && (d>.43||outer)) {
          line(u<0?'#ffe5a986':'#e3995466',.79*s,A,B,C,D);
          const E=P(x-11-18*b,y+(d-.5)*16-3,z*26+sway);
          line(bark[shade],1.22*s,D,P(x-7,y+1,z*23+sway),E);
          if(outer) line('#d68e4e',.86*s,D,P(x-11,y+2,z*22+sway),P(x-17,y+wind+3,z*23+sway));
        }
      }
    }
    // Project the ferrules onto the local tangent. The exposed end of each
    // sleeve changes sides as the broom banks towards the viewer.
    function band(x,y,slope,r,len,palette=gold,engraved=false) {
      const [a,b]=P(x,y),[c,d]=P(x+1,y+slope);
      const half=len*.5*Math.hypot(c-a,d-b)/s;
      const cap=r*abs(sy)*.91;
      g.save();g.translate(a,b);g.rotate(Math.atan2(d-b,c-a));g.scale(s,p.cy<0?-s:s);
      const paint=stops(g.createLinearGradient(0,-r,0,r),palette);
      g.fillStyle=paint;
      g.beginPath();g.moveTo(-half,-r);g.lineTo(half,-r);
      g.bezierCurveTo(half+1.33*cap,-r,half+1.33*cap,r,half,r);
      g.lineTo(-half,r);
      g.bezierCurveTo(-half-1.33*cap,r,-half-1.33*cap,-r,-half,-r);
      g.closePath();g.lineWidth=1.65;g.strokeStyle='#24111a';g.stroke();g.fill();
      if(cap>.55){
        g.beginPath();g.ellipse(sy>0?-half:half,0,cap,r*.94,0,0,tau);
        g.fillStyle='#2c101a82';g.fill();
      }
      if(engraved && fine) {
        for(const side of [-1,1]) {
          const k=side*(half-2.8);
          line('#4f2116',1.8,[k,-r],[k+sy*r*.86,0],[k,r]);
          line('#ffe4a6',.82,[k+1,-r],[k+1+sy*r*.86,0],[k+1,r]);
        }
        for(let j=-1;j<=1;j++){
          const v=j*r*.52,h=sy*r*.37;
          g.beginPath();g.moveTo(h,v-4);g.lineTo(h+4,v);
          g.lineTo(h,v+4);g.lineTo(h-4,v);g.closePath();
          g.fillStyle='#173944';g.fill();g.lineWidth=.9;g.strokeStyle='#fff7c0';g.stroke();
        }
      }
      g.restore();
    }
    function shaft() {
      // Split walnut grain drifts around the crook, with a slender tip
      // and a reflected amber line along the shadow side.
      function grain(y,col,width,drift=0) {
        g.beginPath();g.moveTo(...P(-114,y));
        g.bezierCurveTo(...P(-49,y-2+drift),...P(-8,y+39),...P(92,y*.81+9));
        g.bezierCurveTo(...P(196,y*.8-22+drift),...P(281,y-5),...P(329,y*.62-32));
        g.lineWidth=width*s;g.strokeStyle=col;g.stroke();
      }
      grain(0,'#2c1218',20);
      grain(-.8,'#70321b',17);
      grain(-3,'#a85629',12);
      grain(-5,'#ce8341',7);
      grain(-7,'#ffd680',2.4);
      grain(6,'#a85629',1.6);
      if(fine) {
        for(let j=0;j<14;j++){
          const [a,b,c]=twigs[j];
          grain(-7+15*a,c>.48?'#ffcf8180':'#3f12157d',.5+.81*c,(b-.5)*9);
        }
        for(const side of [-1,1]) {
          line('#5c281c',1.3*s,P(-46,12),P(-7,17+side*7),P(6,23+side*2),P(48,18));
          line('#ffe197',.8*s,P(15,13),P(29,12+side*3),P(50,12+side*2),P(83,5));
        }
      }
      // Leather grip between milled brass stops.
      for(let j=0;j<9;j++) band(197+j*7.1,-9-j*.42,-.19,11,7.1,hide);
      band(188,-8,-.095,12.6,7);band(260,-13,-.09,12.6,7);
      band(179,-7,-.1,10.6,2.4);band(268,-14,-.12,10.6,2.4);
      band(316,-26,-.43,10.4,8);band(329,-32,-.51,9.3,9);
    }
    function ferrules(){
      band(-156,-3,.03,32,6);
      for(let i=0;i<5;i++) band(-149+i*5,-3+i*.55,-.075,30-i*2.1,5,hide);
      band(-123,0,.03,22,6);
      band(-109,0,.035,19,19,gold,true);
      band(-95,1,.05,14,5);
      band(-85,2,.07,11.4,3);
      const [x,y]=P(-112,-10,-14*p.cy);
      g.save();g.globalCompositeOperation='lighter';
      spark(x,y,s*(3.25+sin(15*tau*t/period)));
      g.restore();
    }
    if(sy>.83){shaft();ferrules();brush();}
    else{brush();shaft();ferrules();}
  }
  function orb(t,p) {
    const r=(3.45+p.size*.0136)*min(1,w/640+.29);
    const beat=52*tau*t/period, d=sin(beat), tilt=.27*sin(tau*t*6/period);
    g.save();g.translate(p.x,p.y);g.rotate(tilt);g.scale(r,r);
    g.save();g.globalCompositeOperation='lighter';shine(0,0,4.7);g.restore();
    // Primaries fan around a brass hinge. Flexible tips trail the downbeat.
    for(const side of [-1,1]) {
      g.save();g.scale(side,1);g.translate(.78,-.18);g.rotate(.39*d-.26);
      g.scale(.94+.06*cos(beat),.86+.14*d);
      const moon=stops(g.createLinearGradient(0,.35,1.3,-1.62),
        ['#ca8b45','#fff2c2','#a3ccdd','#efffff','#fff6c4']);
      const lag=.39*sin(beat-1);
      const n=r<7?5:7;
      for(let i=n-1;i>=0;i--) {
        const f=i/(n-1), x=3.36-f*1.94, y=-1.52+2.03*f+lag*(1-f);
        const mid=[x*.56,y*.45-.38+f*.23];
        g.beginPath();g.moveTo(0,0);
        g.bezierCurveTo(.47,-.54+f*.46,x*.59,y-.34,x,y);
        g.bezierCurveTo(x*.62,y+.54,.89,.26+f*.28,0,0);
        g.fillStyle=moon;g.fill();g.lineWidth=.043;g.strokeStyle='#ffeab9';g.stroke();
        line('#725325bf',.044,[0,0],mid,[x,y]);
        line('#fffde4',.025,[0,-.035],[mid[0],mid[1]-.045],[x,y]);
        if(r>9) {
          g.beginPath();
          for(let k=1;k<=5;k++){
            const q=.22+k*.105;
            const a=blend([0,0],mid,q), b=blend(mid,[x,y],q);
            const [u,v]=blend(a,b,q);
            g.moveTo(u,v);g.lineTo(u+.28,v+(b[1]-a[1])*.16+.116);
          }
          g.lineWidth=.022;g.strokeStyle='#69431d96';g.stroke();
        }
      }
      line('#713915',.22,[0,0],[.31,-.29],[.85,-.35]);
      line('#fff4ab',.11,[0,-.06],[.32,-.35],[.85,-.38]);
      g.restore();
    }
    g.fillStyle=stops(g.createRadialGradient(-.36,-.46,.04,0,0,1.02),
      ['#fffdf2','#ffe282','#df9121','#9d4c12','#54220b','#f7a930','#ffdf7b']);
    g.beginPath();g.arc(0,0,1,0,tau);g.fill();g.lineWidth=.057;g.strokeStyle='#fff0bb';g.stroke();
    g.save();g.clip();
    for(const k of [-1,1]) {
      line('#804008',.058,[k*.91,-.5],[k*.41,-.73],[k*.18,-.5],[0,-.25]);
      line('#ffed9f',.034,[k*.91,-.46],[k*.41,-.69],[k*.18,-.46],[0,-.21]);
      line('#532009',.11,[k*1.02,-.26],[k*.61,-.3],[k*.33,-.03],[0,.44]);
      line('#fff6b8',.056,[k*1.02,-.19],[k*.61,-.23],[k*.33,.04],[0,.51]);
      line('#ffbc4c',.041,[k*1.01,.04],[k*.49,.04],[0,.77]);
      if(r>8) {
        for(let i=0;i<4;i++){
          g.fillStyle='#ffdc7f';g.beginPath();g.arc(k*(.3+i*.143),.49-.15*i+.018*i*i,.031,0,tau);g.fill();
        }
      }
    }
    g.restore();
    spark(-.38,-.47,.15+.06*cos(tau*9*t/period));
    g.restore();
  }
  // Three heights of shell. Each ember has an initial velocity, drag
  // and gravity. The field below catches only the warm light of the burst.
  const shells=[
    [2.30,0,0,.24],[3.32,.29,.315,.16],
    [7.74,.34,.326,.286],[8.26,.726,.36,.25],
    [8.83,.535,.316,.326],[9.13,.37,.45,.152],[9.63,.19,.425,.17],[10.19,.815,.29,.19],
    [12.69,.258,.304,.197]
  ];
  function stands(t) {
    const k=max(w/2172,h/724);
    for(const [a,b,c,d] of crowd) {
      const x=w*a;
      const y=h*.5+k*(203+50*b-79*Math.pow(abs((x-.7*w)/k+434)/1086,5));
      const wave=exp(-(((t-2.27-2*(1-a))/.32)**2))+exp(-(((t-8-2.6*a)/.63)**2));
      g.globalAlpha=clamp(.19+.26*cos(d*19+tau*t*9/period)+wave*.89);
      shine(x,y,(2+c*5)*min(1,w/700+.18)*(1+wave*.51));
    }
    for(const [start,x,y,size] of shells) {
      const age=phase(t-start+.72)-.72;
      if(age>2.05) continue;
      const cx=x?x*w:rx,cy=x?y*h:ry,r=h*size;
      if(age<0) {
        if(x) {
          const u=(age+.72)/.72;
          for(let j=0;j<12;j++) {
            const q=max(0,u-j*.012);
            g.globalAlpha=clamp(q*7)*(1-j/12);
            spark(cx+r*.35*(1-q),cy+(.79*h-cy)*(1-q)**1.39,1.8-j*.10);
          }
        }
        continue;
      }
      const flash=exp(-3.9*age);
      g.globalAlpha=.84*flash;shine(cx,cy,r*1.65);
      g.globalAlpha=.49*exp(-2.2*age);shine(cx,.79*h,r*2.35,.27*h);
      shine(cx,.865*h,r*1.5,.06*h);
      if(!x) {
        g.beginPath();g.arc(cx,cy,radius,0,tau);
        g.strokeStyle='#ffdc78';g.lineWidth=3.4;g.globalAlpha=exp(-2*age);g.stroke();
      }
      const speed=(1-exp(-1.85*age))*r*1.14,fall=age*age*r*.19;
      let j=0;
      for(const [a,b,c,d] of dust) {
        const f=clamp((1.11+c*.91-age)*1.13);
        if(!f) continue;
        const arc=(a+start)*tau, vx=cos(arc),vy=sin(arc);
        const dist=(x?0:radius)+speed*(.24+.79*b);
        const px=cx+vx*dist,py=cy+vy*dist+fall;
        g.globalAlpha=f*(.75+.23*sin(age*12+d*32));
        const trail=min(.81*dist,exp(-1.27*age)*r*(.15+.61*b));
        if(j++%3!==0) line(c>.72?'#b4eaffcf':'#ffb54bcc',.62+d*.88,
          [px,py],[px-vx*trail*.55,py-vy*trail*.55-age*r*.02],
          [px-vx*trail,py-vy*trail-age*r*.032]);
        spark(px,py,(.52+1.85*d)*(.52+.48*f)*min(1.17,w/950+.33));
      }
    }
  }
  function race(t) {
    t=phase(t);
    g.clearRect(0,0,w,h);
    const p=pose(t),orbital=ball(t);
    g.save();g.globalCompositeOperation='lighter';
    stands(t);
    // Stagger the emission times so the flecks drift after leaving the brush.
    const trails=Array.from({length:29},(_,i)=>pose(t-i*.029));
    const trailScale=.68+.32*clamp((w-320)/448);
    for(let i=0;i<dust.length;i++) {
      const [u,b,c,d]=dust[i],index=Math.floor(28*u);
      const q=trails[index],next=trails[index+1],f=28*u-index;
      g.globalAlpha=(1-u)**1.6*(.73+.26*cos(tau*t*27/period+d*32));
      if(q && next) {
        const x=q.tip[0]*(1-f)+next.tip[0]*f;
        const y=q.tip[1]*(1-f)+next.tip[1]*f;
        const spread=q.s*680*(.11+.23*u);
        spark(x+(b-.5)*spread*.61,y+(c-.5)*spread+u*u*37,(.85+2.71*d)*min(1.35,.4+q.s)*trailScale);
      }
      if(i<58) {
        const a=ball(t-u*.49);
        spark(a.x+(b-.5)*18*u,a.y+(c-.5)*(7+25*u),(.69+1.38*d)*trailScale);
      }
    }
    g.restore();
    if(p) broom(p,t);
    if(orbital.x>-.44*w && orbital.x<1.44*w) orb(t,orbital);
  }
  function tick(now) {
    if(last) time=phase(time+min(.055,(now-last)/1000));
    last=now;race(time);
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);last=0;
    if(!w||!h||document.hidden||!visible) return;
    if(motion.matches) time=0;
    race(time);
    if(!motion.matches && !root.classList.contains('still')) frame=requestAnimationFrame(tick);
  }
  canvas.closest('.arena').addEventListener('race-replay',()=>{time=0;sync();});
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(canvas);
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
})();

;
// effects.js
(() => {
 'use strict';
 const q=s=>dgRoot.querySelector(s),all=s=>[...dgRoot.querySelectorAll(s)];
 const root=dgPage,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const arena=q('.arena'),hold=q('#race-hold'),again=q('#race-again'),toggle=q('#motion'),tools=q('.match-tools');
 const standing=()=>root.classList.contains('still');
 const silent=()=>reduce.matches||standing();
 function updateControls(){
  const paused=standing(),set=paused?'Включить анимацию':'Остановить анимацию';
  tools.hidden=reduce.matches;
  hold.title=set;hold.setAttribute('aria-label',set);hold.setAttribute('aria-pressed',String(paused));
 }
 hold.addEventListener('click',()=>toggle.click());
 again.addEventListener('click',()=>arena.dispatchEvent(new Event('race-replay')));
 new MutationObserver(updateControls).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',updateControls);updateControls();
 // Keep the decorative field ready for fast scrolling, without delaying the title.
 const field=q('.arena img');
 if(field.decode)field.decode().catch(()=>{});
 // A single visibility-controlled scheduler for small local effects.
 const {PI,sin,cos,min,max,exp,abs}=Math,turn=PI*2;
 const clip=t=>max(0,min(1,t)),ease=t=>clip(t)**2*(3-2*clip(t)),frac=v=>v-Math.floor(v);
 const scenes=new Map(),a11y=q('#dialog');
 let timer=0,previous=0;
 function schedule(){
  if(document.hidden||silent()||a11y.open||![...scenes.values()].some(e=>e.show)){
   cancelAnimationFrame(timer);timer=previous=0;return;
  }
  if(!timer)timer=requestAnimationFrame(loop)
 }
 function loop(now){
  const dt=previous?min(.065,(now-previous)/1000):0;
  previous=now;
  for(const s of scenes.values()){
   if(!s.show)continue;
   s.t+=dt;
   if(s.t-s.last<1/46)continue;
   s.last=s.t;paint(s)
  }
  timer=requestAnimationFrame(loop)
 }
 function paint(s){
  if(!s.w||!s.h)return;
  s.g.clearRect(0,0,s.w,s.h);s.g.save();s.draw(s.g,s.t,s.w,s.h,s);s.g.restore()
 }
 function fit(s){
  const w=s.el.clientWidth,h=s.el.clientHeight;if(!w||!h)return;
  if(s.w!==w||s.h!==h){
   s.w=w;s.h=h;
   const d=min(devicePixelRatio,1.65,1520/w,910/h);
   s.canvas.width=Math.round(w*d);s.canvas.height=Math.round(h*d);
   s.g.setTransform(s.canvas.width/w,0,0,s.canvas.height/h,0,0);
   const img=s.el.querySelector('img'),style=getComputedStyle(img||s.el);
   s.pos=(img?style.objectPosition:style.backgroundPosition).split(' ').map(v=>parseFloat(v)/100);
   paint(s)
  }
 }
 const observer=new IntersectionObserver(events=>{
  for(const e of events){
   const s=scenes.get(e.target);s.show=e.isIntersecting;
   if(s.show)fit(s);
   s.el.closest('.chapter')?.classList.toggle('onscreen',s.show);
  }
  schedule()
 },{rootMargin:'35px'});
 const sizing=new ResizeObserver(entries=>entries.forEach(e=>{const s=scenes.get(e.target);if(s.show)fit(s)}));
 function scene(el,draw,canvas){
  if(!canvas){
   canvas=document.createElement('canvas');canvas.className='scene-ink';
   canvas.setAttribute('aria-hidden','true');el.appendChild(canvas)
  }
  const s={el,draw,canvas,g:canvas.getContext('2d'),t:0,last:-1,flash:-8,id:0};
  scenes.set(el,s);observer.observe(el);sizing.observe(el);return s
 }
 document.addEventListener('visibilitychange',schedule);
 new MutationObserver(schedule).observe(a11y,{attributes:true,attributeFilter:['open']});
 function reset(){schedule();for(const s of scenes.values())if(s.show)paint(s)}
 new MutationObserver(reset).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',reset);
 let seed=127;
 const rand=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296);
 const motes=Array.from({length:100},()=>[rand(),rand(),rand(),rand()]);
 const gold='#ffd384',icy='#9eeaff',mint='#78ffcd';
 function tile(size){
  const c=document.createElement('canvas');c.width=c.height=size;return c
 }
 const lights=new Map();
 function glow(c,x,y,r,tint=gold,alpha=1){
  if(r<.2||alpha<.004)return;
  if(!lights.has(tint)){
   const canvas=tile(100),b=canvas.getContext('2d'),g=b.createRadialGradient(50,50,0,50,50,50);
   g.addColorStop(0,'#fffde4');g.addColorStop(.09,tint+'ed');g.addColorStop(.28,tint+'60');g.addColorStop(.62,tint+'13');g.addColorStop(1,tint+'00');
   b.fillStyle=g;b.fillRect(0,0,100,100);lights.set(tint,canvas)
  }
  c.save();c.globalAlpha*=clip(alpha);c.drawImage(lights.get(tint),x-r,y-r,2*r,2*r);c.restore()
 }
 function glint(c,x,y,r,tint=gold,alpha=1){
  if(r<.2||alpha<.005)return;
  glow(c,x,y,r*3.1,tint,alpha*.67);
  c.save();c.translate(x,y);c.globalAlpha*=clip(alpha);c.scale(r*.68,r);c.fillStyle='#fffee5';
  c.beginPath();c.moveTo(0,-1);
  for(let i=0;i<4;i++){c.quadraticCurveTo(.055,-.05,1,0);c.rotate(PI/2)}
  c.fill();c.restore()
 }
 function circle(c,x,y,r,col,lw){
  c.beginPath();c.arc(x,y,r,0,turn);
  if(lw){c.lineWidth=lw;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 function cover(c,w,h,sw,sh,px,py){
  const k=max(w/sw,h/sh);c.translate((w-sw*k)*px,(h-sh*k)*py);c.scale(k,k)
 }
 // Engraved dial, fixed point sizes in the working coordinate system.
 function clockFace(){
  const b=tile(740),c=b.getContext('2d');c.translate(370,370);c.scale(2,2);
  const brass=c.createLinearGradient(-94,-142,80,160);
  ['#543615','#ffe0a2','#9f6422','#e1b45e','#533411','#f6c577'].forEach((a,i)=>brass.addColorStop(i/5,a));
  const night=c.createRadialGradient(0,-24,18,0,0,152);
  night.addColorStop(0,'#193d50');night.addColorStop(1,'#040f20');
  for(const [r,color] of [[163,brass],[157,'#3b2312'],[152,brass],[148,night]])circle(c,0,0,r,color);
  for(const r of [169,161,155,145,131,109,105,82,52])circle(c,0,0,r,brass,r===109?2:.85);
  c.save();
  for(let i=0;i<60;i++){
   c.rotate(turn/60);
   c.fillStyle=brass;c.fillRect(-.9,-143,1.8,i%5?7:12);
   circle(c,0,-154,1.5,'#301908');
   if(!(i%5)){glint(c,0,-168,6,gold,.82);circle(c,0,-98,3,brass)}
  }
  c.restore();c.font='bold 17px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f9d99b';
  'XII I II III IV V VI VII VIII IX X XI'.split(' ').forEach((s,i)=>c.fillText(s,120*sin(i*PI/6),-119*cos(i*PI/6)));
  for(const [a,d,z] of motes.slice(0,75))circle(c,98*a*cos(d*turn),98*a*sin(d*turn),z*.97+.2,'#dcd3b3');
  for(let i=0;i<16;i++){
   c.rotate(PI/8);c.fillStyle=i%2?'#a16a31':'#e9b766';
   c.beginPath();c.moveTo(-6,-18);c.lineTo(0,i%2?-49:-79);c.lineTo(6,-18);c.closePath();c.fill();
   c.beginPath();c.moveTo(0,-17);c.lineTo(0,i%2?-49:-79);c.lineTo(6,-18);c.fillStyle='#56301a';c.fill()
  }
  return b
 }
 let face,offset=0;
 function horology(c,t,w,h,state){
  face=face||clockFace();
  c.translate(w*.5,h*.5);c.scale(w/370,h/370);
  c.drawImage(face,-185,-185,370,370);
  const pulse=t-state.flash;offset+=(state.id-offset)*(silent()?1:.12);
  for(const [a,d,b] of [[t*.27+offset*2.7,82,13],[-t*.17+offset*3+2.6,52,6]]){
   const x=d*cos(a),y=d*sin(a);
   glow(c,x,y,b*3,b===13?icy:gold,.85);
   circle(c,x,y,b,b===13?'#fff5ce':gold);
   if(b===13)circle(c,x+5,y-3,b*.87,'#0e2736')
  }
  for(const [angle,len,wide] of [[t*.012+offset*.67-1.08,69,6],[t*.144+offset*8+.61,106,4.7],[Math.floor(t*2)*PI/60+offset*turn,134,1.4]]){
   c.save();c.rotate(angle);
   c.beginPath();c.moveTo(0,-len);c.lineTo(wide*1.35,-len*.78);c.lineTo(wide*.64,-len*.73);c.lineTo(wide,26);c.lineTo(-wide,26);c.lineTo(-wide*.64,-len*.73);c.lineTo(-wide*1.35,-len*.78);c.closePath();
   c.fillStyle='#ffe2a0';c.strokeStyle='#321707';c.lineWidth=1.3;c.stroke();c.fill();c.restore()
  }
  circle(c,0,0,11,'#482615');circle(c,0,0,8,'#febf55');glint(c,-2,-2,7);
  if(!silent()&&pulse<1.6){
   for(const [a,d,b] of motes.slice(0,37)){
    const r=(.4+.62*b)*176*ease(pulse/.86);
    glint(c,cos(a*turn)*r,sin(a*turn)*r,3+6*d,gold,clip(1.3-pulse))
   }
  }
 }
 const dial=scene(q('.orrery'),horology,q('.dial'));
 const whispers=[
  ['В этих часах всегда найдётся время для приключения.','Ещё один поворот, и полночь настанет чуть раньше.'],
  ['«Загляни в гостиную Гриффиндора. У камина я всегда чувствую себя дома».','«На первом уроке я бы выбрал волшебную палочку. А ты?»'],
  ['«Переведи стрелки на часах. Иногда и времени хочется пошалить».','«Секрет хорошего зелья? Позволь друзьям помешать его по очереди».']
 ];
 const taps=[0,0,0];
 all('.wall button').forEach(button=>button.addEventListener('click',()=>{
  const i=Number(button.dataset.portrait||0),n=taps[i]++%2;
  q('#whisper').textContent=whispers[i][n];
  dial.id+=i?.28:1;dial.flash=dial.t;
  if(silent())paint(dial);
  dgRoot.dispatchEvent(new Event('magic-chime'))
 }));
 // The two lit edges of each arch meet at its keystone.
 function lightArch(c,t,w,h,index){
  const u=(t-index*.15-.18)/1.58;
  if(u<0||u>1.17)return;
  const d=w<190?5.5:7.5,rx=(w-2*d)*.48,ry=(h-2*d)*.39;
  const tint=[icy,gold,mint,gold][index];
  for(let i=0;i<18;i++){
   const p=u-i*.01;
   if(p<0||p>=1)continue;
   const arc=max(0,(p-.34)/.66)*PI/2;
   const y=d+ry*(1-sin(arc))+max(0,.34-p)*h;
   const alpha=(1-i/18)*ease(p*6)*ease((1-p)*9);
   for(const side of [1,-1]){
    const x=w*.5+side*(rx*cos(arc)+.02*(w-2*d)*(1-sin(arc)));
    if(!i)glint(c,x,y,w*.034,tint,alpha);
    else glow(c,x,y,w*.027,tint,.8*alpha)
   }
  }
 }
 // Four independent miniature effects, aligned to the artwork in each arch.
 all('.portal').forEach((el,k)=>scene(el,(c,t,w,h)=>{
  c.globalCompositeOperation='lighter';
  lightArch(c,t,w,h,k);
  if(k===0){
   for(let j=0;j<3;j++){
    const a=turn*j/3+t*.78;
    glint(c,w*.52+w*.182*cos(a),h*.627-h*.086*sin(a+.45),w*.025,icy,.84)
   }
   for(const [a,d,v] of motes.slice(0,29)){
    let u=frac(v+t*.096);
    glow(c,w*(.25+a*.26+.16*u),h*(.67-.56*u),.8+d*3,icy,sin(u*PI)*.81)
   }
  }else if(k===1){
   for(let j=0;j<29;j++){
    const u=frac(t*.27-j*.007),angle=u*7.7;
    const x=w*(.78-.36*u+.079*sin(angle)),y=h*(.59-.62*u);
    glint(c,x,y,j?.8+w*.01:w*.039,gold,(1-j/29)*sin(u*PI))
   }
   glow(c,w*.804,h*.59,w*.14,gold,.4+.4*sin(3*t))
  }else if(k===2){
   for(const [a,d,v] of motes.slice(0,18)){
    const u=frac(t*(.21+.18*d)+a);
    const x=w*(.513+(v-.5)*.51*sin(PI*u)+.022*sin(t*4+a*9)),y=h*(.731-u*.412);
    const r=(.005+.011*d)*w;
    c.globalAlpha=sin(u*PI)*.71;circle(c,x,y,r,mint,.8);circle(c,x-r*.28,y-r*.4,.26*r,'#f1ffff');
   }
   c.globalAlpha=1;
   for(let j=0;j<50;j++){
    const u=frac(t*.52+j/50);
    glow(c,w*(.51+sin(u*8.6-t*2)*(.032+.108*u)-.08*u),h*(.196-.208*u),w*(.025+.09*u),mint,.08*sin(u*PI))
   }
  }else{
   for(let j=0;j<11;j++){
    const a=j/10;
    glow(c,w*(.22+a*.56),h*(.357+.064*sin(j*2.7)),w*(.045+.02*sin(4*t+j)),gold,.71+.2*sin(t*7+a*39))
   }
   for(const [a,b,d] of motes.slice(0,14)){
    const u=frac(t*.22+b);
    glint(c,w*(.12+a*.76),h*(.47-d*.08-u*.42),1.3+2*d,gold,sin(u*PI))
   }
  }
 }));
 // Four banners, four different shooting stars above the long tables.
 const hall=scene(q('.banquet'),(c,t,w,h,s)=>{
  cover(c,w,h,1942,809,s.pos[0],s.pos[1]);c.globalCompositeOperation='lighter';
  const color=[gold,'#ffb68f',icy,mint][s.id],u=t-s.flash;
  // Foil ribbons unroll over the long tables and turn edge-on as they fall.
  if(u<4)for(const [a,b,z,f] of motes.slice(0,44)){
   const p=(u-b*.85)/(2.3+f*.85);
   if(p<=0||p>=1)continue;
   const phase=turn*z+p*(8+10*f),drift=sin(phase*.56);
   const x=1110+702*a+drift*56,y=40+570*p+19*cos(phase);
   c.save();c.translate(x,y);c.rotate(drift*.82+p*1.9);
   c.globalAlpha=sin(p*PI)*(.6+.38*sin(phase));
   c.strokeStyle=z>.58?'#fff9c1':color;c.lineWidth=.9+4*abs(cos(phase));
   c.beginPath();c.moveTo(-2,-5-f*5);c.quadraticCurveTo(6*drift,0,-1,6+3*f);c.stroke();
   c.restore()
  }
  for(const [x,y] of [[1122,190],[1266,174],[1551,226],[1602,119],[1690,107],[1795,162],[1413,605],[1392,621],[1436,624],[1703,416]]){
   glow(c,x,y,39+9*cos(t*5+x),gold,.4+.14*sin(y+t*7))
  }
  for(const [a,b,d] of motes.slice(0,39)){
   const z=.5+.5*sin(t*(1+d)+b*75);
   glint(c,1365+(a-.5)*385,51+(b-.5)*107,1+4*z,icy,z*.93)
  }
  for(let n=0;n<3;n++){
   const k=t*(.54+n*.25)+n*2.15+.28*sin(t)+turn*ease(u/2.5);
   for(let j=0;j<25;j++){
    const a=k-j*.026;
    const x=1702+cos(a)*(159-n*33),y=417+sin(a)*(48+n*18)-cos(a)*(36-33*n);
    const opacity=(1-j/25)*(.67+.33*sin(a));
    if(!j)glint(c,x,y,12+n*2,color,opacity);
    else glow(c,x,y,6-j*.13,color,.46*opacity)
   }
  }
  const p=u<3?u/3:frac((t-3.1)/7);
  for(let j=0;j<52;j++){
   const a=p-j*.0036;if(a<0)break;
   const x=1070+a*610,y=139-118*sin(a*PI)+a*47;
   if(!j)glint(c,x,y,17,color,sin(p*PI));
   else glow(c,x,y+1.6*sin(j*8)*j/21,2.2+6*(1-j/52),color,(1-j/52)*sin(p*PI))
  }
 });
 hall.flash=0;
 all('[data-occasion]').forEach((btn,i)=>btn.addEventListener('click',()=>{
  if(hall.id===i)return;
  hall.id=i;hall.flash=silent()?-8:hall.t
 }));
 const lamp=q('.town-light');
 const atlas=scene(q('.town'),(c,t,w,h,s)=>{
  c.scale(w/1000,h/1000);
  const a=s.route||[490,400,490,400],since=t-s.flash;
  const [x,y,X,Y]=a,dx=X-x,dy=Y-y,u=silent()?1:ease(since/.92);
  const arc=min(99,Math.hypot(dx,dy)*.26),px=x+u*dx,py=y+u*dy-arc*sin(u*PI);
  s.point=[px,py];
  c.save();c.globalCompositeOperation='lighter';
  glow(c,px,py,90+9*sin(t*2),gold,.73);
  if(since<1.6){
   for(let j=0;j<33;j++){
    const v=max(0,u-j*.015);glow(c,x+dx*v,y+dy*v-arc*sin(v*PI),13-j*.21,gold,.65*(1-j/33)*clip(2-since))
   }
  }
  glint(c,px,py,22+5*sin(t*3));
  for(let i=0;i<4;i++){const f=i*PI/2+t*.62;glow(c,px+cos(f)*40,py+sin(f)*20,7,gold,.8)}
  c.restore();
  const r=31+4*sin(t*2);circle(c,px,py,r,'#ffe898',2.4);
  // Follow the bearing along the engraved rim, leaving the printed needle visible.
  const bearing=Math.atan2((py-688)/.74,px-816);
  c.save();c.translate(816,688);c.scale(1,.74);c.rotate(bearing);
  c.beginPath();c.arc(0,0,78,-.44,.44);c.strokeStyle='#ffde8a';c.lineWidth=3;c.stroke();
  glint(c,78,0,14,gold,.9);c.restore();
  if(since<2.6)circle(c,X,Y,31+80*ease((since-1)/1.4),'rgba(255,232,158,'+clip(2.42-since)*ease(since-1)+')',3)
 });
 all('[data-place]').forEach(btn=>btn.addEventListener('click',()=>{
  const prev=atlas.point||[490,400],target=[parseFloat(lamp.style.left||'49%')*10,parseFloat(lamp.style.top||'40%')*10];
  if(atlas.route?.[2]===target[0]&&atlas.route?.[3]===target[1])return;
  atlas.route=prev.concat(target);atlas.flash=silent()?-8:atlas.t;
  if(silent())atlas.point=target
 }));
 atlas.el.classList.add('atlas-lit');
 // A twisting trail rises from the crease of the open book, with each question.
 const volume=scene(q('.volume'),(c,t,w,h,s)=>{
  c.scale(w/500,h/500);c.globalCompositeOperation='lighter';
  const v=t-s.flash;
  // The quill traces the printed orbit in the open book on each answer.
  if(v<2.6){
   const p=ease(v/2.5);
   glow(c,225,168,45,gold,.78*(1-p));
   c.save();c.translate(315,230);c.rotate(-.63);
   for(let i=0;i<34;i++){
    const a=turn*p-.041*i-1.42;
    if(!i)glint(c,61*cos(a),37*sin(a),14,gold,1-p);
    else glow(c,61*cos(a),37*sin(a),7,gold,(1-p)*(1-i/34))
   }
   c.restore()
  }
  for(let j=0;j<3;j++){
   for(let k=0;k<52;k++){
    const u=frac(t*.22+j/3-k*.0039),angle=u*10+t*.81,amp=28+84*u;
    const x=236+sin(angle)*amp,y=219-u*214-9*cos(t*2+u*2);
    const z=sin(u*PI)*(1-k/52);
    if(k===0)glint(c,x,y,8+4*u,j===0?icy:gold,z);
    else glow(c,x,y,2.8+1.8*z,j===0?icy:gold,z*.46)
   }
  }
  if(v<2) for(const [a,b,d] of motes.slice(0,46)){
   const f=clip(v*.63),x=225+sin(a*9)*(42+128*d)*ease(f*2),y=235-f*(295+b*120)+155*f*f;
   glint(c,x,y,3.8+6*b,gold,clip(1.2-f*1.25))
  }
 });
 volume.flash=0;all('.questions details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open&&!silent()&&volume.show)volume.flash=volume.t}));
 // Thin highlights in the lamplight, rain and expanding puddle ripples.
 scene(q('.door-scene'),(c,t,w,h,s)=>{
  const left=w<680?.06:.49, span=1-left;
  c.globalCompositeOperation='lighter';
  for(const [a,b,z,f] of motes){
   const u=frac(t*(.65+.6*z)+b);
   const x=(left+span*frac(a-u*.082))*w,y=u*h*.91,l=h*(.008+.024*f);
   c.beginPath();c.moveTo(x,y);c.lineTo(x-l*.21,y+l);c.strokeStyle=z>.65?'#ffe9b2':'#cae5fc';c.globalAlpha=(.07+.24*f)*sin(u*PI);c.lineWidth=.55+z*.55;c.stroke()
  }
  for(const [a,b,z] of motes.slice(0,18)){
   const u=frac(t*.62+b);
   c.beginPath();c.ellipse((left+span*a)*w,(.813+.102*z)*h,u*w*.036,u*h*.005,0,0,turn);
   c.strokeStyle='#ffcb85';c.globalAlpha=sin(u*PI)*.26;c.lineWidth=.8;c.stroke()
  }
  cover(c,w,h,1672,941,...s.pos);
  c.globalAlpha=1;
  for(const [x,y] of [[923,345],[1470,324]]){
   glow(c,x,y,145,'#ffb854',.42+.1*sin(t*4+x)+.06*sin(t*10+y))
  }
  const breath=.5+.5*sin(t*1.35);
  glow(c,1294,682,114+38*breath,gold,.38+.4*breath);
  // Reflected flecks break up on the wet stone.
  for(const [a,b,z] of motes.slice(0,34)){
   const y=797+a*95,x=1248+(b-.5)*(100+98*a)+10*cos(t*2+z*28);
   c.save();c.translate(x,y);c.scale(1,.115);
   glow(c,0,0,28+z*52,gold,(.28+.44*breath)*(.55+.45*sin(t*4+b*63)));
   c.restore()
  }
 });
 // Follow the price link to the exact weekday offer. Ordinary navigation preserves choices.
 q('a.from').addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
  q('[name="day"][value="0"]').checked=true;
  const unguided=q('[name="format"][value="1"]');unguided.checked=true;
  unguided.dispatchEvent(new Event('change',{bubbles:true}))
 });
 // CSS details share a single visibility observer. A paused page paints no sweeps.
 const accents=new IntersectionObserver(events=>events.forEach(e=>{
  e.target.classList.toggle('in-light',e.isIntersecting)
 }));
 all('.hero,.theatre,.stub,.guests,footer .end').forEach(el=>accents.observe(el));
 const stub=q('.stub'),seal=stub.querySelector('img');
 let flash;
 function cancelStamp(){flash?.cancel();stub.classList.remove('stamped')}
 function stopStamp(){if(silent())cancelStamp()}
 reduce.addEventListener('change',stopStamp);
 new MutationObserver(stopStamp).observe(root,{attributes:true,attributeFilter:['class']});
 new MutationObserver(()=>{
  if(silent()||!stub.classList.contains('in-light')||!seal.animate)return;
  cancelStamp();
  if(seal.clientWidth)flash=seal.animate([{transform:'scale(1.18) rotate(-8deg)',opacity:.5},{transform:'scale(.94) rotate(2deg)',offset:.52},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.23,1,.32,1)'});
  stub.classList.add('stamped')
 }).observe(q('#sum'),{childList:true});
})();

;
// portrait.js
/* The supplied diptych and one matching alternate exposure share the same 1344 × 756 registration.
   Each portrait has an independent clock, a rigid articulated bust, a smile cel and two eyelids. */
(()=>{
'use strict';
const q=s=>dgRoot.querySelector(s), cards=[...dgRoot.querySelectorAll('.wall button.portrait')];
if(!cards.length)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),root=dgPage;
const {sin,cos,min,max,exp,PI}=Math,clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
const pulse=(t,c,r)=>exp(-(((t-c)/r)**2));
const W=672,H=756,cut=18,height=700;
const stop=()=>reduced.matches||root.classList.contains('still');
const still=()=>stop()||document.hidden;
const stadium=q('#stadium');
const winding=new IntersectionObserver(events=>events.forEach(e=>stadium.classList.toggle('visible-time',e.isIntersecting)),{threshold:.28});
winding.observe(q('.time-route'));
function light(rgb){
 const lamp=document.createElement('canvas');lamp.width=lamp.height=128;
 const g=lamp.getContext('2d'),f=g.createRadialGradient(64,64,0,64,64,64);
 for(const [x,a] of [[0,1],[.12,.77],[.38,.29],[.72,.062],[1,0]])f.addColorStop(x,'rgba('+rgb+','+a+')');
 g.fillStyle=f;g.fillRect(0,0,128,128);return lamp
}
const gold=light('255,151,35');
function glow(g,x,y,r,a,lamp=gold){
 if(a<.006)return;
 g.globalAlpha=clamp(a);g.drawImage(lamp,x-r,y-r,r*2,r*2);g.globalAlpha=1
}
function gleam(g,x,y,r,a,color,lamp){
 if(a<.025)return;
 glow(g,x,y,r*1.65,a*.77,lamp);
 g.save();g.translate(x,y);g.rotate(-.29);g.globalAlpha=clamp(a);g.fillStyle=color;
 g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-.05*r,0,-r*1.26);
 g.quadraticCurveTo(.04*r,0,r,0);g.quadraticCurveTo(0,.05*r,0,r*1.26);
 g.quadraticCurveTo(-.04*r,0,-r,0);g.fill();g.restore()
}
function candle(g,x,y,t,r){
 g.save();g.translate(x,y);g.scale(r,r);
 const heat=.79+.08*sin(t*7)+.09*sin(t*13)+.03*cos(t*22);
 const breeze=3*sin(t*5)+1.4*cos(t*13);
 glow(g,breeze,-12,105,.34*heat);glow(g,0,-13,36,.57*heat);
 g.fillStyle='#ffae49';g.globalAlpha=heat;
 g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-11,-9,breeze-1,-21,breeze,-37*heat);
 g.bezierCurveTo(breeze+2,-25,10,-10,0,0);g.fill();
 g.fillStyle='#fff9cc';g.beginPath();g.ellipse(.2,-9,3.8,9,.08,0,7);g.fill();g.restore()
}

function layer(w=W,h=H){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv.getContext('2d')
}
const poses=[
 {
  pivot:[336,515],eyes:[[282,304,31,13],[391,304,31,13]],eyeLine:309,
  mask:'M119 20H551V290Q539 331 465 375L444 445L392 480L335 510L280 480L226 450L217 385Q142 367 123 295Z',
  smile:'M227 346 Q277 366 308 356 Q333 385 370 357 Q401 370 443 345 L434 416 Q350 494 252 437Z',
  spark:[301,346],secondary:[434,300],period:7.65,delay:.22
 },
 {
  pivot:[338,491],eyes:[[283,266,29,11],[383,266,30,11]],eyeLine:271,
  mask:'M156 15H560L549 286L522 433Q459 491 452 521L383 580L394 612L404 738H302L300 594L203 511L148 409L135 230Z',
  smile:'M218 325 Q269 310 294 338 Q330 363 354 335 Q383 318 438 329 L431 415 Q333 489 235 418Z',
  spark:[255,313],secondary:[433,282],period:8.97,delay:1.55
 }
];
// Keep the outer contour in deep shadow and feather the collar seam once, outside the paint loop.
function mask(path,blur){
 const g=layer();g.filter='blur('+blur+'px)';g.fillStyle='white';g.fill(new Path2D(path));return g.canvas
}
function masked(img,matte){
 const g=layer();g.drawImage(img,0,0);g.globalCompositeOperation='destination-in';g.drawImage(matte,0,0);return g.canvas
}
function prepare(s,alt){
 const {photo,i,p}=s;
 const background=layer(),expression=layer();
 background.drawImage(photo,i*W,0,W,H,0,0,W,H);
 // Only the two expression patches cross the network. Restore their original registration.
 expression.drawImage(alt,i*288,0,288,272,i?184:196,i?204:226,288,272);
 s.bg=background.canvas;s.face=masked(s.bg,mask(p.mask,13));
 s.beam=masked(expression.canvas,mask(p.smile,9));
 const lids=layer();lids.fillStyle='#fff';lids.filter='blur(3px)';
 for(const [x,y,w,h] of p.eyes){
  lids.beginPath();lids.ellipse(x,y+1,w+5,h+7,0,0,PI*2);lids.fill()
 }
 s.lids=masked(expression.canvas,lids.canvas);
 s.ready=true;sync()
}
// The shutter follows the curved upper lash. During the blink the rims of the glasses remain still.
function blink(g,s,phase){
 if(phase<.004)return;
 g.save();g.beginPath();
 for(const [x,y,w,h] of s.p.eyes){
  const u=w+13,edge=y-h-7+phase*(2*h+17);
  g.moveTo(x-u,y-h-15);g.lineTo(x+u,y-h-15);g.lineTo(x+u,edge-4);
  g.quadraticCurveTo(x,edge+4,x-u,edge-4);g.closePath()
 }
 g.clip();g.globalAlpha=clamp(phase*3.1);g.drawImage(s.lids,0,0);g.restore()
}
const beam=(t,n)=>ease(t/(n?.78:.51))*(1-ease((t-(n?2.45:2.08))/(n?1:.76)));
function draw(s,dt){
 const {g,i,p}=s,t=s.t+=dt;
 const u=(t+p.period-p.delay)%p.period, response=t-s.action;
 const smile=max(beam(u,i),beam(response,i));
 if(t>=s.next){s.blink=t;s.next=t+2.85+.45*i+1.7*(.5+.5*sin(12*t+i))}
 const phase=(t-s.blink)/(i?.298:.238);
 const shutter=ease(phase*2.7)*(1-ease((phase-.48)/.52));
 // The professor bows after a pause. The younger sitter tips his head with his grin.
 const nod=max(pulse(u,1.08,.32),pulse(response,.82,.29));
 const tilt=(i?-1:1)*(.012*sin(t*1.54+i)+smile*(i?.014:.022)+.007*s.look);
 const dip=(i?7:3.3)*nod-smile*1.6+1.42*sin(t*2.4+.9*i);
 s.look+=(s.follow-s.look)*(1-exp(-8*dt));
 g.drawImage(s.bg,0,0);
 g.save();g.translate(p.pivot[0]+s.look*2,p.pivot[1]+dip);
 g.rotate(tilt);g.translate(-p.pivot[0],-p.pivot[1]);
 g.drawImage(s.face,0,0);
 if(smile>.003){g.globalAlpha=smile;g.drawImage(s.beam,0,0);g.globalAlpha=1}
 blink(g,s,shutter);
 g.globalCompositeOperation='lighter';
 const shine=max(pulse(u,1.46,.195),pulse(response,.45,.16));
 gleam(g,...p.spark,12,.76*shine,'#fffae2',gold);
 gleam(g,...p.secondary,9,.43*shine,'#fff2bb',gold);
 g.restore();
 g.save();g.globalCompositeOperation='lighter';
 if(!i){
  for(const [x,y,v] of [[35,308,1.23],[95,322,.91],[146,371,.84],[596,402,1.15]])candle(g,x,y,t+x,v);
  glow(g,153,372,205,.048+.02*sin(6*t));
 }else{
  candle(g,557,329,t,.96);candle(g,607,344,t+.85,.97);candle(g,111,493,t+1.7,.93);
  glow(g,117,166,102,.14+.048*sin(t*2.85));
  gleam(g,382,605,15,.63*pulse((t+1.3)%6.3,1.98,.32),'#fff',gold)
 }
 g.restore()
}

let id=0,last=0;
const panels=cards.map((card,i)=>{
 const box=card.querySelector('.painting'),photo=box.querySelector('img'),canvas=document.createElement('canvas');
 canvas.setAttribute('aria-hidden','true');box.append(canvas);
 const s={card,box,photo,canvas,i,p:poses[i],g:canvas.getContext('2d'),t:0,look:0,follow:0,
          next:i?2.54:.98,action:-19,blink:-18,visible:false,ready:false};
 function greet(){
  if(still()||s.t-s.action<.43)return;
  s.action=s.t;s.next=s.t+(i?.81:.59)
 }
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')greet()});
 card.addEventListener('pointermove',ev=>{
  if(ev.pointerType!=='mouse')return;
  const rect=box.getBoundingClientRect();s.follow=clamp((ev.clientX-rect.left)/rect.width)*2-1
 });
 card.addEventListener('pointerleave',()=>s.follow=0);
 card.addEventListener('focus',greet);card.addEventListener('click',greet);
 return s
});
function frame(now){
 id=0;
 if(still()||!panels.some(s=>s.visible&&s.ready))return;
 id=requestAnimationFrame(frame);
 if(now-last<30)return;
 const dt=last?min(.074,(now-last)/1000):0;last=now;
 for(const s of panels)if(s.visible&&s.ready)draw(s,dt)
}
function sync(){
 cancelAnimationFrame(id);id=0;last=0;
 if(stop()){for(const s of panels)s.g.clearRect(0,0,W,H)}
 else if(!document.hidden&&panels.some(s=>s.visible&&s.ready))id=requestAnimationFrame(frame)
}
const visibility=new IntersectionObserver(entries=>{
 for(const e of entries)panels.find(s=>s.box===e.target).visible=e.isIntersecting;
 sync()
});
const size=new ResizeObserver(entries=>{
 for(const e of entries){
  const s=panels.find(p=>p.box===e.target),px=max(1,min(W,Math.ceil(e.contentRect.width*min(devicePixelRatio||1,2))));
  s.canvas.width=px;s.canvas.height=Math.round(px*height/W);
  s.g.setTransform(px/W,0,0,s.canvas.height/height,0,-cut*s.canvas.height/height)
 }
 sync()
});
const sheet=new Image(),exposure='data:image/webp;base64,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';
function prime(){
 if(!sheet.getAttribute('src')){
  sheet.fetchPriority='low';
  sheet.src=exposure.startsWith('data:')?exposure:exposure+'?faces=2'
 }
}
if(!stop())prime();
let loading=false;
function warm(){
 if(loading||stop())return;
 loading=true;
 prime();
 for(const s of panels){
  s.photo.loading='eager';
  Promise.all([s.photo.decode(),sheet.decode()]).then(()=>{
    if(sheet.naturalWidth===576&&sheet.naturalHeight===272&&s.photo.naturalWidth===W*2)prepare(s,sheet);
  }).catch(()=>{loading=false})
 }
}
const near=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))warm()},{rootMargin:'900px 0px'});
for(const p of panels){visibility.observe(p.box);size.observe(p.box)}
near.observe(q('.wall'));
function preference(){if(!stop()&&panels.some(s=>s.visible))warm();sync()}
new MutationObserver(preference).observe(root,{attributes:true,attributeFilter:['class']});
reduced.addEventListener('change',preference);document.addEventListener('visibilitychange',sync)
})();

  if (location.hash) requestAnimationFrame(() => dgAnchor(true));
  dgHost.dataset.dgReady = "true";
})();
