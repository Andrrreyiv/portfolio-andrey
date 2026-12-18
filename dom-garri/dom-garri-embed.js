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
  dgStyle.textContent = ".dg-page{all:initial;display:block;direction:ltr}\n\r\n\r\n\r\n*{box-sizing:border-box}\r\n.dg-page{--night:#040e19;--gold:#edc580;--warm:#ffe0a6;--paper:#fff6e3;--edge:clamp(22px,5.4vw,112px);--ease:cubic-bezier(.22,1,.36,1);color-scheme:dark;scroll-behavior:smooth}\r\n.dg-document{margin:0;background:#040e19;background:var(--night);color:var(--paper);font:500 16px/1.5 DomGarriManrope,sans-serif}\r\n.dg-page:has(dialog[open]){overflow:hidden}\r\n.dg-document,button,a{-webkit-tap-highlight-color:transparent}\r\nbutton,a{color:inherit;font:inherit;cursor:pointer;touch-action:manipulation}\r\nbutton{border:0;background:none;padding:0}\r\na{text-decoration:none}\r\nbutton:focus-visible,a:focus-visible{outline:2px solid #ffc756;outline-offset:6px}\r\nbutton:active,a:active{filter:brightness(.88)}\r\np,h1,h2{margin:0}\r\nimg{display:block;max-width:100%;height:auto}\r\n.defs{position:absolute;width:0;height:0}\r\n.icon{width:24px;height:24px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}\r\n.skip,.noscript{position:fixed;top:14px;left:15px;z-index:20;background:#18364c;padding:12px}\r\n.skip:not(:focus){transform:translateY(-165%)}\r\n.hero{height:100vh;height:100svh;min-height:640px;position:relative;overflow:hidden;isolation:isolate;background:#021120}\r\n.landscape,.shade,#sky{position:absolute;inset:0;pointer-events:none;overflow:hidden}\r\n.landscape{z-index:-3}\r\n#sky{z-index:-1;width:100%;height:100%}\r\n#castle{position:absolute;max-width:none;top:8%;width:100%;height:94%;object-fit:cover;object-position:68% 0;mask-image:linear-gradient(180deg,transparent,#000 6%)}\r\n.shade{background:linear-gradient(180deg,rgba(0,8,18,.74),rgba(2,13,25,.25) 13%,transparent 27%,transparent 73%,rgba(1,10,19,.3) 87%,var(--night) 100%),linear-gradient(90deg,rgba(0,9,20,.43) 0%,rgba(1,12,25,.31) 35%,transparent 63%)}\r\n.mast,.bar,.tools,.brand,.mast nav,.switches,.address,#sound,.wave,.outline,.gold,.motif,.end,.more,.end a{display:flex;align-items:center}\r\n.mast,.bar{position:absolute;left:var(--edge);right:var(--edge);justify-content:space-between;z-index:3}\r\n.mast{top:0;height:clamp(86px,11.8svh,124px)}\r\n.brand{gap:12px;font:700 clamp(20px,1.53vw,26px)/.93 DomGarriManor,serif;text-transform:uppercase;letter-spacing:.045em}\r\n.brand img{width:clamp(42px,3.55vw,65px)}\r\n.mast nav,.down{position:absolute;left:50%;transform:translateX(-50%)}\r\n.mast nav{gap:clamp(14px,1.9vw,38px);font-size:clamp(14px,1.05vw,18px)}\r\n.mast nav .icon{width:10px;height:15px;color:var(--gold)}\r\n.mast nav button,.mast nav a,.bar button{padding-block:12px;transition:color .25s}\r\n.mast nav :is(a,button):hover,.bar button:hover,.end a:hover{color:var(--gold)}\r\n.outline,.gold,.cardlink{\r\n --cut:polygon(0 10px,10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px));\r\n position:relative;isolation:isolate;justify-content:center;gap:12px;clip-path:var(--cut);font-weight:700;transition:transform .35s var(--ease),filter .3s\r\n}\r\n.outline{padding:14px clamp(21px,1.9vw,32px);font-size:clamp(14px,1.06vw,18px);color:var(--warm);background:var(--gold)}\r\n.outline:before{content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--cut);background:#071827;transition:background .3s}\r\n.outline:hover:before{background:#193446}\r\n.outline .icon{width:21px;transform:rotate(-16deg)}\r\n.hamburger{display:none}\r\n.cover{position:absolute;left:5.25%;width:42%;max-width:850px;top:49.9%;transform:translateY(-50%);display:flex;align-items:center;flex-direction:column;text-align:center}\r\n.cover h1{width:min(100%,78svh);position:relative;filter:drop-shadow(0 8px 17px #0007)}\r\n.cover h1 img{width:100%}\r\n.cover p{font:500 clamp(22px,1.93vw,35px)/1.3 DomGarriManor,serif;letter-spacing:.005em;color:#fff4df;margin:clamp(10px,1.7svh,24px) auto clamp(23px,3.9svh,52px);text-shadow:0 2px 6px #000,0 1px 15px #03101a}\r\n.gold,.cardlink{width:max-content;padding:clamp(17px,2.1svh,26px) clamp(30px,2.75vw,57px);font-size:clamp(15px,1.16vw,20px);color:#281801;gap:21px;line-height:1.5;background:linear-gradient(113deg,#ba8645,#f7d99b 21%,#ffe4a8 47%,#dba857 88%,#f6d590)}\r\n.gold:before,.gold:after,.cardlink:before,.cardlink:after{content:\"\";position:absolute;inset:4px;clip-path:var(--cut);background:#805222b0;z-index:-1}\r\n.gold:after,.cardlink:after{inset:5px;background:inherit}\r\n.gold .icon,.cardlink .icon{width:28px;transition:transform .45s var(--ease)}\r\n.gold:hover,.cardlink:hover{transform:translateY(-3px);filter:brightness(1.09)}\r\n.gold:hover .icon,.cardlink:hover .icon,.program:hover .more .icon{transform:translateX(6px)}\r\n.outline:focus-visible,.gold:focus-visible,.cardlink:focus-visible{outline:3px solid #fff;outline-offset:-7px}\r\n#letter{position:absolute;left:68%;top:78%;width:clamp(126px,12.1vw,232px);aspect-ratio:1.65;transform:translate(-50%,-50%);perspective:700px}\r\n.envelope{display:block;position:relative;animation:hovering 6s ease-in-out infinite;filter:drop-shadow(0 8px 12px #0009)}\r\n.envelope img{transition:transform .5s var(--ease),filter .5s}\r\n#letter:hover img,#letter:focus-visible img{transform:scale(1.13) rotate(5deg);filter:brightness(1.1)}\r\n.envelope i{position:absolute;top:55%;left:51%;width:5%;height:8%;border-radius:50%;animation:pulse 3s ease-in-out infinite;background:#fff2cd;box-shadow:0 0 17px 7px #ffc644}\r\n@keyframes pulse{0%,32%,100%{opacity:0}15%{opacity:.9}}\r\n@keyframes hovering{0%,100%{transform:translateY(4px) rotate(-8deg) rotateY(8deg)}50%{transform:translateY(-9px) rotate(-4deg) rotateY(-7deg)}}\r\n.script{position:absolute;top:63%;left:108%;white-space:nowrap;font:400 clamp(22px,1.7vw,34px)/1.2 DomGarriInk,cursive;color:#ffe9bb;text-shadow:0 2px 6px black;transform:rotate(-7deg)}\r\n.script svg{position:absolute;top:88%;left:-22%;width:36%}\r\n.bar{bottom:clamp(19px,3.5svh,43px);font-size:clamp(13px,1vw,16px);font-weight:600;color:#f4ead7}\r\n.address,#sound{gap:10px}\r\n.address .icon{color:var(--gold);width:20px}\r\n.metro{display:none}\r\n.down{width:54px;height:54px;color:var(--gold)}\r\n.down svg{animation:drift 3s ease-in-out infinite}\r\n@keyframes drift{50%{transform:translateY(6px)}}\r\n.switches{gap:20px}\r\n.wave{height:24px;gap:3px}\r\n.wave i{background:var(--gold);width:2px;height:6px;border-radius:4px}\r\n.wave i:nth-child(even){height:13px;animation-delay:-.5s!important}\r\n.wave i:nth-child(3){height:21px;animation-delay:-.25s!important}\r\n.wave i:nth-child(5){height:17px;animation-delay:-.8s!important}\r\n#sound[aria-pressed=true] i{animation:play 1.15s ease-in-out infinite alternate}\r\n@keyframes play{from{transform:scaleY(.35)}to{transform:scaleY(1.2)}}\r\n#motion{position:relative;display:grid;place-items:center;min-height:44px;width:44px;border-radius:50%;border:1px solid #e6ca9266;color:var(--gold)}\r\n#motion span{width:9px;height:13px;border-inline:3px solid currentColor}\r\n#motion[aria-pressed=true] span{border:7px solid transparent;border-left:10px solid;width:0;height:0;transform:translateX(5px)}\r\n\r\n\r\n.landscape picture,.cover h1 picture{display:contents}\r\n.cover h1 .glint{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\r\n\n.programs{position:relative;padding:clamp(55px,6.8vw,130px) var(--edge) 0;outline:none}\r\n.motif{justify-content:center;gap:12px;color:var(--gold);margin-bottom:20px}\r\n.motif b{width:clamp(56px,8vw,140px);height:1px;background:linear-gradient(90deg,transparent,#b8965a)}\r\n.motif b:last-child{transform:rotate(180deg)}\r\n.motif svg:nth-of-type(odd){width:8px}\r\nh2{font:500 clamp(43px,5.1vw,99px)/1.04 DomGarriManor,serif;text-align:center;letter-spacing:-.025em;text-wrap:balance}\r\n.collection{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,2.1vw,44px);max-width:1750px;margin:clamp(44px,5vw,97px) auto 0}\r\n.program{align-self:start;display:flex;flex-direction:column;align-items:center;position:relative;transition:transform .65s var(--ease);width:100%;isolation:isolate}\r\n.door-0{--place:0 0}.door-1{--place:100% 0}.door-2{--place:0 100%}.door-3{--place:100% 100%}\r\n.portal{display:block;width:100%;aspect-ratio:1/1.26;position:relative;border-radius:48% 48% 4px 4px/39% 39% 4px 4px;overflow:hidden;background:#102537}\r\n.picture,.arch,.portal:after{position:absolute;inset:0}\r\n.picture{background-image:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/stories.webp\");background-size:202% 202%;background-position:var(--place);aspect-ratio:1;height:100%;left:50%;transform:translateX(-50%);transition:transform 1.15s var(--ease),filter .65s}\r\n.portal:after{content:\"\";background:linear-gradient(transparent 53%,rgba(4,14,25,.35) 70%,var(--night) 100%)}\r\n.arch{z-index:1;inset:7px;border-radius:inherit;border:1px solid #ffdc97b0;mask-image:linear-gradient(black 42%,transparent 93%)}\r\n.portal:before{content:\"\";inset:0;position:absolute;border-radius:inherit;border:1px solid #d6ae6e;mask-image:linear-gradient(black 42%,transparent 93%);z-index:1}\r\n.crest{position:absolute;z-index:2;bottom:8%;display:grid;place-items:center;left:50%;width:44px;height:44px;color:#ffe1a3;background:#06131ff2;transform:translateX(-50%) rotate(45deg);border:1px solid #d0a25d}\r\n.crest svg{transform:rotate(-45deg);stroke-width:1.35}\r\n.caption{display:flex;align-items:center;position:relative;flex-direction:column;gap:8px;line-height:1.3;font-size:clamp(14px,1.05vw,19px);color:#bfced7}\r\n.caption strong{font:600 clamp(26px,2.46vw,51px)/1.15 DomGarriManor,serif;letter-spacing:-.025em;color:var(--paper)}\r\n.more{gap:16px;margin-top:12px;color:var(--gold);font-size:clamp(15px,1.15vw,20px)}\r\n.more svg{transition:transform .5s var(--ease)}\r\n@media(hover:hover){\r\n .program:hover{transform:translateY(-8px)}\r\n .program:hover .picture{transform:translateX(-50%) scale(1.075);filter:brightness(1.16)}\r\n}\r\n.end{justify-content:space-between;gap:15px;max-width:1750px;border-top:1px solid #dbcc9a36;padding:23px 0 32px;margin:clamp(60px,6vw,112px) auto 0;color:#acbdc8;font-size:13px}\r\n.end a{min-height:44px;gap:10px}\r\n.end .icon{width:16px;transform:rotate(-45deg)}\r\n.end a:last-child .icon{transform:rotate(-90deg)}\r\ndialog{background:transparent;padding:0;max-width:none;max-height:none;overflow:visible;width:min(528px,93vw);border:none;color:var(--paper);margin:auto}\r\ndialog::backdrop{background:#000911cb;backdrop-filter:blur(7px)}\r\n.sheet{position:relative;max-height:90svh;overflow:auto;overscroll-behavior:contain;background:#0b1c2a;border:1px solid #dbb977bb;outline:1px solid #ddbd784a;outline-offset:-7px;scrollbar-width:thin}\r\n#body{padding:61px clamp(27px,4vw,47px) 46px;line-height:1.65;text-align:center;text-wrap:pretty}\r\n#body h2{font-size:clamp(35px,4.2vw,51px);font-weight:600;margin-bottom:19px}\r\n#body p+p{margin-top:14px}\r\n#body h2+strong{display:block;color:var(--gold);margin:-7px auto 18px;font-size:16px}\r\n#body .art{position:relative;overflow:hidden;margin:-61px clamp(-47px,-4vw,-27px) 4px;height:clamp(135px,26svh,240px);mask-image:linear-gradient(#000 60%,transparent)}\r\n#body .art .picture{height:auto;width:100%;top:47%;transform:translate(-50%,-50%)}\r\n#body .out{display:block;font-size:13px;color:#bccee1;margin:20px 0 0}\r\n.cardlink{margin:28px auto 0;display:flex;padding:17px 30px;font-size:15px;max-width:100%;gap:13px}\r\n.close{z-index:2;display:grid;place-items:center;width:44px;height:44px;position:absolute;top:14px;right:14px;border:1px solid #d4b37a88;border-radius:50%;background:#02101edb;color:#ffdfa8}\r\n.close:hover{background:#244159}\r\n#body .sheet-mark{width:54px;margin:-20px auto 18px}\r\n#body .options{display:grid;margin-top:26px;gap:2px}\r\n#body .options>*{display:flex;align-items:center;text-align:left;justify-content:space-between;gap:14px;min-height:50px;border-bottom:1px solid #ffebb22e;font-weight:600;padding:12px 0}\r\n#body .options .icon{color:var(--gold)}\r\n#body .options>*:hover{color:var(--gold)}\r\n#body .options small{font-weight:500;display:block;font-size:13px}\r\n#dialog[data-page=\"letter\"] .sheet{background:radial-gradient(ellipse at center,#fff6db,#efddbb 76%,#cea162);color:#301c0e;border:2px solid #95662d;outline:3px double #95662d;outline-offset:-12px}\r\n#dialog[data-page=\"letter\"] .close{background:transparent;color:inherit;border:0}\r\n#dialog[data-page=\"letter\"] .sheet-mark{filter:brightness(.38)}\r\n#dialog[data-page=\"letter\"] h2{font:400 clamp(35px,3.8vw,50px)/1 DomGarriInk,cursive;color:#732617}\r\n#dialog[data-page=\"letter\"] p{font:600 clamp(20px,1.8vw,24px)/1.21 DomGarriManor,serif}\r\n#dialog[data-page=\"letter\"] .cardlink{color:#fff3ce;background:#6c201b}\r\n#dialog[data-page=\"letter\"] .cardlink:before{background:#d19554}\r\n#dialog[data-page=\"letter\"] .cardlink:after{background:#6c201b}\r\n#status:not(:empty){position:fixed;bottom:7%;left:50%;transform:translateX(-50%);color:var(--warm);background:#071c2a;padding:14px 18px;z-index:10}\r\n@media(min-aspect-ratio:19/10) and (min-width:1100px){\r\n #castle{width:auto;left:auto;right:0;height:96%;top:6%;mask-image:linear-gradient(90deg,transparent,#000 22%),linear-gradient(180deg,transparent,#000 7%);mask-composite:intersect}\r\n .cover{left:8%}.cover p{font-size:min(3.55svh,33px)}\r\n}\r\n@media(max-width:1020px){\r\n .mast nav{gap:12px}.mast nav .icon{width:6px}\r\n .cover{left:3%;width:47%}.collection{grid-template-columns:repeat(2,minmax(0,1fr));gap:46px 32px;max-width:775px}\r\n .caption strong{font-size:34px}.mast{height:88px}.outline{padding:12px 17px}\r\n .programs{padding-top:48px}#letter{top:78%;left:68%}\r\n .script{top:110%;left:21%}.script svg{top:-58%;left:-24%}\r\n}\r\n@media(max-width:880px){\r\n .mast nav{display:none}.hamburger{display:grid;place-items:center;min-height:44px;width:44px;margin-right:-7px}.tools{gap:18px}\r\n #castle{height:89%;width:100%;top:9%;object-position:58% top}\r\n .shade{background:linear-gradient(0deg,#040e19,transparent 28%),linear-gradient(90deg,#010c1999,transparent 70%)}\r\n .bar{bottom:22px}.street{display:none}.metro{display:inline}\r\n}\r\n@media(max-width:680px),(max-aspect-ratio:4/5){\r\n .hero{min-height:675px}\r\n .mast{height:75px}.brand{gap:7px;font-size:17px}.brand img{width:37px}.tools{gap:10px}\r\n .outline{gap:8px;font-size:13px;padding:12px 16px}.outline .icon{width:18px;height:19px}\r\n #castle{inset:6.5% 0 auto;width:100%;height:55%;object-position:89% 0;mask-image:linear-gradient(transparent,#000 11%,#000 67%,transparent 100%)}\r\n .shade{background:linear-gradient(0deg,#040e19 0%,#051626 28%,transparent 55%,transparent 78%,#010b17bb)}\r\n .cover{width:100%;max-width:none;left:0;top:auto;bottom:12%;transform:none}\r\n .cover h1{width:min(82vw,41svh)}\r\n .cover p{font-size:clamp(20px,2.85svh,29px);line-height:1.3;margin:1.5svh auto 2.5svh}\r\n .cover .gold{padding:16px 27px;gap:17px;font-size:15px}\r\n #letter{left:21%;top:33%;width:clamp(88px,24vw,140px)}\r\n .script{font-size:clamp(18px,4vw,23px);left:9%;top:108%}\r\n .script svg{display:none}\r\n .bar{font-size:12px;bottom:15px}.switches{gap:9px}.word{display:none}.address{gap:6px}.address .icon{width:16px}\r\n .wave{gap:2px}#sound{min-width:44px;justify-content:center}\r\n .down{width:36px;height:40px}\r\n .collection{gap:33px 16px}.caption{font-size:14px;gap:4px}.caption strong{font-size:clamp(22px,4.8vw,31px)}\r\n .crest{width:32px;height:32px;bottom:12%}.crest .icon{width:19px}\r\n .more{font-size:14px;gap:9px;margin-top:6px}.more .icon{width:18px}\r\n .programs{padding-inline:4.7vw;padding-top:34px}.motif{margin-bottom:13px}.collection{margin-top:32px}\r\n .end{font-size:12px;text-align:left;padding-block:12px;margin-top:48px}.end a:first-child{max-width:180px}.end a:last-child{white-space:nowrap}\r\n .end .icon{flex-shrink:0}\r\n}\r\n@media(max-width:535px){\r\n .programs h2{font-size:clamp(36px,10.4vw,52px);max-width:9em;margin:auto}\r\n .caption>span:nth-child(2){font-size:13px;max-width:13ch;min-height:2.6em;text-wrap:balance}\r\n .portal{aspect-ratio:1/1.4}.picture{background-size:202% 202%}.arch{inset:5px}\r\n #body{font-size:15px}.cardlink{font-size:14px;padding:15px 20px}\r\n}\r\n@media(max-width:375px){\r\n .dg-page{--edge:15px}.brand{font-size:15px}.brand img{width:31px}.outline{font-size:12px;padding:12px}\r\n .mast{height:64px}.switches{gap:0}.address{font-size:11px}.cover h1{width:min(81vw,270px)}\r\n .caption strong{font-size:clamp(19px,5.7vw,22px)}.more{font-size:13px}.collection{gap:32px 10px}\r\n .cover p{font-size:19px;margin:12px 0 18px}.hero{min-height:630px}\r\n}\r\n@media(max-height:650px) and (min-width:681px){.hero{min-height:545px}.cover h1{width:min(100%,395px)}.mast{height:76px}.bar{bottom:12px}.cover p{margin:9px 0 17px}.gold{padding:15px 32px}}\r\n@media(prefers-reduced-motion:reduce){.dg-page{scroll-behavior:auto}*,*::before,*::after{transition:none!important}}\r\n.dg-page.still{scroll-behavior:auto}\r\n.still *,.still *::before,.still *::after{animation-play-state:paused!important;transition:none!important}\r\n.still .glint,.still .envelope i{display:none}\r\n\n#home,#halls,#visit,#answers,#where{outline:none}\r\nh2,#heading{color:#fff3dc}\r\n.end{color:#d2dde6}\r\n.gold:focus-visible,.cardlink:focus-visible,#dialog[data-page=letter] .close:focus-visible{outline-color:#341f0c}\r\n#dialog[data-page=letter] .cardlink:focus-visible{outline-color:#fff}\r\n.mast nav{white-space:nowrap;gap:clamp(12px,1.35vw,29px)}\r\n.chapter,.programs,footer{background-color:var(--night)}\r\n.chapter{position:relative;isolation:isolate;overflow:hidden}\r\n.chapter h2{font-weight:550}\r\n.halls{margin-top:clamp(100px,10.5vw,214px);text-align:center}\r\n.house-tabs,.controls,.hall-links,.hall-links a,.types,.dates,.times,.step,.step>div,.stub,.foot-top,.foot-top div a,.preferences label span,.controls button,#visit-cta{display:flex;align-items:center}\r\n.house-tabs{gap:clamp(20px,4vw,82px);justify-content:center;margin:32px auto}\r\n.house-tabs button{font:600 clamp(21px,1.8vw,33px)/1.15 DomGarriManor,serif;position:relative;color:#c7cbd0;padding:13px 0;transition:color .25s}\r\n.house-tabs i{display:inline-block;width:10px;height:10px;background:var(--flag);transform:rotate(45deg);margin-right:15px;outline:1px solid #e6c27a70;outline-offset:3px}\r\n.house-tabs [data-hall=\"0\"]{--flag:#cb393c}\r\n.house-tabs [data-hall=\"1\"]{--flag:#26a786}\r\n.house-tabs [data-hall=\"2\"]{--flag:#478adf}\r\n.house-tabs [data-hall=\"3\"]{--flag:#fdbe3b}\r\n.house-tabs button:is([aria-pressed=true],:hover){color:var(--warm)}\r\n.house-tabs [aria-pressed=true] i{outline-color:var(--gold)}\r\n.house-tabs [aria-pressed=true]:after{content:\"\";position:absolute;inset:auto 0 0;height:1px;background:var(--gold)}\r\n.theatre{position:relative;height:clamp(480px,48vw,79svh);max-height:900px;isolation:isolate;overflow:hidden;touch-action:pan-y pinch-zoom}\r\n.rooms,.room,.lit,.embers,.theatre:after,.door-scene,.door-scene:after{position:absolute;inset:0;pointer-events:none}\r\n.rooms{z-index:-3}\r\n.room{overflow:hidden;opacity:0}\r\n.room.active,.theatre[data-room=\"0\"] .room0{opacity:1}\r\n.room i{position:absolute;top:50%;left:50%;width:100%;height:auto;min-width:854px;aspect-ratio:16/9;transform:translate(-50%,-50%);background:#081420}\r\n.room1 i{background-position:100% 0}\r\n.room2 i{background-position:0 100%}\r\n.room3 i{background-position:100% 100%}\r\n.theatre:after{content:\"\";z-index:-1;background:linear-gradient(180deg,var(--night) 0,transparent 16%,transparent 42%,#04101b99 74%,var(--night) 100%),linear-gradient(60deg,#040e19b8 0%,transparent 48%)}\r\n.lit{background:radial-gradient(ellipse at 18% 55%,#fc8c352e,transparent 28%);mix-blend-mode:screen;animation:flicker 2.4s ease-in-out infinite alternate}\r\n[data-room=\"1\"] .lit{background:radial-gradient(ellipse at 64% 38%,#46ffcb47,transparent 42%)}\r\n[data-room=\"2\"] .lit{background:radial-gradient(ellipse at 65% 40%,#ffc5685c,transparent 17%)}\r\n[data-room=\"3\"] .lit{background:radial-gradient(ellipse at 29% 42%,#fff5b447,transparent 29%)}\r\n@keyframes flicker{0%,32%,80%{opacity:.42}22%,60%,100%{opacity:.92}}\r\n.embers{overflow:hidden}\r\n.embers i{position:absolute;left:var(--x);bottom:0;background:#ffdd85;width:var(--size);height:var(--size);border-radius:50%;box-shadow:0 0 8px 2px #ffc14c8c;animation:rise var(--time) var(--delay) linear infinite;opacity:0}\r\n@keyframes rise{0%{transform:translate(0,0)}10%,40%{opacity:.8}30%,70%{opacity:.31}50%{transform:translate(var(--drift),-23vh)}100%{transform:translate(10px,-52vh);opacity:0}}\r\n.scene-text{position:absolute;left:calc(var(--edge)*1.32);bottom:10%;max-width:510px;text-align:left;text-shadow:0 1px 15px #03101a}\r\n.scene-text h3{margin:0 0 16px;font:600 clamp(59px,6.6vw,120px)/.95 DomGarriManor,serif}\r\n.scene-text p,.directions p{font-size:clamp(16px,1.23vw,22px);max-width:26em;line-height:1.55;text-wrap:pretty}\r\n.controls{position:absolute;bottom:10%;right:calc(var(--edge)*1.32);gap:22px}\r\n.controls button{justify-content:center;border:1px solid var(--gold);color:var(--warm);width:56px;height:56px;border-radius:50%;background:#08142091;transition:background .3s}\r\n.controls button:hover{background:#885425}\r\n#prev svg{transform:rotate(180deg)}\r\n#counter{font:600 22px/1 DomGarriManor,serif}\r\n.hall-links{justify-content:space-between;margin:0 calc(var(--edge)*1.32);font-size:13px;gap:12px;color:#b1c2ce}\r\n.hall-links a{gap:10px;min-height:44px;color:var(--warm)}\r\n.hall-links .icon,.foot-top .icon{width:17px;transform:rotate(-45deg)}\r\n.visit{padding:clamp(86px,9vw,162px) var(--edge) 60px;text-align:center;background:radial-gradient(ellipse at 50% 58%,#183140,transparent 68%)}\r\n.visit>p{margin-top:17px;color:#d4dee8;font-size:clamp(16px,1.27vw,22px)}\r\n.ticket-sheet{display:grid;grid-template-columns:1.45fr 1fr;max-width:1090px;margin:48px auto 0;color:#321b11;text-align:left;filter:drop-shadow(0 18px 26px #0005)}\r\n.preferences,.stub{background-color:#f6dfb4;background-image:repeating-linear-gradient(45deg,#93673209,#93673209 1px,transparent 1px,transparent 4px),linear-gradient(103deg,#c2945a73,#fff3d4a3 32%,#f7eac466 73%,#d1a96a7d);outline:3px double #936334;outline-offset:-12px;padding:48px 50px;mask:radial-gradient(circle at 0 0,transparent 15px,#000 16px) top left,radial-gradient(circle at 100% 0,transparent 15px,#000 16px) top right,radial-gradient(circle at 0 100%,transparent 15px,#000 16px) bottom left,radial-gradient(circle at 100% 100%,transparent 15px,#000 16px) bottom right;mask-size:51% 51%;mask-repeat:no-repeat}\r\n.preferences{display:grid;gap:24px}\r\n.preferences fieldset{margin:0;padding:0;border:0;min-width:0}\r\n.preferences legend,.step>span{font:700 25px/1.1 DomGarriManor,serif;letter-spacing:-.02em;padding:0}\r\n.preferences legend{margin-bottom:12px}\r\n.preferences label{position:relative;flex:1}\r\n.preferences label span{cursor:pointer;min-height:46px;justify-content:center;text-align:center;border:1px solid #89653eaa;font-weight:700;font-size:15px;padding:6px;transition:background .3s,color .3s}\r\n.preferences input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;margin:0}\r\n.preferences input:checked+span,#visit-cta{background:#692419;color:#fff4d8;border-color:#692419}\r\n.preferences input:focus-visible+span,.ticket-sheet :is(button,a):focus-visible{outline:2px solid #301505;outline-offset:2px}\r\n.types,.dates{gap:8px}.types label:last-child{flex:1.4}\r\n.step{justify-content:space-between;gap:10px}\r\n.step>div{gap:8px}\r\n.step button{width:44px;height:44px;border-radius:50%;border:1px solid #805333;font-size:24px}\r\n.step button:disabled{opacity:.44;cursor:default}\r\n.step button:not(:disabled):hover{background:#daa66570}\r\n#count{min-width:2ch;text-align:center;font-size:18px;font-weight:700}\r\n.ticket-sheet small{font-size:13px;line-height:1.46;color:#5a3620}\r\n.stub{border-left:2px dashed #996a40;flex-direction:column;justify-content:center;gap:17px;text-align:center;position:relative}\r\n.stub img{filter:brightness(.34)}\r\n.stub h3{font:700 34px/1.1 DomGarriManor,serif;margin:0 0 8px}\r\n.calculation>span{font-size:15px}\r\n.sum{margin-top:14px;font:700 49px/1 DomGarriManor,serif;font-variant-numeric:lining-nums;color:#732617}\r\n#visit-cta{padding:15px 26px;gap:18px;font-size:16px;font-weight:700}\r\n#visit-cta:hover{background:#8c3224}\r\n.answers{display:grid;grid-template-columns:.94fr 1fr;align-items:center;gap:7%;padding:clamp(74px,7vw,154px) 8% clamp(90px,9vw,170px);max-width:1740px;margin:auto}\r\n.volume{position:relative;isolation:isolate}\r\n.volume img{position:relative;animation:floatBook 8s ease-in-out infinite}\r\n.volume .embers{inset:-28% 5% 29%}\r\n@keyframes floatBook{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}\r\n.rings{position:absolute;inset:-4%;border:1px solid #ecc36950;border-radius:50%;background:radial-gradient(ellipse,#86502e4d,transparent 69%);animation:orbit 76s linear infinite}\r\n.rings:before,.rings:after{content:\"\";position:absolute;inset:4%;border-radius:50%;border:1px dashed #ecc36970}\r\n.rings:after{inset:-1.3% 48% auto;background:var(--gold);border:0;aspect-ratio:1;clip-path:polygon(50% 0,60% 41%,100% 50%,60% 59%,50% 100%,40% 59%,0 50%,40% 41%)}\r\n@keyframes orbit{to{transform:rotate(1turn)}}\r\n.questions h2,.directions h2{text-align:left;margin-bottom:32px}\r\ndetails{border-bottom:1px solid #e9c17745}\r\nsummary{display:flex;gap:16px;justify-content:space-between;align-items:center;font:600 clamp(22px,1.8vw,34px)/1.15 DomGarriManor,serif;list-style:none;padding-block:21px;cursor:pointer}\r\nsummary::-webkit-details-marker{display:none}\r\nsummary:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\r\nsummary i{width:20px;height:20px;position:relative;flex-shrink:0;transition:transform .35s var(--ease)}\r\nsummary i:before,summary i:after{content:\"\";position:absolute;left:0;top:9px;width:100%;height:1.5px;background:var(--gold)}\r\nsummary i:after{transform:rotate(90deg)}\r\ndetails[open] i{transform:rotate(45deg)}\r\ndetails[open] summary,summary:hover{color:var(--gold)}\r\ndetails p{line-height:1.65;color:#d5e0e9;padding:0 24px 24px 0}\r\n.arrival{display:flex;align-items:center;min-height:max(660px,52vw);padding:100px 8%}\r\n.door-scene{background:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/door.webp\") 68% 50%/cover;z-index:-1;mask-image:linear-gradient(transparent,black 15%,black 85%,transparent)}\r\n.door-scene:after{content:\"\";background:linear-gradient(90deg,#010911b0,transparent 70%)}\r\n.door-scene i{position:absolute;inset:0;background:radial-gradient(circle at 77% 60%,#ffb12741,transparent 16%);mix-blend-mode:screen;animation:flicker 3.8s linear infinite}\r\n.door-scene .embers{left:54%;right:8%}\r\n.directions p{margin:15px 0}\r\n.directions p:first-of-type{font:600 clamp(24px,2.1vw,39px)/1.1 DomGarriManor,serif;color:var(--warm)}\r\n.times{gap:32px;color:#c8d6dd;font-size:14px;margin:28px 0 35px}\r\n.times b{display:block;color:#ffdea2;font-size:18px;margin-top:3px}\r\n.directions .gold{gap:12px}\r\nfooter{padding:72px var(--edge) 0}\r\n.foot-top{align-items:flex-start;justify-content:space-between;gap:24px;max-width:1750px;margin:auto}\r\n.foot-top div a{gap:9px;min-height:41px;font-size:15px;color:#d7e2e8}\r\n.foot-top div a:hover,.hall-links a:hover{color:var(--gold);text-decoration:underline}\r\n.foot-top div .phone{font:600 26px/1.15 DomGarriManor,serif;color:var(--warm);font-variant-numeric:lining-nums}\r\n.legal{margin-top:32px;display:flex;flex-wrap:wrap;gap:7px 30px;color:#cfdae1;font-size:13px}\r\n.legal a{padding:10px 0;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#edc58075}\r\n.legal a:hover{color:var(--gold)}\r\nfooter .end{margin-top:16px}\r\n@media(max-width:1050px){\r\n .mast nav{gap:10px}\r\n .preferences,.stub{padding:38px 29px}.preferences label span{font-size:14px}\r\n .theatre{height:56vw}\r\n .scene-text{max-width:53%}.scene-text h3{font-size:50px}\r\n .foot-top{display:grid;grid-template-columns:1fr 1fr;gap:32px}\r\n .foot-top>div:last-child{grid-row:1;grid-column:2}\r\n .arrival{padding:90px var(--edge)}.directions{max-width:55%}\r\n}\r\n@media(max-width:825px){\r\n .mast nav{display:none}.answers{gap:6%;padding-inline:6%;grid-template-columns:.72fr 1fr}\r\n .ticket-sheet{grid-template-columns:1fr;max-width:565px}\r\n .stub{border-left:0;border-top:2px dashed #936334;padding:30px}\r\n .stub img{display:none}.sum{font-size:40px}\r\n .theatre{height:510px}.room i{min-width:914px}\r\n .house-tabs{gap:18px}.house-tabs button{font-size:20px}\r\n .hall-links{margin:5px var(--edge);text-align:left}\r\n .controls{right:5%;gap:13px}.scene-text{left:5%}\r\n .directions{max-width:62%}.arrival{background:#040e19}.door-scene:after{background:linear-gradient(90deg,#020b17ee,#020b1796 54%,transparent 75%)}\r\n}\r\n@media(max-width:680px){\r\n .chapter h2{font-size:clamp(36px,10.4vw,52px);padding-inline:8px}\r\n .house-tabs{display:grid;grid-template-columns:auto auto;gap:6px 26px;margin:23px auto 8px;width:fit-content}\r\n .house-tabs button{text-align:left;min-height:47px;font-size:20px}\r\n .house-tabs i{width:8px;height:8px;margin-right:12px}\r\n .halls h2{max-width:9em;margin:auto}\r\n .theatre{height:clamp(400px,61svh,575px)}\r\n .room i{height:100%;width:auto;min-width:0}\r\n .controls{left:0;right:0;bottom:4%;justify-content:center;gap:25px}\r\n .controls button{width:46px;height:46px}\r\n .theatre:after{background:linear-gradient(180deg,var(--night),transparent 14%,transparent 29%,#040e19ba 58%,var(--night) 98%)}\r\n .scene-text{left:5%;right:5%;bottom:22%;text-align:center;max-width:none}\r\n .scene-text h3{font-size:clamp(41px,10.7vw,58px);margin-bottom:11px}\r\n .scene-text p{font-size:15px;margin:auto}\r\n .hall-links{flex-direction:column;gap:0;line-height:1.4;font-size:12px;text-align:center}\r\n .visit{padding:70px 4% 12px}.visit h2{max-width:9em;margin:auto}\r\n .visit>p{max-width:23em;text-wrap:balance;margin:14px auto 0}\r\n .ticket-sheet{margin-top:27px}.preferences{padding:32px 23px;gap:20px}\r\n .preferences legend,.step>span{font-size:21px}.types{gap:4px}.types label:last-child{flex:1.62}\r\n .types label span{font-size:clamp(12px,3.2vw,15px);padding:5px 1px}\r\n .step>div{gap:3px}.step button{font-size:22px}\r\n .ticket-sheet small{font-size:12px}.stub{gap:12px}.stub h3{font-size:31px}\r\n .answers{display:flex;flex-direction:column;align-items:stretch;gap:40px;padding-top:74px;padding-bottom:42px}\r\n .questions h2{text-align:center;margin-bottom:14px}\r\n .volume{margin:auto;width:min(64%,295px)}summary{font-size:22px;padding-block:18px}\r\n details p{font-size:15px;padding-right:4px}\r\n .arrival{display:block;padding:clamp(275px,78vw,440px) 6% 38px;min-height:0}\r\n .door-scene{bottom:auto;height:clamp(340px,93vw,530px);background-position:89% 55%;mask-image:linear-gradient(transparent,#000 16%,#000 60%,transparent)}\r\n .door-scene:after{display:none}\r\n .directions{text-align:center;max-width:none}.directions h2{text-align:center;margin-bottom:23px}\r\n .directions p{font-size:15px;max-width:27em;margin:15px auto;text-wrap:balance}\r\n .directions p:first-of-type{font-size:22px}.times{justify-content:center;margin:23px auto}.directions .gold{margin:auto}\r\n footer{padding-top:42px}.foot-top{gap:19px 13px}.foot-top div a{font-size:clamp(12px,3.25vw,16px);min-height:44px}\r\n .foot-top div .phone{font-size:clamp(16px,4.7vw,24px);white-space:nowrap}\r\n .foot-top .brand{align-self:center}\r\n footer .end{margin-top:19px}.end{font-size:12px}\r\n}\r\n@media(max-width:365px){.preferences{padding-inline:19px}.types label span{font-size:11.5px}.step>span{font-size:19px}.house-tabs{gap:4px 17px}}\r\n@media(prefers-reduced-motion:reduce){.embers i{display:none}}\r\n.still .embers i{display:none}\r\n\n/* Prologue: fog parts around the lettering; navigation is available throughout. */\n.mist{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.mist:before,.mist:after{content:\"\";position:absolute;inset:-25%;opacity:0;background:radial-gradient(ellipse at 32% 51%,#3b5c72e6,transparent 36%),radial-gradient(ellipse at 59% 21%,#344557,transparent 32%),radial-gradient(ellipse at 70% 59%,#62808f99,transparent 23%),radial-gradient(ellipse at 40% 74%,#0d2941,transparent 52%),#061322be}\n@media(prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .mist:before{animation:clearing 2.45s cubic-bezier(.36,0,.25,1) both}\n .dg-page:not(.still) .mist:after{animation:clearing 2.15s cubic-bezier(.36,0,.25,1) both;--to:38%;--up:-17%}\n}\n@keyframes clearing{0%{opacity:.91;transform:scale(.91)}100%{opacity:0;transform:translate(var(--to,-33%),var(--up,21%)) scale(1.34)}}\n.passage:not([hidden]){position:fixed;top:0;inset-inline:0;z-index:10;display:flex;justify-content:space-between;align-items:center;padding:8px var(--edge);background:linear-gradient(100deg,#030d17,#0b1925,#050d18);border-bottom:1px solid #dcb27170;color:var(--paper);animation:enter-bar .42s var(--ease)}\n.passage[hidden]{display:none}\n.passage [data-call=menu]{display:flex;align-items:center;gap:12px;padding:12px 0;font:600 23px/1 DomGarriManor,serif}\n.passage [data-call=menu]:hover{color:var(--gold)}\n.passage a{position:absolute;left:50%;transform:translateX(-50%);padding:4px 10px}\n.passage img{height:41px;width:auto}\n.passage .outline{padding:10px 24px;color:#fff4d5}\n.passage .outline:before{background:linear-gradient(135deg,#73271e,#912c23,#5c1516)}\n.passage .outline:hover:before{background:#a33c23}\n.passage .outline:focus-visible{background:white}\n@keyframes enter-bar{from{transform:translateY(-100%)}to{transform:none}}\n#programs,.chapter{scroll-margin-top:74px}\n.dg-page{scroll-padding-bottom:12px}\n.turn,.faces{display:block;width:100%;position:relative}\n.turn{perspective:1300px}\n.faces{transform-style:preserve-3d;transition:transform .91s cubic-bezier(.18,.61,.23,1)}\n.portal,.reverse{backface-visibility:hidden;-webkit-backface-visibility:hidden}\n.reverse{position:absolute;inset:0;transform:rotateY(-180deg);display:flex;flex-direction:column;justify-content:center;align-items:center;border-radius:48% 48% 4px 4px/39% 39% 4px 4px;gap:clamp(15px,1.4vw,27px);padding:13% 10% 5%;font:600 clamp(20px,1.67vw,32px)/1.17 DomGarriManor,serif;text-align:center;text-wrap:balance;color:#fff2cf;background:radial-gradient(ellipse at 44% 15%,#943b2b,#451619 78%,#2c1213);border:1px solid #d9b677}\n.reverse:before{content:\"\";position:absolute;inset:7px;border-radius:inherit;border:1px solid #c6945980}\n.reverse .icon{color:var(--gold);width:clamp(23px,2.1vw,39px);height:clamp(23px,2.1vw,39px)}\n@media(min-width:1021px) and (max-width:1220px){.reverse{font-size:18px;gap:12px;padding:14% 9% 5%}}\n@media(min-width:1021px){\n .theatre{height:clamp(446px,min(48vw,100svh - 312px),875px)}\n .scene-text h3{font-size:clamp(56px, min(6.6vw,10svh),110px)}\n .house-tabs{margin:26px auto}\n}\n@media(min-width:721px) and (max-width:1020px){.reverse{padding-inline:13%;font-size:24px}}\n@media(max-width:680px){#visit[data-dg-target]{scroll-margin-top:44px}}\n\n.reverse b{font:700 clamp(13px,1vw,17px)/1.3 DomGarriManrope,sans-serif;color:#ffe1a0;border-bottom:1px solid #d2a35a;padding-bottom:4px}\n@media(hover:hover) and (pointer:fine) and (min-width:720px) and (prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .program:hover .faces{transition-delay:.19s;transform:rotateY(180deg)}\n}\n.flight{position:relative;height:clamp(134px,12vw,200px);pointer-events:none;overflow:hidden;margin:12px 0 0}\n.route{position:absolute;inset:0;mask-image:linear-gradient(90deg,transparent 0%,black 22%,black 77%,transparent)}\n.dotted{stroke:#d9b472;opacity:.63}\n.trace{stroke:#ffe5a0;stroke-dasharray:.052 1;filter:drop-shadow(0 1px 5px #ffd070)}\n.flying{width:clamp(100px,9vw,162px);position:absolute;left:0;top:0;filter:drop-shadow(0 8px 11px #d9943038)}\n.flying svg{display:block;width:100%;height:auto;transform-origin:50% 46%;animation:tilt-key 3.3s ease-in-out infinite alternate}\n.flutter{animation:beat .39s ease-in-out infinite alternate;transform-origin:0 -4px}\n@keyframes beat{0%{transform:scaleY(.21)}100%{transform:scaleY(1.03)}}\n@keyframes tilt-key{from{transform:translateY(3%) rotate(-12deg)}to{transform:translateY(-5%) rotate(9deg)}}\n.halls{margin-top:0}\n.house-tabs [aria-pressed=true] i{outline:2px solid #edc580;outline-offset:3px}\n.directions p{color:#f3eee6;text-shadow:0 2px 6px #020913}\n.room-fire{position:absolute;inset:0;pointer-events:none;width:100%;height:100%;z-index:0}\n.theatre .scene-text,.theatre .controls{z-index:1}\n@media(max-width:720px){\n .passage:not([hidden]){padding:6px 5%}\n .passage [data-call=menu]{font-size:19px;gap:5px}\n .passage .outline{gap:7px;padding:10px 15px;font-size:13px}\n .passage img{height:36px}\n .passage a{left:44%}\n .flight{height:114px;margin-top:8px}\n .flying{width:86px}\n #programs,.chapter{scroll-margin-top:62px}\n}\n@media(max-width:380px){.passage .outline .icon{display:none}.passage .outline{padding:13px 15px}.passage a{left:43%}}\n@media(prefers-reduced-motion:reduce){\n .mist,.trace{display:none}\n .flutter,.flying svg,.passage:not([hidden]){animation:none}\n}\n.still .trace,.still .mist{display:none}\n.still .passage:not([hidden]){animation:none}\n.still .flutter,.still .flying svg{animation:none}\n\n\n/* Additional chapters designed for a full-width HTML block. */\n#occasions,#places,#guests{outline:none}\n.from,.questions details a{color:var(--warm);text-decoration:underline;text-underline-offset:.2em;text-decoration-color:#c08e53bb}\n.from{white-space:nowrap;display:inline-block;position:relative;font-variant-numeric:lining-nums;font-weight:600}\n.from:after{content:\"\";position:absolute;inset:-8px 0}\n.from:hover,.questions details a:hover{color:white;text-decoration-color:var(--warm)}\n.hall-links a{min-height:44px}\n.hall-links a[href=\"#visit\"]{font-weight:700;color:var(--warm);font-size:16px}\n.hall-links a[href=\"#visit\"] .icon{transform:rotate(90deg)}\n.hall-links a[href=\"#visit\"]:hover{color:white}\n.passage [hidden],#adults[hidden]{display:none}\n.passage a.order-now{position:relative;left:auto;transform:none;font-variant-numeric:tabular-nums;font-size:15px;min-height:44px;white-space:nowrap}\n.passage a.order-now:focus-visible{background:var(--warm)}\n.stub{gap:13px}.stub img{width:49px}\n#math{display:block;color:#542919;font-weight:600;margin-top:8px;font-size:15px}\n#visit-info{max-width:31ch}\n#chaperones{min-width:2ch;text-align:center;font-size:18px;font-weight:700}\n#adults small{font:600 13px/1.45 DomGarriManrope,sans-serif;display:block;margin-top:5px}\n.preferences{gap:21px}\n.preferences label span{border-color:#795636}\n.caption small{font-size:clamp(13px,.95vw,17px)}\n@media(min-width:1500px){.scene-text{max-width:min(640px,62vw)}}\n#visit{padding-top:clamp(48px,5vw,86px)}\n#visit .ticket-sheet{margin-top:32px}\n#dialog[data-page=\"menu\"] #body{padding:42px 36px 29px}\n#dialog[data-page=\"menu\"] .options>*{min-height:46px;padding:12px 0}\n#dialog[data-page=\"menu\"] .options{margin-top:14px}\n#dialog[data-page=\"tickets\"] .options{margin-top:10px}\n#dialog[data-page=\"tickets\"] .options>*{padding-block:12px}\n#dialog[data-page=\"tickets\"] #body{padding-block:42px 34px}\n#dialog[data-page=\"tickets\"] .sheet-mark{width:41px;margin-bottom:12px}\n.direct,.gold-link,.direct a,.guest-links{display:flex;align-items:center}\n.gold-link,.direct a{gap:12px;min-height:46px;font-weight:700;font-size:16px;color:var(--warm);text-decoration:underline;text-decoration-color:#a38050;text-underline-offset:6px}\n.gold-link{width:max-content;max-width:100%}\n.gold-link svg,.direct svg{width:18px;transform:rotate(-44deg);transition:transform .32s}\n.gold-link[href^=\"#\"] svg{transform:rotate(90deg)}\n.gold-link:hover,.direct a:hover{color:white;text-decoration-color:currentColor}\n.gold-link:hover svg{transform:translateX(4px)}\n.direct{flex-wrap:wrap;gap:0 25px;margin-top:24px}\n.direct a{font-size:15px}\n.direct a:first-child{font-size:18px;font-variant-numeric:lining-nums}\n.foot-top div a{min-height:44px}\n.guests{padding:24px var(--edge) clamp(55px,7vw,122px);text-align:center}\n.guests h2{font-size:clamp(42px,4.6vw,82px)}\n.guests p,.gazette>p{font-size:clamp(16px,1.17vw,21px);line-height:1.55;color:#d9e3ed;text-wrap:pretty}\n.guests p{max-width:52ch;margin:22px auto 16px;text-wrap:balance}\n.guest-links{justify-content:center;gap:4px 38px;flex-wrap:wrap}\n.feast{position:relative;display:grid;align-items:center;padding:clamp(88px,8vw,164px) 7%;min-height:clamp(660px,48vw,950px);margin-top:44px}\n.banquet,.banquet:after,.lanterns,.banquet img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.banquet{z-index:-1;mask-image:linear-gradient(transparent,#000 15%,#000 85%,transparent);overflow:hidden}\n.banquet img{object-fit:cover;object-position:61% 57%}\n.banquet:after{content:\"\";background:linear-gradient(90deg,#030d17f2 0%,#030f19ba 31%,#030f1900 64%),linear-gradient(0deg,#020913aa,transparent 28%)}\n.oc-body{width:min(47vw,714px)}\n.oc-body h2,.gazette h2{text-align:left;line-height:.98}\n.oc-tabs{display:grid;grid-template-columns:max-content max-content;gap:0 34px;margin:32px 0 23px;width:fit-content}\n.oc-tabs button,.streets button{display:flex;align-items:center;gap:12px;text-align:left;position:relative;font-weight:600;font-size:clamp(16px,1.17vw,23px);color:#e1e7eb;min-height:48px;padding:12px 0;transition:color .25s}\n.oc-tabs button:before,.streets button:before{content:\"\";display:block;width:9px;height:9px;flex-shrink:0;transform:rotate(45deg);border:1px solid #d5b686}\n.oc-tabs button[aria-pressed=true]:before,.streets button[aria-pressed=true]:before{background:#ffde9e;outline:1px solid #d5b686;outline-offset:3px}\n.oc-tabs button[aria-pressed=true],.streets button[aria-pressed=true],.oc-tabs button:hover,.streets button:hover{color:var(--warm)}\n.event-copy{max-width:39ch;min-height:10em;font-size:clamp(16px,1.22vw,21px);line-height:1.52;color:#fff4e3;text-shadow:0 2px 6px #030d17}\n.event-copy p,.place-info p{text-wrap:pretty}\n.event-copy strong,.place-info strong{display:block;font:600 clamp(26px,2.1vw,39px)/1.08 DomGarriManor,serif;font-variant-numeric:lining-nums;color:var(--warm)}\n.event-copy strong{margin:21px 0 29px}\n#event-go{max-width:100%}\n.lanterns i{position:absolute;width:clamp(10px,1vw,20px);height:clamp(50px,5vw,98px);border-radius:40% 40% 17% 12%/7% 7% 3% 3%;background:linear-gradient(180deg,#fff1bc,#ffc56790 20%,#84350f12 52%,#65250973),linear-gradient(90deg,#85552b,#ffe4b2 32%,#dd9b50 62%,#7e3917);animation:sway var(--period) ease-in-out var(--d) infinite alternate;transform:scale(var(--sz))}\n.lanterns i:after,.lanterns i:before{content:\"\";position:absolute;left:50%}\n.lanterns i:before{width:56%;height:30%;bottom:96%;border-radius:70% 30% 50% 50%/80% 75% 25% 20%;background:radial-gradient(ellipse at 50% 78%,white 8%,#ffe593 38%,#ff962f 72%);transform-origin:center bottom;animation:candle .57s ease-in-out var(--d) infinite alternate}\n.lanterns i:after{width:960%;aspect-ratio:1;transform:translate(-50%,-55%);background:radial-gradient(#ffe49c88,#ff962f35 23%,transparent 67%);mix-blend-mode:screen}\n@keyframes candle{from{transform:translateX(-50%) rotate(-7deg) scaleY(.88)}to{transform:translateX(-50%) rotate(9deg) scaleY(1.09)}}\n@keyframes sway{from{transform:translateY(-13px) rotate(-3deg) scale(var(--sz))}to{transform:translateY(15px) rotate(3deg) scale(var(--sz))}}\n.atlas{display:grid;grid-template-columns:1.14fr 1fr;align-items:center;gap:4%;padding:clamp(50px,6.8vw,140px) 7% 42px 4%;max-width:1990px;margin:auto}\n.town{position:relative;align-self:center;isolation:isolate}\n.town img{width:100%;mask-image:radial-gradient(ellipse 75% 69% at 50% 43%,#000 81%,transparent 97%);mix-blend-mode:lighten}\n.town:after{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,#040e19,transparent 19%,transparent 92%,#040e19)}\n.magic-ink,.town-light{position:absolute;pointer-events:none;z-index:1}\n.magic-ink{inset:0;width:100%;height:100%;overflow:visible}\n.magic-ink>path{fill:none;stroke:#ffdd9c;stroke-width:1.7;stroke-dasharray:2 8}\n.track path{opacity:0;fill:#fff0a1;stroke:#491b09;stroke-width:1.1;animation:steps-ink 9s linear infinite}\n@keyframes steps-ink{0%,30%,100%{opacity:0}2%,17%{opacity:1}}\n.town-light{left:49%;top:40%;width:17%;aspect-ratio:1;background:radial-gradient(#fffde6 0%,#ffcb5b88 17%,#ffc43235 35%,transparent 67%);translate:-50% -50%;transition:left 1s var(--ease),top 1s var(--ease);animation:beacon 2s ease-in-out infinite alternate}\n@keyframes beacon{to{scale:.68;opacity:.65}}\n.dormant *,.dormant *:before{animation-play-state:paused!important}\n.gazette>p{margin:19px 0 27px;max-width:42ch}\n.streets button{width:100%;border-bottom:1px solid #d6bd853e;padding:16px 3px;gap:15px}\n.streets button span{font:600 clamp(22px,1.92vw,37px)/1.17 DomGarriManor,serif}\n.streets button small{margin-left:auto;font-size:clamp(13px,1vw,18px);font-weight:500;white-space:nowrap;color:#c1ced7}\n.place-info{margin-top:29px;min-height:7em}\n.place-info p{max-width:42ch;line-height:1.55;margin-top:11px;color:#e3e7ea}\n.still .track,.still .lanterns i:before{animation:none}\n.still .lanterns i:before{transform:translateX(-50%)}\n@media(min-width:881px) and (max-width:1150px){\n .mast nav{gap:10px;font-size:13px}\n .mast nav .icon{width:6px}\n .mast nav button:first-child,.mast nav svg:first-of-type{display:none}\n}\n@media(max-width:1050px){\n .atlas{padding:65px 6% 40px 2%;gap:3%;grid-template-columns:.94fr 1fr}\n .oc-body{width:51vw}.banquet img{object-position:58% 50%}\n .preferences{padding-inline:29px}\n .streets button{gap:10px}\n .streets button span{font-size:22px}\n .streets button small{font-size:13px}\n .direct{display:grid;gap:0}\n}\n@media(max-width:825px){\n .atlas{display:flex;flex-direction:column;align-items:stretch;padding-inline:7%}\n .town{width:min(89%,460px);margin:0 auto -4%}\n .gazette h2{text-align:center}.gazette>p{text-align:center;max-width:40ch;margin-inline:auto}\n .gazette{position:relative;z-index:2;max-width:540px;width:100%;margin:auto}\n .feast{display:flex;flex-direction:column;padding:0 6%;min-height:auto;margin-top:56px}\n .banquet{position:relative;width:114%;height:clamp(278px,64vw,506px);mask-image:linear-gradient(transparent,#000 14%,#000 69%,transparent)}\n .banquet img{object-position:95% 50%}.banquet:after{display:none}\n .oc-body{width:100%;max-width:485px;margin-top:-32px}\n .oc-body h2,.event-copy{text-align:center}.oc-body h2 br{display:none}.oc-body h2 br:after{content:\" \"}\n .oc-body h2{line-height:1.07}.oc-tabs{margin:20px auto 18px}\n .event-copy{min-height:0;margin-inline:auto;max-width:41ch;text-wrap:balance}\n .event-copy strong{margin:16px 0 24px}\n #event-go{margin:auto}\n #visit{padding:33px 4% 5px}\n #visit>.motif,#visit>p{display:none}\n #visit .ticket-sheet{margin-top:23px}\n .preferences{padding:27px 25px;gap:15px}\n .preferences legend{margin-bottom:8px}\n .stub{gap:8px;padding:22px 24px 23px}\n .stub .calculation{width:100%;display:grid;grid-template-columns:minmax(0,1fr) max-content;align-items:center;column-gap:4px;row-gap:2px;text-align:left}\n .stub h3{margin:0;font-size:24px}\n .stub #duration{font-size:13px;grid-column:1}\n .stub .sum{grid-column:2;grid-row:1/3;font-size:clamp(28px,8.5vw,38px);margin:0}\n #math{grid-column:1/3;font-size:13px;margin:3px 0}\n #visit-cta{width:100%;padding:12px 16px;justify-content:center}\n #visit-info{max-width:46ch}\n .guests{padding-top:36px}\n}\n@media(max-width:680px){\n .oc-tabs{column-gap:22px}\n .oc-tabs button{font-size:15px;gap:10px}\n #adults small{font-size:12px}\n .step>span{font-size:20px}\n .step>div{flex-shrink:0}\n .preferences{gap:12px;padding:25px 22px}\n #visit h2{max-width:none;font-size:clamp(28px,8.6vw,43px)}\n #visit .ticket-sheet{margin-top:16px}\n .passage a.order-now{font-size:13px;padding:12px 14px}\n .passage:has(.order-now:not([hidden])) a[href=\"#home\"]{left:39%}\n .guest-links{flex-direction:column}\n .guests p{margin-block:15px}\n .hall-links{display:flex;flex-wrap:wrap;justify-content:center;gap:0 20px}\n .hall-links span{width:100%;text-align:center}\n .hall-links a,.hall-links a[href=\"#visit\"]{font-size:13px}\n .direct{justify-items:center;margin-top:12px}\n .town{width:108%;margin:0 -4% -6%}\n .gazette>p{font-size:15px;margin-bottom:14px}\n .streets button{padding:14px 2px;gap:10px}\n .streets button span{font-size:clamp(19px,5.25vw,24px)}\n .streets button small{font-size:12px}\n .place-info{min-height:0;margin-top:23px}\n .place-info strong{font-size:23px}\n .place-info p{margin:9px 0;font-size:15px}\n .foot-top div a{overflow-wrap:anywhere}\n #dialog[data-page=\"tickets\"] #body{padding:36px 23px 27px}\n}\n@media(max-width:380px){\n .oc-tabs button{font-size:14px}.oc-tabs{column-gap:14px}\n .preferences{padding-inline:18px}.step>span{font-size:18px}\n .step>div{gap:0}.step{gap:4px}\n #visit{padding-top:18px}#visit .ticket-sheet{margin-top:11px}\n .preferences{padding-block:18px;gap:8px}.stub{padding-block:16px;gap:6px}\n .stub{padding-inline:19px}.stub h3{font-size:20px}\n .stub .sum{font-size:26px}\n .passage:has(.order-now:not([hidden])) a[href=\"#home\"]{visibility:hidden}\n .places,.gazette{min-width:0}\n .streets button{flex-wrap:wrap;gap:6px 9px}\n .streets button small{white-space:normal}\n .foot-top div .phone{font-size:15px}\n .hall-links{column-gap:8px}\n .hall-links a,.hall-links a[href=\"#visit\"]{font-size:12px;gap:3px}\n}\n@media(max-height:700px){\n #body .art{height:92px}#body h2{margin-bottom:10px;font-size:32px}\n .sheet #body p{font-size:14px;line-height:1.44}\n .sheet #body .out{margin:11px 0 0}.sheet #body{padding-bottom:25px}\n .sheet #body .cardlink{margin-top:16px;padding:13px 15px}\n #dialog[data-page=\"tickets\"] .sheet-mark{display:none}\n #dialog[data-page=\"menu\"] .options>*{padding:9px 0}\n}\n@media(prefers-reduced-motion:reduce){.track{display:none}.lanterns i:before{animation:none;transform:translateX(-50%)}}\n\n\n#courier,#replay[hidden],.still #replay{display:none}\r\n#replay{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px;color:#ffe0ab}\r\n#replay svg{flex:none;transition:transform .65s var(--ease)}\r\n#replay:hover svg,#replay:focus-visible svg{transform:rotate(-225deg)}\r\n#replay span{font-size:14px}\r\n.cover p{line-height:1.32}\r\n#letter.postal .envelope{animation:none;transform:rotate(-5deg)}\r\n#letter.postal .envelope img{transform-origin:50% 12%}\r\n#letter.postal:hover img,#letter.postal:focus-visible img{transform:scale(1.055) rotate(3deg)}\r\n.arena{position:relative;isolation:isolate;width:100%;height:clamp(275px,34vw,670px);overflow:hidden;pointer-events:none;mask-image:linear-gradient(transparent,#000 17%,#000 85%,transparent);margin:18px auto 42px}\r\n.arena img,#race{position:absolute;inset:0;width:100%;height:100%}\r\n.arena img{object-fit:cover;object-position:70% 50%}\r\n@media(max-width:1100px){#replay span{display:none}}\r\n@media(max-width:680px),(max-aspect-ratio:4/5){\r\n .cover p{line-height:1.3}.switches{gap:4px}#sound{min-width:44px;justify-content:center}\r\n .arena{margin:0 auto 20px}\r\n}\r\n@media(max-width:380px){.switches{gap:0}.bar{left:4%;right:4%}.bar .down{display:none}.cover p{line-height:1.3}}\r\n@media(prefers-reduced-motion:reduce){#replay{display:none}}\r\n@media(max-width:380px),(max-height:700px){\r\n #dialog[data-page=\"tickets\"] #body{padding-top:59px}\r\n}\r\n@media(orientation:landscape) and (max-height:500px) and (min-width:560px){\r\n .hero{min-height:320px}\r\n .mast{height:56px}.mast nav{display:none}.brand,.mast .outline{font-size:13px}.brand img{width:29px;height:40px}\r\n .mast .outline{padding:10px 15px}.tools{gap:9px}\r\n .hamburger{display:grid;place-items:center;min-height:44px;width:44px}\r\n #castle{top:6%;width:100%;height:90%;object-position:70% 0;mask-image:linear-gradient(transparent,#000 17%,#000 85%,transparent)}\r\n .shade{background:linear-gradient(90deg,#010b18bd,#010b188a 37%,transparent 58%),linear-gradient(0deg,#020b19,transparent 20%)}\r\n .cover{top:51%;left:3%;width:44%;bottom:auto;transform:translateY(-50%)}\r\n .cover h1{width:min(90%,57svh)}.cover p{font-size:clamp(15px,4.7svh,20px);line-height:1.3;margin:5px auto 10px}\r\n .cover .gold{font-size:12px;padding:12px 19px;min-height:40px}\r\n #letter{top:69%;left:68%;width:min(15vw,26svh)}\r\n .script{font-size:16px;left:103%;top:68%}.script svg{display:none}\r\n .bar{bottom:1px;font-size:11px}.bar .word,#replay span,.street{display:none}.metro{display:inline}\r\n .switches{gap:4px}.down{width:32px;height:34px}.bar .address{gap:6px}\r\n}\r\n\r\n#letter.postal:before{content:\"\";position:absolute;left:22%;bottom:87%;height:94%;width:55%}\r\n#sound{min-width:44px;justify-content:center}\r\n@media (max-width:535px) and (max-height:700px){\r\n .hero{min-height:568px}\r\n .cover{bottom:68px}.cover h1{width:min(77vw,39svh)}.cover p{font-size:clamp(17px,3.2svh,21px);margin:7px 0 11px}\r\n .cover .gold{padding:12px 21px;min-height:46px}\r\n #letter{top:33%;width:clamp(78px,23vw,100px)}\r\n .bar{bottom:6px}\r\n}\r\n\r\n\n/* Stage controls stay outside the masked image and clear of touch gestures. */\r\n.match{position:relative;isolation:isolate;margin:18px auto 42px;scroll-margin-top:94px}\r\n.match .arena{margin:0}\r\n.match-tools:not([hidden]){display:flex;align-items:center;justify-content:center;gap:14px;position:relative;margin:-33px auto 0;width:fit-content}\r\n.match-tools button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;color:var(--warm);font-size:15px;font-weight:650;transition:color .25s,background .25s}\r\n#race-again{gap:10px;padding:8px 4px 8px 10px}\r\n#race-again svg{transition:transform .65s var(--ease)}\r\n#race-again:is(:hover,:focus-visible) svg{transform:rotate(-225deg)}\r\n#race-hold{width:46px;border:1px solid #e8ca8e88;border-radius:50%;background:#030e1bd9}\r\n#race-hold[aria-pressed=false] path:nth-child(2),#race-hold[aria-pressed=true] path:first-child,.still #race-again{display:none}\r\n.match-tools button:is(:hover,:focus-visible){color:#fff7d9}\r\n#race-hold:is(:hover,:focus-visible){background:#403627}\r\n@media(max-width:680px){.match{margin:0 auto 18px}.match-tools:not([hidden]){margin-top:-17px}}\r\n@media(prefers-reduced-motion:reduce){.match-tools:not([hidden]){display:none}}\r\n.itinerary{width:min(1040px,93%);margin:clamp(22px,2.1vw,38px) auto 0;color:var(--paper)}\r\n.itinerary h2{font-size:clamp(32px,3vw,54px);line-height:1.12;margin:0 auto}\r\n.time-route{display:flex;justify-content:center;align-items:center;margin:15px auto 0;gap:clamp(15px,2.6vw,47px)}\r\n.time-route a{display:flex;gap:clamp(12px,1.3vw,23px);align-items:center;text-align:left;padding:9px 10px 12px;position:relative;color:var(--warm);line-height:1.45}\r\n.time-route a+a:before{content:\"\";position:absolute;left:clamp(-25px,-1.3vw,-7px);top:14%;height:72%;width:1px;background:linear-gradient(transparent,#b693548f,transparent)}\r\n.time-route .pocket{width:clamp(43px,4vw,70px);flex:none;overflow:visible}\r\n.pocket .hand{transform-origin:32px 38px;transform:rotate(var(--sweep))}\r\n.time-route strong{display:block;font:600 clamp(26px,2.1vw,38px)/1.2 DomGarriManor,serif;color:#fff4db}\r\n.time-route a span span{display:inline-flex;align-items:center;gap:9px;font-size:clamp(14px,1vw,17px)}\r\n.time-route .icon{width:17px;height:17px}\r\n.time-route a:is(:hover,:focus-visible) span span{text-decoration:underline;text-underline-offset:5px}\r\n@media(prefers-reduced-motion:no-preference){\r\n .match.visible-time .hand{animation:wind-watch 1.35s var(--ease) backwards}\r\n .match.visible-time .time-route a:nth-child(2) .hand{animation-delay:.11s}\r\n .match.visible-time .time-route a:nth-child(3) .hand{animation-delay:.22s}\r\n .match.visible-time .time-route a:is(:hover,:focus-visible) .hand{animation:turn-watch .82s var(--ease)}\r\n .time-route .icon{transition:transform .35s var(--ease)}\r\n .time-route a:is(:hover,:focus-visible) .icon{transform:translateX(4px)}\r\n .still .match .hand{animation:none!important}\r\n @keyframes wind-watch{from{transform:rotate(0)}}\r\n @keyframes turn-watch{from{transform:rotate(calc(var(--sweep) - 360deg))}}\r\n}\r\n@media(max-width:740px){\r\n .time-route{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:8px}\r\n .itinerary{width:98%}\r\n .time-route a{flex-direction:column;justify-content:center;gap:6px;padding:8px 0 10px;text-align:center}\r\n .time-route strong{font-size:clamp(21px,5.6vw,29px)}\r\n .time-route a span span{font-size:clamp(12px,3.2vw,15px);letter-spacing:-.02em;text-decoration:underline;text-decoration-color:#bb955a8a;text-underline-offset:4px}\r\n .time-route a+a:before{left:0}\r\n .time-route .icon{display:none}\r\n .itinerary h2{font-size:clamp(27px,7vw,36px)}\r\n}\r\n.scene-ink{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}\r\n.portal .scene-ink{mix-blend-mode:screen}\r\n.banquet .scene-ink{z-index:1}\r\n.town .scene-ink,.volume .scene-ink{z-index:2}\r\n.door-scene .scene-ink{z-index:1}\r\n.still .scene-ink{display:none}\r\n@media(prefers-reduced-motion:reduce){.scene-ink{display:none}}\r\n.gallery{padding:clamp(72px,7vw,140px) var(--edge) 10px;text-align:center;scroll-margin-top:70px}\r\n.gallery h2{margin:auto;line-height:1.04;text-wrap:balance}\r\n.wall{margin:clamp(35px,4.2vw,86px) auto 0;max-width:1280px;display:grid;grid-template-columns:1fr .74fr 1fr;align-items:center;gap:clamp(18px,4vw,82px);position:relative}\r\n.wall:before{content:\"\";position:absolute;inset:-10% -14%;z-index:-1;background:repeating-linear-gradient(90deg,transparent 0 42px,#deb66312 43px,transparent 44px 48px),linear-gradient(180deg,#302125,#110f17);mask-image:radial-gradient(ellipse,black 30%,transparent 71%)}\r\n.portrait{position:relative;display:grid;justify-items:center;width:100%;isolation:isolate}\r\n.frame{width:100%;position:relative;padding:4.7%;border:1px solid #c2924d;background:linear-gradient(134deg,#512c1a 3%,#e0ad5d 15%,#663914 40%,#4c230c 60%,#c48633 74%,#281606 98%);box-shadow:0 12px 25px #000b,inset 0 0 0 3px #44220e,inset 0 0 0 4px #bf9251,inset 0 0 0 6px #231206}\r\n.frame:before,.frame:after{content:\"\";position:absolute;pointer-events:none}\r\n.frame:before{inset:2.4%;border:2px dotted #e8ba74;outline:1px solid #593c1c;outline-offset:1px}\r\n.frame:after{inset:4%;border:2px ridge #aa7831;box-shadow:inset 0 2px 16px #000c;z-index:2}\r\n.painting{display:block;position:relative;width:100%;aspect-ratio:672/700;overflow:hidden;background:#241912}\r\n.painting img{display:block;position:absolute;inset:0 auto auto 0;width:200%;max-width:none;height:108%;top:-2.57%;object-fit:fill;pointer-events:none}\r\n[data-portrait=\"2\"] .painting img{left:-100%}\r\n.painting canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\r\n.frame:after{z-index:2}\r\n.portrait:focus-visible{outline-offset:7px}\r\n.portrait .brass{display:block;position:relative;padding:7px 18px;font:700 clamp(17px,1.5vw,25px)/1.28 DomGarriManor,serif;color:#ffdea6;background:linear-gradient(90deg,#211308,#573617 48%,#23130b);border:1px solid #c59b5e;outline:1px solid #2e1b09;box-shadow:0 3px 8px #0009;z-index:2;margin-top:-3%}\r\n.portrait:is(:hover,:focus-visible) .brass{color:#fffce2;border-color:#fff1b3}\r\n.orrery{width:100%;aspect-ratio:1;align-self:center;position:relative;z-index:3}\r\n.dial{display:block;width:100%;height:auto}\r\n#whisper{margin:26px auto 0;min-height:2.6em;font:500 clamp(20px,1.8vw,30px)/1.3 DomGarriManor,serif;font-style:italic;max-width:39em;color:#ffe1ab;text-wrap:balance}\r\n@media(max-width:720px){\r\n .gallery{padding:60px 4% 2px}\r\n .gallery h2{max-width:11em}\r\n .wall{grid-template-columns:1fr 1fr;gap:14px 10px}\r\n .portrait{grid-row:1}\r\n .orrery{grid-row:2;grid-column:1/-1;width:clamp(106px,32vw,160px);justify-self:center}\r\n .portrait .brass{padding:6px 3px;font-size:clamp(13px,3.8vw,18px);width:94%;margin-top:0}\r\n .frame{padding:5.7%;box-shadow:0 5px 16px #0008,inset 0 0 0 2px #402008}\r\n .frame:before{border-width:1px}.frame:after{inset:4.6%}\r\n #whisper{font-size:20px;margin-top:12px;min-height:4em}\r\n}\r\n.banquet img{object-position:72% 45%}\r\n.banquet:after{background:linear-gradient(92deg,#030b17f9 2%,#030f19dc 28%,#030f199e 42%,transparent 67%),linear-gradient(0deg,#020913b8,transparent 30%)}\r\n@media(max-width:760px){.banquet img{object-position:77% 42%}.banquet:after{background:none}}\r\n@media(max-width:1024px) and (min-width:761px){.banquet:after{background:linear-gradient(93deg,#030b17f7 4%,#030f19c9 46%,transparent 83%)}}\r\n@media(prefers-reduced-motion:no-preference){\r\n .chapter:not(.onscreen) .volume img,.chapter:not(.onscreen) .rings,.chapter:not(.onscreen) .door-scene i{animation-play-state:paused}\r\n}\r\n.souvenir,.enclosure{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:44px;font-weight:600;line-height:1.55;font-size:clamp(14px,1.14vw,18px);color:var(--warm);padding:10px 12px}\r\n.souvenir:is(:hover,:focus-visible),.enclosure:is(:hover,:focus-visible){text-decoration:underline;text-underline-offset:5px}\r\n.souvenir svg{flex:none}\r\n.enclosure{color:#62211b;margin:7px auto -12px;font-size:15px}\r\n#dialog[data-page=\"souvenir\"]{width:min(94vw,103svh,950px)}\r\n#dialog[data-page=\"souvenir\"] #body{padding:19px 18px 13px}\r\n#dialog[data-page=\"souvenir\"] #body h2{padding:0 50px;font-size:clamp(24px,3vw,36px);line-height:1.16;margin-bottom:16px}\r\n#dialog[data-page=\"souvenir\"] .gold-link{justify-content:center;margin:8px auto 0;min-height:42px}\r\n.keepsake{width:100%;height:auto;display:block}\r\n@media(max-height:500px){#dialog[data-page=\"souvenir\"]{width:92svh}#dialog[data-page=\"souvenir\"] #body{padding:12px}#dialog[data-page=\"souvenir\"] #body h2{font-size:20px;margin:6px auto 16px}}\r\n@media(max-width:540px){#dialog[data-page=\"souvenir\"] #body h2{padding-inline:29px}#dialog[data-page=\"souvenir\"] .close{top:8px;right:9px}.souvenir{gap:9px;padding-inline:0}}\r\n\r\n/* Motion follows visible sections only. All content is visible without scripts. */\r\n@media(prefers-reduced-motion:no-preference){\r\n .dg-page:not(.still) .house-tabs i{transition:transform .28s var(--ease)}\r\n .dg-page:not(.still) .house-tabs [aria-pressed=true] i{transform:rotate(135deg);box-shadow:0 0 15px var(--flag)}\r\n .dg-page:not(.still) .theatre.in-light :is(.room.active,.room0:first-child:not(.active)) i{animation:dg-settle 4.8s var(--ease) both}\r\n .dg-page:not(.still) .theatre:not(.in-light) .lit{animation-play-state:paused}\r\n .dg-page:not(.still) .town.atlas-lit .town-light{display:none}\r\n .dg-page:not(.still) .volume .scene-ink{animation:floatBook 8s ease-in-out infinite}\r\n .dg-page:not(.still) .chapter:not(.onscreen) .volume .scene-ink{animation-play-state:paused}\r\n .dg-page:not(.still) .stub:before{content:\"\";position:absolute;inset:0;pointer-events:none;transform:translateX(-70%);background:linear-gradient(115deg,transparent 36%,#ffe4a890 47%,#fff9e7ad 49%,transparent 51%,#fffcdd66 55%,transparent 61%)}\r\n .dg-page:not(.still) .stub>*{position:relative}\r\n .dg-page:not(.still) .stub.in-light.stamped:before{animation:dg-foil .68s ease both}\r\n .dg-page:not(.still) .step button{transition:transform .14s var(--ease)}\r\n .dg-page:not(.still) .step button:active{transform:scale(.92)}\r\n .dg-page:not(.still) .guests .motif .icon{width:24px}\r\n .dg-page:not(.still) .guests.in-light .motif .icon{animation:dg-star 1.5s var(--ease) both}\r\n .dg-page:not(.still) .guests.in-light .motif b{animation:dg-draw 1.3s var(--ease) both}\r\n .dg-page:not(.still) .guest-links .gold-link{position:relative}\r\n .dg-page:not(.still) .guest-links .gold-link:after{content:\"\";position:absolute;inset:auto 0 5px;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,var(--warm));transform:scaleX(.12);transform-origin:left;opacity:0;transition:opacity .2s,transform .28s var(--ease)}\r\n .dg-page:not(.still) .guest-links .gold-link:focus-visible:after{transform:none;opacity:1}\r\n .dg-page:not(.still) footer .end{position:relative;overflow:hidden}\r\n .dg-page:not(.still) footer .end.in-light:before{content:\"\";position:absolute;top:0;width:25%;left:0;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,#ffe8aa);animation:dg-return 1.7s ease both}\r\n .dg-page:not(.still) footer .end a:last-child .icon{transition:transform .25s var(--ease)}\r\n .dg-page:not(.still) footer .end a:last-child:focus-visible .icon{transform:translateY(-5px) rotate(-90deg)}\r\n}\r\n@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){\r\n .dg-page:not(.still) .guest-links .gold-link:hover:after{transform:none;opacity:1}\r\n .dg-page:not(.still) footer .end a:last-child:hover .icon{transform:translateY(-5px) rotate(-90deg)}\r\n}\r\n@keyframes dg-settle{from{transform:translate(-50%,-50%) scale(1.055)}to{transform:translate(-50%,-50%)}}\r\n@keyframes dg-star{from{opacity:.35;transform:rotate(-120deg) scale(.92)}52%{transform:rotate(12deg) scale(1.18)}to{opacity:1;transform:none}}\r\n@keyframes dg-draw{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0)}}\r\n@keyframes dg-foil{from{transform:translateX(-79%)}to{transform:translateX(79%)}}\r\n@keyframes dg-return{0%{opacity:0;transform:translateX(-100%)}20%,82%{opacity:1}100%{opacity:0;transform:translateX(310%)}}\r\n\r\n.brand img[src$=\"mark.webp\"],.brand img[width=\"62\"]{width:clamp(54px,5.4vw,85px);height:auto;margin:-6px -4px -6px -6px}\r\n.theatre .room i{aspect-ratio:auto;width:100%;height:100%;min-width:0}\r\n.room img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 46%}\r\n.theatre .room1 img{object-position:34% 50%}\r\n.theatre .room2 img{object-position:64% 57%}\r\n.theatre .room3 img{object-position:49% 56%}\r\n.theatre:after{background:linear-gradient(180deg,var(--night) 0%,transparent 14%,transparent 44%,#03101b8a 77%,var(--night) 100%),linear-gradient(48deg,#030912e0,transparent 58%)}\r\n.theatre .lit{opacity:.23}\r\n.dg-album{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(15px,2.4vw,45px);max-width:1530px;margin:40px auto}\r\n.dg-print{display:block;position:relative;text-align:center;isolation:isolate}\r\n.dg-print:before,.dg-print:after{content:\"\";position:absolute;inset:0 auto auto 0;width:38px;height:38px;border:solid #d2ad71;border-width:1px 0 0 1px;z-index:1;pointer-events:none}\r\n.dg-print:after{inset:auto 0 0 auto;transform:rotate(180deg)}\r\n.dg-print img{display:block;margin:6px auto 0;width:calc(100% - 12px);height:auto;aspect-ratio:1.55;object-fit:cover;transition:filter .38s,transform .52s var(--ease)}\r\n.dg-print span{display:inline-flex;align-items:center;gap:12px;padding:14px 0 17px;color:var(--paper);font:600 clamp(21px,1.9vw,31px)/1.15 DomGarriManor,serif}\r\n.dg-print span:after{content:\"\";width:13px;height:13px;background:linear-gradient(currentColor,currentColor) center / 100% 1px no-repeat,linear-gradient(currentColor,currentColor) center / 1px 100% no-repeat;color:var(--gold)}\r\n@media(hover:hover) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) .dg-print:hover img{transform:translateY(-5px);filter:brightness(1.09)}}\r\n#dg-viewer{width:min(94vw,1060px);color:var(--paper);max-height:97dvh;overflow:auto;overscroll-behavior:contain}\r\n#dg-viewer::backdrop{background:#010a15ed}\r\n.dg-close,.dg-ribbon button{width:46px;height:46px;flex-shrink:0;border:1px solid #d5b987bd;border-radius:50%;font:24px/1 Georgia,serif;background:#04101ae6;color:var(--gold)}\r\n.dg-close{display:block;margin:2px 3px 9px auto}\r\n.dg-focus{touch-action:pan-y pinch-zoom}\r\n.dg-focus img{display:block;max-height:calc(93dvh - 130px);width:100%;height:auto;object-fit:contain}\r\n.dg-ribbon{display:flex;justify-content:center;align-items:center;gap:14px;margin:13px 3px 5px}\r\n#dg-caption{font:600 clamp(18px,2.1vw,30px)/1.12 DomGarriManor,serif;min-width:min(320px,40vw)}\r\n@media(max-width:680px){\r\n .brand img[width=\"62\"]{width:47px;margin-right:-3px}\r\n .theatre:after{background:linear-gradient(180deg,var(--night),transparent 14%,transparent 31%,#030f19d1 62%,var(--night) 98%)}\r\n .dg-album{grid-template-columns:1fr 1fr;gap:22px 10px;margin:25px auto}\r\n .dg-print img{aspect-ratio:1.12}\r\n .dg-print span:after{display:none}\r\n .dg-print span{font-size:clamp(17px,4.6vw,23px);line-height:1.18;padding:11px 6px 15px}\r\n .dg-print:not(:first-child) span:after{display:none}\r\n}\r\n@media(min-width:560px) and (max-height:500px){.brand img[width=\"62\"]{width:42px}}\r\n\r\n.dg-print[data-photo=\"0\"] img{object-position:30% center}\r\n.dg-print[data-photo=\"1\"] img{object-position:46% center}\r\n.dg-print[data-photo=\"2\"] img{object-position:54% center}\r\n.dg-album{row-gap:clamp(23px,3vw,54px)}\r\n.arrival .door-scene{background:#040e19;overflow:hidden}\r\n.arrival .door-scene>img{display:block;position:absolute;right:5%;top:0;width:54%;height:100%;object-fit:cover;object-position:50% 48%;mask-image:linear-gradient(90deg,transparent 0,#000 27%,#000 85%,transparent)}\r\n.arrival .door-scene:after{background:linear-gradient(90deg,#030f1aec,transparent 69%)}\r\n@media(max-width:680px){\r\n .arrival .door-scene>img{right:0;width:100%;object-position:center 45%;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}\r\n .dg-print{min-height:100%;display:flex;flex-direction:column;justify-content:flex-start;align-items:center}\r\n .dg-print span{margin:auto;min-height:57px;line-height:1.14;text-wrap:balance}\r\n}\r\n\r\n/* Brass photo mounts, handwritten captions and a movement of the lantern. */\r\n#guests {scroll-margin-top:78px;background:linear-gradient(180deg,transparent 0%,#101b25 40%,#101a23 72%,transparent)}\r\n.dg-album{max-width:1360px;gap:clamp(20px,3vw,52px);padding:4px 1.8%}\r\n.dg-print {--lean:-1.1deg;--brass:#e9c78e;--mat:#111d27; background:var(--mat);border:1px solid #aa865948;padding:10px 10px 0;box-shadow:0 12px 24px #0005, inset 0 0 0 4px var(--mat),inset 0 0 0 5px #b3956336;transform:rotate(var(--lean));transition:transform .55s var(--ease),box-shadow .45s}\r\n.dg-print:nth-child(2n){--lean:.9deg}\r\n.dg-print:nth-child(3){--lean:-.65deg}\r\n.dg-print:nth-child(4){--lean:1.15deg}\r\n.dg-print img{margin:0;width:100%;aspect-ratio:1.51;filter:sepia(.13) brightness(.98);border:1px solid #a48a61;outline:1px solid #120e0b}\r\n.dg-print:before,.dg-print:after{\r\n width:clamp(28px,3.8vw,52px);height:auto;aspect-ratio:1;\r\n inset:3px auto auto 3px; border:0;\r\n background:linear-gradient(135deg,#896534 0%,#ebcd8b 16%,#c39653 22%,#55412b 23% 26%,#ffe8ac 27%,#9d692c 34%,#f3d9a1 35%,#d1a459 38%,#684218 43%,transparent 44%),\r\n linear-gradient(135deg,transparent 46%,#d3a454 47%,#d3a454 48%,transparent 49%);\r\n clip-path:polygon(0 0,100% 0,0 100%)\r\n}\r\n.dg-print:after{inset:auto 3px 3px auto}\r\n.dg-print span{font:400 clamp(23px,2.1vw,36px)/1.2 DomGarriInk,cursive;color:#f5dcad;padding:11px 6px 15px}\r\n.dg-print span:after{display:none}\r\n.dg-print:focus-visible{outline:2px solid #ffde9a;outline-offset:6px}\r\n#dg-viewer .dg-focus img{border:0}\r\n@media(min-width:681px) and (hover:hover) and (prefers-reduced-motion:no-preference){\r\n .dg-page:not(.still) .dg-print:is(:hover,:focus-visible){transform:translateY(-6px) rotate(0) scale(1.025);box-shadow:0 18px 35px #0009,inset 0 0 0 4px var(--mat),inset 0 0 0 5px #be9b66}\r\n .dg-page:not(.still) .dg-print:is(:hover,:focus-visible) img{transform:none;filter:none}\r\n}\r\n@media(max-width:680px){\r\n .dg-album{gap:16px 10px;padding:0}\r\n .dg-print{padding:7px 7px 0;box-shadow:0 8px 14px #0005}\r\n .dg-print span{font:600 clamp(16px,4.2vw,21px)/1.14 DomGarriManor,serif;padding:10px 7px 13px;min-height:60px;text-align:center}\r\n .dg-print img{aspect-ratio:1.22}\r\n .dg-print:before,.dg-print:after{width:24px}\r\n}\r\n@media(prefers-reduced-motion:reduce){.dg-print,.dg-print img{transition:none}}\r\n\r\n/* Headings are finished lettering from the supplied visual identity. Text remains in each heading. */\r\n.dg-page{--gold:#e2cb81;--warm:#f1e4ae;--paper:#fff8e6}\r\n.passage:not([hidden]){background:linear-gradient(112deg,#18141c,#241827 45%,#1b1818);border-bottom-color:#e2cb815c}\r\n.passage .outline:before{background:linear-gradient(135deg,#4f070e,#93121e 64%,#4f070e)}\r\n.passage a[href=\"#home\"] img{width:48px;height:auto;display:block;margin-block:-5px}\r\n#programs{background:linear-gradient(180deg,var(--night),#21182b 25%,#301d35 59%,#171521 88%,var(--night))}\r\n#guests{background:linear-gradient(180deg,var(--night),#24172c 23%,#46264f 50%,#201426 82%,var(--night))}\r\n#visit{background:linear-gradient(180deg,var(--night),#092521 38%,#092521 63%,var(--night))}\r\n#halls{background:linear-gradient(180deg,transparent,#211726 20%,var(--night) 55%);scroll-margin-top:76px}\r\n#halls .theatre{background-color:var(--night)}\r\n#guests .dg-print{background-color:#1b1818}\r\n.dg-pass{color:var(--warm);display:inline-block;text-decoration:underline;text-decoration-color:#e2cb8166;text-underline-offset:.25em}\r\n.dg-pass:hover{color:white}\r\n.dg-literal{position:absolute;width:1px;height:1px;clip-path:inset(50%);white-space:nowrap;overflow:hidden}\r\n.dg-word{display:inline-block;vertical-align:middle;overflow:visible;max-width:100%;height:auto;pointer-events:none}\r\n.dg-word path{stroke:currentColor;stroke-width:6;stroke-linejoin:round}\r\nh2.dg-sign{font-size:clamp(35px,4.52vw,82px);line-height:1.16;word-spacing:.06em;color:#fcf1d5}\r\nh2.dg-sign#gallery-title{font-size:clamp(30px,3.8vw,72px);color:var(--warm)}\r\n@media(max-width:850px){.dg-word path{stroke-width:10}\r\n h2.dg-sign#heading,h2.dg-sign#halls-title,h2.dg-sign#guest-heading{font-size:clamp(31px,8.75vw,48px)}\r\n h2.dg-sign#gallery-title{font-size:clamp(22px,6.6vw,36px)}\r\n h2.dg-sign#answers-title,h2.dg-sign#visit-title{font-size:clamp(25px,7.8vw,40px)}\r\n .passage a[href=\"#home\"] img{width:41px}\r\n}\r\n\r\n/* Both versions of the same invitation stay in the document. */\r\n.dg-page:has(.feast[data-dg-target]){scroll-behavior:auto}\r\n#occasions-film{outline:none;margin-top:24px}\r\n.art-direction{\r\n position:absolute;z-index:2;inset:12px 7% auto;display:flex;align-items:center;\r\n gap:clamp(16px,2.4vw,48px);color:var(--warm);line-height:1.15\r\n}\r\n.art-direction>span,.art-direction a,.art-direction b{display:flex;align-items:center}\r\n.art-direction>span{gap:16px;font:600 clamp(23px,1.9vw,34px)/1.2 DomGarriManor,serif}\r\n.art-direction i{font:500 .78em/1 DomGarriManor,serif;letter-spacing:.035em;color:var(--gold)}\r\n.art-direction i:after{content:\"\";margin-left:16px;border-right:1px solid #edc58099}\r\n.art-direction b{flex:1;gap:12px;color:var(--gold)}\r\n.art-direction b:before,.art-direction b:after{content:\"\";height:1px;flex:1;background:linear-gradient(90deg,#d9a96630,#edc58096)}\r\n.art-direction b:after{transform:rotate(180deg)}\r\n.art-direction b .icon{width:13px;height:20px}\r\n.art-direction a{min-height:44px;gap:12px;font-size:clamp(14px,1.06vw,17px);font-weight:600;color:var(--paper)}\r\n.art-direction a .icon{width:19px;height:19px;transform:rotate(90deg);color:var(--gold)}\r\n#occasions-film .art-direction a .icon{transform:rotate(-90deg)}\r\n.art-direction a:is(:hover,:focus-visible){color:var(--warm)}\r\n.banquet.film-still img{object-position:68% 46%}\r\n.banquet.film-still{mask-image:linear-gradient(transparent,#000 15%,#000 85%,transparent)}\r\n.banquet.film-still:after{\r\n background:linear-gradient(90deg,#040e19ed,#030d17bd 29%,#05102069 42%,transparent 55%),\r\n linear-gradient(0deg,#040e1966,transparent 23%)\r\n}\r\n#event-film-go{max-width:100%}\r\n@media(min-width:826px) and (max-width:1150px){\r\n .banquet.film-still img{object-position:76% 45%}\r\n .banquet.film-still:after{z-index:2;background:linear-gradient(90deg,#040d19f7,#030d17d9 32%,#03101ab8 41%,transparent 59%)}\r\n #occasions-film .event-copy{width:37vw}\r\n}\r\n@media(max-width:825px){\r\n .art-direction{position:relative;inset:auto;width:100%;gap:12px}\r\n .art-direction>span{gap:10px;font-size:clamp(20px,5.2vw,26px)}\r\n .art-direction i:after{margin-left:10px}\r\n .art-direction a{font-size:13px;gap:6px}\r\n .art-direction b{gap:6px}\r\n .art-direction b .icon{width:10px}\r\n #occasions-film{margin-top:48px}\r\n .banquet.film-still img{object-position:88% 50%}\r\n .banquet.film-still{mask-image:linear-gradient(transparent,#000 12%,#000 77%,transparent)}\r\n .banquet.film-still:after{display:none}\r\n #event-film-go{margin:auto}\r\n}\r\n@media(max-width:365px){\r\n .art-direction{gap:7px}\r\n .art-direction>span{font-size:19px;gap:6px}\r\n .art-direction i:after{margin-left:6px}\r\n .art-direction a{font-size:13px;gap:4px}\r\n .art-direction a .icon{width:16px}\r\n .art-direction b{gap:0}\r\n .art-direction b .icon{display:none}\r\n}\r\n";
  dgRoot.innerHTML = "<div class=\"dg-page\"><div class=\"dg-document\">\r\n\r\n<svg class=\"defs\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs>\r\n\r\n<symbol id=\"i-spark\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" stroke=\"none\" d=\"M12 0C13 10 14 11 22 12 14 13 13 14 12 24 11 14 10 13 2 12 10 11 11 10 12 0Z\"/></symbol>\r\n\r\n<symbol id=\"i-watch\" viewBox=\"0 0 64 68\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\"><path d=\"M25 10a7 7 0 1 1 14 0m-9 2V7h4v5M27 7h10M4 39H0m60 0h4M32 63v4\"/><circle cx=\"32\" cy=\"38\" r=\"26\"/><circle cx=\"32\" cy=\"38\" r=\"23\" stroke-width=\".65\"/><circle cx=\"32\" cy=\"38\" r=\"19.8\" stroke-dasharray=\".1 5.08\" stroke-width=\"1.45\"/><path d=\"M32 18v4m0 32v4M12 38h4m32 0h4M32 35l-1-8 1-3 1 3-1 8m-2 2-7-5\"/><path d=\"M27 38l4-1 1-4 1 4 4 1-4 1-1 4-1-4Z\" fill=\"currentColor\"/></g></symbol>\r\n\r\n<symbol id=\"i-ticket\" viewBox=\"0 0 24 24\"><path d=\"M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6ZM15 5v2m0 3v1m0 2v1m0 3v2\"/><path d=\"m9 8 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z\" stroke-width=\".8\" fill=\"currentColor\"/></symbol>\r\n\r\n<symbol id=\"i-pin\" viewBox=\"0 0 24 24\"><path d=\"M19.5 9.5c0 5-7.5 12.5-7.5 12.5S4.5 14.5 4.5 9.5a7.5 7.5 0 1 1 15 0Z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.7\"/></symbol>\r\n\r\n<symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14m0-14L5 19\"/></symbol>\r\n\r\n<symbol id=\"i-arrow\" viewBox=\"0 0 24 24\"><path d=\"M2 12h20m-7-6q1 4 7 6-6 2-7 6\"/></symbol>\r\n\r\n<symbol id=\"i-menu\" viewBox=\"0 0 24 24\"><path d=\"M2 6h20M2 12h20M8 18h14\"/></symbol>\r\n\r\n<symbol id=\"i-star\" viewBox=\"0 0 24 24\"><path d=\"M12 0 14 9 23 12 14 15 12 24 10 15 1 12 10 9Z\" stroke-width=\"1\"/><path d=\"m4 4 16 16M4 20 20 4\" stroke-width=\".8\"/></symbol>\r\n\r\n<symbol id=\"i-book\" viewBox=\"0 0 24 24\"><path d=\"M12 7C9 4.5 6 4 2 4v14q7 0 10 3 3-3 10-3V4q-6 0-10 3v14M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1\"/></symbol>\r\n\r\n<symbol id=\"i-key\" viewBox=\"0 0 24 24\"><path d=\"m10 14-8 8m2-2 2 2m1-5 2 2m2-6q-5-6 3-7 1-7 6-3t-2 7q-1 8-7 3Z\"/><circle cx=\"16\" cy=\"8\" r=\"1.5\"/></symbol>\r\n\r\n<symbol id=\"i-potion\" viewBox=\"0 0 24 24\"><path d=\"M8 3h8v3H8zM10 6v4a6.6 6.6 0 1 0 4 0V6M6 15q3-2 6 0t6 0M12 18v1m8-13v5m-2-2h4M4 5v3M2 7h4\"/></symbol>\r\n\r\n<symbol id=\"i-party\" viewBox=\"0 0 24 24\"><path d=\"M3 19V9h18v10l-18 0ZM2 22h20M3 12c0 5 6 5 6 0 0 5 6 5 6 0 0 5 6 5 6 0M8 9V6m4 3V5m4 4V6M8 3v.1M12 2v.1M16 3v.1\"/></symbol>\r\n\r\n</defs></svg>\r\n\r\n<a class=\"skip\" href=\"#programs\">Перейти к программам</a>\r\n\r\n<main>\r\n\r\n<section class=\"hero\" id=\"home\" tabindex=\"-1\" aria-label=\"Дом Гарри в Москве\">\r\n\r\n  <div class=\"landscape\" aria-hidden=\"true\">\r\n\r\n    <picture><source media=\"(max-width: 680px)\" srcset=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/castle-sm.webp\"><img id=\"castle\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/castle.webp\" alt=\"\" width=\"1672\" height=\"941\" fetchpriority=\"high\"></picture>\r\n\r\n    <div class=\"shade\"></div><div class=\"mist\"></div>\r\n\r\n  </div>\r\n\r\n  <img id=\"courier\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/snow.webp\" width=\"1254\" height=\"1254\" alt=\"\" hidden>\r\n\r\n  <canvas id=\"sky\" aria-hidden=\"true\"></canvas>\r\n\r\n  <header class=\"mast\">\r\n\r\n    <a class=\"brand\" href=\"#home\" aria-label=\"Дом Гарри, в начало\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/mark.webp\" alt=\"\" width=\"62\" height=\"62\"><span>Дом<br>Гарри</span></a>\r\n\r\n    <nav aria-label=\"Главное меню\">\r\n\r\n      <button data-open=\"about\">О доме</button><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg>\r\n\r\n      <a href=\"#programs\">Программы</a><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg>\r\n\r\n      <a href=\"#halls\">Залы</a><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg>\r\n\r\n      <a href=\"#visit\">Цены</a><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg>\r\n\r\n      <a href=\"#where\">Как добраться</a>\r\n\r\n    </nav>\r\n\r\n    <div class=\"tools\">\r\n\r\n      <button class=\"outline\" data-open=\"tickets\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-ticket\"/></svg><span>Купить билет</span></button>\r\n\r\n      <button class=\"hamburger\" data-open=\"menu\" aria-label=\"Открыть меню\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-menu\"/></svg></button>\r\n\r\n    </div>\r\n\r\n  </header>\r\n\r\n  <div class=\"cover\">\r\n\r\n    <h1><picture><source media=\"(max-width: 680px)\" srcset=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/title-sm.webp\"><img crossorigin=\"anonymous\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/title.webp\" width=\"1250\" height=\"640\" alt=\"Мир Гарри Поттера\" fetchpriority=\"high\"></picture><canvas class=\"glint\" aria-hidden=\"true\"></canvas></h1>\r\n\r\n    <p>Экскурсии, квесты и&nbsp;праздники<br> в Москве · <a href=\"#visit\" class=\"from\">Билеты от 890 ₽</a></p>\r\n\r\n    <a href=\"#programs\" class=\"gold\">Выбрать приключение <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\r\n\r\n  </div>\r\n\r\n  <button id=\"letter\" aria-label=\"Открыть письмо из Дома Гарри\" data-open=\"letter\">\r\n\r\n    <span class=\"envelope\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/invitation.webp\" decoding=\"async\" alt=\"\" width=\"450\" height=\"250\"><i></i></span>\r\n\r\n    <span class=\"script\">Вам письмо<svg viewBox=\"0 0 56 32\" fill=\"none\" aria-hidden=\"true\"><path d=\"M52 27C8 36 4 14 23 15 42 17 26 36 5 3M5 3l1 11M5 3l11 1\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.7\"/></svg></span>\r\n\r\n  </button>\r\n\r\n  <div class=\"bar\">\r\n\r\n    <button class=\"address\" data-open=\"where\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg><span>Москва<span class=\"street\">, Верхняя Масловка, 21</span><span class=\"metro\"> · м. Динамо</span></span></button>\r\n\r\n    <a class=\"down\" href=\"#programs\" aria-label=\"Перейти к программам\"><svg viewBox=\"0 0 56 52\" fill=\"none\" stroke=\"currentColor\" aria-hidden=\"true\"><path d=\"m3 17 25 14 25-14M14 30l14 8 14-8M28 0v19\"/><path d=\"m28 7 4 7-4 8-4-8Z\" fill=\"currentColor\"/></svg></a>\r\n\r\n    <div class=\"switches\">\r\n\r\n      <button id=\"replay\" type=\"button\" aria-label=\"Повторить полёт совы\" title=\"Повторить полёт совы\" hidden><svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><path d=\"M3.3 10a9 9 0 1 1 1.8 7.7M3.3 4v6h6\"/><path d=\"m9.5 13 3.4-3.5 3.4 3.5-3.4 3.5z\" fill=\"currentColor\" stroke-width=\".5\"/></svg><span>Полёт совы</span></button>\r\n\r\n      <button id=\"sound\" aria-label=\"Включить звук\" aria-pressed=\"false\"><span class=\"wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class=\"word\">Включить звук</span></button>\r\n\r\n      <button id=\"motion\" aria-label=\"Остановить анимацию\" aria-pressed=\"false\" title=\"Остановить анимацию\"><span></span></button>\r\n\r\n    </div>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n<section class=\"programs\" id=\"programs\" aria-labelledby=\"heading\" tabindex=\"-1\">\r\n\r\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><b></b></div>\r\n\r\n  <h2 id=\"heading\" class=\"dg-sign\"><span class=\"dg-literal\">Выберите приключение</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"4.525em\" height=\"1em\" viewBox=\"0 0 4525 1000\" fill=\"currentColor\"><path d=\"M677 490C662 439 615 399 573 381C552 372 528 365 503 360C452 349 439 349 428 349C479 342 532 326 586 294C640 263 678 206 678 137C678 118 675 97 669 75C657 28 629 -6 586 -29C542 -52 492 -63 436 -63C413 -63 384 -63 347 -64C310 -65 283 -65 266 -65C239 -65 218 -65 203 -64L83 -57L88 -45H149V741H55L57 756L203 764C208 764 226 765 233 765C246 765 262 765 282 764C302 763 314 763 317 763H322C338 763 381 764 401 764C488 764 551 751 590 724C654 680 686 622 686 551C686 530 683 510 677 490ZM242 -47C301 -48 346 -49 377 -49H403C478 -48 533 -16 558 27C582 71 591 107 591 140C590 205 555 269 500 308C464 333 414 345 349 345C332 345 287 343 268 343C263 343 245 344 240 344C240 323 241 280 242 214C243 149 244 98 244 62C244 37 243 1 242 -47ZM579 637C534 722 454 747 353 747C338 747 317 746 290 745C263 744 245 743 235 743V372H238C243 372 257 371 262 371C303 368 336 367 361 367C439 367 496 380 532 406C575 437 598 493 598 552C598 584 592 612 579 637ZM1335 665C1318 717 1301 743 1286 743C1272 743 1264 723 1262 683C1260 645 1259 606 1259 567C1259 496 1262 429 1269 365H1317V356L1249 349L1172 355L1173 360L1200 362C1192 401 1188 487 1188 621C1188 655 1189 679 1190 694C1195 719 1205 739 1218 753C1230 766 1246 773 1265 773C1266 773 1274 772 1275 772C1292 769 1307 757 1320 734C1333 712 1341 690 1345 669L1335 665ZM1043 458C1038 457 1031 457 1022 457C979 457 943 472 912 503C912 498 913 487 913 484V470C913 463 914 444 914 436C914 366 897 328 863 323C860 322 857 322 852 322C807 322 761 365 742 416L753 418C772 380 791 359 812 354H815L817 353C836 353 846 391 846 468C846 484 846 505 845 531C844 557 843 573 843 580V591C843 670 865 779 959 790C964 791 971 791 980 791C1052 791 1105 742 1133 671C1143 646 1148 621 1148 596C1148 525 1108 467 1043 458ZM989 773C984 775 979 776 974 776C951 776 934 756 924 716C914 676 909 629 909 576C909 559 910 539 911 518C934 497 964 486 999 486C1034 486 1059 504 1069 531C1079 559 1081 578 1081 598C1081 633 1073 667 1058 702C1043 737 1020 761 989 773ZM2149 -61C2146 -60 2144 -60 2143 -60C2136 -3 2119 29 2067 52C2052 58 2035 62 2017 64C1980 69 1927 69 1902 72C1823 83 1766 96 1732 112C1726 115 1714 122 1697 133C1679 144 1665 152 1654 156C1623 166 1595 178 1572 193C1521 224 1482 270 1457 332C1432 394 1419 459 1419 526V534C1420 602 1432 662 1458 723C1484 784 1535 823 1606 823C1658 822 1707 805 1753 772C1844 704 1897 603 1914 502C1917 488 1918 471 1918 450C1918 411 1913 372 1902 334C1891 297 1874 264 1849 235C1824 207 1794 193 1759 193C1706 193 1643 230 1568 303C1581 281 1596 258 1614 235C1667 168 1723 133 1782 130H1791C1808 130 1835 133 1870 138C1905 143 1931 146 1949 146C1979 146 2002 145 2019 144C2052 141 2105 122 2129 83C2144 58 2152 28 2152 -8C2152 -25 2151 -43 2149 -61ZM1684 237C1712 222 1736 214 1757 214C1782 214 1802 224 1818 245C1849 287 1856 342 1856 409C1856 416 1855 431 1855 436C1846 569 1795 675 1704 752C1659 789 1622 807 1593 807C1584 807 1574 805 1563 800C1507 772 1479 712 1479 620V610C1482 535 1499 460 1528 385C1575 318 1627 269 1684 237ZM2397 671C2345 728 2296 756 2250 756C2241 756 2233 755 2228 754C2185 745 2152 719 2128 676C2104 633 2092 583 2092 525V518C2093 515 2093 510 2093 504L2361 489C2364 476 2366 459 2366 440C2366 393 2353 353 2326 320C2299 287 2264 271 2220 271C2149 271 2022 334 2019 515V524C2019 595 2036 655 2071 703C2106 751 2156 775 2222 775C2261 775 2294 768 2319 752C2344 737 2373 713 2405 679L2397 671ZM2233 284C2284 284 2309 321 2309 394C2309 421 2306 447 2301 472L2094 488C2099 429 2115 381 2142 342C2168 303 2198 284 2233 284ZM2841 295C2825 288 2808 285 2791 285C2727 285 2666 334 2631 402V393C2627 337 2606 293 2559 293C2516 293 2473 343 2460 402L2469 406C2472 388 2481 370 2495 353C2508 336 2521 327 2532 327C2551 327 2560 349 2560 392C2560 465 2555 591 2546 771C2536 950 2528 1065 2521 1118H2473L2472 1126L2561 1139L2664 1144L2665 1136L2597 1123C2607 1034 2616 884 2624 672C2670 735 2723 767 2783 767C2790 767 2796 767 2800 766C2849 761 2885 737 2908 694C2931 652 2945 602 2948 544C2948 539 2949 524 2949 517C2949 398 2913 324 2841 295ZM2872 585C2867 620 2860 650 2845 686C2829 722 2803 745 2770 745C2717 745 2662 703 2626 647C2630 530 2632 457 2632 430C2669 353 2712 314 2760 314C2767 314 2777 316 2788 319C2819 330 2841 356 2855 397C2869 438 2876 482 2876 529C2876 545 2875 564 2872 585ZM3406 671C3411 710 3438 757 3473 769C3480 772 3488 773 3496 773C3531 773 3560 744 3585 685L3577 681C3558 722 3539 743 3518 743C3513 743 3508 742 3503 739C3486 728 3477 696 3475 645C3473 595 3472 543 3472 488C3472 451 3473 398 3474 330L3560 337V329L3434 308L3344 313L3349 319L3402 324C3404 339 3405 361 3405 390C3405 407 3404 432 3403 464C3401 496 3400 518 3400 531C3377 584 3347 633 3312 679C3276 726 3244 749 3217 749H3214C3188 747 3173 723 3170 678C3169 671 3169 659 3169 644C3169 622 3171 588 3174 543C3177 498 3178 464 3178 442C3178 411 3176 382 3171 356C3166 324 3136 290 3100 290C3093 290 3087 291 3083 292C3034 304 3016 340 3003 403L3011 411C3014 400 3017 388 3021 375C3029 350 3050 315 3071 315C3073 315 3076 316 3080 317C3091 320 3096 347 3096 398C3096 425 3094 465 3091 517C3087 570 3085 600 3085 609C3085 671 3096 717 3118 747C3135 771 3157 783 3186 783C3227 783 3274 756 3301 723C3342 672 3375 619 3399 564V581C3399 613 3401 643 3406 671ZM4040 305V298L4035 295C4022 308 3993 315 3948 315C3932 315 3875 313 3861 313H3849C3824 314 3805 315 3793 315C3725 315 3685 307 3672 292L3664 294C3663 297 3661 309 3660 328L3654 403L3662 407L3675 364C3679 355 3682 336 3687 332C3691 329 3710 325 3753 325C3761 325 3785 326 3798 326L3817 327C3812 465 3810 598 3810 726V749L3777 751V755L3856 761L3914 755V751L3885 749V700C3885 543 3887 420 3891 330H3939C3971 330 3992 331 4003 334C4014 337 4023 346 4031 361L4050 415C4052 415 4054 415 4055 414L4040 314ZM4496 671C4444 728 4395 756 4349 756C4340 756 4332 755 4327 754C4284 745 4251 719 4227 676C4203 633 4191 583 4191 525V518C4192 515 4192 510 4192 504L4460 489C4463 476 4465 459 4465 440C4465 393 4452 353 4425 320C4398 287 4363 271 4319 271C4248 271 4121 334 4118 515V524C4118 595 4135 655 4170 703C4205 751 4255 775 4321 775C4360 775 4393 768 4418 752C4443 737 4472 713 4504 679L4496 671ZM4332 284C4383 284 4408 321 4408 394C4408 421 4405 447 4400 472L4193 488C4198 429 4214 381 4241 342C4267 303 4297 284 4332 284Z\"/></svg> <svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"6.108em\" height=\"1em\" viewBox=\"0 0 6108 1000\" fill=\"currentColor\"><path d=\"M72 331C75 364 79 432 84 537C89 642 92 712 92 748H49V757L100 763L209 758V753L156 748C154 686 153 546 153 329L397 338V441C397 619 399 728 402 767H358V771L428 778C431 779 460 781 515 783L516 773L469 771C465 748 463 705 463 642C463 609 464 558 465 491C466 424 467 379 467 356V335C485 334 498 334 505 334L506 324L433 313L99 314H94C84 314 66 315 41 318L42 328ZM961 295C945 288 928 285 911 285C847 285 786 334 751 402V393C747 337 726 293 679 293C636 293 593 343 580 402L589 406C592 388 601 370 615 353C628 336 641 327 652 327C671 327 680 349 680 392C680 465 675 591 666 771C656 950 648 1065 641 1118H593L592 1126L681 1139L784 1144L785 1136L717 1123C727 1034 736 884 744 672C790 735 843 767 903 767C910 767 916 767 920 766C969 761 1005 737 1028 694C1051 652 1065 602 1068 544C1068 539 1069 524 1069 517C1069 398 1033 324 961 295ZM992 585C987 620 980 650 965 686C949 722 923 745 890 745C837 745 782 703 746 647C750 530 752 457 752 430C789 353 832 314 880 314C887 314 897 316 908 319C939 330 961 356 975 397C989 438 996 482 996 529C996 545 995 564 992 585ZM1526 671C1531 710 1558 757 1593 769C1600 772 1608 773 1616 773C1651 773 1680 744 1705 685L1697 681C1678 722 1659 743 1638 743C1633 743 1628 742 1623 739C1606 728 1597 696 1595 645C1593 595 1592 543 1592 488C1592 451 1593 398 1594 330L1680 337V329L1554 308L1464 313L1469 319L1522 324C1524 339 1525 361 1525 390C1525 407 1524 432 1523 464C1521 496 1520 518 1520 531C1497 584 1467 633 1432 679C1396 726 1364 749 1337 749H1334C1308 747 1293 723 1290 678C1289 671 1289 659 1289 644C1289 622 1291 588 1294 543C1297 498 1298 464 1298 442C1298 411 1296 382 1291 356C1286 324 1256 290 1220 290C1213 290 1207 291 1203 292C1154 304 1136 340 1123 403L1131 411C1134 400 1137 388 1141 375C1149 350 1170 315 1191 315C1193 315 1196 316 1200 317C1211 320 1216 347 1216 398C1216 425 1214 465 1211 517C1207 570 1205 600 1205 609C1205 671 1216 717 1238 747C1255 771 1277 783 1306 783C1347 783 1394 756 1421 723C1462 672 1495 619 1519 564V581C1519 613 1521 643 1526 671ZM2169 724C2158 706 2151 675 2146 630C2141 586 2135 556 2127 539C2112 507 2076 490 2033 490C2010 490 1988 495 1969 505C2080 420 2166 362 2227 329H2267L2266 323L2181 312C2174 312 2150 314 2133 315L2120 316V325L2145 327C2099 388 2024 453 1920 522C1920 521 1919 507 1917 480C1915 454 1914 431 1914 411C1914 374 1917 342 1924 315L1988 312V307L1873 296C1861 296 1834 298 1791 301V310L1844 315V379C1844 574 1846 703 1849 764C1836 765 1817 766 1790 768V777L1863 785L1959 781V775L1923 771V745C1923 672 1922 604 1920 542C1923 540 1928 536 1935 531C1993 493 2047 516 2064 579C2065 583 2069 608 2075 653C2080 699 2089 730 2100 745C2121 772 2146 786 2175 786C2219 786 2258 752 2267 704L2256 699C2249 730 2229 753 2208 753C2193 753 2180 743 2169 724ZM2700 733C2700 720 2693 586 2679 331L2710 328V324L2641 319L2572 324V328L2628 332L2582 449C2551 527 2529 580 2516 609C2496 653 2471 693 2442 729C2429 746 2403 761 2380 761C2365 761 2353 755 2346 743C2345 740 2343 736 2342 729C2343 730 2345 730 2348 730C2359 730 2370 722 2370 710C2370 706 2369 702 2367 698C2364 693 2359 690 2352 690C2345 690 2340 692 2335 696C2328 701 2324 708 2324 719C2324 739 2332 754 2348 764C2359 771 2371 774 2382 774C2408 774 2440 752 2477 708L2482 702C2519 657 2553 587 2570 540C2578 517 2588 485 2601 444C2614 403 2624 373 2631 354V736C2618 737 2607 739 2596 740L2597 750H2666L2700 752L2763 745V739ZM3252 314C3203 314 3161 336 3126 379C3090 422 3067 471 3058 525L3049 523C3031 520 3014 518 2999 518C2975 518 2956 523 2943 534C2944 503 2945 451 2947 379C2945 334 2930 309 2902 304C2899 303 2894 303 2888 303C2839 303 2811 358 2807 414L2818 418C2822 381 2832 355 2847 340C2854 333 2859 330 2864 330C2874 330 2880 349 2883 388C2883 447 2884 574 2887 769H2839V776L2890 783H2983V777L2940 773V755C2940 690 2941 622 2943 551C2959 540 2982 535 3011 535C3015 535 3025 536 3028 536C3029 536 3038 537 3056 539C3055 548 3054 562 3054 580C3054 641 3069 692 3100 734C3131 777 3178 798 3243 798C3303 798 3357 760 3389 711C3420 662 3438 612 3443 573C3444 558 3445 547 3445 540C3445 436 3391 314 3252 314ZM3362 602C3347 726 3295 783 3236 783C3208 783 3182 767 3159 735C3136 703 3124 658 3124 601C3124 584 3125 567 3127 549C3142 416 3179 342 3236 328C3241 327 3246 326 3249 326C3278 326 3305 345 3330 382C3354 419 3366 471 3366 537C3366 560 3365 581 3362 602ZM3573 348C3574 355 3574 369 3575 388C3575 427 3577 443 3581 481C3585 519 3595 541 3608 568C3621 595 3644 612 3672 620C3687 624 3701 626 3714 626C3739 626 3764 620 3789 607C3839 583 3847 570 3856 559L3865 759C3849 760 3827 761 3799 764V773L3882 780L3981 775V770L3928 765C3925 693 3924 617 3924 536C3924 511 3924 477 3925 433V339L3967 337L3966 331L3925 326H3920C3900 323 3887 321 3881 319C3874 319 3847 322 3827 323L3813 324L3814 334L3844 337C3849 408 3853 476 3855 539C3819 582 3780 603 3737 603C3731 603 3726 603 3723 602C3691 598 3669 571 3661 526C3657 504 3654 484 3653 465C3651 446 3650 423 3650 396C3650 369 3650 352 3649 343C3656 342 3663 340 3668 339L3667 330H3596L3504 339V345ZM4444 671C4392 728 4343 756 4297 756C4288 756 4280 755 4275 754C4232 745 4199 719 4175 676C4151 633 4139 583 4139 525V518C4140 515 4140 510 4140 504L4408 489C4411 476 4413 459 4413 440C4413 393 4400 353 4373 320C4346 287 4311 271 4267 271C4196 271 4069 334 4066 515V524C4066 595 4083 655 4118 703C4153 751 4203 775 4269 775C4308 775 4341 768 4366 752C4391 737 4420 713 4452 679L4444 671ZM4280 284C4331 284 4356 321 4356 394C4356 421 4353 447 4348 472L4141 488C4146 429 4162 381 4189 342C4215 303 4245 284 4280 284ZM4944 754C4941 730 4937 660 4932 545C4926 430 4923 354 4923 316H4967L4966 307L4916 300L4806 305L4807 311L4860 316C4862 378 4863 438 4863 497L4618 489V434C4618 382 4616 336 4613 297H4657V292L4588 274C4580 274 4546 277 4519 280L4500 281V291L4546 293C4550 316 4552 361 4552 429C4552 461 4552 509 4551 574C4550 639 4549 684 4549 709V751C4531 751 4518 751 4510 752V761L4583 773H4662V769L4625 760C4620 711 4617 657 4617 598C4617 582 4618 542 4618 526V507L4863 515V640C4862 693 4862 730 4862 752L4821 754V760L4862 765H4867C4899 769 4916 771 4917 772C4924 772 4946 769 4962 768L4974 767V757ZM5453 671C5458 710 5485 757 5520 769C5527 772 5535 773 5543 773C5578 773 5607 744 5632 685L5624 681C5605 722 5586 743 5565 743C5560 743 5555 742 5550 739C5533 728 5524 696 5522 645C5520 595 5519 543 5519 488C5519 451 5520 398 5521 330L5607 337V329L5481 308L5391 313L5396 319L5449 324C5451 339 5452 361 5452 390C5452 407 5451 432 5450 464C5448 496 5447 518 5447 531C5424 584 5394 633 5359 679C5323 726 5291 749 5264 749H5261C5235 747 5220 723 5217 678C5216 671 5216 659 5216 644C5216 622 5218 588 5221 543C5224 498 5225 464 5225 442C5225 411 5223 382 5218 356C5213 324 5183 290 5147 290C5140 290 5134 291 5130 292C5081 304 5063 340 5050 403L5058 411C5061 400 5064 388 5068 375C5076 350 5097 315 5118 315C5120 315 5123 316 5127 317C5138 320 5143 347 5143 398C5143 425 5141 465 5138 517C5134 570 5132 600 5132 609C5132 671 5143 717 5165 747C5182 771 5204 783 5233 783C5274 783 5321 756 5348 723C5389 672 5422 619 5446 564V581C5446 613 5448 643 5453 671ZM6079 671C6027 728 5978 756 5932 756C5923 756 5915 755 5910 754C5867 745 5834 719 5810 676C5786 633 5774 583 5774 525V518C5775 515 5775 510 5775 504L6043 489C6046 476 6048 459 6048 440C6048 393 6035 353 6008 320C5981 287 5946 271 5902 271C5831 271 5704 334 5701 515V524C5701 595 5718 655 5753 703C5788 751 5838 775 5904 775C5943 775 5976 768 6001 752C6026 737 6055 713 6087 679L6079 671ZM5915 284C5966 284 5991 321 5991 394C5991 421 5988 447 5983 472L5776 488C5781 429 5797 381 5824 342C5850 303 5880 284 5915 284Z\"/></svg></h2>\r\n\r\n  <div class=\"collection\">\r\n\r\n    <button type=\"button\" class=\"program door-0\" data-open=\"0\" aria-haspopup=\"dialog\">\r\n\r\n      <span class=\"turn\"><span class=\"faces\"><span class=\"portal\"><span class=\"picture\"></span><span class=\"arch\"></span><span class=\"crest\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-book\"/></svg></span></span><span class=\"reverse\" aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-star\"/></svg><span>Примерьте мантию и прогуляйтесь по гостиным четырёх факультетов.</span><b>Подробнее</b></span></span></span>\r\n\r\n      <span class=\"caption\"><strong>Экскурсии</strong><span>Четыре зала факультетов</span><span class=\"more\">от&nbsp;1&nbsp;390&nbsp;₽<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></span><small>за гостя · 1 час</small></span>\r\n\r\n    </button>\r\n\r\n    <button type=\"button\" class=\"program door-1\" data-open=\"1\" aria-haspopup=\"dialog\">\r\n\r\n      <span class=\"turn\"><span class=\"faces\"><span class=\"portal\"><span class=\"picture\"></span><span class=\"arch\"></span><span class=\"crest\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-key\"/></svg></span></span><span class=\"reverse\" aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-star\"/></svg><span>Найдите потайные ключи и откройте последний замок вместе с командой.</span><b>Подробнее</b></span></span></span>\r\n\r\n      <span class=\"caption\"><strong>Квесты</strong><span>Тайны за семью замками</span><span class=\"more\">от&nbsp;5&nbsp;900&nbsp;₽<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></span><small>за команду</small></span>\r\n\r\n    </button>\r\n\r\n    <button type=\"button\" class=\"program door-2\" data-open=\"2\" aria-haspopup=\"dialog\">\r\n\r\n      <span class=\"turn\"><span class=\"faces\"><span class=\"portal\"><span class=\"picture\"></span><span class=\"arch\"></span><span class=\"crest\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-potion\"/></svg></span></span><span class=\"reverse\" aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-star\"/></svg><span>Выберите палочку, зелья или древние руны для своего первого урока.</span><b>Подробнее</b></span></span></span>\r\n\r\n      <span class=\"caption\"><strong>Мастер-классы</strong><span>Зелья, палочки и руны</span><span class=\"more\">от&nbsp;1&nbsp;890&nbsp;₽<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></span><small>за гостя · 45 минут</small></span>\r\n\r\n    </button>\r\n\r\n    <button type=\"button\" class=\"program door-3\" data-open=\"3\" aria-haspopup=\"dialog\">\r\n\r\n      <span class=\"turn\"><span class=\"faces\"><span class=\"portal\"><span class=\"picture\"></span><span class=\"arch\"></span><span class=\"crest\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-party\"/></svg></span></span><span class=\"reverse\" aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-star\"/></svg><span>Пригласите друзей на день рождения за праздничным столом.</span><b>Подробнее</b></span></span></span>\r\n\r\n      <span class=\"caption\"><strong>Праздники</strong><span>День рождения в Хогвартсе</span><span class=\"more\">от&nbsp;19&nbsp;900&nbsp;₽<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></span><small>за праздник</small></span>\r\n\r\n    </button>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n<div class=\"flight\" aria-hidden=\"true\">\r\n\r\n  <svg class=\"route\" width=\"100%\" height=\"100%\" fill=\"none\"><path class=\"dotted\" stroke-width=\"1.5\" stroke-dasharray=\"4 9\" stroke-linecap=\"round\"/><path class=\"trace\" stroke-width=\"2\" stroke-linecap=\"round\" pathLength=\"1\"/></svg>\r\n\r\n  <div class=\"flying\"><svg viewBox=\"-80 -50 160 110\" width=\"160\" height=\"110\" fill=\"none\">\r\n\r\n    <defs>\r\n\r\n      <linearGradient id=\"metal\" x2=\".28\" y2=\"1\"><stop stop-color=\"#ab5f1a\"/><stop offset=\".24\" stop-color=\"#ffe39b\"/><stop offset=\".38\" stop-color=\"#fff5c3\"/><stop offset=\".66\" stop-color=\"#b36720\"/><stop offset=\".82\" stop-color=\"#ffe180\"/><stop offset=\"1\" stop-color=\"#9f5319\"/></linearGradient>\r\n\r\n      <g id=\"plume\" stroke=\"#ba8035\" stroke-width=\".85\" stroke-linejoin=\"round\">\r\n\r\n        <path d=\"M5-5Q28-8 39-21Q51-28 76-43Q71-29 56-23L71-28Q66-19 51-14L62-16Q53-6 44-6L53-7Q43 1 32-1L39 2Q24 10 5 1Z\" fill=\"url(#metal)\"/>\r\n\r\n        <path d=\"M6-3Q37-3 72-40M19-4Q29 4 41-1M29-9L48-10M38-14L56-19M48-20L62-26M25-7L37-19M36-11L46-23\" stroke=\"#814314\"/>\r\n\r\n        <path d=\"M8-7Q18-14 30-13Q27-9 22-8Q18 0 10 2Z\" fill=\"url(#metal)\"/>\r\n\r\n      </g>\r\n\r\n    </defs>\r\n\r\n    <g class=\"flutter\"><use href=\"#plume\"/><use href=\"#plume\" transform=\"scale(-1 1)\"/></g>\r\n\r\n    <g transform=\"rotate(-27)\" stroke=\"url(#metal)\" stroke-width=\"5\" stroke-linejoin=\"round\">\r\n\r\n      <path d=\"M0 10V46M0 34H13V43H9M-6 17H6M-5 25H5\"/><path d=\"M0-15C-10-28-19-10-12-6C-22 4-6 14 0 7C6 14 22 4 12-6C19-10 10-28 0-15Z\" fill=\"#391319\"/>\r\n\r\n      <path d=\"m0-14 8 10-8 10-8-10Z\" fill=\"#a32413\" stroke-width=\"2\"/><path d=\"m-4-4 4-6\" stroke=\"#fff9cd\" stroke-width=\"1.5\"/>\r\n\r\n    </g>\r\n\r\n    <path d=\"M-25 16q0 12 10 12-10 0-10 12 0-12-10-12 10 0 10-12M32-27q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8\" fill=\"#fff9cc\"/>\r\n\r\n  </svg></div>\r\n\r\n</div>\r\n\r\n<section class=\"halls chapter\" id=\"halls\" aria-labelledby=\"halls-title\" tabindex=\"-1\">\r\n\r\n  <h2 id=\"halls-title\" class=\"dg-sign\"><span class=\"dg-literal\">Четыре зала факультетов</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"5.492em\" height=\"1em\" viewBox=\"0 0 5492 1000\" fill=\"currentColor\"><path d=\"M21 23C26 -22 56 -61 84 -61C102 -61 114 -47 121 -19C124 -4 126 10 126 24L119 112L117 133C112 190 109 228 109 249C109 335 127 391 164 416C199 439 233 451 268 451C298 451 328 442 357 424C415 389 439 355 446 339C445 443 444 517 444 562C444 645 445 712 448 763C436 765 404 768 351 771L352 780H471L566 770L565 765L524 763C523 719 522 654 522 567C522 292 527 91 538 -34L579 -40L578 -45L485 -42H480C477 -43 449 -43 396 -43L397 -34L455 -30C454 -28 454 -25 454 -22C451 99 448 204 447 294C443 305 432 323 409 354C385 385 344 413 300 421C292 422 286 423 282 423C238 423 207 388 199 335C196 314 195 288 195 257C195 222 199 155 206 54V44C206 11 197 -20 178 -47C159 -74 137 -88 110 -88C92 -88 73 -81 54 -66C31 -50 14 -10 10 21L21 23ZM1043 671C991 728 942 756 896 756C887 756 879 755 874 754C831 745 798 719 774 676C750 633 738 583 738 525V518C739 515 739 510 739 504L1007 489C1010 476 1012 459 1012 440C1012 393 999 353 972 320C945 287 910 271 866 271C795 271 668 334 665 515V524C665 595 682 655 717 703C752 751 802 775 868 775C907 775 940 768 965 752C990 737 1019 713 1051 679L1043 671ZM879 284C930 284 955 321 955 394C955 421 952 447 947 472L740 488C745 429 761 381 788 342C814 303 844 284 879 284ZM1496 305V298L1491 295C1478 308 1449 315 1404 315C1388 315 1331 313 1317 313H1305C1280 314 1261 315 1249 315C1181 315 1141 307 1128 292L1120 294C1119 297 1117 309 1116 328L1110 403L1118 407L1131 364C1135 355 1138 336 1143 332C1147 329 1166 325 1209 325C1217 325 1241 326 1254 326L1273 327C1268 465 1266 598 1266 726V749L1233 751V755L1312 761L1370 755V751L1341 749V700C1341 543 1343 420 1347 330H1395C1427 330 1448 331 1459 334C1470 337 1479 346 1487 361L1506 415C1508 415 1510 415 1511 414L1496 314ZM2135 665C2118 717 2101 743 2086 743C2072 743 2064 723 2062 683C2060 645 2059 606 2059 567C2059 496 2062 429 2069 365H2117V356L2049 349L1972 355L1973 360L2000 362C1992 401 1988 487 1988 621C1988 655 1989 679 1990 694C1995 719 2005 739 2018 753C2030 766 2046 773 2065 773C2066 773 2074 772 2075 772C2092 769 2107 757 2120 734C2133 712 2141 690 2145 669L2135 665ZM1843 458C1838 457 1831 457 1822 457C1779 457 1743 472 1712 503C1712 498 1713 487 1713 484V470C1713 463 1714 444 1714 436C1714 366 1697 328 1663 323C1660 322 1657 322 1652 322C1607 322 1561 365 1542 416L1553 418C1572 380 1591 359 1612 354H1615L1617 353C1636 353 1646 391 1646 468C1646 484 1646 505 1645 531C1644 557 1643 573 1643 580V591C1643 670 1665 779 1759 790C1764 791 1771 791 1780 791C1852 791 1905 742 1933 671C1943 646 1948 621 1948 596C1948 525 1908 467 1843 458ZM1789 773C1784 775 1779 776 1774 776C1751 776 1734 756 1724 716C1714 676 1709 629 1709 576C1709 559 1710 539 1711 518C1734 497 1764 486 1799 486C1834 486 1859 504 1869 531C1879 559 1881 578 1881 598C1881 633 1873 667 1858 702C1843 737 1820 761 1789 773ZM2587 295C2571 288 2554 285 2537 285C2473 285 2412 334 2377 402V393C2373 337 2352 293 2305 293C2262 293 2219 343 2206 402L2215 406C2218 388 2227 370 2241 353C2254 336 2267 327 2278 327C2297 327 2306 349 2306 392C2306 465 2301 591 2292 771C2282 950 2274 1065 2267 1118H2219L2218 1126L2307 1139L2410 1144L2411 1136L2343 1123C2353 1034 2362 884 2370 672C2416 735 2469 767 2529 767C2536 767 2542 767 2546 766C2595 761 2631 737 2654 694C2677 652 2691 602 2694 544C2694 539 2695 524 2695 517C2695 398 2659 324 2587 295ZM2618 585C2613 620 2606 650 2591 686C2575 722 2549 745 2516 745C2463 745 2408 703 2372 647C2376 530 2378 457 2378 430C2415 353 2458 314 2506 314C2513 314 2523 316 2534 319C2565 330 2587 356 2601 397C2615 438 2622 482 2622 529C2622 545 2621 564 2618 585ZM3151 671C3099 728 3050 756 3004 756C2995 756 2987 755 2982 754C2939 745 2906 719 2882 676C2858 633 2846 583 2846 525V518C2847 515 2847 510 2847 504L3115 489C3118 476 3120 459 3120 440C3120 393 3107 353 3080 320C3053 287 3018 271 2974 271C2903 271 2776 334 2773 515V524C2773 595 2790 655 2825 703C2860 751 2910 775 2976 775C3015 775 3048 768 3073 752C3098 737 3127 713 3159 679L3151 671ZM2987 284C3038 284 3063 321 3063 394C3063 421 3060 447 3055 472L2848 488C2853 429 2869 381 2896 342C2922 303 2952 284 2987 284ZM3800 520C3788 517 3774 515 3758 515C3741 515 3724 517 3705 522C3725 518 3754 499 3763 487C3792 450 3807 413 3807 378C3807 329 3770 291 3718 283C3707 282 3700 281 3695 281C3648 281 3605 298 3564 333L3551 259L3546 260L3549 376C3549 381 3555 412 3567 468L3577 467L3572 394C3573 393 3575 388 3580 379C3589 360 3589 362 3598 347C3609 329 3619 317 3636 308C3651 299 3666 295 3679 295C3712 295 3737 320 3741 365C3742 368 3742 376 3742 388C3742 474 3700 529 3615 554L3618 568C3657 551 3693 543 3724 543C3762 543 3788 552 3802 571C3821 594 3830 626 3830 666C3830 714 3819 757 3798 795C3786 817 3767 838 3742 858C3716 878 3688 888 3658 888H3651C3574 884 3539 834 3539 789V785C3542 756 3561 726 3590 721C3593 720 3596 720 3601 720C3624 720 3639 729 3646 748C3634 748 3623 753 3614 764C3611 769 3610 774 3610 779V784C3613 795 3618 802 3627 804H3631C3643 804 3652 798 3659 787C3663 779 3665 771 3665 764C3665 741 3651 725 3624 714C3613 710 3603 708 3593 708C3552 708 3525 745 3525 792C3525 801 3526 811 3528 820C3541 876 3603 905 3664 905C3740 905 3799 880 3842 831C3881 787 3908 720 3908 665C3908 633 3898 603 3878 574C3857 546 3831 528 3800 520ZM4434 738C4419 748 4404 753 4390 753C4356 753 4339 712 4339 631V498C4339 351 4289 278 4188 278C4132 278 4083 307 4071 346C4070 350 4069 354 4069 358C4069 369 4071 376 4076 380C4081 385 4088 387 4098 387C4103 387 4108 386 4111 384C4119 378 4123 369 4123 357C4123 356 4122 351 4122 350C4121 337 4115 328 4104 323C4123 303 4146 293 4174 293H4182C4217 296 4240 312 4251 340C4262 368 4264 380 4267 408C4267 411 4268 413 4268 416C4272 452 4274 489 4274 528C4250 492 4200 469 4152 469C4113 469 4080 483 4051 511C4022 540 4008 575 4008 617V624C4009 679 4030 721 4051 741C4088 774 4131 780 4153 779C4217 779 4257 726 4277 657C4283 735 4313 774 4368 774C4395 774 4419 764 4440 745L4434 738ZM4157 762C4110 759 4076 708 4072 612V605C4072 528 4122 488 4174 488C4179 488 4186 489 4194 490C4223 496 4249 515 4274 548V596C4272 631 4260 668 4239 705C4218 743 4190 762 4157 762ZM4865 733C4865 720 4858 586 4844 331L4875 328V324L4806 319L4737 324V328L4793 332L4747 449C4716 527 4694 580 4681 609C4661 653 4636 693 4607 729C4594 746 4568 761 4545 761C4530 761 4518 755 4511 743C4510 740 4508 736 4507 729C4508 730 4510 730 4513 730C4524 730 4535 722 4535 710C4535 706 4534 702 4532 698C4529 693 4524 690 4517 690C4510 690 4505 692 4500 696C4493 701 4489 708 4489 719C4489 739 4497 754 4513 764C4524 771 4536 774 4547 774C4573 774 4605 752 4642 708L4647 702C4684 657 4718 587 4735 540C4743 517 4753 485 4766 444C4779 403 4789 373 4796 354V736C4783 737 4772 739 4761 740L4762 750H4831L4865 752L4928 745V739ZM5461 738C5446 748 5431 753 5417 753C5383 753 5366 712 5366 631V498C5366 351 5316 278 5215 278C5159 278 5110 307 5098 346C5097 350 5096 354 5096 358C5096 369 5098 376 5103 380C5108 385 5115 387 5125 387C5130 387 5135 386 5138 384C5146 378 5150 369 5150 357C5150 356 5149 351 5149 350C5148 337 5142 328 5131 323C5150 303 5173 293 5201 293H5209C5244 296 5267 312 5278 340C5289 368 5291 380 5294 408C5294 411 5295 413 5295 416C5299 452 5301 489 5301 528C5277 492 5227 469 5179 469C5140 469 5107 483 5078 511C5049 540 5035 575 5035 617V624C5036 679 5057 721 5078 741C5115 774 5158 780 5180 779C5244 779 5284 726 5304 657C5310 735 5340 774 5395 774C5422 774 5446 764 5467 745L5461 738ZM5184 762C5137 759 5103 708 5099 612V605C5099 528 5149 488 5201 488C5206 488 5213 489 5221 490C5250 496 5276 515 5301 548V596C5299 631 5287 668 5266 705C5245 743 5217 762 5184 762Z\"/></svg> <svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"5.47em\" height=\"1em\" viewBox=\"0 0 5470 1000\" fill=\"currentColor\"><path d=\"M622 436C611 404 593 377 566 354C539 332 512 321 483 321C442 321 409 335 383 364V268V265V262V259V256C383 253 384 247 384 246C384 244 383 232 381 210C393 208 407 205 424 202L422 193H358L273 203L274 208L315 210L324 355C310 339 289 331 260 331C257 331 251 332 250 332C199 337 154 357 114 392C73 428 48 474 39 529C36 548 34 570 34 593C34 661 56 718 85 747C113 776 141 791 164 794C169 795 177 795 187 795C232 795 275 776 314 738C302 981 293 1129 286 1180L231 1182L230 1186L336 1196C348 1196 373 1195 412 1192V1185L367 1181V1167C367 1116 370 980 377 760C397 777 424 785 457 785C521 785 584 751 611 680C629 631 638 584 638 539C638 501 633 467 622 436ZM315 717C289 751 258 768 223 768C156 768 104 698 104 581C104 574 105 562 106 545C114 452 167 369 247 348C254 346 261 345 267 345C293 345 313 355 326 376V386C326 444 322 554 315 717ZM560 619C540 718 489 764 434 764C412 764 393 757 377 742V530C381 503 383 454 383 382C403 358 426 346 453 346C520 346 557 420 563 568C563 572 564 581 564 585C564 598 563 609 560 619ZM1169 738C1154 748 1139 753 1125 753C1091 753 1074 712 1074 631V498C1074 351 1024 278 923 278C867 278 818 307 806 346C805 350 804 354 804 358C804 369 806 376 811 380C816 385 823 387 833 387C838 387 843 386 846 384C854 378 858 369 858 357C858 356 857 351 857 350C856 337 850 328 839 323C858 303 881 293 909 293H917C952 296 975 312 986 340C997 368 999 380 1002 408C1002 411 1003 413 1003 416C1007 452 1009 489 1009 528C985 492 935 469 887 469C848 469 815 483 786 511C757 540 743 575 743 617V624C744 679 765 721 786 741C823 774 866 780 888 779C952 779 992 726 1012 657C1018 735 1048 774 1103 774C1130 774 1154 764 1175 745L1169 738ZM892 762C845 759 811 708 807 612V605C807 528 857 488 909 488C914 488 921 489 929 490C958 496 984 515 1009 548V596C1007 631 995 668 974 705C953 743 925 762 892 762ZM1633 724C1622 706 1615 675 1610 630C1605 586 1599 556 1591 539C1576 507 1540 490 1497 490C1474 490 1452 495 1433 505C1544 420 1630 362 1691 329H1731L1730 323L1645 312C1638 312 1614 314 1597 315L1584 316V325L1609 327C1563 388 1488 453 1384 522C1384 521 1383 507 1381 480C1379 454 1378 431 1378 411C1378 374 1381 342 1388 315L1452 312V307L1337 296C1325 296 1298 298 1255 301V310L1308 315V379C1308 574 1310 703 1313 764C1300 765 1281 766 1254 768V777L1327 785L1423 781V775L1387 771V745C1387 672 1386 604 1384 542C1387 540 1392 536 1399 531C1457 493 1511 516 1528 579C1529 583 1533 608 1539 653C1544 699 1553 730 1564 745C1585 772 1610 786 1639 786C1683 786 1722 752 1731 704L1720 699C1713 730 1693 753 1672 753C1657 753 1644 743 1633 724ZM2212 296 2158 300V305C2174 306 2187 308 2197 312C2173 416 2139 529 2095 651L1905 283C1922 280 1938 279 1953 279V273L1862 264L1766 273V282C1780 282 1795 283 1811 284L2057 753C2025 832 1998 887 1977 920C1954 955 1926 987 1893 1016C1860 1045 1826 1061 1792 1065C1789 1065 1783 1066 1780 1066C1744 1066 1704 1050 1691 1021C1686 1010 1683 999 1683 988C1683 978 1685 970 1689 965C1696 956 1704 951 1715 951C1708 957 1704 964 1704 973C1704 975 1705 978 1706 982C1710 997 1729 1008 1745 1008H1750C1764 1006 1771 998 1771 985C1771 982 1771 980 1770 978C1769 971 1766 965 1761 960C1750 943 1735 935 1717 935C1692 935 1676 948 1670 973C1669 980 1668 985 1668 988C1668 1025 1703 1061 1740 1072C1752 1075 1766 1077 1781 1077C1910 1077 2028 919 2135 603C2141 586 2150 559 2163 522C2188 449 2212 378 2233 310C2241 308 2251 307 2264 307V301ZM2662 733C2662 720 2655 586 2641 331L2672 328V324L2603 319L2534 324V328L2590 332L2544 449C2513 527 2491 580 2478 609C2458 653 2433 693 2404 729C2391 746 2365 761 2342 761C2327 761 2315 755 2308 743C2307 740 2305 736 2304 729C2305 730 2307 730 2310 730C2321 730 2332 722 2332 710C2332 706 2331 702 2329 698C2326 693 2321 690 2314 690C2307 690 2302 692 2297 696C2290 701 2286 708 2286 719C2286 739 2294 754 2310 764C2321 771 2333 774 2344 774C2370 774 2402 752 2439 708L2444 702C2481 657 2515 587 2532 540C2540 517 2550 485 2563 444C2576 403 2586 373 2593 354V736C2580 737 2569 739 2558 740L2559 750H2628L2662 752L2725 745V739ZM2996 778C3037 778 3074 760 3107 724C3139 689 3155 646 3155 597C3155 570 3149 543 3138 516C3121 476 3088 456 3039 456C3009 456 2980 463 2953 478C2952 460 2951 404 2950 387C2946 343 2920 317 2884 317C2880 317 2874 318 2866 319C2823 328 2794 373 2789 418L2797 424C2800 408 2806 391 2816 373C2826 356 2837 347 2850 347C2854 347 2858 348 2862 350C2878 359 2886 385 2886 430C2886 445 2885 474 2885 479V573C2885 650 2903 710 2927 738C2951 766 2975 778 2996 778ZM3072 694C3051 738 3029 760 3005 760C2998 760 2991 758 2984 753C2962 739 2951 690 2951 607C2951 593 2951 574 2952 550C2953 527 2953 511 2953 504V492C2968 484 2984 480 3000 480C3023 480 3042 487 3055 500C3080 525 3093 559 3093 602C3093 632 3086 663 3072 694ZM3613 305V298L3608 295C3595 308 3566 315 3521 315C3505 315 3448 313 3434 313H3422C3397 314 3378 315 3366 315C3298 315 3258 307 3245 292L3237 294C3236 297 3234 309 3233 328L3227 403L3235 407L3248 364C3252 355 3255 336 3260 332C3264 329 3283 325 3326 325C3334 325 3358 326 3371 326L3390 327C3385 465 3383 598 3383 726V749L3350 751V755L3429 761L3487 755V751L3458 749V700C3458 543 3460 420 3464 330H3512C3544 330 3565 331 3576 334C3587 337 3596 346 3604 361L3623 415C3625 415 3627 415 3628 414L3613 314ZM4069 671C4017 728 3968 756 3922 756C3913 756 3905 755 3900 754C3857 745 3824 719 3800 676C3776 633 3764 583 3764 525V518C3765 515 3765 510 3765 504L4033 489C4036 476 4038 459 4038 440C4038 393 4025 353 3998 320C3971 287 3936 271 3892 271C3821 271 3694 334 3691 515V524C3691 595 3708 655 3743 703C3778 751 3828 775 3894 775C3933 775 3966 768 3991 752C4016 737 4045 713 4077 679L4069 671ZM3905 284C3956 284 3981 321 3981 394C3981 421 3978 447 3973 472L3766 488C3771 429 3787 381 3814 342C3840 303 3870 284 3905 284ZM4522 305V298L4517 295C4504 308 4475 315 4430 315C4414 315 4357 313 4343 313H4331C4306 314 4287 315 4275 315C4207 315 4167 307 4154 292L4146 294C4145 297 4143 309 4142 328L4136 403L4144 407L4157 364C4161 355 4164 336 4169 332C4173 329 4192 325 4235 325C4243 325 4267 326 4280 326L4299 327C4294 465 4292 598 4292 726V749L4259 751V755L4338 761L4396 755V751L4367 749V700C4367 543 4369 420 4373 330H4421C4453 330 4474 331 4485 334C4496 337 4505 346 4513 361L4532 415C4534 415 4536 415 4537 414L4522 314ZM4829 276C4781 276 4739 290 4704 319C4633 377 4607 458 4607 535C4607 574 4619 624 4644 673C4669 722 4719 760 4779 760C4937 760 4997 616 4997 500C4997 444 4982 393 4951 346C4920 299 4880 276 4829 276ZM4788 745C4729 745 4684 688 4684 564C4684 479 4700 411 4731 362C4762 313 4795 288 4830 288C4833 288 4838 289 4843 290C4898 304 4926 378 4926 511C4926 584 4911 641 4882 682C4853 724 4821 745 4788 745ZM5419 633C5417 609 5404 586 5381 563C5357 540 5325 529 5284 529H5276C5355 508 5394 471 5394 418C5394 415 5393 408 5393 405C5385 342 5331 311 5231 311H5213H5150C5149 311 5124 312 5077 314V319L5107 323C5107 328 5108 349 5110 387C5111 425 5113 470 5115 521C5117 572 5118 616 5118 652C5118 703 5116 736 5113 752L5059 754V759L5156 770C5161 770 5172 769 5176 769H5184C5196 769 5224 771 5236 771C5246 771 5258 770 5271 768C5315 761 5347 752 5366 739C5401 718 5419 684 5419 639V633ZM5309 352C5328 369 5337 391 5337 418C5337 439 5331 459 5319 478C5295 516 5266 526 5183 529H5175C5173 434 5171 366 5168 325C5169 325 5174 324 5175 324C5194 322 5210 321 5225 321C5258 321 5286 331 5309 352ZM5355 650C5355 697 5340 728 5310 744C5291 754 5268 759 5239 759C5217 759 5197 757 5180 752C5178 646 5177 576 5176 543C5193 540 5210 539 5228 539C5284 539 5324 557 5338 584C5352 611 5355 627 5355 646Z\"/></svg></h2>\r\n\r\n  <div class=\"house-tabs\" role=\"group\" aria-label=\"Выберите зал\">\r\n\r\n  <button data-hall=\"0\" aria-pressed=\"true\"><i></i>Гриффиндор</button>\r\n\r\n  <button data-hall=\"1\" aria-pressed=\"false\"><i></i>Слизерин</button>\r\n\r\n  <button data-hall=\"2\" aria-pressed=\"false\"><i></i>Когтевран</button>\r\n\r\n  <button data-hall=\"3\" aria-pressed=\"false\"><i></i>Пуффендуй</button>\r\n\r\n  </div>\r\n\r\n  <div class=\"theatre\" data-room=\"0\">\r\n\r\n    <div class=\"rooms\" aria-hidden=\"true\"><div class=\"room room0\"><i><img alt=\"\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/scarlet.webp\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room1\"><i><img alt=\"\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/pines.webp\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room2\"><i><img alt=\"\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/tower.webp\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room3\"><i><img alt=\"\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/amber.webp\" loading=\"lazy\" decoding=\"async\"></i></div></div>\r\n\r\n    <div class=\"lit\" aria-hidden=\"true\"></div>\r\n\r\n    <div class=\"embers\" aria-hidden=\"true\"></div>\r\n\r\n    <div class=\"scene-text\" aria-live=\"polite\">\r\n\r\n      <h3>Гриффиндор</h3><p>Садитесь поудобнее у камина. Под какой подушкой вы бы спрятали письмо из Хогвартса?</p>\r\n\r\n    </div>\r\n\r\n    <div class=\"controls\"><button aria-label=\"Предыдущий зал\" id=\"prev\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></button><span id=\"counter\">01 / 04</span><button aria-label=\"Следующий зал\" id=\"next\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></button></div>\r\n\r\n  </div>\r\n\r\n  <div class=\"hall-links\"><span>Фотографии Дома Гарри</span><a href=\"#visit\">Подобрать билет <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\">Ещё фото залов <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\r\n\r\n</section>\r\n\r\n<section class=\"chapter gallery\" id=\"portraits\" tabindex=\"-1\" aria-labelledby=\"gallery-title\">\r\n\r\n  <h2 id=\"gallery-title\" class=\"dg-sign\"><span class=\"dg-literal\">Живые портреты</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"8.105em\" height=\"1em\" viewBox=\"0 0 8105 1000\" fill=\"currentColor\"><path d=\"M364 146H648V166L641 173H623Q585 173 563 193L567 251V584L870 305H874V301Q874 285 822 281L796 285L789 262V259H1037L1044 266L1037 281L1033 278H1018Q957 278 859 394L763 483Q842 883 855 897Q879 919 966 932L970 951L700 955L696 951Q696 932 737 932Q782 917 782 905Q745 678 730 518H726L563 661V700Q571 746 641 746L645 750V754L637 761L382 758L379 754V750Q456 735 456 719V595L323 483H319Q305 640 268 874Q280 889 349 905L353 916L342 920L79 916V912Q79 885 153 885Q212 865 212 800L286 444Q82 251 72 251Q58 243 31 243H20L17 247H13L5 227L9 224H260V227L253 251L224 247Q175 252 175 266V270L416 491L456 526V313Q456 189 434 189Q371 163 371 158L364 150ZM1577 295H1629V300L1621 309H1589L1557 323L1565 717Q1565 736 1609 751V760H1460V755Q1460 747 1525 736L1529 732V727L1537 338L1200 755H1196Q1184 738 1184 722V556L1188 361Q1188 336 1116 323V300H1309L1316 309Q1308 323 1260 323Q1212 342 1212 356V636Q1477 300 1485 300ZM1677 307H1823H1974Q2110 332 2103 420Q2096 509 2029 534Q2096 574 2100 654Q2103 733 2022 768L1694 761V755Q1781 761 1802 739V534L1798 347Q1798 310 1690 319ZM1856 342V522H1961Q2032 493 2023 412Q2014 330 1898 332ZM1860 554 1863 735 1923 741Q2022 744 2033 668Q2044 591 1972 545ZM2136 300H2324V305Q2324 314 2288 314Q2265 324 2265 351V704L2274 718L2347 723Q2450 723 2469 593V574Q2469 463 2357 444Q2314 439 2314 430L2321 421H2334Q2525 421 2525 607Q2525 694 2426 741L2294 737H2192L2143 741V737Q2143 724 2196 714L2202 699V356Q2202 309 2130 309ZM2543 324H2734V333H2731Q2702 333 2675 347V756Q2677 770 2702 770H2728L2734 779L2731 784L2728 779H2596L2557 784V779L2563 770H2586Q2611 770 2616 751V357Q2616 338 2557 333H2543ZM3207 434 3200 272H3180Q3184 311 3145 308L2805 313L2813 324Q2872 331 2891 343V730Q2887 758 2833 758L2830 770L3048 764Q3081 773 3086 799H3098L3100 669L3084 678Q3078 743 3040 739Q2952 752 2952 721V578Q3013 562 3026 574L3033 642L3045 645Q3045 541 3051 487L3036 490L3029 541Q2967 550 2959 532L2955 334L3142 331Q3196 327 3190 419ZM3566 300H3597L3950 295L3954 300Q3950 323 3938 323L3923 319Q3900 328 3900 338Q3907 732 3912 732Q3927 744 3973 751V760H3819L3812 751Q3854 746 3881 732L3870 352L3873 338L3858 328L3708 333H3666L3669 366L3673 722Q3689 736 3720 746V751H3574V741Q3596 741 3616 722L3612 509V347Q3592 314 3570 314L3566 309ZM4272 316Q4454 295 4545 367Q4636 439 4616 533Q4596 627 4518 697Q4441 768 4269 760Q4097 753 4058 629Q4019 506 4091 418Q4163 330 4272 316ZM4262 349Q4081 381 4077 530Q4073 678 4264 717Q4455 756 4524 645Q4593 535 4528 440Q4463 346 4262 349ZM4680 313Q4810 328 5077 313Q5258 359 5221 500Q5184 641 4942 638Q4925 633 4932 621Q5174 607 5148 459Q5122 311 4899 338Q4861 333 4857 356V714Q4864 751 4942 748L4948 760H4665L4670 748Q4751 754 4771 714V359Q4761 330 4693 333ZM5293 315H5309Q5293 345 5403 347Q5533 361 5661 351Q5734 354 5746 315L5758 303L5762 481L5748 472Q5742 377 5677 374Q5575 366 5572 387V716Q5586 748 5640 743L5648 760H5411L5416 748Q5481 745 5500 716V390Q5492 364 5359 374Q5316 369 5309 469L5300 474Q5306 361 5293 315ZM5843 313Q5973 328 6240 313Q6421 359 6384 500Q6347 641 6105 638Q6088 633 6095 621Q6337 607 6311 459Q6285 311 6063 338Q6024 333 6021 356V714Q6027 751 6105 748L6111 760H5828L5834 748Q5914 754 5934 714V359Q5924 330 5856 333ZM6871 434 6864 272H6845Q6849 311 6810 308L6470 313L6478 324Q6536 331 6555 343V730Q6552 758 6498 758L6495 770L6713 764Q6745 773 6751 799H6763L6765 669L6749 678Q6742 743 6704 739Q6616 752 6616 721V578Q6677 562 6690 574L6697 642L6710 645Q6710 541 6716 487L6700 490L6694 541Q6632 550 6623 532L6620 334L6807 331Q6861 327 6855 419ZM6934 315H6950Q6934 345 7044 347Q7174 361 7302 351Q7376 354 7387 315L7399 303L7403 481L7389 472Q7383 377 7318 374Q7216 366 7213 387V716Q7227 748 7281 743L7289 760H7052L7057 748Q7122 745 7141 716V390Q7133 364 7001 374Q6958 369 6950 469L6941 474Q6947 361 6934 315ZM7467 300H7655V305Q7655 314 7619 314Q7596 324 7596 351V704L7606 718L7678 723Q7781 723 7800 593V574Q7800 463 7688 444Q7645 439 7645 430L7652 421H7665Q7856 421 7856 607Q7856 694 7757 741L7626 737H7523L7474 741V737Q7474 724 7527 714L7533 699V356Q7533 309 7461 309ZM7875 324H8065V333H8062Q8033 333 8006 347V756Q8008 770 8033 770H8059L8065 779L8062 784L8059 779H7927L7888 784V779L7895 770H7918Q7942 770 7947 751V357Q7947 338 7888 333H7875Z\"/></svg></h2>\r\n\r\n  <div class=\"wall\" id=\"paintings\">\r\n\r\n    <button class=\"portrait\" data-portrait=\"1\" type=\"button\" aria-label=\"Спросить Гарри Поттера\" aria-controls=\"whisper\">\r\n\r\n      <span class=\"frame\"><span class=\"painting\" aria-hidden=\"true\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/masters.webp\" width=\"1344\" height=\"756\" alt=\"\" decoding=\"async\" loading=\"lazy\"></span></span>\r\n\r\n      <span class=\"brass\">Гарри Поттер</span>\r\n\r\n    </button>\r\n\r\n    <button class=\"orrery\" type=\"button\" aria-label=\"Перевести волшебные часы\" aria-controls=\"whisper\">\r\n\r\n      <canvas class=\"dial\" width=\"520\" height=\"520\" aria-hidden=\"true\"></canvas>\r\n\r\n    </button>\r\n\r\n    <button class=\"portrait\" data-portrait=\"2\" type=\"button\" aria-label=\"Спросить Альбуса Дамблдора\" aria-controls=\"whisper\">\r\n\r\n      <span class=\"frame\"><span class=\"painting\" aria-hidden=\"true\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/masters.webp\" width=\"1344\" height=\"756\" alt=\"\" decoding=\"async\" loading=\"lazy\"></span></span>\r\n\r\n      <span class=\"brass\">Альбус Дамблдор</span>\r\n\r\n    </button>\r\n\r\n  </div>\r\n\r\n  <p id=\"whisper\" aria-live=\"polite\" aria-atomic=\"true\">Коснитесь портрета, чтобы прочитать его совет</p>\r\n\r\n  <button type=\"button\" class=\"souvenir\" data-open=\"souvenir\" aria-haspopup=\"dialog\">\r\n\r\n    <svg aria-hidden=\"true\" viewBox=\"0 0 34 25\" width=\"31\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"><rect x=\"1\" y=\"2\" width=\"32\" height=\"21\" rx=\"1\"/><path d=\"M1 3l16 12L33 3M1 22l12-10m8 0 12 10\"/><circle cx=\"17\" cy=\"14\" r=\"3\" fill=\"#762217\"/></svg>\r\n\r\n    Открытка с Гарри и Дамблдором\r\n\r\n  </button>\r\n\r\n</section>\r\n\r\n<section id=\"visit\" class=\"visit chapter\" aria-labelledby=\"visit-title\" tabindex=\"-1\">\r\n\r\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><b></b></div>\r\n\r\n  <h2 id=\"visit-title\" class=\"dg-sign\"><span class=\"dg-literal\">Билеты и цены</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"6.961em\" height=\"1em\" viewBox=\"0 0 6961 1000\" fill=\"currentColor\"><path d=\"M430 333C422 332 406 332 383 332C318 332 260 334 209 339V-28C231 -30 259 -31 294 -31C415 -31 489 -19 516 6L534 146H543V-85H531L521 -62L172 -51L70 -43L68 -34L114 -28V758H79L74 770L172 777C188 778 213 779 248 779C269 779 300 779 343 778C385 777 416 776 437 776C490 776 539 762 584 732C629 703 658 665 671 616C677 594 680 573 680 553C680 405 519 338 430 333ZM378 762C336 762 285 761 225 760H211C212 707 213 665 213 636C213 600 212 549 211 484C210 419 209 377 209 358L235 356C287 351 327 348 356 348C420 348 469 360 503 384C556 421 592 485 593 549C593 585 584 626 560 675C535 724 480 761 405 762H378ZM1144 671C1149 710 1176 757 1211 769C1218 772 1226 773 1234 773C1269 773 1298 744 1323 685L1315 681C1296 722 1277 743 1256 743C1251 743 1246 742 1241 739C1224 728 1215 696 1213 645C1211 595 1210 543 1210 488C1210 451 1211 398 1212 330L1298 337V329L1172 308L1082 313L1087 319L1140 324C1142 339 1143 361 1143 390C1143 407 1142 432 1141 464C1139 496 1138 518 1138 531C1115 584 1085 633 1050 679C1014 726 982 749 955 749H952C926 747 911 723 908 678C907 671 907 659 907 644C907 622 909 588 912 543C915 498 916 464 916 442C916 411 914 382 909 356C904 324 874 290 838 290C831 290 825 291 821 292C772 304 754 340 741 403L749 411C752 400 755 388 759 375C767 350 788 315 809 315C811 315 814 316 818 317C829 320 834 347 834 398C834 425 832 465 829 517C825 570 823 600 823 609C823 671 834 717 856 747C873 771 895 783 924 783C965 783 1012 756 1039 723C1080 672 1113 619 1137 564V581C1137 613 1139 643 1144 671ZM1754 733C1754 720 1747 586 1733 331L1764 328V324L1695 319L1626 324V328L1682 332L1636 449C1605 527 1583 580 1570 609C1550 653 1525 693 1496 729C1483 746 1457 761 1434 761C1419 761 1407 755 1400 743C1399 740 1397 736 1396 729C1397 730 1399 730 1402 730C1413 730 1424 722 1424 710C1424 706 1423 702 1421 698C1418 693 1413 690 1406 690C1399 690 1394 692 1389 696C1382 701 1378 708 1378 719C1378 739 1386 754 1402 764C1413 771 1425 774 1436 774C1462 774 1494 752 1531 708L1536 702C1573 657 1607 587 1624 540C1632 517 1642 485 1655 444C1668 403 1678 373 1685 354V736C1672 737 1661 739 1650 740L1651 750H1720L1754 752L1817 745V739ZM2270 671C2218 728 2169 756 2123 756C2114 756 2106 755 2101 754C2058 745 2025 719 2001 676C1977 633 1965 583 1965 525V518C1966 515 1966 510 1966 504L2234 489C2237 476 2239 459 2239 440C2239 393 2226 353 2199 320C2172 287 2137 271 2093 271C2022 271 1895 334 1892 515V524C1892 595 1909 655 1944 703C1979 751 2029 775 2095 775C2134 775 2167 768 2192 752C2217 737 2246 713 2278 679L2270 671ZM2106 284C2157 284 2182 321 2182 394C2182 421 2179 447 2174 472L1967 488C1972 429 1988 381 2015 342C2041 303 2071 284 2106 284ZM2723 305V298L2718 295C2705 308 2676 315 2631 315C2615 315 2558 313 2544 313H2532C2507 314 2488 315 2476 315C2408 315 2368 307 2355 292L2347 294C2346 297 2344 309 2343 328L2337 403L2345 407L2358 364C2362 355 2365 336 2370 332C2374 329 2393 325 2436 325C2444 325 2468 326 2481 326L2500 327C2495 465 2493 598 2493 726V749L2460 751V755L2539 761L2597 755V751L2568 749V700C2568 543 2570 420 2574 330H2622C2654 330 2675 331 2686 334C2697 337 2706 346 2714 361L2733 415C2735 415 2737 415 2738 414L2723 314ZM3362 665C3345 717 3328 743 3313 743C3299 743 3291 723 3289 683C3287 645 3286 606 3286 567C3286 496 3289 429 3296 365H3344V356L3276 349L3199 355L3200 360L3227 362C3219 401 3215 487 3215 621C3215 655 3216 679 3217 694C3222 719 3232 739 3245 753C3257 766 3273 773 3292 773C3293 773 3301 772 3302 772C3319 769 3334 757 3347 734C3360 712 3368 690 3372 669L3362 665ZM3070 458C3065 457 3058 457 3049 457C3006 457 2970 472 2939 503C2939 498 2940 487 2940 484V470C2940 463 2941 444 2941 436C2941 366 2924 328 2890 323C2887 322 2884 322 2879 322C2834 322 2788 365 2769 416L2780 418C2799 380 2818 359 2839 354H2842L2844 353C2863 353 2873 391 2873 468C2873 484 2873 505 2872 531C2871 557 2870 573 2870 580V591C2870 670 2892 779 2986 790C2991 791 2998 791 3007 791C3079 791 3132 742 3160 671C3170 646 3175 621 3175 596C3175 525 3135 467 3070 458ZM3016 773C3011 775 3006 776 3001 776C2978 776 2961 756 2951 716C2941 676 2936 629 2936 576C2936 559 2937 539 2938 518C2961 497 2991 486 3026 486C3061 486 3086 504 3096 531C3106 559 3108 578 3108 598C3108 633 3100 667 3085 702C3070 737 3047 761 3016 773ZM4148 671C4153 710 4180 757 4215 769C4222 772 4230 773 4238 773C4273 773 4302 744 4327 685L4319 681C4300 722 4281 743 4260 743C4255 743 4250 742 4245 739C4228 728 4219 696 4217 645C4215 595 4214 543 4214 488C4214 451 4215 398 4216 330L4302 337V329L4176 308L4086 313L4091 319L4144 324C4146 339 4147 361 4147 390C4147 407 4146 432 4145 464C4143 496 4142 518 4142 531C4119 584 4089 633 4054 679C4018 726 3986 749 3959 749H3956C3930 747 3915 723 3912 678C3911 671 3911 659 3911 644C3911 622 3913 588 3916 543C3919 498 3920 464 3920 442C3920 411 3918 382 3913 356C3908 324 3878 290 3842 290C3835 290 3829 291 3825 292C3776 304 3758 340 3745 403L3753 411C3756 400 3759 388 3763 375C3771 350 3792 315 3813 315C3815 315 3818 316 3822 317C3833 320 3838 347 3838 398C3838 425 3836 465 3833 517C3829 570 3827 600 3827 609C3827 671 3838 717 3860 747C3877 771 3899 783 3928 783C3969 783 4016 756 4043 723C4084 672 4117 619 4141 564V581C4141 613 4143 643 4148 671ZM5377 899C5372 870 5353 856 5319 856C5287 856 5251 871 5234 890C5227 899 5223 907 5223 914C5223 919 5224 923 5227 926C5232 933 5238 936 5246 936C5255 936 5263 932 5270 924C5274 918 5276 911 5276 904C5276 898 5275 894 5274 891C5271 885 5267 881 5261 880C5280 871 5298 866 5315 866C5347 866 5363 883 5364 916C5364 939 5334 973 5302 980C5291 983 5279 984 5266 984C5212 984 5185 951 5185 886V882C5185 829 5210 776 5266 771L5282 770L5281 765V757H5194C5194 756 5194 722 5193 655C5192 588 5192 530 5192 480C5192 430 5193 372 5194 305H5255V297L5091 285V293L5115 296C5115 305 5114 358 5114 376C5114 400 5114 440 5115 496V620C5115 691 5114 738 5112 760H4888C4885 722 4883 687 4883 655C4883 629 4884 592 4886 543C4887 494 4888 460 4888 440C4888 365 4879 317 4860 296C4847 281 4833 274 4817 274C4781 274 4742 313 4725 370L4734 379C4738 367 4747 351 4761 332C4774 313 4785 303 4794 303C4800 303 4804 309 4807 320C4808 325 4809 338 4809 359C4809 382 4807 439 4804 530C4800 621 4798 689 4798 732V768L4774 770L4769 777L4889 787L5226 772C5204 783 5184 800 5165 823C5146 848 5136 873 5136 897C5136 944 5174 980 5226 991C5237 994 5250 995 5265 995C5328 995 5378 966 5378 914C5378 907 5378 902 5377 899ZM5733 671C5681 728 5632 756 5586 756C5577 756 5569 755 5564 754C5521 745 5488 719 5464 676C5440 633 5428 583 5428 525V518C5429 515 5429 510 5429 504L5697 489C5700 476 5702 459 5702 440C5702 393 5689 353 5662 320C5635 287 5600 271 5556 271C5485 271 5358 334 5355 515V524C5355 595 5372 655 5407 703C5442 751 5492 775 5558 775C5597 775 5630 768 5655 752C5680 737 5709 713 5741 679L5733 671ZM5569 284C5620 284 5645 321 5645 394C5645 421 5642 447 5637 472L5430 488C5435 429 5451 381 5478 342C5504 303 5534 284 5569 284ZM6233 754C6230 730 6226 660 6221 545C6215 430 6212 354 6212 316H6256L6255 307L6205 300L6095 305L6096 311L6149 316C6151 378 6152 438 6152 497L5907 489V434C5907 382 5905 336 5902 297H5946V292L5877 274C5869 274 5835 277 5808 280L5789 281V291L5835 293C5839 316 5841 361 5841 429C5841 461 5841 509 5840 574C5839 639 5838 684 5838 709V751C5820 751 5807 751 5799 752V761L5872 773H5951V769L5914 760C5909 711 5906 657 5906 598C5906 582 5907 542 5907 526V507L6152 515V640C6151 693 6151 730 6151 752L6110 754V760L6151 765H6156C6188 769 6205 771 6206 772C6213 772 6235 769 6251 768L6263 767V757ZM6924 665C6907 717 6890 743 6875 743C6861 743 6853 723 6851 683C6849 645 6848 606 6848 567C6848 496 6851 429 6858 365H6906V356L6838 349L6761 355L6762 360L6789 362C6781 401 6777 487 6777 621C6777 655 6778 679 6779 694C6784 719 6794 739 6807 753C6819 766 6835 773 6854 773C6855 773 6863 772 6864 772C6881 769 6896 757 6909 734C6922 712 6930 690 6934 669L6924 665ZM6632 458C6627 457 6620 457 6611 457C6568 457 6532 472 6501 503C6501 498 6502 487 6502 484V470C6502 463 6503 444 6503 436C6503 366 6486 328 6452 323C6449 322 6446 322 6441 322C6396 322 6350 365 6331 416L6342 418C6361 380 6380 359 6401 354H6404L6406 353C6425 353 6435 391 6435 468C6435 484 6435 505 6434 531C6433 557 6432 573 6432 580V591C6432 670 6454 779 6548 790C6553 791 6560 791 6569 791C6641 791 6694 742 6722 671C6732 646 6737 621 6737 596C6737 525 6697 467 6632 458ZM6578 773C6573 775 6568 776 6563 776C6540 776 6523 756 6513 716C6503 676 6498 629 6498 576C6498 559 6499 539 6500 518C6523 497 6553 486 6588 486C6623 486 6648 504 6658 531C6668 559 6670 578 6670 598C6670 633 6662 667 6647 702C6632 737 6609 761 6578 773Z\"/></svg></h2>\r\n\r\n  <p>Выберите программу и количество гостей.</p>\r\n\r\n  <div class=\"ticket-sheet\">\r\n\r\n    <div class=\"preferences\">\r\n\r\n      <fieldset><legend>Формат посещения</legend>\r\n\r\n      <div class=\"types\">\r\n\r\n      <label><input type=\"radio\" name=\"format\" value=\"0\" checked><span>С гидом</span></label><label><input type=\"radio\" name=\"format\" value=\"1\"><span>Без гида</span></label><label><input type=\"radio\" name=\"format\" value=\"2\"><span>Мастер-класс</span></label>\r\n\r\n      </div></fieldset>\r\n\r\n      <fieldset><legend>Когда придёте?</legend>\r\n\r\n      <div class=\"dates\"><label><input type=\"radio\" name=\"day\" value=\"0\" checked><span>В будни</span></label><label><input type=\"radio\" name=\"day\" value=\"1\"><span>В выходные</span></label></div></fieldset>\r\n\r\n      <div class=\"step\"><span>Полные билеты</span><div><button id=\"minus\" aria-label=\"Убрать полный билет\" disabled>−</button><output id=\"count\" aria-label=\"Полных билетов\">1</output><button id=\"plus\" aria-label=\"Добавить полный билет\">+</button></div></div>\r\n\r\n      <div class=\"step\" id=\"adults\"><span>Сопровождающие<small>Взрослый с ребёнком 4–14 лет · 500 ₽</small></span><div><button id=\"less\" aria-label=\"Убрать сопровождающего\" disabled>−</button><output id=\"chaperones\" aria-label=\"Сопровождающих\">0</output><button id=\"more\" aria-label=\"Добавить сопровождающего\">+</button></div></div>\r\n\r\n      <small id=\"rules\">До 15 мест. Группам от 10 человек доступен отдельный тариф по запросу.</small>\r\n\r\n    </div>\r\n\r\n    <div class=\"stub\">\r\n\r\n      <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/tower.svg\" alt=\"\" width=\"58\" height=\"66\">\r\n\r\n      <div class=\"calculation\" aria-live=\"polite\" aria-atomic=\"true\">\r\n\r\n        <h3 id=\"visit-name\">Экскурсия</h3><span id=\"duration\">1 час · Будни</span>\r\n\r\n        <div class=\"sum\" id=\"sum\">1 390 ₽</div><small id=\"math\"></small>\r\n\r\n      </div>\r\n\r\n      <a id=\"visit-cta\" href=\"https://qtickets.ru/event/215202?base_color=1481a8\" target=\"_blank\" rel=\"noopener noreferrer\">Купить на Qtickets <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\r\n\r\n      <small id=\"visit-info\">Укажите дату и билеты на Qtickets. Расчёт предварительный.</small>\r\n\r\n    </div>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n<section class=\"chapter feast\" id=\"occasions\" aria-labelledby=\"oc-title\" tabindex=\"-1\">\r\n\r\n  <div class=\"art-direction\">\r\n    <span><i aria-hidden=\"true\">I</i>Иллюстрация</span>\r\n    <b aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-spark\"/></svg></b>\r\n    <a href=\"#occasions-film\">К фотореализму<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\r\n  </div>\r\n\r\n  <div class=\"banquet\" aria-hidden=\"true\">\r\n\r\n    <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/hall.webp\" loading=\"lazy\" decoding=\"async\" alt=\"\" width=\"1942\" height=\"809\">\r\n\r\n    <div class=\"lanterns\"></div>\r\n\r\n  </div>\r\n\r\n  <div class=\"oc-body\">\r\n\r\n    <h2 id=\"oc-title\">По особому <br>поводу</h2>\r\n\r\n    <div class=\"oc-tabs\" role=\"group\" aria-label=\"Событие\">\r\n\r\n      <button data-occasion=\"0\" aria-pressed=\"true\">День рождения</button>\r\n\r\n      <button data-occasion=\"1\" aria-pressed=\"false\">Свидание</button>\r\n\r\n      <button data-occasion=\"2\" aria-pressed=\"false\">Аренда зала</button>\r\n\r\n      <button data-occasion=\"3\" aria-pressed=\"false\">С классом</button>\r\n\r\n    </div>\r\n\r\n    <div class=\"event-copy\" aria-live=\"polite\" aria-atomic=\"true\">\r\n\r\n      <p>Чаепитие с квестом или уроком зельеварения. Угощение можно принести с собой.</p>\r\n\r\n      <strong>от 19 900 ₽ за праздник</strong>\r\n\r\n    </div>\r\n\r\n    <a class=\"gold\" id=\"event-go\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/event\"><span>Подобрать праздник</span><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n<section class=\"chapter feast\" id=\"occasions-film\" aria-labelledby=\"oc-film-title\" tabindex=\"-1\">\r\n\r\n  <div class=\"art-direction\">\r\n    <span><i aria-hidden=\"true\">II</i>Фотореализм</span>\r\n    <b aria-hidden=\"true\"><svg class=\"icon\"><use href=\"#i-spark\"/></svg></b>\r\n    <a href=\"#occasions\">К иллюстрации<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\r\n  </div>\r\n\r\n  <div class=\"banquet film-still\" aria-hidden=\"true\">\r\n    <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/banquet-film.webp\" loading=\"lazy\" decoding=\"async\" alt=\"\" width=\"1836\" height=\"856\">\r\n  </div>\r\n\r\n  <div class=\"oc-body\">\r\n\r\n    <h2 id=\"oc-film-title\">По особому <br>поводу</h2>\r\n\r\n    <div class=\"oc-tabs\" role=\"group\" aria-label=\"Событие в фотореалистичном варианте\">\r\n\r\n      <button data-occasion=\"0\" aria-pressed=\"true\">День рождения</button>\r\n\r\n      <button data-occasion=\"1\" aria-pressed=\"false\">Свидание</button>\r\n\r\n      <button data-occasion=\"2\" aria-pressed=\"false\">Аренда зала</button>\r\n\r\n      <button data-occasion=\"3\" aria-pressed=\"false\">С классом</button>\r\n\r\n    </div>\r\n\r\n    <div class=\"event-copy\" aria-live=\"polite\" aria-atomic=\"true\">\r\n\r\n      <p>Чаепитие с квестом или уроком зельеварения. Угощение можно принести с собой.</p>\r\n\r\n      <strong>от 19 900 ₽ за праздник</strong>\r\n\r\n    </div>\r\n\r\n    <a class=\"gold\" id=\"event-film-go\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/event\"><span>Подобрать праздник</span><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n<section class=\"chapter atlas\" id=\"places\" tabindex=\"-1\" aria-labelledby=\"places-title\">\r\n\r\n  <div class=\"town\">\r\n\r\n    <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/atlas.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Сказочная миниатюра Москвы на карте из пергамента\" width=\"1254\" height=\"1254\">\r\n\r\n    <svg viewBox=\"0 0 1000 1000\" class=\"magic-ink\" aria-hidden=\"true\"><path d=\"M491 408 Q336 434 304 389 T309 279 Q372 258 414 373 C448 493 296 469 219 565 S402 642 500 600 S681 638 788 482\"/><g class=\"track\"></g></svg>\r\n\r\n    <div class=\"town-light\" aria-hidden=\"true\"></div>\r\n\r\n  </div>\r\n\r\n  <div class=\"gazette\">\r\n\r\n    <h2 id=\"places-title\">Волшебная Москва</h2>\r\n\r\n    <p><a class=\"dg-pass\" href=\"tel:+79309374704\" aria-label=\"Позвонить в Дом Гарри и уточнить условия пропуска на три экскурсии\">«Пропуск в Хогвартс» · 3 экскурсии за 3 990 ₽. Позвонить</a></p>\r\n\r\n    <div class=\"streets\" role=\"group\" aria-label=\"Площадки в Москве\">\r\n\r\n      <button data-place=\"0\" aria-pressed=\"true\"><span>Дом Гарри</span><small>Динамо</small></button>\r\n\r\n      <button data-place=\"1\" aria-pressed=\"false\"><span>Музей Гарри Поттера</span><small>ВДНХ</small></button>\r\n\r\n      <button data-place=\"2\" aria-pressed=\"false\"><span>Подземелье Слизерин</span><small>Проспект Мира</small></button>\r\n\r\n      <button data-place=\"3\" aria-pressed=\"false\"><span>Кофейня «Три метлы»</span><small>ЗИЛ</small></button>\r\n\r\n    </div>\r\n\r\n    <div class=\"place-info\" aria-live=\"polite\" aria-atomic=\"true\"><strong>ул. Верхняя Масловка, 21</strong><p>Четыре гостиные факультетов, мантии и настольные игры за чашкой чая.</p></div>\r\n\r\n    <a class=\"gold-link\" id=\"place-go\" href=\"#where\"><span>Найти вход</span><svg aria-hidden=\"true\" class=\"icon\"><use href=\"#i-arrow\"/></svg></a>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n<section id=\"answers\" class=\"answers chapter\" aria-labelledby=\"answers-title\" tabindex=\"-1\">\r\n\r\n  <div class=\"volume\" aria-hidden=\"true\"><div class=\"rings\"></div><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/book.webp\" loading=\"lazy\" width=\"830\" height=\"830\" alt=\"\"><div class=\"embers\"></div></div>\r\n\r\n  <div class=\"questions\">\r\n\r\n    <h2 id=\"answers-title\" class=\"dg-sign\"><span class=\"dg-literal\">Перед визитом</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"6.973em\" height=\"1em\" viewBox=\"0 0 6973 1000\" fill=\"currentColor\"><path d=\"M700 228 711 -4C721 -5 737 -8 759 -13L757 -23L698 -27H188L40 -19V-13L120 -10L129 752L46 755V761L176 772C183 772 207 769 248 764L247 753L224 751L207 294C206 257 205 226 205 201C205 163 206 96 209 0V-6C220 -7 320 -8 509 -8C574 -8 610 -8 615 -7V745C606 746 579 747 534 749V762L641 774H757V764L711 756ZM1243 671C1191 728 1142 756 1096 756C1087 756 1079 755 1074 754C1031 745 998 719 974 676C950 633 938 583 938 525V518C939 515 939 510 939 504L1207 489C1210 476 1212 459 1212 440C1212 393 1199 353 1172 320C1145 287 1110 271 1066 271C995 271 868 334 865 515V524C865 595 882 655 917 703C952 751 1002 775 1068 775C1107 775 1140 768 1165 752C1190 737 1219 713 1251 679L1243 671ZM1079 284C1130 284 1155 321 1155 394C1155 421 1152 447 1147 472L940 488C945 429 961 381 988 342C1014 303 1044 284 1079 284ZM1687 295C1671 288 1654 285 1637 285C1573 285 1512 334 1477 402V393C1473 337 1452 293 1405 293C1362 293 1319 343 1306 402L1315 406C1318 388 1327 370 1341 353C1354 336 1367 327 1378 327C1397 327 1406 349 1406 392C1406 465 1401 591 1392 771C1382 950 1374 1065 1367 1118H1319L1318 1126L1407 1139L1510 1144L1511 1136L1443 1123C1453 1034 1462 884 1470 672C1516 735 1569 767 1629 767C1636 767 1642 767 1646 766C1695 761 1731 737 1754 694C1777 652 1791 602 1794 544C1794 539 1795 524 1795 517C1795 398 1759 324 1687 295ZM1718 585C1713 620 1706 650 1691 686C1675 722 1649 745 1616 745C1563 745 1508 703 1472 647C1476 530 1478 457 1478 430C1515 353 1558 314 1606 314C1613 314 1623 316 1634 319C1665 330 1687 356 1701 397C1715 438 1722 482 1722 529C1722 545 1721 564 1718 585ZM2251 671C2199 728 2150 756 2104 756C2095 756 2087 755 2082 754C2039 745 2006 719 1982 676C1958 633 1946 583 1946 525V518C1947 515 1947 510 1947 504L2215 489C2218 476 2220 459 2220 440C2220 393 2207 353 2180 320C2153 287 2118 271 2074 271C2003 271 1876 334 1873 515V524C1873 595 1890 655 1925 703C1960 751 2010 775 2076 775C2115 775 2148 768 2173 752C2198 737 2227 713 2259 679L2251 671ZM2087 284C2138 284 2163 321 2163 394C2163 421 2160 447 2155 472L1948 488C1953 429 1969 381 1996 342C2022 303 2052 284 2087 284ZM2847 735C2846 734 2845 733 2845 732C2840 732 2837 732 2835 731C2826 737 2799 740 2755 740L2739 315L2796 311V307L2695 303L2626 307V311L2685 316L2416 724L2329 720L2322 701H2313L2315 753L2312 888H2319L2334 793C2349 774 2372 761 2404 754C2413 753 2429 752 2450 752C2508 752 2593 755 2705 761L2746 763C2791 772 2828 794 2831 819V886L2841 884L2848 765ZM2676 736C2647 734 2569 731 2442 726L2686 338ZM3569 633C3567 609 3554 586 3531 563C3507 540 3475 529 3434 529H3426C3505 508 3544 471 3544 418C3544 415 3543 408 3543 405C3535 342 3481 311 3381 311H3363H3300C3299 311 3274 312 3227 314V319L3257 323C3257 328 3258 349 3260 387C3261 425 3263 470 3265 521C3267 572 3268 616 3268 652C3268 703 3266 736 3263 752L3209 754V759L3306 770C3311 770 3322 769 3326 769H3334C3346 769 3374 771 3386 771C3396 771 3408 770 3421 768C3465 761 3497 752 3516 739C3551 718 3569 684 3569 639V633ZM3459 352C3478 369 3487 391 3487 418C3487 439 3481 459 3469 478C3445 516 3416 526 3333 529H3325C3323 434 3321 366 3318 325C3319 325 3324 324 3325 324C3344 322 3360 321 3375 321C3408 321 3436 331 3459 352ZM3505 650C3505 697 3490 728 3460 744C3441 754 3418 759 3389 759C3367 759 3347 757 3330 752C3328 646 3327 576 3326 543C3343 540 3360 539 3378 539C3434 539 3474 557 3488 584C3502 611 3505 627 3505 646ZM4037 671C4042 710 4069 757 4104 769C4111 772 4119 773 4127 773C4162 773 4191 744 4216 685L4208 681C4189 722 4170 743 4149 743C4144 743 4139 742 4134 739C4117 728 4108 696 4106 645C4104 595 4103 543 4103 488C4103 451 4104 398 4105 330L4191 337V329L4065 308L3975 313L3980 319L4033 324C4035 339 4036 361 4036 390C4036 407 4035 432 4034 464C4032 496 4031 518 4031 531C4008 584 3978 633 3943 679C3907 726 3875 749 3848 749H3845C3819 747 3804 723 3801 678C3800 671 3800 659 3800 644C3800 622 3802 588 3805 543C3808 498 3809 464 3809 442C3809 411 3807 382 3802 356C3797 324 3767 290 3731 290C3724 290 3718 291 3714 292C3665 304 3647 340 3634 403L3642 411C3645 400 3648 388 3652 375C3660 350 3681 315 3702 315C3704 315 3707 316 3711 317C3722 320 3727 347 3727 398C3727 425 3725 465 3722 517C3718 570 3716 600 3716 609C3716 671 3727 717 3749 747C3766 771 3788 783 3817 783C3858 783 3905 756 3932 723C3973 672 4006 619 4030 564V581C4030 613 4032 643 4037 671ZM4535 520C4523 517 4509 515 4493 515C4476 515 4459 517 4440 522C4460 518 4489 499 4498 487C4527 450 4542 413 4542 378C4542 329 4505 291 4453 283C4442 282 4435 281 4430 281C4383 281 4340 298 4299 333L4286 259L4281 260L4284 376C4284 381 4290 412 4302 468L4312 467L4307 394C4308 393 4310 388 4315 379C4324 360 4324 362 4333 347C4344 329 4354 317 4371 308C4386 299 4401 295 4414 295C4447 295 4472 320 4476 365C4477 368 4477 376 4477 388C4477 474 4435 529 4350 554L4353 568C4392 551 4428 543 4459 543C4497 543 4523 552 4537 571C4556 594 4565 626 4565 666C4565 714 4554 757 4533 795C4521 817 4502 838 4477 858C4451 878 4423 888 4393 888H4386C4309 884 4274 834 4274 789V785C4277 756 4296 726 4325 721C4328 720 4331 720 4336 720C4359 720 4374 729 4381 748C4369 748 4358 753 4349 764C4346 769 4345 774 4345 779V784C4348 795 4353 802 4362 804H4366C4378 804 4387 798 4394 787C4398 779 4400 771 4400 764C4400 741 4386 725 4359 714C4348 710 4338 708 4328 708C4287 708 4260 745 4260 792C4260 801 4261 811 4263 820C4276 876 4338 905 4399 905C4475 905 4534 880 4577 831C4616 787 4643 720 4643 665C4643 633 4633 603 4613 574C4592 546 4566 528 4535 520ZM5090 671C5095 710 5122 757 5157 769C5164 772 5172 773 5180 773C5215 773 5244 744 5269 685L5261 681C5242 722 5223 743 5202 743C5197 743 5192 742 5187 739C5170 728 5161 696 5159 645C5157 595 5156 543 5156 488C5156 451 5157 398 5158 330L5244 337V329L5118 308L5028 313L5033 319L5086 324C5088 339 5089 361 5089 390C5089 407 5088 432 5087 464C5085 496 5084 518 5084 531C5061 584 5031 633 4996 679C4960 726 4928 749 4901 749H4898C4872 747 4857 723 4854 678C4853 671 4853 659 4853 644C4853 622 4855 588 4858 543C4861 498 4862 464 4862 442C4862 411 4860 382 4855 356C4850 324 4820 290 4784 290C4777 290 4771 291 4767 292C4718 304 4700 340 4687 403L4695 411C4698 400 4701 388 4705 375C4713 350 4734 315 4755 315C4757 315 4760 316 4764 317C4775 320 4780 347 4780 398C4780 425 4778 465 4775 517C4771 570 4769 600 4769 609C4769 671 4780 717 4802 747C4819 771 4841 783 4870 783C4911 783 4958 756 4985 723C5026 672 5059 619 5083 564V581C5083 613 5085 643 5090 671ZM5724 305V298L5719 295C5706 308 5677 315 5632 315C5616 315 5559 313 5545 313H5533C5508 314 5489 315 5477 315C5409 315 5369 307 5356 292L5348 294C5347 297 5345 309 5344 328L5338 403L5346 407L5359 364C5363 355 5366 336 5371 332C5375 329 5394 325 5437 325C5445 325 5469 326 5482 326L5501 327C5496 465 5494 598 5494 726V749L5461 751V755L5540 761L5598 755V751L5569 749V700C5569 543 5571 420 5575 330H5623C5655 330 5676 331 5687 334C5698 337 5707 346 5715 361L5734 415C5736 415 5738 415 5739 414L5724 314ZM6031 276C5983 276 5941 290 5906 319C5835 377 5809 458 5809 535C5809 574 5821 624 5846 673C5871 722 5921 760 5981 760C6139 760 6199 616 6199 500C6199 444 6184 393 6153 346C6122 299 6082 276 6031 276ZM5990 745C5931 745 5886 688 5886 564C5886 479 5902 411 5933 362C5964 313 5997 288 6032 288C6035 288 6040 289 6045 290C6100 304 6128 378 6128 511C6128 584 6113 641 6084 682C6055 724 6023 745 5990 745ZM6855 756V305L6884 302V298L6828 293L6782 298V302L6802 304L6595 655L6434 315L6453 313V309L6385 304L6316 309V313L6356 316L6342 746L6274 753V757L6356 766H6370H6403L6404 758L6362 748L6380 358L6567 752H6574L6791 392V751C6776 752 6756 753 6731 754V762L6811 770H6925L6924 765Z\"/></svg></h2>\r\n\r\n    <details><summary>Как подтвердить запись?<i></i></summary><p>Прогулку без гида и урок бронируйте в <a href=\"https://xn--80afcsrlra.xn--p1ai/#bron\" target=\"_blank\" rel=\"noopener noreferrer\">форме Дома Гарри</a>. Дождитесь подтверждения. Билет с гидом покупайте на Qtickets.</p></details>\r\n\r\n    <details><summary>Что входит в визит без гида?<i></i></summary><p>За полчаса можно примерить мантию, выбрать палочку, поиграть в настольные игры или выпить чаю с печеньем. Требуется предварительная запись.</p></details>\r\n\r\n    <details><summary>Можно совместить экскурсию с уроком?<i></i></summary><p>Да, вместе от 2 590 ₽. На выбор зельеварение, рунология или создание палочки.</p></details>\r\n\r\n    <details><summary>Где купить сувениры?<i></i></summary><p>В Доме Гарри продаются мантии, шарфы и палочки. О наличии спросите перед поездкой.</p></details>\r\n\r\n    <details><summary>Что входит в билет на экскурсию?<i></i></summary><p>Полчаса с гидом и ещё полчаса для самостоятельной прогулки. Можно взять мантию и палочку, сделать снимки и выпить чаю с печеньем.</p></details>\r\n\r\n    <details><summary>Можно ли прийти с ребёнком?<i></i></summary><p>До 3 лет вход со взрослым бесплатный. С 4 до 14 лет нужен взрослый. Его билет на экскурсию или мастер-класс стоит 500 ₽.</p></details>\r\n\r\n    <details><summary>Можно ли фотографировать?<i></i></summary><p>Да, для фотографий можно взять мантии и палочки. В доме есть лампа для селфи. Для отдельной фотосессии можно арендовать зал.</p></details>\r\n\r\n    <details><summary>Как устроить день рождения?<i></i></summary><p>Выберите программу и согласуйте время с администратором. Залы для праздников лучше бронировать за 3–4 недели. Можно принести угощение и безалкогольные напитки.</p></details>\r\n\r\n    <details><summary>Что взять с собой?<i></i></summary><p>Возьмите сменную обувь, если так удобнее. В доме также есть тапочки и бахилы.</p></details>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n<div class=\"match\" id=\"stadium\" role=\"group\" aria-label=\"Полёт над стадионом\">\r\n\r\n  <div class=\"arena\" aria-hidden=\"true\">\r\n\r\n    <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/arena.webp\" width=\"2172\" height=\"724\" alt=\"\" loading=\"lazy\" decoding=\"async\" fetchpriority=\"low\">\r\n\r\n    <canvas id=\"race\"></canvas>\r\n\r\n  </div>\r\n\r\n  <div class=\"match-tools\" hidden>\r\n\r\n    <button id=\"race-again\" type=\"button\"><svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><path d=\"M3.3 10a9 9 0 1 1 1.8 7.7M3.3 4v6h6\"/><path d=\"m9.5 13 3.4-3.5 3.4 3.5-3.4 3.5z\" fill=\"currentColor\" stroke-width=\".5\"/></svg>Повторить погоню</button>\r\n\r\n    <button id=\"race-hold\" type=\"button\" aria-label=\"Остановить анимацию\" title=\"Остановить анимацию\" aria-pressed=\"false\">\r\n\r\n      <svg aria-hidden=\"true\" width=\"18\" height=\"18\" viewBox=\"0 0 18 18\" fill=\"currentColor\"><path d=\"M4 3h3v12H4zm7 0h3v12h-3z\"/><path d=\"m4 2 11 7-11 7z\"/></svg>\r\n\r\n    </button>\r\n\r\n  </div>\r\n\r\n  <div class=\"itinerary\">\r\n\r\n    <h2 id=\"time-title\">Сколько у вас времени?</h2>\r\n\r\n    <nav class=\"time-route\" aria-labelledby=\"time-title\">\r\n\r\n      <a href=\"#visit\" data-minutes=\"1\" style=\"--sweep:180deg\" aria-label=\"30 минут. Без гида. Рассчитать стоимость\">\r\n\r\n        <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\r\n\r\n        <span><strong>30 минут</strong><span>Без гида <svg aria-hidden=\"true\" class=\"icon\"><use href=\"#i-arrow\"/></svg></span></span>\r\n\r\n      </a>\r\n\r\n      <a href=\"#visit\" data-minutes=\"2\" style=\"--sweep:270deg\" aria-label=\"45 минут. Мастер-класс. Рассчитать стоимость\">\r\n\r\n        <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\r\n\r\n        <span><strong>45 минут</strong><span>Мастер-класс <svg aria-hidden=\"true\" class=\"icon\"><use href=\"#i-arrow\"/></svg></span></span>\r\n\r\n      </a>\r\n\r\n      <a href=\"#visit\" data-minutes=\"0\" style=\"--sweep:360deg\" aria-label=\"1 час. С гидом. Рассчитать стоимость\">\r\n\r\n        <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\r\n\r\n        <span><strong>1 час</strong><span>С гидом <svg aria-hidden=\"true\" class=\"icon\"><use href=\"#i-arrow\"/></svg></span></span>\r\n\r\n      </a>\r\n\r\n    </nav>\r\n\r\n  </div>\r\n\r\n</div>\r\n\r\n<section id=\"guests\" class=\"chapter guests\" tabindex=\"-1\" aria-labelledby=\"guest-heading\">\r\n\r\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\"><use href=\"#i-star\"/></svg><b></b></div>\r\n\r\n  <h2 id=\"guest-heading\" class=\"dg-sign\"><span class=\"dg-literal\">Один день в Доме Гарри</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"5.021em\" height=\"1em\" viewBox=\"0 0 5021 1000\" fill=\"currentColor\"><path d=\"M476 -54C409 -54 346 -37 285 -3C224 31 174 80 135 144C96 208 76 279 76 357C76 424 90 488 119 551C148 614 190 668 247 713C303 758 367 783 438 789C457 790 470 791 479 791C752 791 841 552 841 356C841 308 826 241 788 165C769 127 746 92 719 60C666 -3 580 -51 485 -54ZM441 -32C445 -32 453 -33 456 -33C527 -33 591 5 647 82C703 159 735 256 742 373C743 379 743 389 743 402C743 481 725 561 688 637C651 714 578 769 486 774H476C433 774 393 760 355 731C316 702 285 668 262 628C214 549 184 478 179 441C175 413 173 386 173 360C173 248 212 143 265 78C318 14 384 -28 441 -32ZM1449 735C1448 734 1447 733 1447 732C1442 732 1439 732 1437 731C1428 737 1401 740 1357 740L1341 315L1398 311V307L1297 303L1228 307V311L1287 316L1018 724L931 720L924 701H915L917 753L914 888H921L936 793C951 774 974 761 1006 754C1015 753 1031 752 1052 752C1110 752 1195 755 1307 761L1348 763C1393 772 1430 794 1433 819V886L1443 884L1450 765ZM1278 736C1249 734 1171 731 1044 726L1288 338ZM1890 671C1895 710 1922 757 1957 769C1964 772 1972 773 1980 773C2015 773 2044 744 2069 685L2061 681C2042 722 2023 743 2002 743C1997 743 1992 742 1987 739C1970 728 1961 696 1959 645C1957 595 1956 543 1956 488C1956 451 1957 398 1958 330L2044 337V329L1918 308L1828 313L1833 319L1886 324C1888 339 1889 361 1889 390C1889 407 1888 432 1887 464C1885 496 1884 518 1884 531C1861 584 1831 633 1796 679C1760 726 1728 749 1701 749H1698C1672 747 1657 723 1654 678C1653 671 1653 659 1653 644C1653 622 1655 588 1658 543C1661 498 1662 464 1662 442C1662 411 1660 382 1655 356C1650 324 1620 290 1584 290C1577 290 1571 291 1567 292C1518 304 1500 340 1487 403L1495 411C1498 400 1501 388 1505 375C1513 350 1534 315 1555 315C1557 315 1560 316 1564 317C1575 320 1580 347 1580 398C1580 425 1578 465 1575 517C1571 570 1569 600 1569 609C1569 671 1580 717 1602 747C1619 771 1641 783 1670 783C1711 783 1758 756 1785 723C1826 672 1859 619 1883 564V581C1883 613 1885 643 1890 671ZM2571 754C2568 730 2564 660 2559 545C2553 430 2550 354 2550 316H2594L2593 307L2543 300L2433 305L2434 311L2487 316C2489 378 2490 438 2490 497L2245 489V434C2245 382 2243 336 2240 297H2284V292L2215 274C2207 274 2173 277 2146 280L2127 281V291L2173 293C2177 316 2179 361 2179 429C2179 461 2179 509 2178 574C2177 639 2176 684 2176 709V751C2158 751 2145 751 2137 752V761L2210 773H2289V769L2252 760C2247 711 2244 657 2244 598C2244 582 2245 542 2245 526V507L2490 515V640C2489 693 2489 730 2489 752L2448 754V760L2489 765H2494C2526 769 2543 771 2544 772C2551 772 2573 769 2589 768L2601 767V757ZM3562 735C3561 734 3560 733 3560 732C3555 732 3552 732 3550 731C3541 737 3514 740 3470 740L3454 315L3511 311V307L3410 303L3341 307V311L3400 316L3131 724L3044 720L3037 701H3028L3030 753L3027 888H3034L3049 793C3064 774 3087 761 3119 754C3128 753 3144 752 3165 752C3223 752 3308 755 3420 761L3461 763C3506 772 3543 794 3546 819V886L3556 884L3563 765ZM3391 736C3362 734 3284 731 3157 726L3401 338ZM4002 671C3950 728 3901 756 3855 756C3846 756 3838 755 3833 754C3790 745 3757 719 3733 676C3709 633 3697 583 3697 525V518C3698 515 3698 510 3698 504L3966 489C3969 476 3971 459 3971 440C3971 393 3958 353 3931 320C3904 287 3869 271 3825 271C3754 271 3627 334 3624 515V524C3624 595 3641 655 3676 703C3711 751 3761 775 3827 775C3866 775 3899 768 3924 752C3949 737 3978 713 4010 679L4002 671ZM3838 284C3889 284 3914 321 3914 394C3914 421 3911 447 3906 472L3699 488C3704 429 3720 381 3747 342C3773 303 3803 284 3838 284ZM4502 754C4499 730 4495 660 4490 545C4484 430 4481 354 4481 316H4525L4524 307L4474 300L4364 305L4365 311L4418 316C4420 378 4421 438 4421 497L4176 489V434C4176 382 4174 336 4171 297H4215V292L4146 274C4138 274 4104 277 4077 280L4058 281V291L4104 293C4108 316 4110 361 4110 429C4110 461 4110 509 4109 574C4108 639 4107 684 4107 709V751C4089 751 4076 751 4068 752V761L4141 773H4220V769L4183 760C4178 711 4175 657 4175 598C4175 582 4176 542 4176 526V507L4421 515V640C4420 693 4420 730 4420 752L4379 754V760L4420 765H4425C4457 769 4474 771 4475 772C4482 772 4504 769 4520 768L4532 767V757ZM4828 778C4869 778 4906 760 4939 724C4971 689 4987 646 4987 597C4987 570 4981 543 4970 516C4953 476 4920 456 4871 456C4841 456 4812 463 4785 478C4784 460 4783 404 4782 387C4778 343 4752 317 4716 317C4712 317 4706 318 4698 319C4655 328 4626 373 4621 418L4629 424C4632 408 4638 391 4648 373C4658 356 4669 347 4682 347C4686 347 4690 348 4694 350C4710 359 4718 385 4718 430C4718 445 4717 474 4717 479V573C4717 650 4735 710 4759 738C4783 766 4807 778 4828 778ZM4904 694C4883 738 4861 760 4837 760C4830 760 4823 758 4816 753C4794 739 4783 690 4783 607C4783 593 4783 574 4784 550C4785 527 4785 511 4785 504V492C4800 484 4816 480 4832 480C4855 480 4874 487 4887 500C4912 525 4925 559 4925 602C4925 632 4918 663 4904 694Z\"/></svg> <svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"6.451em\" height=\"1em\" viewBox=\"0 0 6451 1000\" fill=\"currentColor\"><path d=\"M366 633C364 609 351 586 328 563C304 540 272 529 231 529H223C302 508 341 471 341 418C341 415 340 408 340 405C332 342 278 311 178 311H160H97C96 311 71 312 24 314V319L54 323C54 328 55 349 57 387C58 425 60 470 62 521C64 572 65 616 65 652C65 703 63 736 60 752L6 754V759L103 770C108 770 119 769 123 769H131C143 769 171 771 183 771C193 771 205 770 218 768C262 761 294 752 313 739C348 718 366 684 366 639V633ZM256 352C275 369 284 391 284 418C284 439 278 459 266 478C242 516 213 526 130 529H122C120 434 118 366 115 325C116 325 121 324 122 324C141 322 157 321 172 321C205 321 233 331 256 352ZM302 650C302 697 287 728 257 744C238 754 215 759 186 759C164 759 144 757 127 752C125 646 124 576 123 543C140 540 157 539 175 539C231 539 271 557 285 584C299 611 302 627 302 646ZM1538 695 1531 692 1519 726 1444 729 1426 -53 1472 -57 1471 -62 1368 -66C1359 -66 1326 -62 1269 -54L1270 -45H1324L1344 -47L880 727L799 721L792 714L783 715V904H797L828 761L886 763C909 764 946 764 999 764H1110C1153 763 1177 763 1181 763H1190C1231 763 1274 763 1321 762C1418 767 1483 775 1518 788L1542 889C1545 888 1548 888 1552 888L1549 757ZM1353 -21V729L918 733ZM1870 276C1822 276 1780 290 1745 319C1674 377 1648 458 1648 535C1648 574 1660 624 1685 673C1710 722 1760 760 1820 760C1978 760 2038 616 2038 500C2038 444 2023 393 1992 346C1961 299 1921 276 1870 276ZM1829 745C1770 745 1725 688 1725 564C1725 479 1741 411 1772 362C1803 313 1836 288 1871 288C1874 288 1879 289 1884 290C1939 304 1967 378 1967 511C1967 584 1952 641 1923 682C1894 724 1862 745 1829 745ZM2694 756V305L2723 302V298L2667 293L2621 298V302L2641 304L2434 655L2273 315L2292 313V309L2224 304L2155 309V313L2195 316L2181 746L2113 753V757L2195 766H2209H2242L2243 758L2201 748L2219 358L2406 752H2413L2630 392V751C2615 752 2595 753 2570 754V762L2650 770H2764L2763 765ZM3228 671C3176 728 3127 756 3081 756C3072 756 3064 755 3059 754C3016 745 2983 719 2959 676C2935 633 2923 583 2923 525V518C2924 515 2924 510 2924 504L3192 489C3195 476 3197 459 3197 440C3197 393 3184 353 3157 320C3130 287 3095 271 3051 271C2980 271 2853 334 2850 515V524C2850 595 2867 655 2902 703C2937 751 2987 775 3053 775C3092 775 3125 768 3150 752C3175 737 3204 713 3236 679L3228 671ZM3064 284C3115 284 3140 321 3140 394C3140 421 3137 447 3132 472L2925 488C2930 429 2946 381 2973 342C2999 303 3029 284 3064 284ZM4121 19C4121 16 4118 -11 4112 -63L4101 -70L4097 -54C4081 -43 4047 -33 3995 -26C3942 -19 3886 -15 3827 -15C3805 -15 3789 -15 3778 -16L3664 -24C3664 -20 3664 -17 3663 -15L3710 -8V753H3652L3650 757C3650 758 3650 758 3651 759V760C3651 761 3651 763 3652 764L3697 771L3931 761L3930 750C3915 749 3875 748 3810 747C3810 746 3809 734 3807 711C3805 689 3804 670 3804 654C3804 591 3806 486 3810 340C3813 194 3815 108 3815 82V40C3815 30 3815 21 3814 12L3831 10C3855 7 3905 4 3948 4C4017 4 4069 11 4102 26L4124 94L4139 93L4121 19ZM4667 738C4652 748 4637 753 4623 753C4589 753 4572 712 4572 631V498C4572 351 4522 278 4421 278C4365 278 4316 307 4304 346C4303 350 4302 354 4302 358C4302 369 4304 376 4309 380C4314 385 4321 387 4331 387C4336 387 4341 386 4344 384C4352 378 4356 369 4356 357C4356 356 4355 351 4355 350C4354 337 4348 328 4337 323C4356 303 4379 293 4407 293H4415C4450 296 4473 312 4484 340C4495 368 4497 380 4500 408C4500 411 4501 413 4501 416C4505 452 4507 489 4507 528C4483 492 4433 469 4385 469C4346 469 4313 483 4284 511C4255 540 4241 575 4241 617V624C4242 679 4263 721 4284 741C4321 774 4364 780 4386 779C4450 779 4490 726 4510 657C4516 735 4546 774 4601 774C4628 774 4652 764 4673 745L4667 738ZM4390 762C4343 759 4309 708 4305 612V605C4305 528 4355 488 4407 488C4412 488 4419 489 4427 490C4456 496 4482 515 4507 548V596C4505 631 4493 668 4472 705C4451 743 4423 762 4390 762ZM5113 295C5097 288 5080 285 5063 285C4999 285 4938 334 4903 402V393C4899 337 4878 293 4831 293C4788 293 4745 343 4732 402L4741 406C4744 388 4753 370 4767 353C4780 336 4793 327 4804 327C4823 327 4832 349 4832 392C4832 465 4827 591 4818 771C4808 950 4800 1065 4793 1118H4745L4744 1126L4833 1139L4936 1144L4937 1136L4869 1123C4879 1034 4888 884 4896 672C4942 735 4995 767 5055 767C5062 767 5068 767 5072 766C5121 761 5157 737 5180 694C5203 652 5217 602 5220 544C5220 539 5221 524 5221 517C5221 398 5185 324 5113 295ZM5144 585C5139 620 5132 650 5117 686C5101 722 5075 745 5042 745C4989 745 4934 703 4898 647C4902 530 4904 457 4904 430C4941 353 4984 314 5032 314C5039 314 5049 316 5060 319C5091 330 5113 356 5127 397C5141 438 5148 482 5148 529C5148 545 5147 564 5144 585ZM5676 295C5660 288 5643 285 5626 285C5562 285 5501 334 5466 402V393C5462 337 5441 293 5394 293C5351 293 5308 343 5295 402L5304 406C5307 388 5316 370 5330 353C5343 336 5356 327 5367 327C5386 327 5395 349 5395 392C5395 465 5390 591 5381 771C5371 950 5363 1065 5356 1118H5308L5307 1126L5396 1139L5499 1144L5500 1136L5432 1123C5442 1034 5451 884 5459 672C5505 735 5558 767 5618 767C5625 767 5631 767 5635 766C5684 761 5720 737 5743 694C5766 652 5780 602 5783 544C5783 539 5784 524 5784 517C5784 398 5748 324 5676 295ZM5707 585C5702 620 5695 650 5680 686C5664 722 5638 745 5605 745C5552 745 5497 703 5461 647C5465 530 5467 457 5467 430C5504 353 5547 314 5595 314C5602 314 5612 316 5623 319C5654 330 5676 356 5690 397C5704 438 5711 482 5711 529C5711 545 5710 564 5707 585ZM6241 671C6246 710 6273 757 6308 769C6315 772 6323 773 6331 773C6366 773 6395 744 6420 685L6412 681C6393 722 6374 743 6353 743C6348 743 6343 742 6338 739C6321 728 6312 696 6310 645C6308 595 6307 543 6307 488C6307 451 6308 398 6309 330L6395 337V329L6269 308L6179 313L6184 319L6237 324C6239 339 6240 361 6240 390C6240 407 6239 432 6238 464C6236 496 6235 518 6235 531C6212 584 6182 633 6147 679C6111 726 6079 749 6052 749H6049C6023 747 6008 723 6005 678C6004 671 6004 659 6004 644C6004 622 6006 588 6009 543C6012 498 6013 464 6013 442C6013 411 6011 382 6006 356C6001 324 5971 290 5935 290C5928 290 5922 291 5918 292C5869 304 5851 340 5838 403L5846 411C5849 400 5852 388 5856 375C5864 350 5885 315 5906 315C5908 315 5911 316 5915 317C5926 320 5931 347 5931 398C5931 425 5929 465 5926 517C5922 570 5920 600 5920 609C5920 671 5931 717 5953 747C5970 771 5992 783 6021 783C6062 783 6109 756 6136 723C6177 672 6210 619 6234 564V581C6234 613 6236 643 6241 671Z\"/></svg></h2>\r\n\r\n  <div class=\"dg-album\">\r\n\r\n    <button class=\"dg-print\" data-photo=\"0\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/potions.webp\" alt=\"Ребята с преподавательницей смешивают ингредиенты в котле\" width=\"1030\" height=\"686\"><span>Урок зельеварения</span></button>\r\n\r\n    <button class=\"dg-print\" data-photo=\"1\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/wands.webp\" alt=\"Юная волшебница учится держать волшебную палочку\" width=\"1140\" height=\"760\"><span>Первое заклинание</span></button>\r\n\r\n    <button class=\"dg-print\" data-photo=\"2\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/partytable.webp\" alt=\"Дети заглядывают в зубастый мохнатый чемодан на столе\" width=\"1180\" height=\"786\"><span>Тайна чемодана</span></button>\r\n\r\n    <button class=\"dg-print\" data-photo=\"3\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/keeper.webp\" alt=\"Кот сидит рядом с Распределяющей шляпой\" width=\"612\" height=\"408\"><span>Хранитель шляпы</span></button>\r\n\r\n    <button class=\"dg-print\" data-photo=\"4\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/circle.webp\" alt=\"Дети в мантиях собрались в гостиной Когтеврана\" width=\"1190\" height=\"794\"><span>В кругу друзей</span></button>\r\n\r\n    <button class=\"dg-print\" data-photo=\"5\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/party.webp\" alt=\"Накрытый стол в гостиной Пуффендуя\" width=\"1080\" height=\"720\"><span>Стол к празднику</span></button>\r\n\r\n   </div>\r\n\r\n   \r\n\r\n  <div class=\"guest-links\">\r\n\r\n    <a class=\"gold-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/#otzyv\">Отзывы посетителей <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\r\n\r\n    <a class=\"gold-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\">Фотографии залов <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n<section id=\"where\" class=\"arrival chapter\" aria-labelledby=\"address-title\" tabindex=\"-1\">\r\n\r\n  <div class=\"door-scene\" aria-hidden=\"true\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/entry.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\" width=\"900\" height=\"1350\"><i></i><div class=\"embers\"></div></div>\r\n\r\n  <div class=\"directions\">\r\n\r\n    <h2 id=\"address-title\">Ищите красную<br>дверь с метлой</h2>\r\n\r\n    <p>Москва, ул. Верхняя Масловка, 21</p>\r\n\r\n    <p>5 минут от м. «Петровский парк», выход № 4.<br>8 минут от м. «Динамо», выход № 1.</p>\r\n\r\n    <p>Войдите во двор и пройдите между вторым и третьим подъездами. Во дворе есть бесплатная парковка.</p>\r\n\r\n    <div class=\"times\"><span>Будни<b>12:00–22:00</b></span><span>Выходные<b>10:00–21:00</b></span></div>\r\n\r\n    <a class=\"gold\" href=\"https://yandex.ru/maps/org/dom_garri/217734579381/\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg> Открыть на карте</a>\r\n\r\n    <div class=\"direct\"><a href=\"tel:+79309374704\">+7 (930) 937-47-04</a><a href=\"https://t.me/MirGarry\" target=\"_blank\" rel=\"noopener noreferrer\">Написать в Telegram <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\r\n\r\n  </div>\r\n\r\n</section>\r\n\r\n</main>\r\n\r\n<div class=\"passage\" hidden>\r\n\r\n  <button data-call=\"menu\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-menu\"/></svg>Меню</button>\r\n\r\n  <a href=\"#home\" aria-label=\"В начало страницы\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/mark.webp\" width=\"44\" height=\"44\" alt=\"\"></a>\r\n\r\n  <a href=\"#visit\" class=\"outline order-now\" id=\"quick-order\" target=\"_blank\" rel=\"noopener noreferrer\" hidden>Билеты</a>\r\n\r\n  <button class=\"outline\" data-call=\"tickets\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-ticket\"/></svg>Купить билет</button>\r\n\r\n</div>\r\n\r\n<footer>\r\n\r\n  <div class=\"foot-top\">\r\n\r\n   <a class=\"brand\" href=\"#home\" aria-label=\"Дом Гарри, в начало\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/mark.webp\" alt=\"\" width=\"62\" height=\"62\"><span>Дом<br>Гарри</span></a>\r\n\r\n   <div><a href=\"#halls\">Залы факультетов</a><a href=\"#portraits\">Живые портреты</a><a href=\"#programs\">Программы</a><a href=\"#visit\">Билеты и запись</a><a href=\"#occasions\">Особые события</a><a href=\"#answers\">Вопросы и ответы</a></div>\r\n\r\n   <div><a href=\"#places\">Все площадки</a><a href=\"https://xn--80afcsrlra.xn--p1ai/museum\" target=\"_blank\" rel=\"noopener noreferrer\">Музей на ВДНХ</a><a href=\"https://xn--80afcsrlra.xn--p1ai/slytherin\" target=\"_blank\" rel=\"noopener noreferrer\">Подземелье Слизерин</a><a href=\"https://xn--80afcsrlra.xn--p1ai/cafe\" target=\"_blank\" rel=\"noopener noreferrer\">Кофейня «Три метлы»</a><a href=\"https://xn--80afcsrlra.xn--p1ai/halls\" target=\"_blank\" rel=\"noopener noreferrer\">Аренда залов</a></div>\r\n\r\n   <div><a class=\"phone\" href=\"tel:+79309374704\">+7 (930) 937-47-04</a><a href=\"mailto:domgarry@yandex.ru\">domgarry@yandex.ru</a><a href=\"#where\">Как добраться</a><a href=\"#guests\">Отзывы и фото</a><a href=\"https://xn--80afcsrlra.xn--p1ai/#phone\" target=\"_blank\" rel=\"noopener noreferrer\">Все контакты <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\r\n\r\n  </div>\r\n\r\n  <div class=\"legal\"><a href=\"https://xn--80afcsrlra.xn--p1ai/oferta\" target=\"_blank\" rel=\"noopener noreferrer\">Договор оферты</a><a href=\"https://xn--80afcsrlra.xn--p1ai/policy\" target=\"_blank\" rel=\"noopener noreferrer\">Политика конфиденциальности</a></div>\r\n\r\n  <div class=\"end\" style=\"color:#e1ebf2;background-color:#040e19\"><a href=\"https://xn--80afcsrlra.xn--p1ai/\" rel=\"noopener noreferrer\" target=\"_blank\">Дизайн-концепция · Официальный сайт <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a href=\"#home\">Наверх <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\r\n\r\n</footer>\r\n\r\n<dialog id=\"dialog\" aria-labelledby=\"dialog-name\">\r\n\r\n  <div class=\"sheet\"><button type=\"button\" class=\"close\" aria-label=\"Закрыть\" autofocus><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-x\"/></svg></button><div id=\"body\"></div></div>\r\n\r\n</dialog>\r\n\r\n<div id=\"status\" role=\"status\" aria-live=\"polite\"></div>\r\n\r\n<audio id=\"score\" preload=\"none\" loop src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri/assets/library.mp3\"></audio>\r\n\r\n<noscript><a class=\"noscript\" href=\"https://xn--80afcsrlra.xn--p1ai/\">Программы и билеты на сайте Дома Гарри</a></noscript>\r\n\r\n<dialog id=\"dg-viewer\" aria-label=\"Фотоальбом Дома Гарри\" aria-labelledby=\"dg-caption\">\r\n\r\n    <button type=\"button\" class=\"dg-close\" aria-label=\"Закрыть фото\" autofocus>×</button>\r\n\r\n    <div class=\"dg-focus\"></div>\r\n\r\n    <div class=\"dg-ribbon\"><button type=\"button\" aria-label=\"Предыдущий снимок\">←</button><span id=\"dg-caption\" aria-live=\"polite\"></span><button type=\"button\" aria-label=\"Следующий снимок\">→</button></div>\r\n\r\n   </dialog>\r\n\r\n</div></div>";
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
  // mail.js
/* The wind carries sealed letters behind the courier. All motion uses scene time. */
(()=>{
'use strict';
const hero=dgRoot.querySelector('.hero');
const {PI,sin,cos,min,max}=Math;
// Period, phase, scale and four control points, ordered from distant to near.
const wide=[
 [16,.53,.34,1.04,.28,.84,.12,.59,.22,.46,.18],
 [13,.28,.42,.67,.34,.50,.23,.64,.59,.39,.75],
 [18,.78,.49,.95,.43,.70,.25,.58,.11,.45,.28],
 [11,.56,.63,.77,.21,.45,.16,.60,.82,.45,.86],
 [14,.54,.76,.135,.84,.075,.82,.02,.66,-.05,.44],
 [12,.43,1,1.08,.76,.86,.54,.88,.36,1.05,.17]
];
const narrow=[
 [14,.72,.44,.98,.18,.74,.35,.65,.13,.32,.19],
 [13,.38,.55,1.04,.36,.76,.19,.68,.44,.48,.42],
 [10,.81,.79,.38,.19,.60,.11,.83,.34,1.09,.20],
 [11,.32,1,1.10,.28,.84,.36,.90,.46,.46,.415]
];
const fade=x=>{x=max(0,min(1,x));return x*x*(3-2*x)};
// Each corner and fold is projected independently. Raised wax catches the moonlight.
function envelope(g,size,roll,yaw,pitch){
 const cy=cos(yaw),sy=sin(yaw),cx=cos(pitch),sx=sin(pitch);
 function project(x,y,z=0){
  const d=y*sx+z*cx,k=size/(1+(d*cy-x*sy)*.44);
  return [(x*cy+d*sy)*k,(y*cx-z*sx)*k]
 }
 const a=project(-.5,-.295),b=project(.5,-.295),c=project(.5,.295),d=project(-.5,.295);
 g.rotate(roll);
 function panel(points,colors,edge){
  const fill=g.createLinearGradient(...points[0],...points[2]);
  colors.forEach((v,i)=>fill.addColorStop(i/(colors.length-1),v));
  g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();
  g.fillStyle=fill;g.fill();g.strokeStyle=edge;g.stroke()
 }
 g.lineJoin='round';g.lineWidth=max(.5,size*.013);
 panel([a,b,c,d],['#dbaf71','#fff0c7','#c28c54'],'#7c5235');
 panel([d,project(0,-.038,-.012),c],['#ffebc1','#ffe1a1','#c78f50'],'#95643a');
 panel([a,b,project(.035,.12,-.03),project(-.035,.12,-.03)],['#f5cb88','#fff1c8','#e0a961'],'#764323');
 g.strokeStyle='#fff4d5';g.lineWidth=max(.48,size*.01);
 g.beginPath();g.moveTo(...d);g.lineTo(...a);g.lineTo(...b);g.stroke();
 const [x,y]=project(0,.067,-.043),u=project(.105,.067,-.043),v=project(0,.172,-.043);
 g.transform(u[0]-x,u[1]-y,v[0]-x,v[1]-y,x,y);
 const wax=g.createRadialGradient(-.36,-.45,.05,0,0,1.07);
 ['#ffb368','#c83215','#8c0f12','#460912'].forEach((col,i)=>wax.addColorStop(i/3,col));
 g.beginPath();g.arc(0,0,1,0,2*PI);g.fillStyle=wax;g.fill();
 if(size>31){
  g.lineWidth=.09;g.beginPath();g.arc(0,0,.71,0,2*PI);g.strokeStyle='#e77839';g.stroke();
  g.beginPath();
  for(let i=0;i<8;i++){const r=i%2?.15:.52;g.lineTo(r*sin(i*PI/4),r*cos(i*PI/4))}
  g.fillStyle='#ffcb70';g.fill()
 }
}
hero.mail=({ctx:g,t,w,h,small,pointer})=>{
 const routes=small?narrow:wide;
 const width=small?min(66,w*.124,h*.067):min(100,w*.062,h*.098);
 for(let i=0;i<routes.length;i++){
  const [period,phase,z,ax,ay,bx,by,cx,cy,dx,dy]=routes[i];
  const u=(t/period+phase)%1,v=1-u;
  const arc=(a,b,c,d)=>v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d;
  const wind=2*PI*u+i*1.97,flutter=t*1.65+i*3.71;
  const x=w*arc(ax,bx,cx,dx)+width*(.23*sin(2*wind)+.21*pointer.x*z);
  const y=h*arc(ay,by,cy,dy)+width*(.31*cos(wind*2.7)+.13*sin(flutter)+.18*pointer.y*z);
  const size=width*z*(.86+.25*sin(PI*u)+.08*cos(2*wind));
  const roll=.45*sin(wind*1.77)+.25*sin(flutter*.74);
  const yaw=.73*sin(wind*1.3)+.27*sin(flutter);
  const pitch=.69*cos(wind*2.2)+.32*sin(flutter*1.39);
  const opacity=fade(u*7)*fade(v*7)*(.32+.65*z)*(.79+.21*cos(yaw-pitch));
  if(opacity<.012)continue;
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha=opacity;
  g.translate(x,y);
  envelope(g,size,roll,yaw,pitch);
  g.restore()
 }
};
})();

;
// scene.js
/* One canvas for atmospheric light. All coordinates refer to the uncut landscape. */

(()=>{

'use strict';

const q=s=>dgRoot.querySelector(s), hero=q('.hero'),sky=q('#sky'), ctx=sky.getContext('2d'),

      img=q('#castle'), post=q('#letter'), pause=q('#motion'), root=dgPage;

const reduce=matchMedia('(prefers-reduced-motion: reduce)');

let still=reduce.matches, visible=true, suspended=false, w,h,iw,ih,ix,iy,ex,ey,small,dpr;

let letterWidth=0,t=0,last=0,departure=0,frameId=0,p={x:0,y:0,dx:0,dy:0}, trail=[], burst=[];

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

 letterWidth=post.offsetWidth;w=rect.width;h=rect.height;dpr=min(devicePixelRatio||1,w>1500?1.25:1.55);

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

   let [x,y,z,k]=dust[i];let a=t*(.25+.46*z)+k*30,rad=letterWidth*(.54+x*.38);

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


// Use the decoded lettering as the alpha mask. CSS mask URLs would download it a second time on cold visits.
const title=q('.cover h1 img'),surface=q('.cover .glint'),brush=surface.getContext('2d');
let lit=false,shone=-1,firstShine=-1;
function sheen(){
 if(!title.complete||!title.naturalWidth)return;
 if(firstShine<0)firstShine=t;
 const u=((t-firstShine)%12.8-1.05)/2.34;
 if(still||u<0||u>=1){
  if(lit){brush.clearRect(0,0,surface.width,surface.height);lit=false}
  return
 }
 if(t-shone<.024)return;
 shone=t;
 const width=min(960,title.naturalWidth),height=Math.round(width*title.naturalHeight/title.naturalWidth);
 if(surface.width!==width){surface.width=width;surface.height=height}
 const x=width*(-.41+1.82*(.5-.5*cos(PI*u)));
 brush.clearRect(0,0,width,height);
 brush.globalCompositeOperation='source-over';brush.drawImage(title,0,0,width,height);
 const g=brush.createLinearGradient(x-.15*width,0,x+.15*width,.09*width);
 for(const [k,v] of [[0,'#ffecac00'],[.28,'#ffda8544'],[.43,'#fffde5df'],[.5,'#fff2b577'],[.62,'#fff2b500'],[.75,'#fff2b54d'],[1,'#ffebb000']])g.addColorStop(k,v);
 brush.globalCompositeOperation='source-in';brush.fillStyle=g;brush.fillRect(0,0,width,height);
 lit=true;
}

function render(){
 sheen();

 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';atmosphere();flock();

 if(!still&&(!hero.courier||t-departure>7.3))spell();

 if(hero.mail)hero.mail({ctx,t,still,w,h,small,ex,ey,pointer:p});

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

 if(q('.cover h1 img').complete&&performance.now()<900)q('.cover h1').animate([{opacity:.84,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:420,easing:ease});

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
// courier.js
(()=>{
'use strict';
const q=s=>dgRoot.querySelector(s), hero=q('.hero'),owl=q('#courier'),post=q('#letter'),replay=q('#replay');
const {sin,cos,PI,max,min,exp,abs,pow}=Math;
const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
// Two photographic exposures of one bird. The flight rig uses hinged humerus,
// forearm and primary groups with perspective, delayed tips and wrist recovery.
const rand=Math.random;let sparkles=[],prior=0,wasFlying=false;
const ramp=(t,a,b)=>ease((t-a)/(b-a)),bell=(t,c,r)=>exp(-(((t-c)/r)**2));
let sitting,torso,mask,parts;
function cut(path,x,y,w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const b=c.getContext('2d');b.translate(-x,-y);
 if(path)b.clip(new Path2D(path));
 b.drawImage(owl,0,0,1254,1254);
 return c
}
function rig(){
 sitting=cut(null,374,452,482,795);
 torso=cut('M518 144 Q536 143 553 91 L695 86 Q711 123 736 147 Q710 214 732 259 L784 309 728 361 563 365 458 313 522 253 Q546 191 518 144Z',450,78,340,300);
 mask=cut('M432 645 L434 458 752 452 770 656 Q632 791 467 703Z',420,452,356,317);
 // Separate shoulder coverts from primary feathers. Local origins are the
 // centre line of the shoulder joint. Spans are signed along the skeleton.
 parts=[-1,1].map(side=>{
  const c=document.createElement('canvas');c.width=545;c.height=323;
  const b=c.getContext('2d');b.scale(side,1);b.translate(-(side<0?541:713),0);
  b.drawImage(owl,0,0,1254,1254);
  b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='destination-in';
  b.fill(new Path2D('M0 151 L85 112 372 0 545 0 545 300 135 300 83 293 71 282 37 268 0 240Z'));
  return c
 });
}
function wing(g,tex,side,phase,beat,bank,yaw,brake,fold,small){
 g.save();g.scale(side,1);
 const omega=phase+side*.086, rise=(1-cos(omega-.42))*.5;
 const near=side*yaw,back=rise*rise*beat;
 // A partial sweep hides primaries behind the shoulders at touchdown.
 let X=77,Y=190,Z=0;
 const stroke=(lag)=>beat*sin(omega-lag)*(1+.17*side*bank);
 const N=small?20:30;
 for(let i=0;i<N;i++){
  const t=(i+.5)/N;
  const ulna=ramp(t,.19,.44),hand=ramp(t,.52,.73);
  const ang=mix(stroke(.12+.46*ulna+.79*hand)*(.49+.17*ulna+.26*hand)-brake*(.28+.18*hand),.93,fold);
  const sweep=mix(.16+back*(.29+hand*.48)-ulna*.29+hand*.25+near,1.49,fold);
  const twist=1-.28*back-.22*fold+.13*brake;
  const step=543/N;
  const k=1/(1+Z/1510), rise0=190-t*81;
  const dx=step*cos(ang)*cos(sweep),dy=step*(sin(ang)+.075*sin(sweep)),dz=step*cos(ang)*sin(sweep);
  const k2=1/(1+(Z+dz)/1510);
  const nx=(X+dx)*k2,ny=(Y+dy-190)*k2+190;
  const vx=X*k,vy=(Y-190)*k+190;
  const s=i*step;
  const roll=(ang*.47)*(1-.8*fold);
  const tx=-sin(roll)*twist*k,ty=cos(roll)*twist*k;
  const xx=(nx-vx)/step+.15*tx,xy=(ny-vy)/step+.15*(ty-1);
  // Overlap seams in the covert row while preserving individual tips.
  g.save();
  g.transform(xx,xy,tx,ty,vx-tx*rise0,vy-ty*rise0-(190-rise0));
  g.drawImage(tex,s,0,step+3.1,323,0,0,step+3.1,323);
  g.restore();X+=dx;Y+=dy;Z+=dz
 }
 g.restore()
}
function bird(g,u,bank,yaw,brake,fold,reach,impact,live,pointer,phase,beat,small){
 const perch=ramp(u,3.98,4.52), t=u-4.45;
 const breathe=live*.006*sin(t*2.72);
 const look=live*(.16*bell(u,5.51,.44)+.055*sin(t*1.41)-.108*pointer.x+.23*bell((u-5)%13,7.44,.86));
 const tilt=live*.022*sin(t*1.2);
 g.save();g.translate(0,impact);
 if(fold<1){
  g.save();g.scale(1/382,1/382);g.translate(0,-195);
  g.globalAlpha*=1-ramp(fold,.66,.99);
  wing(g,parts[0],-1,phase,beat,bank,yaw,brake,fold,small);
  wing(g,parts[1],1,phase,beat,bank,yaw,brake,fold,small);
  g.restore()
 }
 if(perch<1){
  g.save();g.globalAlpha*=1-ramp(perch,.48,1);
  g.translate(.06*yaw,.03*brake);g.rotate(-bank*.72-.02*yaw);g.scale(1/382,1/382);
  g.drawImage(torso,-177,-117);g.restore()
 }
 if(perch>0){
  g.save();g.globalAlpha*=ramp(perch,0,.62);
  // The head stays at a consistent height as the feet reach down.
  g.translate(0,.388-impact);g.scale((1.14-.14*perch)/798,(1+breathe+.7*impact)/798);g.rotate(tilt*.3);
  g.drawImage(sitting,-244,-748);
  if(live){
   g.save();g.translate(-27,-622);g.rotate(look);g.drawImage(mask,-171,-126);g.restore()
  }
  g.restore()
 }
 g.restore()
}

function flight({ctx:g,t,still,w,h,small,ex,ey,lunar,pointer,point,star}){
 const u=still?8:t,land=4.44;
 if(u<.015)return;
 const width=post.offsetWidth;
 const rest=min(width*.92,h*(small?.125:.185));
 const xEnd=ex-.015*width,yEnd=ey-.243*width;
 const glide=ramp(u,1.26,1.81)*(1-ramp(u,2.88,3.54));
 const brake=ramp(u,3.31,4.27),reach=ramp(u,3.73,4.29);
 const contact=ramp(u,4.14,land),fold=ramp(u,4.38,5.19);
 const live=still?0:ramp(u,4.84,5.27);
 const since=max(u-land,0);
 const impact=.114*sin(since*12.7)*exp(-since*6.38);
 const s=ramp(u,.05,land);
 const turn=bell(u,1.49,.89)-.42*bell(u,3.46,.65);
 const bank=(-.27*turn+.038*sin(4*u))*(1-contact);
 const yaw=(.069-.28*bell(u,2.26,1.08))*(1-brake)+(small?.28*brake*(1-fold):0);
 const peak=sin(PI*s);
 const startX=min(w*.865,max(w*.57,lunar[0]));
 const x=mix(startX,xEnd,s)+w*peak*(small?.102+.021*sin(1.7*u):.032+.046*sin(1.75*u));
 const maxSize=small?min(w*.216,h*.115):min(w*.118,h*.228);
 const size=mix(rest*.14,rest,ramp(u,0,3.3))+(maxSize-rest)*ramp(u,.8,2.56)*(1-ramp(u,3,4.4));
 const phase=(u<3.12?u*12.53+.47*sin(u*3.86)+.05:38.91+(u-3.12)*9.44-2.65*max(0,u-3.63)**2);
 const beat=(.95-.9*glide)*(1-ramp(u,4.4,4.85));
 const height=mix(lunar[1],yEnd-size*.382,s)+peak*h*(small?-.016:.028)*sin(2.48*u)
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
 g.save();g.globalCompositeOperation='lighter';point(x,center-size*.11,size*.76,.12*ease(u*2)*(1-.43*contact));g.restore();
 g.save();g.globalAlpha=ease(u*2.3);g.translate(x,center);g.scale(size,size);g.rotate(bank);
 bird(g,u,bank,yaw,brake,fold,reach,impact,live,pointer,phase,beat,small);
 g.restore()
}
function restart(){
 prior=0;sparkles=[];wasFlying=false;
 hero.dispatchEvent(new Event('postflight'))
}
function ready(){
 if(!owl.naturalWidth||hero.courier)return;
 rig();
 post.classList.add('postal');hero.courier=flight;
 replay.hidden=false;replay.addEventListener('click',restart);
 restart()
}
if(owl.complete)ready();else owl.addEventListener('load',ready,{once:true})
})();

;
// album.js
(() => {
 'use strict';
 const book=dgRoot.querySelector('#dg-viewer'),photos=Array.from(dgRoot.querySelectorAll('.dg-print'));
 if(!book||!photos.length)return;
 let index=0,from=0;
 const stage=book.querySelector('.dg-focus'), caption=book.querySelector('#dg-caption');
 function flip(n) {
  index=(n+photos.length)%photos.length;
  const src=photos[index], image=src.querySelector('img').cloneNode();
  image.loading='eager';
  stage.replaceChildren(image);
  caption.textContent=src.querySelector('span').textContent+' · '+(index+1)+' / '+photos.length
 }
 photos.forEach((p,i)=>p.addEventListener('click',()=>{flip(i);book.showModal()}));
 book.querySelector('.dg-close').onclick=()=>book.close();
 book.querySelector('.dg-ribbon button').onclick=()=>flip(index-1);
 book.querySelector('.dg-ribbon button:last-child').onclick=()=>flip(index+1);
 book.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();flip(index+(e.key==='ArrowRight'?1:-1))}
 });
 book.addEventListener('click',e=>{if(e.target===book)book.close()});
 stage.addEventListener('touchstart',e=>{from=e.touches[0].clientX},{passive:true});
 stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-from;if(Math.abs(dx)>50)flip(index+(dx<0?1:-1))},{passive:true});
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
 'Зелёные стены, старинные портреты и серебряная змея. Найдите её на гербе факультета.',
 'На синем диване вас ждут подушки с письмами. А на столике у кресла притаился глобус.',
 'За длинным столом при свечах хватит места для друзей. Здесь особенно уютно отмечать день рождения.'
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
 q('#rules').textContent=type===1?'Цена за 30 минут. До 3 лет со взрослым бесплатно. С 4 до 14 лет нужен взрослый.':type===2?'Взрослому участнику нужен полный билет. До 3 лет со взрослым бесплатно.':group?'Здесь показана цена без скидки. От 10 участников есть групповой тариф от 1 190 ₽ на человека.':'До 3 лет со взрослым бесплатно. До 15 мест, от 10 человек есть групповой тариф.';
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
    update(arr[i],i);dgRoot.dispatchEvent(new Event('magic-chime'))
   };
   b.onkeydown=e=>{
    const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
    if(!d)return;e.preventDefault();
    const next=buttons[(i+d+buttons.length)%buttons.length];next.focus({preventScroll:true});next.click()
   }
  })
 }
 // The two versions always compare the same occasion. Only the active one announces it.
 const feasts=all('.feast');
 feasts.forEach(panel=>{
  switcher('#'+panel.id+' [data-occasion]',occasions,([desc,cost,label,slug],index)=>{
   feasts.forEach(section=>{
    const copy=section.querySelector('.event-copy'),link=section.querySelector('a.gold');
    copy.setAttribute('aria-live',section===panel?'polite':'off');
    section.querySelectorAll('[data-occasion]').forEach((button,j)=>{
     button.setAttribute('aria-pressed',String(j===index))
    });
    copy.querySelector('p').textContent=desc;copy.querySelector('strong').textContent=cost;
    link.querySelector('span').textContent=label;link.href=home+slug;
    if(section===panel)reveal(copy)
   })
  })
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
 function preparePitch(){
  field.loading='eager';
  if(field.decode)field.decode().catch(()=>{});
 }
 if('IntersectionObserver' in window){
  const approach=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){approach.disconnect();preparePitch()}
  },{rootMargin:'2200px 0px'});
  approach.observe(arena)
 }else preparePitch();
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
 // The photograph and all light sources share the same 1836 × 856 coordinate space.
 const wicks=[[669,330,31],[784,196,40],[1011,324,44],[1066,318,47],
              [1120,291,48],[1172,323,45],[1224,316,48]];
 const farLights=[[1218,136],[1283,131],[1326,132],[1655,59],[1685,78],[1700,45],
                  [1761,78],[1801,117],[1606,166],[1705,183],[1756,157],[1780,196],[1656,210],[1693,238]];
 function taper(c,t,x,y,h,i){
  const phase=2.7*i+t*3.1, draft=sin(phase)+sin(t*8.6+i)*.42+sin(t*13+i*5)*.24;
  const power=.66+.16*sin(phase)+.12*sin(2.2*phase)+.045*cos(phase*4.3);
  glow(c,x,y-h*.47,h*3.9,'#ff9945',.25*power);
  glow(c,x,y-h*.49,h*.88,'#ffba61',.74*power);
  c.save();c.translate(x,y);
  const dy=-h*(1.015+.092*sin(t*8+i*7)+.043*cos(t*12.7+i)),tip=draft*h*.115;
  c.beginPath();c.moveTo(0,-2);
  c.bezierCurveTo(-h*.2,-h*.25,-h*.1+tip*.5,-h*.62,tip,dy);
  c.bezierCurveTo(tip*.6+h*.08,dy*.63,h*.18,dy*.26,0,-2);
  c.fillStyle='#ffae49';c.globalAlpha=.48*power;c.fill();
  c.restore()
 }
 // Two feathered lids meet along a curve. The eye and head stay anchored.
 function eyelid(c,x,y,angle,u){
  if(u<=0)return;
  c.save();c.translate(x,y);c.rotate(angle);c.scale(.79,.70);
  c.globalCompositeOperation='source-over';
  c.beginPath();c.ellipse(0,0,15.9,14.4,0,0,turn);c.clip();
  const stop=-17+20*u;
  c.beginPath();c.moveTo(-17,-18);c.lineTo(17,-18);
  c.lineTo(17,stop-5);c.quadraticCurveTo(0,stop+6,-17,stop-5);c.closePath();
  c.moveTo(-17,18);c.lineTo(17,18);c.lineTo(17,17-19*u);
  c.quadraticCurveTo(0,17-10*u,-17,17-19*u);c.closePath();
  const sheen=c.createLinearGradient(-14,-7,11,9);
  sheen.addColorStop(0,'#9b795a');sheen.addColorStop(.52,'#e1c8b3');sheen.addColorStop(1,'#a29185');
  c.fillStyle=sheen;c.fill();c.clip();
  c.lineWidth=.85;
  for(let n=-16;n<=16;n+=1.3){
   c.beginPath();c.moveTo(n,-16);c.quadraticCurveTo(n*.73,-1,n+1,14);
   c.strokeStyle=n%3<1.6?'#fff5dc5a':'#5b413036';c.stroke()
  }
  c.beginPath();c.moveTo(-17,stop-5);c.quadraticCurveTo(0,stop+6,17,stop-5);
  c.lineWidth=1.8;c.strokeStyle='#1f130f';c.stroke();c.restore()
 }
 // A single ribbon travels from the wand past the cake, then catches each wick.
 function wishPoint(u){
  if(u<.5){
   const k=u*2,inv=1-k;
   return [1002*inv**3+3*606*inv*inv*k+3*749*inv*k*k+1010*k**3,
           799*inv**3+3*631*inv*inv*k+3*264*inv*k*k+296*k**3]
  }
  const v=(u-.5)*8,j=min(3,Math.floor(v)),f=v-j;
  const a=wicks[2+j],b=wicks[3+j];
  return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-27-39*sin(PI*f)]
 }
 function wish(c,u,tint){
  if(u<0||u>3.9)return;
  const head=u/2.63;
  c.save();
  for(let j=0;j<68;j++){
   const k=j/68,v=head-k*.178;
   if(v<0)break;if(v>1)continue;
   const [x,y]=wishPoint(v),life=(1-k)**1.6*clip(v*22)*clip((1.09-head)*10);
   glow(c,x,y,9-k*5,tint,life*.57);
   if(j===0)glint(c,x,y,16,tint,life);
   const [a,b,z]=motes[j];
   glow(c,x+(a-.5)*k*65,y+(b-.5)*k*90+39*k*k,1.8+z*4,tint,life*.87)
  }
  for(let i=0;i<5;i++){
   const [x,y]=wicks[i+2],dt=u-(.5+i*.125)*2.63;
   if(dt<0||dt>1.17)continue;
   glow(c,x,y-25,126,tint,.50*exp(-dt*5));
   for(let j=0;j<13;j++){
    const [a,b,z]=motes[i*13+j],dx=(a-.5)*128*dt,dy=-dt*(32+b*119)+dt*dt*71;
    glow(c,x+dx,y-28+dy,1.8+z*4,tint,.88*clip(1-dt/1.1))
   }
  }
  c.restore()
 }
 const dinner=scene(q('.film-still'),(c,t,w,h,s)=>{
  const img=s.el.querySelector('img');
  if(!img.naturalWidth||silent())return;
  cover(c,w,h,1836,856,s.pos[0],s.pos[1]);
  c.globalCompositeOperation='lighter';
  wicks.forEach(([x,y,d],i)=>taper(c,t,x,y,d,i));
  farLights.forEach(([x,y],j)=>glow(c,x,y,38,'#ffb460',.21+.12*sin(3*t+j*7)+.07*sin(8*t-j)));
  const fire=.55+.19*cos(2*t)+.07*sin(8.7*t);
  glow(c,1108,417,301,'#ec7926',.085*fire);
  glow(c,1350,209,185,'#ffb55e',.12*fire);
  // Flecks of dust lit only where they pass through the window light.
  for(const [a,b,z,f] of motes.slice(0,50)){
   const k=frac(b+t*(.016+z*.017)),x=766+a*869+41*sin(t*.4+6*f),y=528-k*526;
   const light=exp(-(((x+(.41*y)-1224)/302)**2))*sin(PI*k)**2;
   glow(c,x,y,1.1+z*3.3,z>.34?gold:icy,light*(.34+.23*sin(t*1.6+f*19)))
  }
  // Silver plate, goblet rim, wax, and one pinpoint reflected in each eye.
  for(const [x,y,delay] of [[884,601,.7],[742,489,3],[1605,620,6.6],[1247,616,8]]){
   const u=frac((t-delay)/10.7);
   if(u<.145)glint(c,x+8*u,y,10,gold,.78*sin(PI*u/.145)**3)
  }
  for(const [x,y] of [[1421,171],[1479,144]])glow(c,x,y,2.4,gold,.48*fire);
  const phase=t%13.6;
  for(const start of [3.15,8.52,9.03]){
   const p=(phase-start)/.28;
   if(p<0||p>1)continue;
   const close=ease(p/.35)*ease((1-p)/.54);
   eyelid(c,1416.7,175,-.18,close);eyelid(c,1476.7,148,-.58,close)
  }
  const elapsed=t-s.flash;
  wish(c,elapsed%11.8-.22,[gold,'#ffb98a',icy,'#95ffd4'][s.id])
 });
 dinner.flash=0;
 q('#occasions .art-direction a').addEventListener('click',()=>{dinner.flash=dinner.t+.32});
 all('[data-occasion]').forEach(btn=>btn.addEventListener('click',()=>{
  const id=Number(btn.dataset.occasion);
  for(const current of [hall,dinner]){
   if(current.id===id)continue;
   current.id=id;current.flash=current.t
  }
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
