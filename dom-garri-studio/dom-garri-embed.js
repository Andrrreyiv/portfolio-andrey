// Trusted, local source code bundled at build time. No HTML fetch or eval.
(() => {
  "use strict";
  const host = document.getElementById("dom-garri-live");
  if (!host || host.shadowRoot || !host.attachShadow) return;
  const fonts = document.createElement("style");
  fonts.textContent = "@font-face{font-family:DomGarriLiveManrope;src:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/manrope.woff2\") format(\"woff2\");font-weight:200 800;font-display:swap}\n@font-face{font-family:DomGarriLiveManor;src:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/cormorantgaramond.woff2\") format(\"woff2\");font-weight:300 700;font-display:swap}\n@font-face{font-family:DomGarriLiveInk;src:url(\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/ink.woff2\") format(\"woff2\");font-display:swap}" + "\nhtml:has(#dom-garri-live[data-dg-modal]){overflow:hidden}";
  host.append(fonts);
  const root = host.attachShadow({mode: "open"});
  const styles = document.createElement("style");
  styles.textContent = ".dg-page{all:initial;display:block;direction:ltr}\n/* stage.css */\n\n\n\n*{box-sizing:border-box}\n.dg-page{--night:#040e19;--gold:#edc580;--warm:#ffe0a6;--paper:#fff6e3;--edge:clamp(22px,5.4vw,112px);--ease:cubic-bezier(.22,1,.36,1);color-scheme:dark;scroll-behavior:smooth}\n.dg-document{margin:0;background:#040e19;background:var(--night);color:var(--paper);font:500 16px/1.5 DomGarriLiveManrope,sans-serif}\n.dg-page:has(dialog[open]){overflow:hidden}\n.dg-document,button,a{-webkit-tap-highlight-color:transparent}\nbutton,a{color:inherit;font:inherit;cursor:pointer;touch-action:manipulation}\nbutton{border:0;background:none;padding:0}\na{text-decoration:none}\nbutton:focus-visible,a:focus-visible{outline:2px solid #ffc756;outline-offset:6px}\nbutton:active,a:active{filter:brightness(.88)}\np,h1,h2{margin:0}\nimg{display:block;max-width:100%;height:auto}\n.defs{position:absolute;width:0;height:0}\n.icon{width:24px;height:24px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}\n.skip,.noscript{position:fixed;top:14px;left:15px;z-index:20;background:#18364c;padding:12px}\n.skip:not(:focus){transform:translateY(-165%)}\n.hero{height:100vh;height:100svh;min-height:640px;position:relative;overflow:hidden;isolation:isolate;background:#021120}\n.landscape,.shade,#sky{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.landscape{z-index:-3}\n#sky{z-index:-1;width:100%;height:100%}\n#castle{position:absolute;max-width:none;top:8%;width:100%;height:94%;object-fit:cover;object-position:68% 0;mask-image:linear-gradient(180deg,transparent,#000 6%)}\n.shade{background:linear-gradient(180deg,rgba(0,8,18,.74),rgba(2,13,25,.25) 13%,transparent 27%,transparent 73%,rgba(1,10,19,.3) 87%,var(--night) 100%),linear-gradient(90deg,rgba(0,9,20,.43) 0%,rgba(1,12,25,.31) 35%,transparent 63%)}\n.mast,.bar,.tools,.brand,.mast nav,.switches,.address,#sound,.wave,.outline,.gold,.motif,.end,.more,.end a{display:flex;align-items:center}\n.mast,.bar{position:absolute;left:var(--edge);right:var(--edge);justify-content:space-between;z-index:3}\n.mast{top:0;height:clamp(86px,11.8svh,124px)}\n.brand{gap:12px;font:700 clamp(20px,1.53vw,26px)/.93 DomGarriLiveManor,serif;text-transform:uppercase;letter-spacing:.045em}\n.brand img{width:clamp(42px,3.55vw,65px)}\n.mast nav,.down{position:absolute;left:50%;transform:translateX(-50%)}\n.mast nav{gap:clamp(14px,1.9vw,38px);font-size:clamp(14px,1.05vw,18px)}\n.mast nav .icon{width:10px;height:15px;color:var(--gold)}\n.mast nav button,.mast nav a,.bar button{padding-block:12px;transition:color .25s}\n.mast nav :is(a,button):hover,.bar button:hover,.end a:hover{color:var(--gold)}\n.outline,.gold,.cardlink{\n --cut:polygon(0 10px,10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px));\n position:relative;isolation:isolate;justify-content:center;gap:12px;clip-path:var(--cut);font-weight:700;transition:transform .35s var(--ease),filter .3s\n}\n.outline{padding:14px clamp(21px,1.9vw,32px);font-size:clamp(14px,1.06vw,18px);color:var(--warm);background:var(--gold)}\n.outline:before{content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--cut);background:#071827;transition:background .3s}\n.outline:hover:before{background:#193446}\n.outline .icon{width:21px;transform:rotate(-16deg)}\n.hamburger{display:none}\n.cover{position:absolute;left:5.25%;width:42%;max-width:850px;top:49.9%;transform:translateY(-50%);display:flex;align-items:center;flex-direction:column;text-align:center}\n.cover h1{width:min(100%,78svh);position:relative;filter:drop-shadow(0 8px 17px #0007)}\n.cover h1 img{width:100%}\n.cover p{font:500 clamp(22px,1.93vw,35px)/1.3 DomGarriLiveManor,serif;letter-spacing:.005em;color:#fff4df;margin:clamp(10px,1.7svh,24px) auto clamp(23px,3.9svh,52px);text-shadow:0 2px 6px #000,0 1px 15px #03101a}\n.gold,.cardlink{width:max-content;padding:clamp(17px,2.1svh,26px) clamp(30px,2.75vw,57px);font-size:clamp(15px,1.16vw,20px);color:#281801;gap:21px;line-height:1.5;background:linear-gradient(113deg,#ba8645,#f7d99b 21%,#ffe4a8 47%,#dba857 88%,#f6d590)}\n.gold:before,.gold:after,.cardlink:before,.cardlink:after{content:\"\";position:absolute;inset:4px;clip-path:var(--cut);background:#805222b0;z-index:-1}\n.gold:after,.cardlink:after{inset:5px;background:inherit}\n.gold .icon,.cardlink .icon{width:28px;transition:transform .45s var(--ease)}\n.gold:hover,.cardlink:hover{transform:translateY(-3px);filter:brightness(1.09)}\n.gold:hover .icon,.cardlink:hover .icon,.program:hover .more .icon{transform:translateX(6px)}\n.outline:focus-visible,.gold:focus-visible,.cardlink:focus-visible{outline:3px solid #fff;outline-offset:-7px}\n#letter{position:absolute;left:68%;top:78%;width:clamp(126px,12.1vw,232px);aspect-ratio:1.65;transform:translate(-50%,-50%);perspective:700px}\n.envelope{display:block;position:relative;animation:hovering 6s ease-in-out infinite;filter:drop-shadow(0 8px 12px #0009)}\n.envelope img{transition:transform .5s var(--ease),filter .5s}\n#letter:hover img,#letter:focus-visible img{transform:scale(1.13) rotate(5deg);filter:brightness(1.1)}\n.envelope i{position:absolute;top:55%;left:51%;width:5%;height:8%;border-radius:50%;animation:pulse 3s ease-in-out infinite;background:#fff2cd;box-shadow:0 0 17px 7px #ffc644}\n@keyframes pulse{0%,32%,100%{opacity:0}15%{opacity:.9}}\n@keyframes hovering{0%,100%{transform:translateY(4px) rotate(-8deg) rotateY(8deg)}50%{transform:translateY(-9px) rotate(-4deg) rotateY(-7deg)}}\n.script{position:absolute;top:63%;left:108%;white-space:nowrap;font:400 clamp(22px,1.7vw,34px)/1.2 DomGarriLiveInk,cursive;color:#ffe9bb;text-shadow:0 2px 6px black;transform:rotate(-7deg)}\n.script svg{position:absolute;top:88%;left:-22%;width:36%}\n.bar{bottom:clamp(19px,3.5svh,43px);font-size:clamp(13px,1vw,16px);font-weight:600;color:#f4ead7}\n.address,#sound{gap:10px}\n.address .icon{color:var(--gold);width:20px}\n.metro{display:none}\n.down{width:54px;height:54px;color:var(--gold)}\n.down svg{animation:drift 3s ease-in-out infinite}\n@keyframes drift{50%{transform:translateY(6px)}}\n.switches{gap:20px}\n.wave{height:24px;gap:3px}\n.wave i{background:var(--gold);width:2px;height:6px;border-radius:4px}\n.wave i:nth-child(even){height:13px;animation-delay:-.5s!important}\n.wave i:nth-child(3){height:21px;animation-delay:-.25s!important}\n.wave i:nth-child(5){height:17px;animation-delay:-.8s!important}\n#sound[aria-pressed=true] i{animation:play 1.15s ease-in-out infinite alternate}\n@keyframes play{from{transform:scaleY(.35)}to{transform:scaleY(1.2)}}\n#motion{position:relative;display:grid;place-items:center;min-height:44px;width:44px;border-radius:50%;border:1px solid #e6ca9266;color:var(--gold)}\n#motion span{width:9px;height:13px;border-inline:3px solid currentColor}\n#motion[aria-pressed=true] span{border:7px solid transparent;border-left:10px solid;width:0;height:0;transform:translateX(5px)}\n.landscape picture,.cover h1 picture{display:contents}\n.cover h1 .glint{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n/* style.css */\n.programs{position:relative;padding:clamp(55px,6.8vw,130px) var(--edge) 0;outline:none}\n.motif{justify-content:center;gap:12px;color:var(--gold);margin-bottom:20px}\n.motif b{width:clamp(56px,8vw,140px);height:1px;background:linear-gradient(90deg,transparent,#b8965a)}\n.motif b:last-child{transform:rotate(180deg)}\n.motif svg:nth-of-type(odd){width:8px}\nh2{font:500 clamp(43px,5.1vw,99px)/1.04 DomGarriLiveManor,serif;text-align:center;letter-spacing:-.025em;text-wrap:balance}\n.collection{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,2.1vw,44px);max-width:1750px;margin:clamp(44px,5vw,97px) auto 0}\n.program{align-self:start;display:flex;flex-direction:column;align-items:center;position:relative;transition:transform .65s var(--ease);width:100%;isolation:isolate}\n.door-0{--place:0 0}.door-1{--place:100% 0}.door-2{--place:0 100%}.door-3{--place:100% 100%}\n.portal{display:block;width:100%;aspect-ratio:1/1.26;position:relative;border-radius:48% 48% 4px 4px/39% 39% 4px 4px;overflow:hidden;background:#102537}\n.picture,.arch,.portal:after{position:absolute;inset:0}\n.picture{background-size:202% 202%;background-position:var(--place);aspect-ratio:1;height:100%;left:50%;transform:translateX(-50%);transition:transform 1.15s var(--ease),filter .65s}\n.portal:after{content:\"\";background:linear-gradient(transparent 53%,rgba(4,14,25,.35) 70%,var(--night) 100%)}\n.arch{z-index:1;inset:7px;border-radius:inherit;border:1px solid #ffdc97b0;mask-image:linear-gradient(black 42%,transparent 93%)}\n.portal:before{content:\"\";inset:0;position:absolute;border-radius:inherit;border:1px solid #d6ae6e;mask-image:linear-gradient(black 42%,transparent 93%);z-index:1}\n.crest{position:absolute;z-index:2;bottom:8%;display:grid;place-items:center;left:50%;width:44px;height:44px;color:#ffe1a3;background:#06131ff2;transform:translateX(-50%) rotate(45deg);border:1px solid #d0a25d}\n.crest svg{transform:rotate(-45deg);stroke-width:1.35}\n.caption{display:flex;align-items:center;position:relative;flex-direction:column;gap:8px;line-height:1.3;font-size:clamp(14px,1.05vw,19px);color:#bfced7}\n.caption strong{font:600 clamp(26px,2.46vw,51px)/1.15 DomGarriLiveManor,serif;letter-spacing:-.025em;color:var(--paper)}\n.more{gap:16px;margin-top:12px;color:var(--gold);font-size:clamp(15px,1.15vw,20px)}\n.more svg{transition:transform .5s var(--ease)}\n@media(hover:hover){\n .program:hover{transform:translateY(-8px)}\n .program:hover .picture{transform:translateX(-50%) scale(1.075);filter:brightness(1.16)}\n}\n.end{justify-content:space-between;gap:15px;max-width:1750px;border-top:1px solid #dbcc9a36;padding:23px 0 32px;margin:clamp(60px,6vw,112px) auto 0;color:#acbdc8;font-size:13px}\n.end a{min-height:44px;gap:10px}\n.end .icon{width:16px;transform:rotate(-45deg)}\n.end a:last-child .icon{transform:rotate(-90deg)}\ndialog{background:transparent;padding:0;max-width:none;max-height:none;overflow:visible;width:min(528px,93vw);border:none;color:var(--paper);margin:auto}\ndialog::backdrop{background:#000911cb;backdrop-filter:blur(7px)}\n.sheet{position:relative;max-height:90svh;overflow:auto;overscroll-behavior:contain;background:#0b1c2a;border:1px solid #dbb977bb;outline:1px solid #ddbd784a;outline-offset:-7px;scrollbar-width:thin}\n#body{padding:61px clamp(27px,4vw,47px) 46px;line-height:1.65;text-align:center;text-wrap:pretty}\n#body h2{font-size:clamp(35px,4.2vw,51px);font-weight:600;margin-bottom:19px}\n#body p+p{margin-top:14px}\n#body h2+strong{display:block;color:var(--gold);margin:-7px auto 18px;font-size:16px}\n#body .art{position:relative;overflow:hidden;margin:-61px clamp(-47px,-4vw,-27px) 4px;height:clamp(135px,26svh,240px);mask-image:linear-gradient(#000 60%,transparent)}\n#body .art .picture{height:auto;width:100%;top:47%;transform:translate(-50%,-50%)}\n#body .out{display:block;font-size:13px;color:#bccee1;margin:20px 0 0}\n.cardlink{margin:28px auto 0;display:flex;padding:17px 30px;font-size:15px;max-width:100%;gap:13px}\n.close{z-index:2;display:grid;place-items:center;width:44px;height:44px;position:absolute;top:14px;right:14px;border:1px solid #d4b37a88;border-radius:50%;background:#02101edb;color:#ffdfa8}\n.close:hover{background:#244159}\n#body .sheet-mark{width:54px;margin:-20px auto 18px}\n#body .options{display:grid;margin-top:26px;gap:2px}\n#body .options>*{display:flex;align-items:center;text-align:left;justify-content:space-between;gap:14px;min-height:50px;border-bottom:1px solid #ffebb22e;font-weight:600;padding:12px 0}\n#body .options .icon{color:var(--gold)}\n#body .options>*:hover{color:var(--gold)}\n#body .options small{font-weight:500;display:block;font-size:13px}\n#dialog[data-page=\"letter\"] .sheet{background:radial-gradient(ellipse at center,#fff6db,#efddbb 76%,#cea162);color:#301c0e;border:2px solid #95662d;outline:3px double #95662d;outline-offset:-12px}\n#dialog[data-page=\"letter\"] .close{background:transparent;color:inherit;border:0}\n#dialog[data-page=\"letter\"] .sheet-mark{filter:brightness(.38)}\n#dialog[data-page=\"letter\"] h2{font:400 clamp(35px,3.8vw,50px)/1 DomGarriLiveInk,cursive;color:#732617}\n#dialog[data-page=\"letter\"] p{font:600 clamp(20px,1.8vw,24px)/1.21 DomGarriLiveManor,serif}\n#dialog[data-page=\"letter\"] .cardlink{color:#fff3ce;background:#6c201b}\n#dialog[data-page=\"letter\"] .cardlink:before{background:#d19554}\n#dialog[data-page=\"letter\"] .cardlink:after{background:#6c201b}\n#status:not(:empty){position:fixed;bottom:7%;left:50%;transform:translateX(-50%);color:var(--warm);background:#071c2a;padding:14px 18px;z-index:10}\n@media(min-aspect-ratio:19/10) and (min-width:1100px){\n #castle{width:auto;left:auto;right:0;height:96%;top:6%;mask-image:linear-gradient(90deg,transparent,#000 22%),linear-gradient(180deg,transparent,#000 7%);mask-composite:intersect}\n .cover{left:8%}.cover p{font-size:min(3.55svh,33px)}\n}\n@media(max-width:1020px){\n .mast nav{gap:12px}.mast nav .icon{width:6px}\n .cover{left:3%;width:47%}.collection{grid-template-columns:repeat(2,minmax(0,1fr));gap:46px 32px;max-width:775px}\n .caption strong{font-size:34px}.mast{height:88px}.outline{padding:12px 17px}\n .programs{padding-top:48px}#letter{top:78%;left:68%}\n .script{top:110%;left:21%}.script svg{top:-58%;left:-24%}\n}\n@media(max-width:880px){\n .mast nav{display:none}.hamburger{display:grid;place-items:center;min-height:44px;width:44px;margin-right:-7px}.tools{gap:18px}\n #castle{height:89%;width:100%;top:9%;object-position:58% top}\n .shade{background:linear-gradient(0deg,#040e19,transparent 28%),linear-gradient(90deg,#010c1999,transparent 70%)}\n .bar{bottom:22px}.street{display:none}.metro{display:inline}\n}\n@media(max-width:680px),(max-aspect-ratio:4/5){\n .hero{min-height:675px}\n .mast{height:75px}.brand{gap:7px;font-size:17px}.brand img{width:37px}.tools{gap:10px}\n .outline{gap:8px;font-size:13px;padding:12px 16px}.outline .icon{width:18px;height:19px}\n #castle{inset:6.5% 0 auto;width:100%;height:55%;object-position:89% 0;mask-image:linear-gradient(transparent,#000 11%,#000 67%,transparent 100%)}\n .shade{background:linear-gradient(0deg,#040e19 0%,#051626 28%,transparent 55%,transparent 78%,#010b17bb)}\n .cover{width:100%;max-width:none;left:0;top:auto;bottom:12%;transform:none}\n .cover h1{width:min(82vw,41svh)}\n .cover p{font-size:clamp(20px,2.85svh,29px);line-height:1.3;margin:1.5svh auto 2.5svh}\n .cover .gold{padding:16px 27px;gap:17px;font-size:15px}\n #letter{left:21%;top:33%;width:clamp(88px,24vw,140px)}\n .script{font-size:clamp(18px,4vw,23px);left:9%;top:108%}\n .script svg{display:none}\n .bar{font-size:12px;bottom:15px}.switches{gap:9px}.word{display:none}.address{gap:6px}.address .icon{width:16px}\n .wave{gap:2px}#sound{min-width:44px;justify-content:center}\n .down{width:36px;height:40px}\n .collection{gap:33px 16px}.caption{font-size:14px;gap:4px}.caption strong{font-size:clamp(22px,4.8vw,31px)}\n .crest{width:32px;height:32px;bottom:12%}.crest .icon{width:19px}\n .more{font-size:14px;gap:9px;margin-top:6px}.more .icon{width:18px}\n .programs{padding-inline:4.7vw;padding-top:34px}.motif{margin-bottom:13px}.collection{margin-top:32px}\n .end{font-size:12px;text-align:left;padding-block:12px;margin-top:48px}.end a:first-child{max-width:180px}.end a:last-child{white-space:nowrap}\n .end .icon{flex-shrink:0}\n}\n@media(max-width:535px){\n .programs h2{font-size:clamp(36px,10.4vw,52px);max-width:9em;margin:auto}\n .caption>span:nth-child(2){font-size:13px;max-width:13ch;min-height:2.6em;text-wrap:balance}\n .portal{aspect-ratio:1/1.4}.picture{background-size:202% 202%}.arch{inset:5px}\n #body{font-size:15px}.cardlink{font-size:14px;padding:15px 20px}\n}\n@media(max-width:375px){\n .dg-page{--edge:15px}.brand{font-size:15px}.brand img{width:31px}.outline{font-size:12px;padding:12px}\n .mast{height:64px}.switches{gap:0}.address{font-size:11px}.cover h1{width:min(81vw,270px)}\n .caption strong{font-size:clamp(19px,5.7vw,22px)}.more{font-size:13px}.collection{gap:32px 10px}\n .cover p{font-size:19px;margin:12px 0 18px}.hero{min-height:630px}\n}\n@media(max-height:650px) and (min-width:681px){.hero{min-height:545px}.cover h1{width:min(100%,395px)}.mast{height:76px}.bar{bottom:12px}.cover p{margin:9px 0 17px}.gold{padding:15px 32px}}\n@media(prefers-reduced-motion:reduce){.dg-page{scroll-behavior:auto}*,*::before,*::after{transition:none!important}}\n.dg-page.still{scroll-behavior:auto}\n.still *,.still *::before,.still *::after{animation-play-state:paused!important;transition:none!important}\n.still .glint,.still .envelope i{display:none}\n/* chapters.css */\n#home,#halls,#visit,#answers,#where{outline:none}\nh2,#heading{color:#fff3dc}\n.end{color:#d2dde6}\n.gold:focus-visible,.cardlink:focus-visible,#dialog[data-page=letter] .close:focus-visible{outline-color:#341f0c}\n#dialog[data-page=letter] .cardlink:focus-visible{outline-color:#fff}\n.mast nav{white-space:nowrap;gap:clamp(12px,1.35vw,29px)}\n.chapter,.programs,footer{background-color:var(--night)}\n.chapter{position:relative;isolation:isolate;overflow:hidden}\n.chapter h2{font-weight:550}\n.halls{margin-top:clamp(100px,10.5vw,214px);text-align:center}\n.house-tabs,.controls,.hall-links,.hall-links a,.types,.dates,.times,.step,.step>div,.stub,.foot-top,.foot-top div a,.preferences label span,.controls button,#visit-cta{display:flex;align-items:center}\n.house-tabs{gap:clamp(20px,4vw,82px);justify-content:center;margin:32px auto}\n.house-tabs button{font:600 clamp(21px,1.8vw,33px)/1.15 DomGarriLiveManor,serif;position:relative;color:#c7cbd0;padding:13px 0;transition:color .25s}\n.house-tabs i{display:inline-block;width:10px;height:10px;background:var(--flag);transform:rotate(45deg);margin-right:15px;outline:1px solid #e6c27a70;outline-offset:3px}\n.house-tabs [data-hall=\"0\"]{--flag:#cb393c}\n.house-tabs [data-hall=\"1\"]{--flag:#26a786}\n.house-tabs [data-hall=\"2\"]{--flag:#478adf}\n.house-tabs [data-hall=\"3\"]{--flag:#fdbe3b}\n.house-tabs button:is([aria-pressed=true],:hover){color:var(--warm)}\n.house-tabs [aria-pressed=true] i{outline-color:var(--gold)}\n.house-tabs [aria-pressed=true]:after{content:\"\";position:absolute;inset:auto 0 0;height:1px;background:var(--gold)}\n.theatre{position:relative;height:clamp(480px,48vw,79svh);max-height:900px;isolation:isolate;overflow:hidden;touch-action:pan-y pinch-zoom}\n.rooms,.room,.lit,.embers,.theatre:after,.door-scene,.door-scene:after{position:absolute;inset:0;pointer-events:none}\n.rooms{z-index:-3}\n.room{overflow:hidden;opacity:0}\n.room.active,.theatre[data-room=\"0\"] .room0{opacity:1}\n.room i{position:absolute;top:50%;left:50%;width:100%;height:auto;min-width:854px;aspect-ratio:16/9;transform:translate(-50%,-50%);background:#081420}\n.room1 i{background-position:100% 0}\n.room2 i{background-position:0 100%}\n.room3 i{background-position:100% 100%}\n.theatre:after{content:\"\";z-index:-1;background:linear-gradient(180deg,var(--night) 0,transparent 16%,transparent 42%,#04101b99 74%,var(--night) 100%),linear-gradient(60deg,#040e19b8 0%,transparent 48%)}\n.lit{background:radial-gradient(ellipse at 18% 55%,#fc8c352e,transparent 28%);mix-blend-mode:screen;animation:flicker 2.4s ease-in-out infinite alternate}\n[data-room=\"1\"] .lit{background:radial-gradient(ellipse at 64% 38%,#46ffcb47,transparent 42%)}\n[data-room=\"2\"] .lit{background:radial-gradient(ellipse at 65% 40%,#ffc5685c,transparent 17%)}\n[data-room=\"3\"] .lit{background:radial-gradient(ellipse at 29% 42%,#fff5b447,transparent 29%)}\n@keyframes flicker{0%,32%,80%{opacity:.42}22%,60%,100%{opacity:.92}}\n.embers{overflow:hidden}\n.embers i{position:absolute;left:var(--x);bottom:0;background:#ffdd85;width:var(--size);height:var(--size);border-radius:50%;box-shadow:0 0 8px 2px #ffc14c8c;animation:rise var(--time) var(--delay) linear infinite;opacity:0}\n@keyframes rise{0%{transform:translate(0,0)}10%,40%{opacity:.8}30%,70%{opacity:.31}50%{transform:translate(var(--drift),-23vh)}100%{transform:translate(10px,-52vh);opacity:0}}\n.scene-text{position:absolute;left:calc(var(--edge)*1.32);bottom:10%;max-width:510px;text-align:left;text-shadow:0 1px 15px #03101a}\n.scene-text h3{margin:0 0 16px;font:600 clamp(59px,6.6vw,120px)/.95 DomGarriLiveManor,serif}\n.scene-text p,.directions p{font-size:clamp(16px,1.23vw,22px);max-width:26em;line-height:1.55;text-wrap:pretty}\n.controls{position:absolute;bottom:10%;right:calc(var(--edge)*1.32);gap:22px}\n.controls button{justify-content:center;border:1px solid var(--gold);color:var(--warm);width:56px;height:56px;border-radius:50%;background:#08142091;transition:background .3s}\n.controls button:hover{background:#885425}\n#prev svg{transform:rotate(180deg)}\n#counter{font:600 22px/1 DomGarriLiveManor,serif}\n.hall-links{justify-content:space-between;margin:0 calc(var(--edge)*1.32);font-size:13px;gap:12px;color:#b1c2ce}\n.hall-links a{gap:10px;min-height:44px;color:var(--warm)}\n.hall-links .icon,.foot-top .icon{width:17px;transform:rotate(-45deg)}\n.visit{padding:clamp(86px,9vw,162px) var(--edge) 60px;text-align:center}\n.visit>p{margin-top:17px;color:#d4dee8;font-size:clamp(16px,1.27vw,22px)}\n.ticket-sheet{display:grid;grid-template-columns:1.45fr 1fr;max-width:1090px;margin:48px auto 0;color:#321b11;text-align:left;filter:drop-shadow(0 18px 26px #0005)}\n.preferences,.stub{background-color:#f6dfb4;background-image:repeating-linear-gradient(45deg,#93673209,#93673209 1px,transparent 1px,transparent 4px),linear-gradient(103deg,#c2945a73,#fff3d4a3 32%,#f7eac466 73%,#d1a96a7d);outline:3px double #936334;outline-offset:-12px;padding:48px 50px;mask:radial-gradient(circle at 0 0,transparent 15px,#000 16px) top left,radial-gradient(circle at 100% 0,transparent 15px,#000 16px) top right,radial-gradient(circle at 0 100%,transparent 15px,#000 16px) bottom left,radial-gradient(circle at 100% 100%,transparent 15px,#000 16px) bottom right;mask-size:51% 51%;mask-repeat:no-repeat}\n.preferences{display:grid;gap:24px}\n.preferences fieldset{margin:0;padding:0;border:0;min-width:0}\n.preferences legend,.step>span{font:700 25px/1.1 DomGarriLiveManor,serif;letter-spacing:-.02em;padding:0}\n.preferences legend{margin-bottom:12px}\n.preferences label{position:relative;flex:1}\n.preferences label span{cursor:pointer;min-height:46px;justify-content:center;text-align:center;border:1px solid #89653eaa;font-weight:700;font-size:15px;padding:6px;transition:background .3s,color .3s}\n.preferences input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;margin:0}\n.preferences input:checked+span,#visit-cta{background:#692419;color:#fff4d8;border-color:#692419}\n.preferences input:focus-visible+span,.ticket-sheet :is(button,a):focus-visible{outline:2px solid #301505;outline-offset:2px}\n.types,.dates{gap:8px}.types label:last-child{flex:1.4}\n.step{justify-content:space-between;gap:10px}\n.step>div{gap:8px}\n.step button{width:44px;height:44px;border-radius:50%;border:1px solid #805333;font-size:24px}\n.step button:disabled{opacity:.44;cursor:default}\n.step button:not(:disabled):hover{background:#daa66570}\n#count{min-width:2ch;text-align:center;font-size:18px;font-weight:700}\n.ticket-sheet small{font-size:13px;line-height:1.46;color:#5a3620}\n.stub{border-left:2px dashed #996a40;flex-direction:column;justify-content:center;gap:17px;text-align:center;position:relative}\n.stub img{filter:brightness(.34)}\n.stub h3{font:700 34px/1.1 DomGarriLiveManor,serif;margin:0 0 8px}\n.calculation>span{font-size:15px}\n.sum{margin-top:14px;font:700 49px/1 DomGarriLiveManor,serif;font-variant-numeric:lining-nums;color:#732617}\n#visit-cta{padding:15px 26px;gap:18px;font-size:16px;font-weight:700}\n#visit-cta:hover{background:#8c3224}\n.answers{display:grid;grid-template-columns:.94fr 1fr;align-items:center;gap:7%;padding:clamp(74px,7vw,154px) 8% clamp(90px,9vw,170px);max-width:1740px;margin:auto}\n.volume{position:relative;isolation:isolate}\n.volume img{position:relative;animation:floatBook 8s ease-in-out infinite}\n.volume .embers{inset:-28% 5% 29%}\n@keyframes floatBook{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}\n.rings{position:absolute;inset:-4%;border:1px solid #ecc36950;border-radius:50%;background:radial-gradient(ellipse,#86502e4d,transparent 69%);animation:orbit 76s linear infinite}\n.rings:before,.rings:after{content:\"\";position:absolute;inset:4%;border-radius:50%;border:1px dashed #ecc36970}\n.rings:after{inset:-1.3% 48% auto;background:var(--gold);border:0;aspect-ratio:1;clip-path:polygon(50% 0,60% 41%,100% 50%,60% 59%,50% 100%,40% 59%,0 50%,40% 41%)}\n@keyframes orbit{to{transform:rotate(1turn)}}\n.questions h2,.directions h2{text-align:left;margin-bottom:32px}\ndetails{border-bottom:1px solid #e9c17745}\nsummary{display:flex;gap:16px;justify-content:space-between;align-items:center;font:600 clamp(22px,1.8vw,34px)/1.15 DomGarriLiveManor,serif;list-style:none;padding-block:21px;cursor:pointer}\nsummary::-webkit-details-marker{display:none}\nsummary:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\nsummary i{width:20px;height:20px;position:relative;flex-shrink:0;transition:transform .35s var(--ease)}\nsummary i:before,summary i:after{content:\"\";position:absolute;left:0;top:9px;width:100%;height:1.5px;background:var(--gold)}\nsummary i:after{transform:rotate(90deg)}\ndetails[open] i{transform:rotate(45deg)}\ndetails[open] summary,summary:hover{color:var(--gold)}\ndetails p{line-height:1.65;color:#d5e0e9;padding:0 24px 24px 0}\n.arrival{display:flex;align-items:center;min-height:max(660px,52vw);padding:100px 8%}\n.door-scene{background:#040e19;z-index:-1;mask-image:linear-gradient(transparent,black 15%,black 85%,transparent)}\n.door-scene:after{content:\"\";background:linear-gradient(90deg,#010911b0,transparent 70%)}\n.door-scene i{position:absolute;inset:0;background:radial-gradient(circle at 77% 60%,#ffb12741,transparent 16%);mix-blend-mode:screen;animation:flicker 3.8s linear infinite}\n.door-scene .embers{left:54%;right:8%}\n.directions p{margin:15px 0}\n.directions p:first-of-type{font:600 clamp(24px,2.1vw,39px)/1.1 DomGarriLiveManor,serif;color:var(--warm)}\n.times{gap:32px;color:#c8d6dd;font-size:14px;margin:28px 0 35px}\n.times b{display:block;color:#ffdea2;font-size:18px;margin-top:3px}\n.directions .gold{gap:12px}\nfooter{padding:72px var(--edge) 0}\n.foot-top{align-items:flex-start;justify-content:space-between;gap:24px;max-width:1750px;margin:auto}\n.foot-top div a{gap:9px;min-height:41px;font-size:15px;color:#d7e2e8}\n.foot-top div a:hover,.hall-links a:hover{color:var(--gold);text-decoration:underline}\n.foot-top div .phone{font:600 26px/1.15 DomGarriLiveManor,serif;color:var(--warm);font-variant-numeric:lining-nums}\n.legal{margin-top:32px;display:flex;flex-wrap:wrap;gap:7px 30px;color:#cfdae1;font-size:13px}\n.legal a{padding:10px 0;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#edc58075}\n.legal a:hover{color:var(--gold)}\nfooter .end{margin-top:16px}\n@media(max-width:1050px){\n .mast nav{gap:10px}\n .preferences,.stub{padding:38px 29px}.preferences label span{font-size:14px}\n .theatre{height:56vw}\n .scene-text{max-width:53%}.scene-text h3{font-size:50px}\n .foot-top{display:grid;grid-template-columns:1fr 1fr;gap:32px}\n .foot-top>div:last-child{grid-row:1;grid-column:2}\n .arrival{padding:90px var(--edge)}.directions{max-width:55%}\n}\n@media(max-width:825px){\n .mast nav{display:none}.answers{gap:6%;padding-inline:6%;grid-template-columns:.72fr 1fr}\n .ticket-sheet{grid-template-columns:1fr;max-width:565px}\n .stub{border-left:0;border-top:2px dashed #936334;padding:30px}\n .stub img{display:none}.sum{font-size:40px}\n .theatre{height:510px}.room i{min-width:914px}\n .house-tabs{gap:18px}.house-tabs button{font-size:20px}\n .hall-links{margin:5px var(--edge);text-align:left}\n .controls{right:5%;gap:13px}.scene-text{left:5%}\n .directions{max-width:62%}.arrival{background:#040e19}.door-scene:after{background:linear-gradient(90deg,#020b17ee,#020b1796 54%,transparent 75%)}\n}\n@media(max-width:680px){\n .chapter h2{font-size:clamp(36px,10.4vw,52px);padding-inline:8px}\n .house-tabs{display:grid;grid-template-columns:auto auto;gap:6px 26px;margin:23px auto 8px;width:fit-content}\n .house-tabs button{text-align:left;min-height:47px;font-size:20px}\n .house-tabs i{width:8px;height:8px;margin-right:12px}\n .halls h2{max-width:9em;margin:auto}\n .theatre{height:clamp(400px,61svh,575px)}\n .room i{height:100%;width:auto;min-width:0}\n .controls{left:0;right:0;bottom:4%;justify-content:center;gap:25px}\n .controls button{width:46px;height:46px}\n .theatre:after{background:linear-gradient(180deg,var(--night),transparent 14%,transparent 29%,#040e19ba 58%,var(--night) 98%)}\n .scene-text{left:5%;right:5%;bottom:22%;text-align:center;max-width:none}\n .scene-text h3{font-size:clamp(41px,10.7vw,58px);margin-bottom:11px}\n .scene-text p{font-size:15px;margin:auto}\n .hall-links{flex-direction:column;gap:0;line-height:1.4;font-size:12px;text-align:center}\n .visit{padding:70px 4% 12px}.visit h2{max-width:9em;margin:auto}\n .visit>p{max-width:23em;text-wrap:balance;margin:14px auto 0}\n .ticket-sheet{margin-top:27px}.preferences{padding:32px 23px;gap:20px}\n .preferences legend,.step>span{font-size:21px}.types{gap:4px}.types label:last-child{flex:1.62}\n .types label span{font-size:clamp(12px,3.2vw,15px);padding:5px 1px}\n .step>div{gap:3px}.step button{font-size:22px}\n .ticket-sheet small{font-size:12px}.stub{gap:12px}.stub h3{font-size:31px}\n .answers{display:flex;flex-direction:column;align-items:stretch;gap:40px;padding-top:74px;padding-bottom:42px}\n .questions h2{text-align:center;margin-bottom:14px}\n .volume{margin:auto;width:min(64%,295px)}summary{font-size:22px;padding-block:18px}\n details p{font-size:15px;padding-right:4px}\n .arrival{display:block;padding:clamp(275px,78vw,440px) 6% 38px;min-height:0}\n .door-scene{bottom:auto;height:clamp(340px,93vw,530px);background-position:89% 55%;mask-image:linear-gradient(transparent,#000 16%,#000 60%,transparent)}\n .door-scene:after{display:none}\n .directions{text-align:center;max-width:none}.directions h2{text-align:center;margin-bottom:23px}\n .directions p{font-size:15px;max-width:27em;margin:15px auto;text-wrap:balance}\n .directions p:first-of-type{font-size:22px}.times{justify-content:center;margin:23px auto}.directions .gold{margin:auto}\n footer{padding-top:42px}.foot-top{gap:19px 13px}.foot-top div a{font-size:clamp(12px,3.25vw,16px);min-height:44px}\n .foot-top div .phone{font-size:clamp(16px,4.7vw,24px);white-space:nowrap}\n .foot-top .brand{align-self:center}\n footer .end{margin-top:19px}.end{font-size:12px}\n}\n@media(max-width:365px){.preferences{padding-inline:19px}.types label span{font-size:11.5px}.step>span{font-size:19px}.house-tabs{gap:4px 17px}}\n@media(prefers-reduced-motion:reduce){.embers i{display:none}}\n.still .embers i{display:none}\n/* journey.css */\n/* Prologue: fog parts around the lettering; navigation is available throughout. */\n.mist{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.mist:before,.mist:after{content:\"\";position:absolute;inset:-25%;opacity:0;background:radial-gradient(ellipse at 32% 51%,#3b5c72e6,transparent 36%),radial-gradient(ellipse at 59% 21%,#344557,transparent 32%),radial-gradient(ellipse at 70% 59%,#62808f99,transparent 23%),radial-gradient(ellipse at 40% 74%,#0d2941,transparent 52%),#061322be}\n@media(prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .mist:before{animation:clearing 2.45s cubic-bezier(.36,0,.25,1) both}\n .dg-page:not(.still) .mist:after{animation:clearing 2.15s cubic-bezier(.36,0,.25,1) both;--to:38%;--up:-17%}\n}\n@keyframes clearing{0%{opacity:.91;transform:scale(.91)}100%{opacity:0;transform:translate(var(--to,-33%),var(--up,21%)) scale(1.34)}}\n.passage:not([hidden]){position:fixed;top:0;inset-inline:0;z-index:10;display:flex;justify-content:space-between;align-items:center;padding:8px var(--edge);background:linear-gradient(100deg,#030d17,#0b1925,#050d18);border-bottom:1px solid #dcb27170;color:var(--paper);animation:enter-bar .42s var(--ease)}\n.passage[hidden]{display:none}\n.passage [data-call=menu]{display:flex;align-items:center;gap:12px;padding:12px 0;font:600 23px/1 DomGarriLiveManor,serif}\n.passage [data-call=menu]:hover{color:var(--gold)}\n.passage a{position:absolute;left:50%;transform:translateX(-50%);padding:4px 10px}\n.passage img{height:41px;width:auto}\n.passage .outline{padding:10px 24px;color:#fff4d5}\n.passage .outline:before{background:linear-gradient(135deg,#73271e,#912c23,#5c1516)}\n.passage .outline:hover:before{background:#a33c23}\n.passage .outline:focus-visible{background:white}\n@keyframes enter-bar{from{transform:translateY(-100%)}to{transform:none}}\n#programs,.chapter{scroll-margin-top:74px}\n.dg-page{scroll-padding-bottom:12px}\n.turn,.faces{display:block;width:100%;position:relative}\n.turn{perspective:1300px}\n.faces{transform-style:preserve-3d;transition:transform .91s cubic-bezier(.18,.61,.23,1)}\n.portal,.reverse{backface-visibility:hidden;-webkit-backface-visibility:hidden}\n.reverse{position:absolute;inset:0;transform:rotateY(-180deg);display:flex;flex-direction:column;justify-content:center;align-items:center;border-radius:48% 48% 4px 4px/39% 39% 4px 4px;gap:clamp(15px,1.4vw,27px);padding:13% 10% 5%;font:600 clamp(20px,1.67vw,32px)/1.17 DomGarriLiveManor,serif;text-align:center;text-wrap:balance;color:#fff2cf;background:radial-gradient(ellipse at 44% 15%,#943b2b,#451619 78%,#2c1213);border:1px solid #d9b677}\n.reverse:before{content:\"\";position:absolute;inset:7px;border-radius:inherit;border:1px solid #c6945980}\n.reverse .icon{color:var(--gold);width:clamp(23px,2.1vw,39px);height:clamp(23px,2.1vw,39px)}\n@media(min-width:1021px) and (max-width:1220px){.reverse{font-size:18px;gap:12px;padding:14% 9% 5%}}\n@media(min-width:1021px){\n .theatre{height:clamp(446px,min(48vw,100svh - 312px),875px)}\n .scene-text h3{font-size:clamp(56px, min(6.6vw,10svh),110px)}\n .house-tabs{margin:26px auto}\n}\n@media(min-width:721px) and (max-width:1020px){.reverse{padding-inline:13%;font-size:24px}}\n@media(max-width:680px){#visit[data-dg-target]{scroll-margin-top:44px}}\n.reverse b{font:700 clamp(13px,1vw,17px)/1.3 DomGarriLiveManrope,sans-serif;color:#ffe1a0;border-bottom:1px solid #d2a35a;padding-bottom:4px}\n@media(hover:hover) and (pointer:fine) and (min-width:720px) and (prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .program:hover .faces{transition-delay:.19s;transform:rotateY(180deg)}\n}\n.flight{position:relative;height:clamp(134px,12vw,200px);pointer-events:none;overflow:hidden;margin:12px 0 0}\nsvg.route{position:absolute;inset:0;mask-image:linear-gradient(90deg,transparent 0%,black 22%,black 77%,transparent)}\n.dotted{stroke:#d9b472;opacity:.63}\n.trace{stroke:#ffe5a0;stroke-dasharray:.052 1;filter:drop-shadow(0 1px 5px #ffd070)}\n.flying{width:clamp(100px,9vw,162px);position:absolute;left:0;top:0;filter:drop-shadow(0 8px 11px #d9943038)}\n.flying svg{display:block;width:100%;height:auto;transform-origin:50% 46%;animation:tilt-key 3.3s ease-in-out infinite alternate}\n.flutter{animation:beat .39s ease-in-out infinite alternate;transform-origin:0 -4px}\n@keyframes beat{0%{transform:scaleY(.21)}100%{transform:scaleY(1.03)}}\n@keyframes tilt-key{from{transform:translateY(3%) rotate(-12deg)}to{transform:translateY(-5%) rotate(9deg)}}\n.halls{margin-top:0}\n.house-tabs [aria-pressed=true] i{outline:2px solid #edc580;outline-offset:3px}\n.directions p{color:#f3eee6;text-shadow:0 2px 6px #020913}\n.room-fire{position:absolute;inset:0;pointer-events:none;width:100%;height:100%;z-index:0}\n.theatre .scene-text,.theatre .controls{z-index:1}\n@media(max-width:720px){\n .passage:not([hidden]){padding:6px 5%}\n .passage [data-call=menu]{font-size:19px;gap:5px}\n .passage .outline{gap:7px;padding:10px 15px;font-size:13px}\n .passage img{height:36px}\n .passage a{left:44%}\n .flight{height:114px;margin-top:8px}\n .flying{width:86px}\n #programs,.chapter{scroll-margin-top:62px}\n}\n@media(max-width:380px){.passage .outline .icon{display:none}.passage .outline{padding:13px 15px}.passage a{left:43%}}\n@media(prefers-reduced-motion:reduce){\n .mist,.trace{display:none}\n .flutter,.flying svg,.passage:not([hidden]){animation:none}\n}\n.still .trace,.still .mist{display:none}\n.still .passage:not([hidden]){animation:none}\n.still .flutter,.still .flying svg{animation:none}\n/* wonder.css */\n/* Additional chapters designed for a full-width HTML block. */\n#occasions,#places,#guests{outline:none}\n.from,.questions details a{color:var(--warm);text-decoration:underline;text-underline-offset:.2em;text-decoration-color:#c08e53bb}\n.from{white-space:nowrap;display:inline-block;position:relative;font-variant-numeric:lining-nums;font-weight:600}\n.from:after{content:\"\";position:absolute;inset:-8px 0}\n.from:hover,.questions details a:hover{color:white;text-decoration-color:var(--warm)}\n.hall-links a{min-height:44px}\n.hall-links a[href=\"#visit\"]{font-weight:700;color:var(--warm);font-size:16px}\n.hall-links a[href=\"#visit\"] .icon{transform:rotate(90deg)}\n.hall-links a[href=\"#visit\"]:hover{color:white}\n.passage [hidden],#adults[hidden]{display:none}\n.passage a.order-now{position:relative;left:auto;transform:none;font-variant-numeric:tabular-nums;font-size:15px;min-height:44px;white-space:nowrap}\n.passage a.order-now:focus-visible{background:var(--warm)}\n.stub{gap:13px}.stub img{width:49px}\n#math{display:block;color:#542919;font-weight:600;margin-top:8px;font-size:15px}\n#visit-info{max-width:31ch}\n#chaperones{min-width:2ch;text-align:center;font-size:18px;font-weight:700}\n#adults small{font:600 13px/1.45 DomGarriLiveManrope,sans-serif;display:block;margin-top:5px}\n.preferences{gap:21px}\n.preferences label span{border-color:#795636}\n.caption small{font-size:clamp(13px,.95vw,17px)}\n@media(min-width:1500px){.scene-text{max-width:min(640px,62vw)}}\n#visit{padding-top:clamp(48px,5vw,86px)}\n#visit .ticket-sheet{margin-top:32px}\n#dialog[data-page=\"menu\"] #body{padding:42px 36px 29px}\n#dialog[data-page=\"menu\"] .options>*{min-height:46px;padding:12px 0}\n#dialog[data-page=\"menu\"] .options{margin-top:14px}\n#dialog[data-page=\"tickets\"] .options{margin-top:10px}\n#dialog[data-page=\"tickets\"] .options>*{padding-block:12px}\n#dialog[data-page=\"tickets\"] #body{padding-block:42px 34px}\n#dialog[data-page=\"tickets\"] .sheet-mark{width:41px;margin-bottom:12px}\n.direct,.gold-link,.direct a,.guest-links{display:flex;align-items:center}\n.gold-link,.direct a{gap:12px;min-height:46px;font-weight:700;font-size:16px;color:var(--warm);text-decoration:underline;text-decoration-color:#a38050;text-underline-offset:6px}\n.gold-link{width:max-content;max-width:100%}\n.gold-link svg,.direct svg{width:18px;transform:rotate(-44deg);transition:transform .32s}\n.gold-link[href^=\"#\"] svg{transform:rotate(90deg)}\n.gold-link:hover,.direct a:hover{color:white;text-decoration-color:currentColor}\n.gold-link:hover svg{transform:translateX(4px)}\n.direct{flex-wrap:wrap;gap:0 25px;margin-top:24px}\n.direct a{font-size:15px}\n.direct a:first-child{font-size:18px;font-variant-numeric:lining-nums}\n.foot-top div a{min-height:44px}\n.guests{padding:24px var(--edge) clamp(55px,7vw,122px);text-align:center}\n.guests h2{font-size:clamp(42px,4.6vw,82px)}\n.guests p,.gazette>p{font-size:clamp(16px,1.17vw,21px);line-height:1.55;color:#d9e3ed;text-wrap:pretty}\n.guests p{max-width:52ch;margin:22px auto 16px;text-wrap:balance}\n.guest-links{justify-content:center;gap:4px 38px;flex-wrap:wrap}\n.feast{position:relative;display:grid;align-items:center;padding:clamp(88px,8vw,164px) 7%;min-height:clamp(660px,48vw,950px);margin-top:44px}\n.banquet,.banquet:after,.lanterns,.banquet img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.banquet{z-index:-1;mask-image:linear-gradient(transparent,#000 15%,#000 85%,transparent);overflow:hidden}\n.banquet img{object-fit:cover;object-position:61% 57%}\n.banquet:after{content:\"\";background:linear-gradient(90deg,#030d17f2 0%,#030f19ba 31%,#030f1900 64%),linear-gradient(0deg,#020913aa,transparent 28%)}\n.oc-body{width:min(47vw,714px)}\n.oc-body h2,.gazette h2{text-align:left;line-height:.98}\n.oc-tabs{display:grid;grid-template-columns:max-content max-content;gap:0 34px;margin:32px 0 23px;width:fit-content}\n.oc-tabs button,.streets button{display:flex;align-items:center;gap:12px;text-align:left;position:relative;font-weight:600;font-size:clamp(16px,1.17vw,23px);color:#e1e7eb;min-height:48px;padding:12px 0;transition:color .25s}\n.oc-tabs button:before,.streets button:before{content:\"\";display:block;width:9px;height:9px;flex-shrink:0;transform:rotate(45deg);border:1px solid #d5b686}\n.oc-tabs button[aria-pressed=true]:before,.streets button[aria-pressed=true]:before{background:#ffde9e;outline:1px solid #d5b686;outline-offset:3px}\n.oc-tabs button[aria-pressed=true],.streets button[aria-pressed=true],.oc-tabs button:hover,.streets button:hover{color:var(--warm)}\n.event-copy{max-width:39ch;min-height:10em;font-size:clamp(16px,1.22vw,21px);line-height:1.52;color:#fff4e3;text-shadow:0 2px 6px #030d17}\n.event-copy p,.place-info p{text-wrap:pretty}\n.event-copy strong,.place-info strong{display:block;font:600 clamp(26px,2.1vw,39px)/1.08 DomGarriLiveManor,serif;font-variant-numeric:lining-nums;color:var(--warm)}\n.event-copy strong{margin:21px 0 29px}\n#event-go{max-width:100%}\n.lanterns i{position:absolute;width:clamp(10px,1vw,20px);height:clamp(50px,5vw,98px);border-radius:40% 40% 17% 12%/7% 7% 3% 3%;background:linear-gradient(180deg,#fff1bc,#ffc56790 20%,#84350f12 52%,#65250973),linear-gradient(90deg,#85552b,#ffe4b2 32%,#dd9b50 62%,#7e3917);animation:sway var(--period) ease-in-out var(--d) infinite alternate;transform:scale(var(--sz))}\n.lanterns i:after,.lanterns i:before{content:\"\";position:absolute;left:50%}\n.lanterns i:before{width:56%;height:30%;bottom:96%;border-radius:70% 30% 50% 50%/80% 75% 25% 20%;background:radial-gradient(ellipse at 50% 78%,white 8%,#ffe593 38%,#ff962f 72%);transform-origin:center bottom;animation:candle .57s ease-in-out var(--d) infinite alternate}\n.lanterns i:after{width:960%;aspect-ratio:1;transform:translate(-50%,-55%);background:radial-gradient(#ffe49c88,#ff962f35 23%,transparent 67%);mix-blend-mode:screen}\n@keyframes candle{from{transform:translateX(-50%) rotate(-7deg) scaleY(.88)}to{transform:translateX(-50%) rotate(9deg) scaleY(1.09)}}\n@keyframes sway{from{transform:translateY(-13px) rotate(-3deg) scale(var(--sz))}to{transform:translateY(15px) rotate(3deg) scale(var(--sz))}}\n.atlas{display:grid;grid-template-columns:1.14fr 1fr;align-items:center;gap:4%;padding:clamp(50px,6.8vw,140px) 7% 42px 4%;max-width:1990px;margin:auto}\n.town{position:relative;align-self:center;isolation:isolate}\n.town img{width:100%;mask-image:radial-gradient(ellipse 75% 69% at 50% 43%,#000 81%,transparent 97%);mix-blend-mode:lighten}\n.town:after{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,#040e19,transparent 19%,transparent 92%,#040e19)}\n.magic-ink,.town-light{position:absolute;pointer-events:none;z-index:1}\n.magic-ink{inset:0;width:100%;height:100%;overflow:visible}\n.magic-ink>path{fill:none;stroke:#ffdd9c;stroke-width:1.7;stroke-dasharray:2 8}\n.track path{opacity:0;fill:#fff0a1;stroke:#491b09;stroke-width:1.1;animation:steps-ink 9s linear infinite}\n@keyframes steps-ink{0%,30%,100%{opacity:0}2%,17%{opacity:1}}\n.town-light{left:49%;top:40%;width:17%;aspect-ratio:1;background:radial-gradient(#fffde6 0%,#ffcb5b88 17%,#ffc43235 35%,transparent 67%);translate:-50% -50%;transition:left 1s var(--ease),top 1s var(--ease);animation:beacon 2s ease-in-out infinite alternate}\n@keyframes beacon{to{scale:.68;opacity:.65}}\n.dormant *,.dormant *:before{animation-play-state:paused!important}\n.gazette>p{margin:19px 0 27px;max-width:42ch}\n.streets button{width:100%;border-bottom:1px solid #d6bd853e;padding:16px 3px;gap:15px}\n.streets button span{font:600 clamp(22px,1.92vw,37px)/1.17 DomGarriLiveManor,serif}\n.streets button small{margin-left:auto;font-size:clamp(13px,1vw,18px);font-weight:500;white-space:nowrap;color:#c1ced7}\n.place-info{margin-top:29px;min-height:7em}\n.place-info p{max-width:42ch;line-height:1.55;margin-top:11px;color:#e3e7ea}\n.still .track,.still .lanterns i:before{animation:none}\n.still .lanterns i:before{transform:translateX(-50%)}\n@media(min-width:881px) and (max-width:1150px){\n .mast nav{gap:10px;font-size:13px}\n .mast nav .icon{width:6px}\n .mast nav button:first-child,.mast nav svg:first-of-type{display:none}\n}\n@media(max-width:1050px){\n .atlas{padding:65px 6% 40px 2%;gap:3%;grid-template-columns:.94fr 1fr}\n .oc-body{width:51vw}.banquet img{object-position:58% 50%}\n .preferences{padding-inline:29px}\n .streets button{gap:10px}\n .streets button span{font-size:22px}\n .streets button small{font-size:13px}\n .direct{display:grid;gap:0}\n}\n@media(max-width:825px){\n .atlas{display:flex;flex-direction:column;align-items:stretch;padding-inline:7%}\n .town{width:min(89%,460px);margin:0 auto -4%}\n .gazette h2{text-align:center}.gazette>p{text-align:center;max-width:40ch;margin-inline:auto}\n .gazette{position:relative;z-index:2;max-width:540px;width:100%;margin:auto}\n .feast{display:flex;flex-direction:column;padding:0 6%;min-height:auto;margin-top:56px}\n .banquet{position:relative;width:114%;height:clamp(278px,64vw,506px);mask-image:linear-gradient(transparent,#000 14%,#000 69%,transparent)}\n .banquet img{object-position:95% 50%}.banquet:after{display:none}\n .oc-body{width:100%;max-width:485px;margin-top:-32px}\n .oc-body h2,.event-copy{text-align:center}.oc-body h2 br{display:none}.oc-body h2 br:after{content:\" \"}\n .oc-body h2{line-height:1.07}.oc-tabs{margin:20px auto 18px}\n .event-copy{min-height:0;margin-inline:auto;max-width:41ch;text-wrap:balance}\n .event-copy strong{margin:16px 0 24px}\n #event-go{margin:auto}\n #visit{padding:33px 4% 5px}\n #visit>.motif,#visit>p{display:none}\n #visit .ticket-sheet{margin-top:23px}\n .preferences{padding:27px 25px;gap:15px}\n .preferences legend{margin-bottom:8px}\n .stub{gap:8px;padding:22px 24px 23px}\n .stub .calculation{width:100%;display:grid;grid-template-columns:minmax(0,1fr) max-content;align-items:center;column-gap:4px;row-gap:2px;text-align:left}\n .stub h3{margin:0;font-size:24px}\n .stub #duration{font-size:13px;grid-column:1}\n .stub .sum{grid-column:2;grid-row:1/3;font-size:clamp(28px,8.5vw,38px);margin:0}\n #math{grid-column:1/3;font-size:13px;margin:3px 0}\n #visit-cta{width:100%;padding:12px 16px;justify-content:center}\n #visit-info{max-width:46ch}\n .guests{padding-top:36px}\n}\n@media(max-width:680px){\n .oc-tabs{column-gap:22px}\n .oc-tabs button{font-size:15px;gap:10px}\n #adults small{font-size:12px}\n .step>span{font-size:20px}\n .step>div{flex-shrink:0}\n .preferences{gap:12px;padding:25px 22px}\n #visit h2{max-width:none;font-size:clamp(28px,8.6vw,43px)}\n #visit .ticket-sheet{margin-top:16px}\n .passage a.order-now{font-size:13px;padding:12px 14px}\n .passage:has(.order-now:not([hidden])) a[href=\"#home\"]{left:39%}\n .guest-links{flex-direction:column}\n .guests p{margin-block:15px}\n .hall-links{display:flex;flex-wrap:wrap;justify-content:center;gap:0 20px}\n .hall-links span{width:100%;text-align:center}\n .hall-links a,.hall-links a[href=\"#visit\"]{font-size:13px}\n .direct{justify-items:center;margin-top:12px}\n .town{width:108%;margin:0 -4% -6%}\n .gazette>p{font-size:15px;margin-bottom:14px}\n .streets button{padding:14px 2px;gap:10px}\n .streets button span{font-size:clamp(19px,5.25vw,24px)}\n .streets button small{font-size:12px}\n .place-info{min-height:0;margin-top:23px}\n .place-info strong{font-size:23px}\n .place-info p{margin:9px 0;font-size:15px}\n .foot-top div a{overflow-wrap:anywhere}\n #dialog[data-page=\"tickets\"] #body{padding:36px 23px 27px}\n}\n@media(max-width:380px){\n .oc-tabs button{font-size:14px}.oc-tabs{column-gap:14px}\n .preferences{padding-inline:18px}.step>span{font-size:18px}\n .step>div{gap:0}.step{gap:4px}\n #visit{padding-top:18px}#visit .ticket-sheet{margin-top:11px}\n .preferences{padding-block:18px;gap:8px}.stub{padding-block:16px;gap:6px}\n .stub{padding-inline:19px}.stub h3{font-size:20px}\n .stub .sum{font-size:26px}\n .passage:has(.order-now:not([hidden])) a[href=\"#home\"]{visibility:hidden}\n .places,.gazette{min-width:0}\n .streets button{flex-wrap:wrap;gap:6px 9px}\n .streets button small{white-space:normal}\n .foot-top div .phone{font-size:15px}\n .hall-links{column-gap:8px}\n .hall-links a,.hall-links a[href=\"#visit\"]{font-size:12px;gap:3px}\n}\n@media(max-height:700px){\n #body .art{height:92px}#body h2{margin-bottom:10px;font-size:32px}\n .sheet #body p{font-size:14px;line-height:1.44}\n .sheet #body .out{margin:11px 0 0}.sheet #body{padding-bottom:25px}\n .sheet #body .cardlink{margin-top:16px;padding:13px 15px}\n #dialog[data-page=\"tickets\"] .sheet-mark{display:none}\n #dialog[data-page=\"menu\"] .options>*{padding:9px 0}\n}\n@media(prefers-reduced-motion:reduce){.track{display:none}.lanterns i:before{animation:none;transform:translateX(-50%)}}\n/* flight.css */\n#courier,#replay[hidden],.still #replay{display:none}\n#replay{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px;color:#ffe0ab}\n#replay svg{flex:none;transition:transform .65s var(--ease)}\n#replay:hover svg,#replay:focus-visible svg{transform:rotate(-225deg)}\n#replay span{font-size:14px}\n.cover p{line-height:1.32}\n#letter.postal .envelope{animation:none;transform:rotate(-5deg)}\n#letter.postal .envelope img{transform-origin:50% 12%}\n#letter.postal:hover img,#letter.postal:focus-visible img{transform:scale(1.055) rotate(3deg)}\n@media(max-width:1100px){#replay span{display:none}}\n@media(max-width:680px),(max-aspect-ratio:4/5){\n .cover p{line-height:1.3}.switches{gap:4px}#sound{min-width:44px;justify-content:center}\n}\n@media(max-width:380px){.switches{gap:0}.bar{left:4%;right:4%}.bar .down{display:none}.cover p{line-height:1.3}}\n@media(prefers-reduced-motion:reduce){#replay{display:none}}\n@media(max-width:380px),(max-height:700px){\n #dialog[data-page=\"tickets\"] #body{padding-top:59px}\n}\n@media(orientation:landscape) and (max-height:500px) and (min-width:560px){\n .hero{min-height:320px}\n .mast{height:56px}.mast nav{display:none}.brand,.mast .outline{font-size:13px}.brand img{width:29px;height:40px}\n .mast .outline{padding:10px 15px}.tools{gap:9px}\n .hamburger{display:grid;place-items:center;min-height:44px;width:44px}\n #castle{top:6%;width:100%;height:90%;object-position:70% 0;mask-image:linear-gradient(transparent,#000 17%,#000 85%,transparent)}\n .shade{background:linear-gradient(90deg,#010b18bd,#010b188a 37%,transparent 58%),linear-gradient(0deg,#020b19,transparent 20%)}\n .cover{top:51%;left:3%;width:44%;bottom:auto;transform:translateY(-50%)}\n .cover h1{width:min(90%,57svh)}.cover p{font-size:clamp(15px,4.7svh,20px);line-height:1.3;margin:5px auto 10px}\n .cover .gold{font-size:12px;padding:12px 19px;min-height:40px}\n #letter{top:69%;left:68%;width:min(15vw,26svh)}\n .script{font-size:16px;left:103%;top:68%}.script svg{display:none}\n .bar{bottom:1px;font-size:11px}.bar .word,#replay span,.street{display:none}.metro{display:inline}\n .switches{gap:4px}.down{width:32px;height:34px}.bar .address{gap:6px}\n}\n#letter.postal:before{content:\"\";position:absolute;left:22%;bottom:87%;height:94%;width:55%}\n#sound{min-width:44px;justify-content:center}\n@media (max-width:535px) and (max-height:700px){\n .hero{min-height:568px}\n .cover{bottom:68px}.cover h1{width:min(77vw,39svh)}.cover p{font-size:clamp(17px,3.2svh,21px);margin:7px 0 11px}\n .cover .gold{padding:12px 21px;min-height:46px}\n #letter{top:33%;width:clamp(78px,23vw,100px)}\n .bar{bottom:6px}\n}\n/* effects.css */\n.match{position:relative;isolation:isolate;margin:18px auto 42px;scroll-margin-top:94px}\n.itinerary{width:min(1040px,93%);margin:clamp(22px,2.1vw,38px) auto 0;color:var(--paper)}\n.itinerary h2{font-size:clamp(32px,3vw,54px);line-height:1.12;margin:0 auto}\n.time-route{display:flex;justify-content:center;align-items:center;margin:15px auto 0;gap:clamp(15px,2.6vw,47px)}\n.time-route a{display:flex;gap:clamp(12px,1.3vw,23px);align-items:center;text-align:left;padding:9px 10px 12px;position:relative;color:var(--warm);line-height:1.45}\n.time-route a+a:before{content:\"\";position:absolute;left:clamp(-25px,-1.3vw,-7px);top:14%;height:72%;width:1px;background:linear-gradient(transparent,#b693548f,transparent)}\n.time-route .pocket{width:clamp(43px,4vw,70px);flex:none;overflow:visible}\n.pocket .hand{transform-origin:32px 38px;transform:rotate(var(--sweep))}\n.time-route strong{display:block;font:600 clamp(26px,2.1vw,38px)/1.2 DomGarriLiveManor,serif;color:#fff4db}\n.time-route a span span{display:inline-flex;align-items:center;gap:9px;font-size:clamp(14px,1vw,17px)}\n.time-route .icon{width:17px;height:17px}\n.time-route a:is(:hover,:focus-visible) span span{text-decoration:underline;text-underline-offset:5px}\n@media(prefers-reduced-motion:no-preference){\n .match.visible-time .hand{animation:wind-watch 1.35s var(--ease) backwards}\n .match.visible-time .time-route a:nth-child(2) .hand{animation-delay:.11s}\n .match.visible-time .time-route a:nth-child(3) .hand{animation-delay:.22s}\n .match.visible-time .time-route a:is(:hover,:focus-visible) .hand{animation:turn-watch .82s var(--ease)}\n .time-route .icon{transition:transform .35s var(--ease)}\n .time-route a:is(:hover,:focus-visible) .icon{transform:translateX(4px)}\n .still .match .hand{animation:none!important}\n @keyframes wind-watch{from{transform:rotate(0)}}\n @keyframes turn-watch{from{transform:rotate(calc(var(--sweep) - 360deg))}}\n}\n@media(max-width:740px){\n .time-route{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:8px}\n .itinerary{width:98%}\n .time-route a{flex-direction:column;justify-content:center;gap:6px;padding:8px 0 10px;text-align:center}\n .time-route strong{font-size:clamp(21px,5.6vw,29px)}\n .time-route a span span{font-size:clamp(12px,3.2vw,15px);letter-spacing:-.02em;text-decoration:underline;text-decoration-color:#bb955a8a;text-underline-offset:4px}\n .time-route a+a:before{left:0}\n .time-route .icon{display:none}\n .itinerary h2{font-size:clamp(27px,7vw,36px)}\n}\n.scene-ink{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}\n.portal .scene-ink{mix-blend-mode:screen}\n.banquet .scene-ink{z-index:1}\n.town .scene-ink,.volume .scene-ink{z-index:2}\n.door-scene .scene-ink{z-index:1}\n.still .scene-ink{display:none}\n@media(prefers-reduced-motion:reduce){.scene-ink{display:none}}\n.gallery{padding:clamp(72px,7vw,140px) var(--edge) 10px;text-align:center;scroll-margin-top:70px}\n.gallery h2{margin:auto;line-height:1.04;text-wrap:balance}\n.wall{margin:clamp(35px,4.2vw,86px) auto 0;max-width:1280px;display:grid;grid-template-columns:1fr .74fr 1fr;align-items:center;gap:clamp(18px,4vw,82px);position:relative}\n.wall:before{content:\"\";position:absolute;inset:-10% -14%;z-index:-1;background:repeating-linear-gradient(90deg,transparent 0 42px,#deb66312 43px,transparent 44px 48px),linear-gradient(180deg,#302125,#110f17);mask-image:radial-gradient(ellipse,black 30%,transparent 71%)}\n.portrait{position:relative;display:grid;justify-items:center;width:100%;isolation:isolate}\n.frame{width:100%;position:relative;padding:4.7%;border:1px solid #c2924d;background:linear-gradient(134deg,#512c1a 3%,#e0ad5d 15%,#663914 40%,#4c230c 60%,#c48633 74%,#281606 98%);box-shadow:0 12px 25px #000b,inset 0 0 0 3px #44220e,inset 0 0 0 4px #bf9251,inset 0 0 0 6px #231206}\n.frame:before,.frame:after{content:\"\";position:absolute;pointer-events:none}\n.frame:before{inset:2.4%;border:2px dotted #e8ba74;outline:1px solid #593c1c;outline-offset:1px}\n.frame:after{inset:4%;border:2px ridge #aa7831;box-shadow:inset 0 2px 16px #000c;z-index:2}\n.painting{display:block;position:relative;width:100%;aspect-ratio:672/700;overflow:hidden;background:#241912}\n.painting img{display:block;position:absolute;inset:0 auto auto 0;width:200%;max-width:none;height:108%;top:-2.57%;object-fit:fill;pointer-events:none}\n[data-portrait=\"2\"] .painting img{left:-100%}\n.painting canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.frame:after{z-index:2}\n.portrait:focus-visible{outline-offset:7px}\n.portrait .brass{display:block;position:relative;padding:7px 18px;font:700 clamp(17px,1.5vw,25px)/1.28 DomGarriLiveManor,serif;color:#ffdea6;background:linear-gradient(90deg,#211308,#573617 48%,#23130b);border:1px solid #c59b5e;outline:1px solid #2e1b09;box-shadow:0 3px 8px #0009;z-index:2;margin-top:-3%}\n.portrait:is(:hover,:focus-visible) .brass{color:#fffce2;border-color:#fff1b3}\n.orrery{width:100%;aspect-ratio:1;align-self:center;position:relative;z-index:3}\n.dial{display:block;width:100%;height:auto}\n#whisper{margin:26px auto 0;min-height:2.6em;font:500 clamp(20px,1.8vw,30px)/1.3 DomGarriLiveManor,serif;font-style:italic;max-width:39em;color:#ffe1ab;text-wrap:balance}\n@media(max-width:720px){\n .gallery{padding:60px 4% 2px}\n .gallery h2{max-width:11em}\n .wall{grid-template-columns:1fr 1fr;gap:14px 10px}\n .portrait{grid-row:1}\n .orrery{grid-row:2;grid-column:1/-1;width:clamp(106px,32vw,160px);justify-self:center}\n .portrait .brass{padding:6px 3px;font-size:clamp(13px,3.8vw,18px);width:94%;margin-top:0}\n .frame{padding:5.7%;box-shadow:0 5px 16px #0008,inset 0 0 0 2px #402008}\n .frame:before{border-width:1px}.frame:after{inset:4.6%}\n #whisper{font-size:20px;margin-top:12px;min-height:4em}\n}\n.banquet img{object-position:72% 45%}\n.banquet:after{background:linear-gradient(92deg,#030b17f9 2%,#030f19dc 28%,#030f199e 42%,transparent 67%),linear-gradient(0deg,#020913b8,transparent 30%)}\n@media(max-width:760px){.banquet img{object-position:77% 42%}.banquet:after{background:none}}\n@media(max-width:1024px) and (min-width:761px){.banquet:after{background:linear-gradient(93deg,#030b17f7 4%,#030f19c9 46%,transparent 83%)}}\n@media(prefers-reduced-motion:no-preference){\n .chapter:not(.onscreen) .volume img,.chapter:not(.onscreen) .rings,.chapter:not(.onscreen) .door-scene i{animation-play-state:paused}\n}\n.souvenir,.enclosure{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:44px;font-weight:600;line-height:1.55;font-size:clamp(14px,1.14vw,18px);color:var(--warm);padding:10px 12px}\n.souvenir:is(:hover,:focus-visible),.enclosure:is(:hover,:focus-visible){text-decoration:underline;text-underline-offset:5px}\n.souvenir svg{flex:none}\n.enclosure{color:#62211b;margin:7px auto -12px;font-size:15px}\n#dialog[data-page=\"souvenir\"]{width:min(94vw,103svh,950px)}\n#dialog[data-page=\"souvenir\"] #body{padding:19px 18px 13px}\n#dialog[data-page=\"souvenir\"] #body h2{padding:0 50px;font-size:clamp(24px,3vw,36px);line-height:1.16;margin-bottom:16px}\n#dialog[data-page=\"souvenir\"] .gold-link{justify-content:center;margin:8px auto 0;min-height:42px}\n.keepsake{width:100%;height:auto;display:block}\n@media(max-height:500px){#dialog[data-page=\"souvenir\"]{width:92svh}#dialog[data-page=\"souvenir\"] #body{padding:12px}#dialog[data-page=\"souvenir\"] #body h2{font-size:20px;margin:6px auto 16px}}\n@media(max-width:540px){#dialog[data-page=\"souvenir\"] #body h2{padding-inline:29px}#dialog[data-page=\"souvenir\"] .close{top:8px;right:9px}.souvenir{gap:9px;padding-inline:0}}\n/* Motion follows visible sections only. All content is visible without scripts. */\n@media(prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .house-tabs i{transition:transform .28s var(--ease)}\n .dg-page:not(.still) .house-tabs [aria-pressed=true] i{transform:rotate(135deg);box-shadow:0 0 15px var(--flag)}\n .dg-page:not(.still) .theatre.in-light :is(.room.active,.room0:first-child:not(.active)) i{animation:dg-settle 4.8s var(--ease) both}\n .dg-page:not(.still) .theatre:not(.in-light) .lit{animation-play-state:paused}\n .dg-page:not(.still) .town.atlas-lit .town-light{display:none}\n .dg-page:not(.still) .volume .scene-ink{animation:floatBook 8s ease-in-out infinite}\n .dg-page:not(.still) .chapter:not(.onscreen) .volume .scene-ink{animation-play-state:paused}\n .dg-page:not(.still) .stub:before{content:\"\";position:absolute;inset:0;pointer-events:none;transform:translateX(-70%);background:linear-gradient(115deg,transparent 36%,#ffe4a890 47%,#fff9e7ad 49%,transparent 51%,#fffcdd66 55%,transparent 61%)}\n .dg-page:not(.still) .stub>*{position:relative}\n .dg-page:not(.still) .stub.in-light.stamped:before{animation:dg-foil .68s ease both}\n .dg-page:not(.still) .step button{transition:transform .14s var(--ease)}\n .dg-page:not(.still) .step button:active{transform:scale(.92)}\n .dg-page:not(.still) .guests .motif .icon{width:24px}\n .dg-page:not(.still) .guests.in-light .motif .icon{animation:dg-star 1.5s var(--ease) both}\n .dg-page:not(.still) .guests.in-light .motif b{animation:dg-draw 1.3s var(--ease) both}\n .dg-page:not(.still) .guest-links .gold-link{position:relative}\n .dg-page:not(.still) .guest-links .gold-link:after{content:\"\";position:absolute;inset:auto 0 5px;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,var(--warm));transform:scaleX(.12);transform-origin:left;opacity:0;transition:opacity .2s,transform .28s var(--ease)}\n .dg-page:not(.still) .guest-links .gold-link:focus-visible:after{transform:none;opacity:1}\n .dg-page:not(.still) footer .end{position:relative;overflow:hidden}\n .dg-page:not(.still) footer .end.in-light:before{content:\"\";position:absolute;top:0;width:25%;left:0;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,#ffe8aa);animation:dg-return 1.7s ease both}\n .dg-page:not(.still) footer .end a:last-child .icon{transition:transform .25s var(--ease)}\n .dg-page:not(.still) footer .end a:last-child:focus-visible .icon{transform:translateY(-5px) rotate(-90deg)}\n}\n@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .guest-links .gold-link:hover:after{transform:none;opacity:1}\n .dg-page:not(.still) footer .end a:last-child:hover .icon{transform:translateY(-5px) rotate(-90deg)}\n}\n@keyframes dg-settle{from{transform:translate(-50%,-50%) scale(1.055)}to{transform:translate(-50%,-50%)}}\n@keyframes dg-star{from{opacity:.35;transform:rotate(-120deg) scale(.92)}52%{transform:rotate(12deg) scale(1.18)}to{opacity:1;transform:none}}\n@keyframes dg-draw{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0)}}\n@keyframes dg-foil{from{transform:translateX(-79%)}to{transform:translateX(79%)}}\n@keyframes dg-return{0%{opacity:0;transform:translateX(-100%)}20%,82%{opacity:1}100%{opacity:0;transform:translateX(310%)}}\n.brand img[src$=\"mark.webp\"],.brand img[width=\"62\"]{width:clamp(54px,5.4vw,85px);height:auto;margin:-6px -4px -6px -6px}\n.theatre .room i{aspect-ratio:auto;width:100%;height:100%;min-width:0}\n.room img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 46%}\n.theatre .room1 img{object-position:34% 50%}\n.theatre .room2 img{object-position:64% 57%}\n.theatre .room3 img{object-position:49% 56%}\n.theatre:after{background:linear-gradient(180deg,var(--night) 0%,transparent 14%,transparent 44%,#03101b8a 77%,var(--night) 100%),linear-gradient(48deg,#030912e0,transparent 58%)}\n.theatre .lit{opacity:.23}\n.dg-album{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(15px,2.4vw,45px);max-width:1530px;margin:40px auto}\n.dg-print{display:block;position:relative;text-align:center;isolation:isolate}\n.dg-print:before,.dg-print:after{content:\"\";position:absolute;inset:0 auto auto 0;width:38px;height:38px;border:solid #d2ad71;border-width:1px 0 0 1px;z-index:1;pointer-events:none}\n.dg-print:after{inset:auto 0 0 auto;transform:rotate(180deg)}\n.dg-print img{display:block;margin:6px auto 0;width:calc(100% - 12px);height:auto;aspect-ratio:1.55;object-fit:cover;transition:filter .38s,transform .52s var(--ease)}\n.dg-print span{display:inline-flex;align-items:center;gap:12px;padding:14px 0 17px;color:var(--paper);font:600 clamp(21px,1.9vw,31px)/1.15 DomGarriLiveManor,serif}\n.dg-print span:after{content:\"\";width:13px;height:13px;background:linear-gradient(currentColor,currentColor) center / 100% 1px no-repeat,linear-gradient(currentColor,currentColor) center / 1px 100% no-repeat;color:var(--gold)}\n@media(hover:hover) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) .dg-print:hover img{transform:translateY(-5px);filter:brightness(1.09)}}\n#dg-viewer{width:min(94vw,1060px);color:var(--paper);max-height:97dvh;overflow:auto;overscroll-behavior:contain}\n#dg-viewer::backdrop{background:#010a15ed}\n.dg-close,.dg-ribbon button{width:46px;height:46px;flex-shrink:0;border:1px solid #d5b987bd;border-radius:50%;font:24px/1 Georgia,serif;background:#04101ae6;color:var(--gold)}\n.dg-close{display:block;margin:2px 3px 9px auto}\n.dg-focus{touch-action:pan-y pinch-zoom}\n.dg-focus img{display:block;max-height:calc(93dvh - 130px);width:100%;height:auto;object-fit:contain}\n.dg-ribbon{display:flex;justify-content:center;align-items:center;gap:14px;margin:13px 3px 5px}\n#dg-caption{font:600 clamp(18px,2.1vw,30px)/1.12 DomGarriLiveManor,serif;min-width:min(320px,40vw)}\n@media(max-width:680px){\n .brand img[width=\"62\"]{width:47px;margin-right:-3px}\n .theatre:after{background:linear-gradient(180deg,var(--night),transparent 14%,transparent 31%,#030f19d1 62%,var(--night) 98%)}\n .dg-album{grid-template-columns:1fr 1fr;gap:22px 10px;margin:25px auto}\n .dg-print img{aspect-ratio:1.12}\n .dg-print span:after{display:none}\n .dg-print span{font-size:clamp(17px,4.6vw,23px);line-height:1.18;padding:11px 6px 15px}\n .dg-print:not(:first-child) span:after{display:none}\n}\n@media(min-width:560px) and (max-height:500px){.brand img[width=\"62\"]{width:42px}}\n.dg-print[data-photo=\"0\"] img{object-position:30% center}\n.dg-print[data-photo=\"1\"] img{object-position:46% center}\n.dg-print[data-photo=\"2\"] img{object-position:54% center}\n.dg-album{row-gap:clamp(23px,3vw,54px)}\n.arrival .door-scene{background:#040e19;overflow:hidden}\n.arrival .door-scene>img{display:block;position:absolute;right:5%;top:0;width:54%;height:100%;object-fit:cover;object-position:50% 48%;mask-image:linear-gradient(90deg,transparent 0,#000 27%,#000 85%,transparent)}\n.arrival .door-scene:after{background:linear-gradient(90deg,#030f1aec,transparent 69%)}\n@media(max-width:680px){\n .arrival .door-scene>img{right:0;width:100%;object-position:center 45%;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}\n .dg-print{min-height:100%;display:flex;flex-direction:column;justify-content:flex-start;align-items:center}\n .dg-print span{margin:auto;min-height:57px;line-height:1.14;text-wrap:balance}\n}\n/* Brass photo mounts, handwritten captions and a movement of the lantern. */\n#guests {scroll-margin-top:78px;background:linear-gradient(180deg,transparent 0%,#101b25 40%,#101a23 72%,transparent)}\n.dg-album{max-width:1360px;gap:clamp(20px,3vw,52px);padding:4px 1.8%}\n.dg-print {--lean:-1.1deg;--brass:#e9c78e;--mat:#111d27; background:var(--mat);border:1px solid #aa865948;padding:10px 10px 0;box-shadow:0 12px 24px #0005, inset 0 0 0 4px var(--mat),inset 0 0 0 5px #b3956336;transform:rotate(var(--lean));transition:transform .55s var(--ease),box-shadow .45s}\n.dg-print:nth-child(2n){--lean:.9deg}\n.dg-print:nth-child(3){--lean:-.65deg}\n.dg-print:nth-child(4){--lean:1.15deg}\n.dg-print img{margin:0;width:100%;aspect-ratio:1.51;filter:sepia(.13) brightness(.98);border:1px solid #a48a61;outline:1px solid #120e0b}\n.dg-print:before,.dg-print:after{\n width:clamp(28px,3.8vw,52px);height:auto;aspect-ratio:1;\n inset:3px auto auto 3px; border:0;\n background:linear-gradient(135deg,#896534 0%,#ebcd8b 16%,#c39653 22%,#55412b 23% 26%,#ffe8ac 27%,#9d692c 34%,#f3d9a1 35%,#d1a459 38%,#684218 43%,transparent 44%),\n linear-gradient(135deg,transparent 46%,#d3a454 47%,#d3a454 48%,transparent 49%);\n clip-path:polygon(0 0,100% 0,0 100%)\n}\n.dg-print:after{inset:auto 3px 3px auto}\n.dg-print span{font:400 clamp(23px,2.1vw,36px)/1.2 DomGarriLiveInk,cursive;color:#f5dcad;padding:11px 6px 15px}\n.dg-print span:after{display:none}\n.dg-print:focus-visible{outline:2px solid #ffde9a;outline-offset:6px}\n#dg-viewer .dg-focus img{border:0}\n@media(min-width:681px) and (hover:hover) and (prefers-reduced-motion:no-preference){\n .dg-page:not(.still) .dg-print:is(:hover,:focus-visible){transform:translateY(-6px) rotate(0) scale(1.025);box-shadow:0 18px 35px #0009,inset 0 0 0 4px var(--mat),inset 0 0 0 5px #be9b66}\n .dg-page:not(.still) .dg-print:is(:hover,:focus-visible) img{transform:none;filter:none}\n}\n@media(max-width:680px){\n .dg-album{gap:16px 10px;padding:0}\n .dg-print{padding:7px 7px 0;box-shadow:0 8px 14px #0005}\n .dg-print span{font:600 clamp(16px,4.2vw,21px)/1.14 DomGarriLiveManor,serif;padding:10px 7px 13px;min-height:60px;text-align:center}\n .dg-print img{aspect-ratio:1.22}\n .dg-print:before,.dg-print:after{width:24px}\n}\n@media(prefers-reduced-motion:reduce){.dg-print,.dg-print img{transition:none}}\n/* Headings are finished lettering from the supplied visual identity. Text remains in each heading. */\n.dg-page{--gold:#e2cb81;--warm:#f1e4ae;--paper:#fff8e6}\n.passage:not([hidden]){background:linear-gradient(112deg,#18141c,#241827 45%,#1b1818);border-bottom-color:#e2cb815c}\n.passage .outline:before{background:linear-gradient(135deg,#4f070e,#93121e 64%,#4f070e)}\n.passage a[href=\"#home\"] img{width:48px;height:auto;display:block;margin-block:-5px}\n#programs{background:linear-gradient(180deg,var(--night),#21182b 25%,#301d35 59%,#171521 88%,var(--night))}\n#guests{background:linear-gradient(180deg,var(--night),#24172c 23%,#46264f 50%,#201426 82%,var(--night))}\n#visit{background:linear-gradient(180deg,var(--night),#092521 38%,#092521 63%,var(--night))}\n#halls{background:linear-gradient(180deg,transparent,#211726 20%,var(--night) 55%);scroll-margin-top:76px}\n#halls .theatre{background-color:var(--night)}\n#guests .dg-print{background-color:#1b1818}\n.dg-pass{color:var(--warm);display:inline-block;text-decoration:underline;text-decoration-color:#e2cb8166;text-underline-offset:.25em}\n.dg-pass:hover{color:white}\n.dg-literal{position:absolute;width:1px;height:1px;clip-path:inset(50%);white-space:nowrap;overflow:hidden}\n.dg-word{display:inline-block;vertical-align:middle;overflow:visible;max-width:100%;height:auto;pointer-events:none}\n.dg-word path{stroke:currentColor;stroke-width:6;stroke-linejoin:round}\nh2.dg-sign{font-size:clamp(35px,4.52vw,82px);line-height:1.16;word-spacing:.06em;color:#fcf1d5}\nh2.dg-sign#gallery-title{font-size:clamp(30px,3.8vw,72px);color:var(--warm)}\n@media(max-width:850px){.dg-word path{stroke-width:10}\n h2.dg-sign#heading,h2.dg-sign#halls-title,h2.dg-sign#guest-heading{font-size:clamp(31px,8.75vw,48px)}\n h2.dg-sign#gallery-title{font-size:clamp(22px,6.6vw,36px)}\n h2.dg-sign#answers-title,h2.dg-sign#visit-title{font-size:clamp(25px,7.8vw,40px)}\n .passage a[href=\"#home\"] img{width:41px}\n}\n/* live.css */\n/* Живые истории. A soft vignette connects the real print to the gilt lettering. */\n.hero{background:#060d14}\n.hero .landscape{background:radial-gradient(ellipse at 29% 42%,#521b18 0%,#1e1014 33%,#090d14 60%,var(--night))}\n.hero #castle{inset:5% 0 auto auto;width:76%;height:94%;object-position:49% 35%;mask-image:linear-gradient(90deg,transparent 0%,#0002 8%,#000a 25%,black 40%);filter:saturate(.89) contrast(1.025)}\n.hero .shade{background:linear-gradient(180deg,#040c17 0%,#060b12e0 5%,#060b1260 15%,transparent 26%,transparent 72%,#040e19bd 93%,#040e19 100%),linear-gradient(90deg,#090e19c9,transparent 31%,#120c110f 83%,#0a0a0d66)}\n.hero .brand{font-size:clamp(21px,1.85vw,33px);letter-spacing:.035em;text-shadow:0 2px 6px #000}\n.mast nav{white-space:nowrap;gap:clamp(10px,1.4vw,27px);text-shadow:0 1px 5px #000}\n.mast .outline{background:#0d0e1596;backdrop-filter:blur(8px)}\n.hero .cover{left:3.6%;width:41.5%;top:49.5%;bottom:auto;transform:translateY(-50%)}\n.hero .cover h1{width:min(100%,73svh)}\n.hero .cover p{font-size:clamp(23px,2.1vw,38px);font-weight:600;line-height:1.16;margin:clamp(12px,1.9svh,32px) 0 clamp(20px,3.8svh,52px);text-shadow:0 1px 14px #000}\n.live-actions,.discover,.bar .peek,#company,#wish{display:flex;align-items:center;justify-content:center}\n.live-actions{gap:clamp(17px,2.1vw,42px)}\n.hero .live-actions a.gold.from{display:inline-flex;align-items:center;justify-content:center;padding:18px clamp(23px,2vw,40px);gap:13px;font:750 clamp(14px,1.12vw,20px)/1.15 DomGarriLiveManrope,sans-serif;letter-spacing:0;text-shadow:none;color:#271804;text-decoration:none}\n.discover,.bar .peek{font-weight:650;gap:8px;min-height:44px;font-size:clamp(14px,1.1vw,18px)}\n.discover .icon,.bar .peek .icon{transform:rotate(90deg);color:var(--gold);width:18px}\n.discover:hover,.bar .peek:hover{color:var(--warm)}\n.hero #letter{left:88.5%;top:74%;width:clamp(102px,10.7vw,207px)}\n#letter .script{left:50%;top:105%;transform:translateX(-50%) rotate(-5deg);font-size:clamp(20px,1.72vw,32px);text-shadow:0 1px 4px #000,0 1px 11px #000}\n.bar .peek{position:absolute;left:50%;transform:translateX(-50%);flex-direction:row-reverse}\n.bar .hours{display:block;color:#dbccb1;text-align:left;font-size:.88em;font-weight:550;margin-top:3px}\n.bar .address{text-align:left}\n.hero .bar{bottom:clamp(10px,2.4svh,36px)}\n.live-actions a:focus-visible,#company:focus-visible,#wish:focus-visible{outline:2px solid var(--warm);outline-offset:3px}\n#programs .program .picture,#body .art .picture{position:absolute;inset:0;transform:none;width:100%;height:100%;aspect-ratio:auto}\n.picture img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s var(--ease)}\n.door-2 .picture img{object-position:center 36%}\n#programs .program .faces{transform:none}\n#programs .program .reverse{display:none}\n@media (hover:hover) and (prefers-reduced-motion:no-preference){\n .dg-page:not(.still) #programs .program:hover img{transform:scale(1.07)}\n .dg-page:not(.still) .hero.in-light #castle{animation:attic 15s ease-in-out infinite alternate}\n}\n@keyframes attic{to{transform:scale(1.034)}}\n#body .signed{font:400 27px/1.3 DomGarriLiveInk,cursive;text-align:right}\n#body .wishes button{font-size:17px}\n.theatre .room i{position:relative;display:block}\n.theatre .room .with-guests{position:absolute;inset:0;opacity:0;transition:opacity .85s,clip-path 1s var(--ease);clip-path:circle(3% at 50% 48%)}\n.theatre.populated .with-guests{opacity:1;clip-path:circle(77% at 50% 48%)}\n#company,#wish{position:absolute;z-index:5;gap:10px;font:650 clamp(13px,1.04vw,17px)/1.3 DomGarriLiveManrope,sans-serif;min-height:46px;padding:10px 19px;border:1px solid #e6bf78ab;border-radius:40px;color:#ffebc5;background:#0b0c14d6;backdrop-filter:blur(7px);box-shadow:0 2px 20px #0004}\n#company .icon,#wish .icon{width:18px;height:18px;color:#f6cb80}\n#company{top:6%;right:4%}\n#company:hover,#wish:hover{background:#231a14;border-color:#ffe7b0}\n#company[hidden],#wish[hidden]{display:none}\n#occasions{isolation:isolate;overflow:clip}\n#occasions .banquet img{width:68%;left:auto;right:0;object-position:50% 42%;mask-image:linear-gradient(90deg,transparent,#000 36%)}\n#occasions .oc-body h2{font-size:clamp(53px,5.3vw,101px)}\n#occasions .banquet:after{background:linear-gradient(90deg,#040e19 0%,#040e19aa 38%,transparent 70%),linear-gradient(0deg,#03081285,transparent 36%)}\n#wish{right:13%;bottom:16%}\n.wish-star{position:absolute;z-index:4;width:var(--z);height:var(--z);background:#ffdf91;clip-path:polygon(50% 0,58% 40%,100% 50%,58% 60%,50% 100%,42% 60%,0 50%,42% 40%);pointer-events:none}\n#guests .dg-print img{filter:none;object-position:50% 38%}\n#guests .dg-print:first-child img{object-position:50% 29%}\n@media(max-width:1150px){\n .hero .mast nav{display:none}.hero .tools{gap:18px}.hero .hamburger{display:grid;place-items:center;min-height:44px;width:44px}\n .hero .cover{width:46%;left:2%}\n .hero .live-actions a.gold.from{padding:15px 20px;font-size:14px}\n .live-actions{gap:15px}\n}\n@media(max-width:825px){\n #occasions .banquet img{width:100%;object-position:center 45%;mask-image:none}\n #occasions .banquet:after{display:none}\n #occasions .oc-body h2{font-size:clamp(40px,10vw,62px)}\n #wish{bottom:auto;right:auto;left:50%;transform:translateX(-50%);top:calc(clamp(278px,64vw,506px) - 109px);white-space:nowrap}\n #company{top:16px;right:17px;min-height:44px;padding:8px 13px}\n}\n@media(max-width:680px),(max-aspect-ratio:4/5){\n .hero{min-height:640px;height:100svh}\n .hero .landscape{background:radial-gradient(ellipse at 42% 52%,#441613,#190f13 54%,var(--night) 86%)}\n .hero #castle{inset:0;width:100%;height:64%;mask-image:linear-gradient(180deg,black 64%,transparent 100%);object-position:50% 40%}\n .hero .shade{background:linear-gradient(180deg,#040b15dc,#03081285 7%,transparent 16%,transparent 42%,#0a0c1455 50%,transparent 65%,var(--night) 100%)}\n .hero .mast{height:clamp(62px,8.6svh,85px);left:4%;right:4%}\n .hero .brand{gap:7px;letter-spacing:.01em;font-size:clamp(18px,5vw,26px)}\n .hero .brand img{width:clamp(28px,8.5vw,45px);height:auto}\n .hero .tools{gap:5px}\n .hero .mast .outline{padding:9px 13px;gap:6px;min-height:40px;font-size:12px}\n .hero .mast .outline span{display:inline}\n .hero .mast .outline .icon{width:17px}\n .hero .cover{width:100%;left:0;top:auto;bottom:clamp(74px,10svh,104px);transform:none}\n .hero .cover h1{width:min(82vw,39svh)}\n .hero .cover p{font-size:clamp(19px,2.7svh,29px);line-height:1.13;margin:1.1svh auto 2.4svh}\n .hero .live-actions a.gold.from{padding:13px 20px;gap:8px;min-height:49px;font-size:14px}\n .hero .live-actions a.gold.from .icon{width:20px}\n .hero #letter{top:43.2%;left:86%;width:min(20vw,10svh)}\n #letter .script{font-size:clamp(15px,3.8vw,22px);left:47%;top:102%}\n .bar .peek{display:none}\n .hero .bar{left:4%;right:4%;bottom:max(9px,env(safe-area-inset-bottom))}\n .hero .address{gap:4px;font-size:12px}\n .bar .hours{font-size:10px;letter-spacing:-.02em}\n .bar .address .icon{display:none}\n .hero .switches{gap:2px}\n .discover{font-size:14px;gap:5px}\n}\n@media(min-width:681px) and (max-aspect-ratio:4/5){\n .hero .cover h1{width:min(57vw,37svh)}\n .hero .mast .outline{font-size:15px}\n .hero #castle{height:59%;object-position:center 25%}\n .bar .peek{display:flex}\n}\n@media(max-width:365px),(max-height:700px) and (max-width:680px){\n .hero .live-actions a.gold.from{padding:11px 15px;font-size:13px;gap:6px;min-height:44px}\n .hero .live-actions{gap:12px}.discover{font-size:13px}\n .hero .cover h1{width:min(76vw,36svh)}\n .hero .cover{bottom:69px}.hero .cover p{font-size:18px;margin:6px 0 12px}\n .hero .mast .outline{padding:8px 10px}.hero .mast .outline .icon{display:none}\n .hero .address{font-size:11px}.bar .hours{max-width:155px}\n .hero .switches{gap:0}\n .hero .bar{bottom:3px}\n #letter .script{left:37%;font-size:14px}\n}\n@media(orientation:landscape) and (max-height:520px) and (min-width:560px){\n .hero{min-height:355px;height:100svh}\n .hero .cover{top:49%;bottom:auto;left:2%;transform:translateY(-50%);width:45%}\n .hero .cover h1{width:min(85%,53svh)}\n .hero .cover p{font-size:16px;margin:4px 0 10px}\n .hero .live-actions a.gold.from{padding:10px 12px;min-height:40px;font-size:12px}\n .hero .live-actions a.gold.from .icon{display:none}\n .hero .live-actions{gap:11px}.discover{font-size:12px}\n .hero .mast{height:56px}.hero .brand{font-size:16px}\n .hero #letter{top:70%;left:88%;width:11vw}\n #letter .script{font-size:15px;top:97%}\n .hero .bar{bottom:0}.bar .hours{display:none}\n .bar .peek{display:flex;font-size:12px}\n .hero #castle{inset:0 0 0 auto;width:72%;height:100%;mask-image:linear-gradient(90deg,transparent 0%,black 42%)}\n}\n@media(prefers-reduced-motion:reduce){\n *,*::before,*::after{animation:none!important;transition:none!important}\n}\n.still *,.still *::before,.still *::after{animation-play-state:paused!important;transition:none!important}\n@media(min-width:681px) and (min-aspect-ratio:4/5) and (min-height:521px){\n .hero #castle{top:0;width:69%;height:100%;object-position:32% 23%;mask-image:linear-gradient(90deg,transparent 0%,#0001 9%,#000b 26%,black 37%)}\n .hero .cover{width:39.5%;left:3.3%}\n .hero .shade{background:linear-gradient(180deg,#040c17f5 0%,#060b12ad 8%,transparent 23%,transparent 70%,#040e19bd 93%,#040e19 100%),linear-gradient(90deg,#090e19c9,transparent 31%,#120c110f 83%,#0a0a0d66)}\n .bar .address .metro{display:inline}\n}\n@media(min-width:681px) and (max-width:970px) and (min-aspect-ratio:4/5){\n .hero .live-actions{flex-wrap:wrap;gap:4px 16px}\n .hero .cover{width:45%;left:1%}\n .hero .cover p{font-size:21px}\n}\n@media(max-width:680px){\n .hero .address .hours{font-size:clamp(10px,2.8vw,13px)}\n .hero .bar .address{line-height:1.35}\n .hero .bar{bottom:clamp(6px,1.5svh,18px)}\n .bar #sound .word{display:block;font-size:10px;line-height:1.1}\n .bar #sound{flex-direction:column;gap:3px;padding:3px 4px;position:relative}\n .hero #letter{left:85%;top:43.5%}\n}\n@media(max-width:383px){\n .bar #sound .word{display:none}\n .bar .hours{max-width:145px}\n .hero .bar{bottom:0}\n .hero .address{padding:7px 0}\n}\n#home .rooms-link{border-bottom:1px solid #e8c58982}\n#home .rooms-link:hover{color:var(--warm)}\n.hero .hours b{font-weight:inherit}\n@media(max-width:680px){\n .hero .hours b{display:block}\n .hero .hours span{display:none}\n .hero .address{line-height:1.24;padding-block:4px}\n .hero .bar #sound .word{font-size:0}\n .hero .bar #sound .word:after{font-size:11px;content:\"Музыка\"}\n .hero .bar #sound[aria-pressed=true] .word:after{content:\"Выкл.\"}\n}\n@media(max-width:382px){\n .hero .bar #sound .word{display:block}\n .hero .bar #sound{padding-inline:1px}\n}\n@media(max-width:344px){.hero .bar #sound .word{display:none}}\n/* Signature room */\n.hero #castle{object-position:49% 49%;filter:none}\n.hero .shade{background:linear-gradient(180deg,#040c17f5 0%,#060b12bd 7%,transparent 25%,transparent 73%,#040e19d6 95%,#040e19 100%),linear-gradient(90deg,#090e19c9,transparent 31%,#120c110f 83%,#0a0a0d66)}\n.hearth{position:absolute;left:63%;top:70%;width:18%;aspect-ratio:1.55;transform:translate(-50%,-50%);background:radial-gradient(closest-side,#ffd57873,#ff871b50 35%,#fa551500);opacity:.28;pointer-events:none;mix-blend-mode:screen}\n@keyframes firelight{0%,100%{opacity:.42;transform:translate(-50%,-50%) scale(.91)}17%,56%{opacity:.84}30%,68%{opacity:.6}39%,83%{opacity:.96;transform:translate(-50%,-50%) scale(1.13)}}\n@media(prefers-reduced-motion:no-preference){.dg-page:not(.still) .hero.in-light .hearth{animation:firelight 3.8s ease-in-out infinite}}\n@media(max-width:1180px){.hero .mast nav{gap:10px;font-size:14px}}\n@media(max-width:680px),(max-aspect-ratio:4/5){\n.hero .shade{background:linear-gradient(180deg,#040b15df,#03081280 8%,transparent 18%,transparent 41%,#0a0c1455 50%,transparent 65%,var(--night) 100%)}\n.hearth{top:43%;left:51%;width:31%}\n}\n\n/* Moscow. The projected map and pins share the same square viewport. */\n.city,.guest-book,.friends{text-align:center;position:relative;isolation:isolate;padding:clamp(50px,5vw,110px) var(--edge);scroll-margin-top:54px}\n.city{background:radial-gradient(ellipse at 29% 56%,#11344255,transparent 58%)}\n.city h2,.friends h2,.guest-book h2{margin:0 auto;line-height:1.04;text-wrap:balance;font-size:clamp(40px,4.7vw,86px)}\n.map-hint{margin:14px auto 34px;font-size:clamp(15px,1.14vw,20px);color:#e1d3be}\n.locations{position:relative;margin:0 auto;max-width:1230px;display:grid;grid-template-columns:46fr 54fr;border:1px solid #dcb77180;background:#0b1821;scroll-margin-top:62px;text-align:left;box-shadow:0 20px 70px #0003}\n.locations:before{content:'';position:absolute;inset:-6px;border:1px solid #dab37745;pointer-events:none}\n.place-tabs{display:grid;grid-column:1/-1;grid-template-columns:.84fr 1.1fr 1.1fr 1.14fr;border-bottom:1px solid #bc9a6466;background:#0b151e}\n.place-tabs button{position:relative;display:flex;align-items:center;text-align:left;padding:clamp(14px,1.32vw,24px) clamp(10px,1.25vw,24px);gap:clamp(8px,.86vw,17px);font:600 clamp(17px,1.57vw,26px)/1.07 DomGarriLiveManor,serif;color:#fff4e0;transition:background .28s,color .28s}\n.place-tabs button+button{border-left:1px solid #bc9a643d}\n.place-tabs i,.map-pin span{display:grid;place-items:center;flex:none;border-radius:50%;font:600 19px/1 DomGarriLiveManor,serif;border:1px solid #d4ae72aa;color:#fce0a5;width:34px;height:34px}\n.place-tabs small{display:block;color:#d4cbbe;font:500 clamp(12px,.89vw,15px)/1.18 DomGarriLiveManrope,sans-serif;margin-top:6px}\n.place-tabs button:after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;transform:scaleX(0);transition:transform .48s var(--ease);background:var(--gold)}\n.place-tabs button:hover,.place-tabs button:focus-visible{background:#15242e}\n.place-tabs button[aria-pressed=true]{background:linear-gradient(120deg,#601729,#32121a);color:#ffe8b3}\n.place-tabs [aria-pressed=true]:after{transform:scaleX(1)}\n.place-tabs [aria-pressed=true] i,.map-pin[aria-pressed=true] span{background:linear-gradient(135deg,#c99446,#fff0b0 48%,#e0ad5a);color:#28121b;border-color:#ffe8b6}\n.map-box{display:flex;flex-direction:column;justify-content:center;position:relative;min-width:0;background:#0e2230;border-right:1px solid #bd9c6982}\n.city-map{position:relative;aspect-ratio:1;width:100%;isolation:isolate}\n.city-map>img,.sky-route{display:block;position:absolute;width:100%;height:100%;inset:0;pointer-events:none}\n.city-map:after{content:'';inset:0;position:absolute;box-shadow:inset 0 0 46px #04142266;pointer-events:none}\n.arc,.traveller{opacity:0}\n.map-pin{position:absolute;width:46px;height:46px;transform:translate(-50%,-50%);border-radius:50%;display:grid;place-items:center;z-index:1;touch-action:manipulation}\n.map-pin span{font-size:23px;background:#78182b;color:#fff5da;border:2px solid #ecc27d;width:39px;height:39px;box-shadow:0 1px 5px #000a,0 0 0 3px #311623bf;transition:transform .36s var(--ease)}\n.map-pin[aria-pressed=true] span{box-shadow:0 0 0 4px #5d1b25,0 0 0 5px #f4cd93c9,0 0 25px 6px #ffc44d99}\n.map-pin:hover span,.map-pin:focus-visible span{transform:scale(1.13)}\n.map-credit{font:500 clamp(10px,.83vw,13px)/1.25 DomGarriLiveManrope,sans-serif;position:absolute;inset:auto 0 0;text-align:center;padding:8px 0;color:#e4e6dd;background:linear-gradient(transparent,#04101de6 22%)}\n.map-credit a{display:inline-block;padding:6px 0 3px}\n.map-credit a:hover{text-decoration:underline}\n.panels{position:relative;display:grid;overflow:hidden;background:linear-gradient(135deg,#101d24,#120f19)}\n.spot:not([hidden]){position:relative;display:flex;flex-direction:column;justify-content:end;grid-area:1/1}\n.spot[hidden]{display:none}\n.spot>img{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%}\n.spot:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 27%,#080b144d 42%,#060b12e0 66%,#060b12fa 97%)}\n.spot-text{position:relative;z-index:1;padding:clamp(20px,2.4vw,48px);color:var(--paper);text-shadow:0 2px 6px #000}\n.spot-text h3{margin:0;font:600 clamp(31px,3vw,53px)/1.05 DomGarriLiveManor,serif;text-wrap:balance}\n.spot-text .route{display:inline-flex;align-items:center;gap:7px;line-height:1.35;color:#ffe0a2;font-size:clamp(14px,1.1vw,18px);font-weight:600;min-height:38px}\n.route .icon{width:17px}\n.spot-text p{margin:5px 0 12px;color:#f8f1e7;max-width:49ch;font-size:clamp(15px,1.12vw,18px);line-height:1.55}\n.spot-text .gold-link,.review-actions .gold-link{min-height:41px;margin:0;font-weight:650}\n.city .pass{display:inline-flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 21px;margin:35px auto 0;font:600 clamp(21px,1.8vw,33px)/1.2 DomGarriLiveManor,serif;color:var(--paper);text-wrap:balance}\n.pass span{display:inline-flex;gap:8px;align-items:center;font:600 clamp(14px,1vw,18px)/1.5 DomGarriLiveManrope,sans-serif;color:var(--warm);border-bottom:1px solid #ffd49066}\n.pass .icon{width:17px}\n.guest-book{padding-bottom:clamp(26px,3.8vw,68px);background:radial-gradient(ellipse at center,#41192675,transparent 70%)}\n.quotes{width:min(1230px,100%);margin:clamp(30px,3.75vw,62px) auto 25px;display:grid;grid-template-columns:repeat(3,1fr);color:#fff3dc}\n.quotes figure{display:flex;flex-direction:column;margin:0;padding:0 clamp(16px,2.4vw,40px);align-items:center}\n.quotes figure+figure{border-left:1px solid #e8c67b4a}\n.quotes figure>span{display:block;color:var(--gold);font:600 80px/1 DomGarriLiveManor,serif;height:39px}\n.quotes blockquote{margin:8px auto 19px;max-width:26ch;font:500 clamp(23px,2.05vw,36px)/1.18 DomGarriLiveManor,serif;text-wrap:balance}\n.quotes figcaption{margin-top:auto;font-size:15px;font-weight:650;color:var(--warm)}\n.quotes small{font-size:13px;font-weight:450;color:#d2c8bc;display:block;margin-top:4px}\n.review-actions{display:flex;gap:10px 24px;align-items:center;justify-content:center;flex-wrap:wrap;margin:32px auto 0}\n.more-reviews{color:#ece3cf;border-bottom:1px dotted #e8c67b74;font-size:15px;padding:8px 2px}\n#ya-holder{max-width:650px;margin:24px auto 0}\n#ya-holder iframe{border:0;width:100%;height:min(64svh,570px);background:#fff}\n.friends{padding-top:32px}\n.friends h2{font-size:clamp(36px,3.2vw,61px)}\n.friends ul{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-around;list-style:none;padding:clamp(16px,1.65vw,32px) 2%;margin:30px auto 0;max-width:1230px;background:#f9f4e9;box-shadow:0 0 0 4px var(--night),0 0 0 5px #d5ab6999}\n.friends li{width:12%;display:grid;place-items:center}\n.friends img{width:100%;height:clamp(54px,5.9vw,92px);object-fit:contain;mix-blend-mode:multiply}\n@media(min-width:761px) and (max-width:1020px){\n.city{padding-inline:3.4%}.place-tabs i{height:28px;width:28px;font-size:16px}.place-tabs button{font-size:17px;gap:7px;padding:13px 8px}\n.spot-text{padding:18px}.spot-text p{font-size:14px;line-height:1.37;margin:2px 0 5px}.spot-text h3{font-size:28px}.spot:after{background:linear-gradient(transparent 14%,#070915de 52%,#070914 100%)}\n}\n@media(max-width:760px){\n.city,.guest-book,.friends{padding-inline:5.3%;scroll-margin-top:43px}\n.locations{grid-template-columns:1fr;max-width:490px}\n.place-tabs{grid-template-columns:1fr 1fr}\n.place-tabs button{padding:10px 7px;gap:7px;font-size:clamp(16px,4.2vw,20px)}\n.place-tabs button:nth-child(odd){border-left:0}.place-tabs button:nth-child(-n+2){border-bottom:1px solid #bc9a643d}\n.place-tabs small{font-size:12px;margin-top:4px}\n.place-tabs i{width:24px;height:24px;font-size:15px}\n.map-box{border:0;border-bottom:1px solid #bd9c6982}\n.map-pin span{width:31px;height:31px;font-size:19px}\n.map-hint{margin:12px auto 24px;text-wrap:balance}\n.map-credit{font-size:10px;padding:2px 1px}.map-credit a{padding:7px 0 3px}\n.spot:not([hidden]){min-height:clamp(360px,92vw,455px)}\n.spot-text{padding:21px 17px 15px}\n.spot:after{background:linear-gradient(transparent 24%,#080b14c2 48%,#060b12f5 72%,#060b12 100%)}\n.spot-text p{font-size:14px;line-height:1.46;margin:3px 0 6px}\n.spot-text .route{min-height:40px;font-size:14px}.spot-text h3{font-size:clamp(27px,6.7vw,34px)}\n.city .pass{gap:15px;font-size:23px}\n.quotes{grid-template-columns:1fr;margin:7px auto 0}\n.quotes figure{padding:26px 4px}\n.quotes figure+figure{border-left:0;border-top:1px solid #e8c67b42}\n.quotes blockquote{font-size:clamp(23px,6vw,29px);margin:3px auto 12px}\n.quotes figure>span{font-size:59px;height:26px}.quotes figcaption{font-size:14px}\n.quotes small{display:inline;margin-left:10px;font-size:12px}\n.review-actions{margin-top:0;gap:6px;flex-direction:column}\n.friends ul{gap:13px 6px;justify-content:center}\n.friends li{width:22%}.friends img{height:clamp(48px,12vw,70px)}\n}\n@media(max-width:365px){\n.place-tabs i{width:21px;height:21px}.place-tabs button{gap:5px;line-height:1.06;font-size:15px}\n.spot:not([hidden]){min-height:360px}.spot-text{padding-inline:14px}\n}\n.still .locations *{animation:none!important;transition:none!important}\n@media(prefers-reduced-motion:reduce){.locations *{animation:none!important;transition:none!important}}\n\n\n.map-box{scroll-margin-top:68px}\n.city .map-pin span,.city .place-tabs i{font-family:DomGarriLiveManrope,sans-serif;font-size:16px;font-weight:700}\n.city .place-tabs i{font-size:14px}\n@media(min-width:1021px){.city{padding-top:clamp(35px,3.3vw,82px)}.city .map-hint{margin-bottom:26px}}\n@media(max-width:760px){.city .map-pin span{font-size:14px}.city .place-tabs i{font-size:12px}}\n\n/* Art direction for the local Studio edition. */\n/* Details at the point where a family makes a choice. */\n#enlarge-room{display:inline-flex;align-items:center;justify-content:center;min-height:44px;gap:8px;color:var(--warm);font-size:15px}\n#enlarge-room .icon{width:20px;transition:transform .28s}\n#enlarge-room:hover .icon{transform:scale(1.13)}\n.theatre .room0 img{filter:brightness(1.075) saturate(.95)}\n.theatre .room1 img{filter:brightness(1.105) contrast(1.02)}\n.theatre .room2 img{filter:brightness(1.05) saturate(.96)}\n.theatre .room3 img{filter:brightness(1.06) contrast(1.035)}\n.theatre .room img.with-guests{filter:brightness(1.065) contrast(1.025)}\n#reviews{background:linear-gradient(180deg,var(--night),#1b1520 49%,var(--night))}\n.quotes blockquote{line-height:1.31}\n#reviews .more-reviews{min-height:44px}\n#visit{scroll-margin-top:54px}\n#visit>p{display:block;color:#ede1c5;line-height:1.4;margin:13px auto 0;text-wrap:balance}\n#visit .ticket-sheet{margin-top:30px}\n#duration-route label span{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px;font-size:clamp(13px,1.08vw,16px);line-height:1.22}\n#duration-route b{font-size:.9em;font-weight:550}\n#duration-route svg{width:32px;height:34px;margin-bottom:1px}\n#duration-route input:checked+span svg{color:#ffdc94}\n#duration-route input:focus-visible+span{outline:2px solid #44110a;outline-offset:3px}\n#visit-cta{min-height:48px}\n.help-ticket{display:inline-flex;align-items:center;min-height:40px;font-size:14px;color:#613323;text-decoration:underline;text-underline-offset:4px}\n#rules,#visit-info{font-size:14px;text-wrap:pretty;line-height:1.48}\n#visit .preferences{gap:20px}\n#visit .stub{gap:9px}\n@media(prefers-reduced-motion:no-preference){.dg-page:not(.still) #duration-route.visible-time input:checked+span .hand{animation:wind-watch 1.15s var(--ease) backwards}}\n#occasions .event-copy{max-width:44ch;min-height:0}\n#occasions .event-copy strong{line-height:1.25;font-size:clamp(22px,1.82vw,32px);max-width:23em;text-wrap:balance}\n#occasions .banquet img{filter:brightness(1.06) saturate(.96) contrast(1.025)}\n#occasions .event-contact{margin-top:10px;width:fit-content;display:flex;font-size:15px;font-weight:600}\n#occasions .oc-body h2{line-height:1.06;text-wrap:balance}\n#occasions .oc-tabs{margin-top:22px}\n#guests{background:linear-gradient(180deg,var(--night),#24161e 52%,var(--night))}\n#guests .dg-album{display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-template-rows:repeat(2,clamp(200px,19.5vw,314px));gap:clamp(12px,1.35vw,22px);max-width:1270px;padding:0}\n#guests .dg-print{display:block;position:relative;overflow:hidden;padding:0;border:1px solid #e3c18073;min-height:0;transform:none;box-shadow:none;background:#19141b}\n#guests .dg-print:first-child{grid-row:span 2}\n#guests .dg-print img{display:block;width:100%;height:100%;position:absolute;inset:0;filter:brightness(1.08) contrast(1.025) saturate(.96);object-fit:cover;outline:none;border:none}\n#guests .dg-print:first-child img{object-position:44% 34%;filter:brightness(1.035) saturate(.96)}\n#guests .dg-print[data-photo=\"3\"] img{filter:brightness(1.105) contrast(1.025);object-position:55% 40%}\n#guests .dg-print:before{display:none}\n#guests .dg-print:after{content:'';position:absolute;inset:0;transform:none;z-index:1;aspect-ratio:auto;width:auto;height:auto;clip-path:none;background:linear-gradient(0deg,#070e19ee,transparent 42%);border:none;pointer-events:none}\n#guests .dg-print:first-child:after{background:linear-gradient(0deg,#060c15de,transparent 29%)}\n#guests .dg-print span{position:absolute;inset:auto 0 0;z-index:2;padding:6% 6% 4%;margin:0;display:flex;align-items:center;justify-content:space-between;font:600 clamp(21px,1.77vw,30px)/1.07 DomGarriLiveManor,serif;color:#fff4d8;text-shadow:0 2px 6px #03080c;text-align:left;min-height:0}\n#guests .dg-print span:after{display:block;flex-shrink:0}\n#guests .dg-print:first-child span{font:400 clamp(27px,2.4vw,36px)/1.1 DomGarriLiveInk,cursive;color:#ffe9ac}\n@media(hover:hover) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) #guests .dg-print:hover img{transform:scale(1.045)}}\n#places .map-credit{font-size:12px;line-height:1.45}\n.spot-text p{text-wrap:pretty}\n.spot>img,.spot-photo img{filter:brightness(1.055) contrast(1.02)}\n.passport{max-width:1230px;margin:12px auto 0;display:flex;align-items:center;text-align:left;justify-content:space-between;gap:16px;padding:20px 4%;border:1px solid #dfb26c91;background:#21151c}\n.passport h3{margin:0 0 5px;color:var(--warm);font:600 clamp(25px,2vw,33px)/1.14 DomGarriLiveManor,serif}\n.passport p{font-size:15px;color:#f8eed8}\n.passport .gold-link,.offer-copy .gold-link{text-decoration:none;margin:0}\n#friends{padding-top:8px;padding-bottom:24px}\n#answers .questions summary{line-height:1.22;text-wrap:pretty}\n#where .door-scene img{filter:brightness(1.075) contrast(1.04) saturate(.98)}\n@media(max-width:900px){\n #guests .dg-album{grid-template-columns:1fr 1fr;grid-template-rows:clamp(230px,61vw,375px) repeat(2,clamp(152px,38vw,290px));gap:12px}\n #guests .dg-print:first-child{grid-row:span 1;grid-column:span 2}\n #guests .dg-print span{font-size:clamp(18px,3.8vw,25px)}\n #guests .dg-print:first-child span{padding:4%;font-size:clamp(26px,5.8vw,35px)}\n #guests .dg-print:after{background:linear-gradient(0deg,#030912f2,transparent 59%)}\n #guests .dg-print:first-child:after{background:linear-gradient(0deg,#030912cc,transparent 40%)}\n .passport{flex-direction:column;padding:22px;gap:8px;text-align:center;text-wrap:balance}\n .passport p{font-size:14px}\n}\n@media(max-width:760px){\n #enlarge-room{font-size:14px}\n #visit>p{display:block;font-size:15px;margin-top:8px}\n #visit .ticket-sheet{margin-top:18px}\n #visit .preferences{gap:15px}\n #visit .preferences legend,.step>span{font-size:21px}\n #duration-route svg{width:25px;height:26px}\n #duration-route label span{font-size:clamp(12px,3.24vw,15px);padding:8px 5px}\n #duration-route b{font-size:12px}\n #rules,#visit-info{font-size:13px}\n #visit .stub{gap:7px}\n #guests .dg-print span:after{display:none}\n #guests .dg-print span{padding:10px}\n #guests .dg-album{gap:9px}\n #places .map-credit{font-size:11px;padding-inline:3px}\n #answers .volume{width:min(43%,210px)}\n #occasions .event-contact{margin:10px auto 0}\n #occasions .event-copy strong{margin:16px auto 21px}\n #occasions .oc-tabs{margin-block:12px 16px}\n}\n@media(max-width:365px){#duration-route label:last-child{flex:1.18}#duration-route label span{font-size:11.5px}#guests .dg-print span{font-size:17px}}\n@media(prefers-reduced-motion:reduce){.offer i:after,.offer-copy .icon,.event-contact .icon,.passport .icon,#enlarge-room .icon{transition:none}}\n/* Studio. Keep the real fireplace and the original owl, with fine sparks on the logs. */\n.hero #castle{filter:brightness(1.035) saturate(.95) contrast(1.025)}\n.coal{position:absolute;left:66%;top:68.2%;width:1px;height:1px;pointer-events:none}\n.coal i{position:absolute;background:#fff0c2;border-radius:50%;width:2px;height:3px;box-shadow:0 0 3px 1px #ff8a28,0 0 12px 3px #ec601a;opacity:0}\n.coal i:nth-child(2){left:18px;--s:-1s;--drift:-9px}\n.coal i:nth-child(3){left:-14px;--s:-1.55s;--drift:-18px}\n.coal i:nth-child(4){left:8px;--s:-2.75s;--drift:4px}\n.coal i:nth-child(5){left:-20px;--s:-3.35s;--drift:9px}\n@keyframes woodsmoke{0%,55%{transform:translate(0,0) scale(.5);opacity:0}63%{opacity:.94}84%{opacity:.5;transform:translate(-5px,-41px)}100%{transform:translate(var(--drift,16px),-80px) scale(.35);opacity:0}}\n@media(prefers-reduced-motion:no-preference){.dg-page:not(.still) .hero.in-light .coal i{animation:woodsmoke 4.1s var(--s,0s) ease-out infinite}}\n.filigree{display:block;width:73%;height:clamp(17px,2.7svh,32px);margin-top:clamp(7px,1.9svh,22px)}\n.hero .cover p{line-height:1.31;font-size:clamp(21px,1.97vw,35px);margin:clamp(5px,1.25svh,18px) 0 clamp(16px,3svh,42px)}\n.cover-note{display:flex;align-items:center;gap:12px;margin-top:clamp(12px,2svh,19px);font-size:clamp(13px,1vw,17px);color:#e6d3b9;text-shadow:0 1px 5px #090508}\n.cover-note .icon{color:var(--gold);width:10px;height:12px}\n.passage a.to-ticket{position:relative;left:auto;transform:none;min-height:44px;white-space:nowrap;display:inline-flex}\n.hero .bar #motion{display:flex;justify-content:center;align-items:center;gap:8px;width:auto;padding:0 5px 0 15px;border:none;border-left:1px solid #e6ca9266;border-radius:0}\n#motion small{font-size:13px;font-weight:650}\n@media(min-width:1021px) and (max-width:1180px){.hero .mast nav{font-size:13px;gap:7px}.mast .outline{padding-inline:13px}.hero .mast nav .icon{width:5px}}\n@media(max-width:1020px){.hero .mast nav{display:none}.hero .hamburger{display:grid;place-items:center;min-height:44px;width:44px}.bar .peek{display:none}}\n@media(max-width:680px),(max-aspect-ratio:4/5){\n .hero .cover .filigree{width:52%;margin-top:6px;height:16px}\n .hero .cover p{font-size:clamp(18px,2.52svh,27px);margin:4px 0 1.75svh}\n .hero .cover{bottom:clamp(74px,9.3svh,112px)}\n .hero .cover h1{width:min(78vw,35.6svh)}\n .hero .cover-note{margin-top:11px;font-size:clamp(11px,3.2vw,15px);gap:4px}\n .hero .bar #motion{width:52px;flex-direction:column;gap:6px;border:0;padding:4px}\n .hero #motion small{font-size:10px;line-height:1}\n .hero .bar #sound .word{display:block}\n .hero .live-actions a.gold.from{padding:12px 15px}\n .coal{left:52%;top:43.1%}\n .hero .discover{font-size:13px}\n}\n@media(max-width:380px){.hero .live-actions{gap:10px}.hero .live-actions a.gold.from{padding:10px 12px;font-size:13px;min-height:44px}.hero .live-actions a.gold.from .icon{display:none}.hero #letter{top:39.5%}.hero .mast .outline{padding:11px 9px}.hero .tools{gap:3px}.hero .mast .outline .icon{display:none}.hero .bar #motion{width:46px}.hero .cover h1{width:min(72vw,32svh)}.hero .address{max-width:148px}}\n@media(max-height:740px) and (max-width:680px){.hero .cover .filigree{display:none}.hero .cover p{font-size:18px;margin:6px 0 10px}.hero .cover-note{margin-top:7px}.hero .cover h1{width:min(71vw,31svh)}.hero .cover{bottom:68px}.hero #letter{top:40%}}\n@media(min-width:681px) and (max-height:700px){.hero .cover h1{width:min(94%,56svh)}.hero .cover p{font-size:clamp(17px,3.1svh,22px);margin:8px auto 16px}.filigree{display:none}.hero .cover-note{margin-top:8px;font-size:12px}.hero .live-actions a.gold.from{padding:14px}.hero .live-actions{gap:12px}.hero .discover{font-size:13px}}\n@media(max-height:500px) and (min-width:681px){.hero .cover-note{display:none}.hero .cover h1{width:min(78%,50svh)}.hero .live-actions a.gold.from .icon{display:none}}\n/* Programme folio. The photograph belongs to the currently opened row, even without motion. */\n#programs{background:radial-gradient(ellipse at 30% 67%,#391a24a8,transparent 58%);scroll-margin-top:44px}\n.playbill{--photo:44%;max-width:1200px;display:flex;align-items:center;text-align:left;position:relative;min-height:clamp(548px,44vw,635px);margin:clamp(42px,4.4vw,86px) auto clamp(35px,4vw,68px);isolation:isolate}\n.play-list{width:49%;margin-left:auto}\n.offer-line{border-bottom:1px solid #c2a26552}\n.offer-line:first-child{border-top:1px solid #c2a26552}\n.offer-line h3{margin:0}\n.offer{display:flex;align-items:center;gap:clamp(12px,1.2vw,20px);width:100%;text-align:left;padding:clamp(16px,1.42vw,24px) 0;scroll-margin-top:64px}\n.offer span{display:block;flex:1;font:600 clamp(24px,2.48vw,41px)/1.07 DomGarriLiveManor,serif;letter-spacing:-.02em;text-wrap:balance}\n.offer small{color:#f4dfb2;font:600 clamp(14px,1.08vw,18px)/1.2 DomGarriLiveManrope,sans-serif;white-space:nowrap}\n.offer i{position:relative;width:17px;height:17px;color:var(--gold);flex:none}\n.offer i:before,.offer i:after{content:'';position:absolute;top:50%;width:100%;height:1.5px;background:currentColor;transition:transform .35s var(--ease)}\n.offer[aria-expanded=false] i:after{transform:rotate(90deg)}\n.offer:is(:hover,[aria-expanded=true]){color:var(--warm)}\n.offer[aria-expanded=true]{padding-bottom:10px}\n.offer-copy{padding:0 4% clamp(18px,1.65vw,32px) 0}\n.offer-copy small{color:#e4c992;font-size:clamp(13px,1.04vw,16px)}\n.offer-copy p{color:#eee6db;max-width:51ch;margin:12px 0;font:500 clamp(16px,1.22vw,20px)/1.58 DomGarriLiveManrope,sans-serif;text-wrap:pretty}\n.offer-copy .gold-link,.passport .gold-link,.event-contact{display:inline-flex;align-items:center;gap:12px;min-height:44px;font-weight:650;color:var(--warm);border-bottom:1px solid #f5d39988}\n.offer-copy .icon,.passport .icon,.event-contact .icon{width:19px;transition:transform .44s var(--ease)}\n:is(.offer-copy a,.event-contact,.passport a):hover .icon{transform:translateX(5px)}\n.arch-photo,.arc-frame{position:absolute;inset:0 auto 0 0;width:var(--photo);border-radius:52% 52% 3px 3px / 44% 44% 3px 3px}\n.arch-photo{overflow:hidden;background:#190f13}\n.arch-photo img,.arch-photo i{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.arch-photo i{background:linear-gradient(112deg,transparent 20%,#fff5b738 46%,transparent 65%);opacity:0}\n.arch-photo:after,.arc-frame i{content:'';position:absolute;inset:7px;border-radius:inherit;border:1px solid #ffe4a2aa;pointer-events:none}\n.arc-frame{border:1px solid #cba256;z-index:1;pointer-events:none}\n.arc-frame i{inset:-8px;border-color:#dbb66a80}\n.arc-frame .icon{position:absolute;left:50%;top:-7px;transform:translate(-50%,-50%);height:40px;width:56px;padding:4px 11px;background:#0b111b;color:#f4cc77}\n.frame-0 img{object-position:49% 46%;filter:brightness(1.08) contrast(1.035) saturate(.96)}\n.frame-1 img{object-position:42% center;filter:brightness(1.08) contrast(1.05)}\n.frame-2 img{object-position:60% 50%;filter:brightness(1.07) saturate(.97)}\n.frame-3 img{object-position:50% 48%;filter:brightness(1.09) contrast(1.02)}\n.frame-4 img{object-position:50% 55%;filter:brightness(1.04) contrast(1.03)}\n@media(max-width:1000px){.playbill{--photo:41%;min-height:470px}.play-list{width:53%}.offer span{font-size:23px}.offer-copy p{font-size:15px}.offer{gap:10px}}\n@media(max-width:760px){\n .playbill{display:block;margin:26px auto 12px;min-height:0;max-width:520px}\n .play-list{width:100%}.arc-frame{display:none}\n .offer{gap:10px;padding-block:17px}.offer span{font-size:clamp(22px,6.2vw,30px)}.offer small{font-size:13px}.offer i{width:14px}\n .arch-photo{position:relative;inset:auto;width:100%;height:clamp(194px,57vw,300px);border-radius:45% 45% 1px 1px / 29% 29% 1px 1px;border:1px solid #ceac67;margin:6px 0 11px}\n .arch-photo:after{inset:5px}\n .offer-copy{padding:0 0 16px}.offer-copy p{margin:7px 0 4px;line-height:1.48}\n .offer-copy .gold-link{font-size:15px}\n}\n@media(max-width:359px){.offer span{font-size:20px}.offer small{font-size:12px}.offer{gap:7px}}\n\n/* Frame crest and responsive type. */\n#places .map-credit,#places .place-tabs small,#visit .step small,#reviews .quotes small,#duration-route b,.hero .bar .address .hours{font-size:13px}\n#company,.locations{box-shadow:none}\n#friends ul{box-shadow:none;outline:1px solid #d5ab6999;outline-offset:4px}\n.hero .cover .cover-note{font-size:clamp(13px,1vw,17px)}\n@media(max-width:680px){\n #home #letter{left:82%}\n #home .bar .address{font-size:13px}\n #home .bar .address .hours{font-size:clamp(11px,3.16vw,13px)}\n #home #motion small,#home .bar #sound .word:after{font-size:12px}\n #home #motion{width:58px}\n #home .cover .cover-note{gap:4px;font-size:clamp(12px,3.4vw,14px)}\n .foot-top div a,footer .end,#places .map-credit,#places .place-tabs small{font-size:13px}\n #places .map-credit{line-height:1.2}\n #places .map-credit a{padding:3px 0}\n #places .place-tabs button{min-height:74px}\n #home .cover{bottom:max(77px,9.3svh)}\n}\n@media(max-width:359px){\n #home #letter{left:80.5%}\n #home .bar #motion{width:48px}\n #home .bar #motion small{font-size:11px}\n #home .bar .address{font-size:12px}\n #home .cover{bottom:69px}\n #places .map-credit{font-size:11px}\n #home .bar .switches{gap:0}\n}\n#occasions #oc-title{max-width:12em;text-wrap:balance}\n@media(max-width:760px){#occasions #oc-title{margin-inline:auto}}\n.arch-photo,.arc-frame{border-radius:50% 50% 3px 3px / 44% 44% 3px 3px}\n.arc-frame .tracery{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:#fff4bb;filter:drop-shadow(0 0 4px #ffbd51);stroke-width:3}\n.tracery path{opacity:0;stroke-dasharray:.18 1.24;stroke-linecap:round}\n.arc-frame .icon{background:#300e18;color:#ffe1a0;top:-7px;transform:translate(-50%,-50%);padding:6px;width:40px;height:40px;outline:1px solid #dcb572;outline-offset:-3px;box-shadow:0 0 0 1px #b88a58;border-radius:50%}\n.offer-copy a.gold-link,.passport a.gold-link{text-decoration:none}\n#programs .frame-0 img{object-position:49% 42%;filter:brightness(1.06) contrast(1.02) saturate(.98)}\n#programs .frame-2 img{object-position:54% 37%}\n#programs .frame-3 img{object-position:42% 52%}\n#programs .frame-4 img{object-position:56% 45%}\n#programs .offer small{font-variant-numeric:tabular-nums}\n#friends{scroll-margin-top:68px;padding-top:24px}\n#places .spot-text p{text-wrap:balance}\n#occasions .event-copy strong{font-variant-numeric:lining-nums}\n#occasions[data-event=\"0\"] .event-copy strong,#occasions:not([data-event]) .event-copy strong{white-space:pre-line}\n#visit #rules,#visit #visit-info{color:#4d2d18}\n@media(min-width:761px){\n #programs{padding-top:clamp(52px,4.4vw,86px)}\n .playbill{margin-top:clamp(37px,3.8vw,72px);min-height:clamp(498px,39vw,615px)}\n .play-list{width:50%}\n .offer{padding-block:clamp(14px,1.3vw,23px)}\n .offer-copy p{font-size:clamp(15px,1.17vw,19px)}\n .offer-copy{padding-right:1%}\n .offer small{font-size:clamp(14px,1.16vw,18px)}\n .playbill .offer span{font-size:clamp(23px,2.38vw,39px)}\n}\n@media(min-width:761px) and (max-width:1000px){.play-list{width:53%}.offer span{max-width:14em}.offer small{font-size:13px}}\n@media(max-width:760px){\n .arch-photo{border-radius:46% 46% 2px 2px / 32% 32% 2px 2px}\n #programs .frame-2 img{object-position:50% 30%}\n #programs .frame-0 img{object-position:50% 47%}\n #programs .offer-copy{padding-right:0}\n #programs .offer-copy p{font-size:15px}\n #guests .dg-print[data-photo=\"1\"] img{object-position:30% center}\n #places .map-hint{margin-bottom:22px}\n #friends{scroll-margin-top:64px}\n .hero .bar #motion,.hero .bar #sound{min-height:44px;min-width:44px}\n}\n@media(max-width:370px){.hero .tools{gap:4px}.hero .brand{gap:3px}.hero .tools .outline{font-size:11.5px}}\n@media(prefers-reduced-motion:reduce){.hero .bar #motion{display:none}}\n.dg-page:has(dialog[open]) :is(.coal i,.hearth,.embers i,.flutter,.volume img,.envelope){animation-play-state:paused!important}\n\n@media(max-width:760px){#duration-route label:last-child{flex:1.28}}\n";
  root.innerHTML = "<div lang=\"ru\" class=\"dg-page\"><div class=\"dg-document\">\n<svg class=\"defs\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs>\n<symbol id=\"i-spark\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" stroke=\"none\" d=\"M12 0C13 10 14 11 22 12 14 13 13 14 12 24 11 14 10 13 2 12 10 11 11 10 12 0Z\"/></symbol>\n<symbol id=\"i-watch\" viewBox=\"0 0 64 68\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\"><path d=\"M25 10a7 7 0 1 1 14 0m-9 2V7h4v5M27 7h10M4 39H0m60 0h4M32 63v4\"/><circle cx=\"32\" cy=\"38\" r=\"26\"/><circle cx=\"32\" cy=\"38\" r=\"23\" stroke-width=\".65\"/><circle cx=\"32\" cy=\"38\" r=\"19.8\" stroke-dasharray=\".1 5.08\" stroke-width=\"1.45\"/><path d=\"M32 18v4m0 32v4M12 38h4m32 0h4M32 35l-1-8 1-3 1 3-1 8m-2 2-7-5\"/><path d=\"M27 38l4-1 1-4 1 4 4 1-4 1-1 4-1-4Z\" fill=\"currentColor\"/></g></symbol>\n<symbol id=\"i-ticket\" viewBox=\"0 0 24 24\"><path d=\"M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6ZM15 5v2m0 3v1m0 2v1m0 3v2\"/><path d=\"m9 8 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z\" stroke-width=\".8\" fill=\"currentColor\"/></symbol>\n<symbol id=\"i-pin\" viewBox=\"0 0 24 24\"><path d=\"M19.5 9.5c0 5-7.5 12.5-7.5 12.5S4.5 14.5 4.5 9.5a7.5 7.5 0 1 1 15 0Z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.7\"/></symbol>\n<symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14m0-14L5 19\"/></symbol>\n<symbol id=\"i-arrow\" viewBox=\"0 0 24 24\"><path d=\"M2 12h20m-7-6q1 4 7 6-6 2-7 6\"/></symbol>\n<symbol id=\"i-menu\" viewBox=\"0 0 24 24\"><path d=\"M2 6h20M2 12h20M8 18h14\"/></symbol>\n<symbol id=\"i-star\" viewBox=\"0 0 24 24\"><path d=\"M12 0 14 9 23 12 14 15 12 24 10 15 1 12 10 9Z\" stroke-width=\"1\"/><path d=\"m4 4 16 16M4 20 20 4\" stroke-width=\".8\"/></symbol>\n<symbol id=\"i-book\" viewBox=\"0 0 24 24\"><path d=\"M12 7C9 4.5 6 4 2 4v14q7 0 10 3 3-3 10-3V4q-6 0-10 3v14M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1\"/></symbol>\n<symbol id=\"i-key\" viewBox=\"0 0 24 24\"><path d=\"m10 14-8 8m2-2 2 2m1-5 2 2m2-6q-5-6 3-7 1-7 6-3t-2 7q-1 8-7 3Z\"/><circle cx=\"16\" cy=\"8\" r=\"1.5\"/></symbol>\n<symbol id=\"i-potion\" viewBox=\"0 0 24 24\"><path d=\"M8 3h8v3H8zM10 6v4a6.6 6.6 0 1 0 4 0V6M6 15q3-2 6 0t6 0M12 18v1m8-13v5m-2-2h4M4 5v3M2 7h4\"/></symbol>\n<symbol id=\"i-party\" viewBox=\"0 0 24 24\"><path d=\"M3 19V9h18v10l-18 0ZM2 22h20M3 12c0 5 6 5 6 0 0 5 6 5 6 0 0 5 6 5 6 0M8 9V6m4 3V5m4 4V6M8 3v.1M12 2v.1M16 3v.1\"/></symbol>\n</defs></svg>\n<a class=\"skip\" href=\"#programs\">Перейти к программам</a>\n<main>\n<section class=\"hero\" id=\"home\" tabindex=\"-1\" aria-label=\"Дом Гарри в Москве\">\n  <div class=\"landscape\" aria-hidden=\"true\">\n<picture><source type=\"image/avif\" media=\"(max-width: 680px)\" srcset=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire-sm.avif\"><source media=\"(max-width: 680px)\" srcset=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire-sm.webp\"><source type=\"image/avif\" srcset=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire.avif\"><img id=\"castle\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire.webp\" alt=\"\" width=\"1680\" height=\"1120\" fetchpriority=\"high\"></picture>\n<div class=\"shade\"></div><div class=\"hearth\"></div><div class=\"coal\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i><i></i></div>\n  </div>\n  <img fetchpriority=\"low\" id=\"courier\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/snow.webp\" width=\"1254\" height=\"1254\" alt=\"\" hidden>\n  <canvas id=\"sky\" aria-hidden=\"true\"></canvas>\n  <header class=\"mast\">\n    <a class=\"brand\" href=\"#home\" aria-label=\"Дом Гарри, в начало\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/mark.webp\" alt=\"\" width=\"62\" height=\"62\"><span>Дом&nbsp;Гарри</span></a>\n    <nav aria-label=\"Главное меню\">\n<a href=\"#programs\">Программы</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#halls\">Залы</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#occasions\">Праздники</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#places\">Площадки</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#reviews\">Отзывы</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#where\">Контакты</a>\n    </nav>\n    <div class=\"tools\">\n<a class=\"outline\" href=\"#visit\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-ticket\"/></svg><span>Выбрать билет</span></a>\n      <button class=\"hamburger\" data-open=\"menu\" aria-label=\"Открыть меню\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-menu\"/></svg></button>\n    </div>\n  </header>\n  <div class=\"cover\">\n<h1><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/sign.svg\" width=\"1395\" height=\"675\" alt=\"Дом Гарри Поттера\" fetchpriority=\"high\"><canvas class=\"glint\" aria-hidden=\"true\"></canvas></h1><svg class=\"filigree\" viewBox=\"0 0 480 32\" width=\"480\" height=\"32\" fill=\"none\" aria-hidden=\"true\">\n<defs><linearGradient id=\"vellum\"><stop stop-color=\"#f0c482\" stop-opacity=\"0\"/><stop offset=\".34\" stop-color=\"#ecc88a\"/><stop offset=\".5\" stop-color=\"#fff3c6\"/><stop offset=\".66\" stop-color=\"#ecc88a\"/><stop offset=\"1\" stop-color=\"#f0c482\" stop-opacity=\"0\"/></linearGradient></defs>\n<path stroke=\"url(#vellum)\" d=\"M1 16H178C215 16 214 4 200 8C186 12 211 27 228 16M479 16H302C265 16 266 4 280 8C294 12 269 27 252 16M231 16L240 3 249 16 240 29Z\"/>\n<path fill=\"#f3cf86\" d=\"M240 7Q240 16 247 16Q240 16 240 25Q240 16 233 16Q240 16 240 7M184 12L186 16 184 20 182 16ZM296 12L298 16 296 20 294 16Z\"/></svg>\n<p>Экскурсии, квесты и&nbsp;дни рождения<br>в&nbsp;четырёх гостиных факультетов</p>\n<div class=\"live-actions\"><a class=\"gold from\" href=\"#visit\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-ticket\"/></svg>Билеты от 890 ₽</a>\n<a href=\"#occasions\" class=\"discover\" data-goto-feast>День рождения <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div><div class=\"cover-note\">Без гида · 30 минут &nbsp; <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> &nbsp; С гидом · от 1 390 ₽</div>\n  </div>\n  <button id=\"letter\" aria-label=\"Открыть письмо из Дома Гарри\" data-open=\"letter\">\n    <span class=\"envelope\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/invitation.webp\" decoding=\"async\" alt=\"\" width=\"450\" height=\"250\"><i></i></span>\n<span class=\"script\">Открыть письмо</span>\n  </button>\n  <div class=\"bar\">\n    <button class=\"address\" data-open=\"where\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg><span>Москва<span class=\"street\">, Верхняя Масловка, 21</span><span class=\"metro\"> · м. Динамо</span><small class=\"hours\">Будни 12:00–22:00<span> · </span><b>Выходные 10:00–21:00</b></small></span></button>\n<a class=\"peek\" href=\"#programs\">Все программы <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n    <div class=\"switches\">\n      <button id=\"replay\" type=\"button\" aria-label=\"Повторить полёт совы\" title=\"Повторить полёт совы\" hidden><svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><path d=\"M3.3 10a9 9 0 1 1 1.8 7.7M3.3 4v6h6\"/><path d=\"m9.5 13 3.4-3.5 3.4 3.5-3.4 3.5z\" fill=\"currentColor\" stroke-width=\".5\"/></svg><span>Полёт совы</span></button>\n      <button id=\"sound\" aria-label=\"Включить музыку\" aria-pressed=\"false\"><span class=\"wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class=\"word\">Включить музыку</span></button>\n      <button id=\"motion\" aria-label=\"Остановить анимацию\" aria-pressed=\"false\" title=\"Остановить анимацию\"><span></span><small>Эффекты</small></button>\n    </div>\n  </div>\n</section>\n<section class=\"programs\" id=\"programs\" aria-labelledby=\"heading\" tabindex=\"-1\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><b></b></div>\n  <h2 id=\"heading\" class=\"dg-sign\"><span class=\"dg-literal\">Выберите приключение</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"4.525em\" height=\"1em\" viewBox=\"0 0 4525 1000\" fill=\"currentColor\"><path d=\"M677 490C662 439 615 399 573 381C552 372 528 365 503 360C452 349 439 349 428 349C479 342 532 326 586 294C640 263 678 206 678 137C678 118 675 97 669 75C657 28 629 -6 586 -29C542 -52 492 -63 436 -63C413 -63 384 -63 347 -64C310 -65 283 -65 266 -65C239 -65 218 -65 203 -64L83 -57L88 -45H149V741H55L57 756L203 764C208 764 226 765 233 765C246 765 262 765 282 764C302 763 314 763 317 763H322C338 763 381 764 401 764C488 764 551 751 590 724C654 680 686 622 686 551C686 530 683 510 677 490ZM242 -47C301 -48 346 -49 377 -49H403C478 -48 533 -16 558 27C582 71 591 107 591 140C590 205 555 269 500 308C464 333 414 345 349 345C332 345 287 343 268 343C263 343 245 344 240 344C240 323 241 280 242 214C243 149 244 98 244 62C244 37 243 1 242 -47ZM579 637C534 722 454 747 353 747C338 747 317 746 290 745C263 744 245 743 235 743V372H238C243 372 257 371 262 371C303 368 336 367 361 367C439 367 496 380 532 406C575 437 598 493 598 552C598 584 592 612 579 637ZM1335 665C1318 717 1301 743 1286 743C1272 743 1264 723 1262 683C1260 645 1259 606 1259 567C1259 496 1262 429 1269 365H1317V356L1249 349L1172 355L1173 360L1200 362C1192 401 1188 487 1188 621C1188 655 1189 679 1190 694C1195 719 1205 739 1218 753C1230 766 1246 773 1265 773C1266 773 1274 772 1275 772C1292 769 1307 757 1320 734C1333 712 1341 690 1345 669L1335 665ZM1043 458C1038 457 1031 457 1022 457C979 457 943 472 912 503C912 498 913 487 913 484V470C913 463 914 444 914 436C914 366 897 328 863 323C860 322 857 322 852 322C807 322 761 365 742 416L753 418C772 380 791 359 812 354H815L817 353C836 353 846 391 846 468C846 484 846 505 845 531C844 557 843 573 843 580V591C843 670 865 779 959 790C964 791 971 791 980 791C1052 791 1105 742 1133 671C1143 646 1148 621 1148 596C1148 525 1108 467 1043 458ZM989 773C984 775 979 776 974 776C951 776 934 756 924 716C914 676 909 629 909 576C909 559 910 539 911 518C934 497 964 486 999 486C1034 486 1059 504 1069 531C1079 559 1081 578 1081 598C1081 633 1073 667 1058 702C1043 737 1020 761 989 773ZM2149 -61C2146 -60 2144 -60 2143 -60C2136 -3 2119 29 2067 52C2052 58 2035 62 2017 64C1980 69 1927 69 1902 72C1823 83 1766 96 1732 112C1726 115 1714 122 1697 133C1679 144 1665 152 1654 156C1623 166 1595 178 1572 193C1521 224 1482 270 1457 332C1432 394 1419 459 1419 526V534C1420 602 1432 662 1458 723C1484 784 1535 823 1606 823C1658 822 1707 805 1753 772C1844 704 1897 603 1914 502C1917 488 1918 471 1918 450C1918 411 1913 372 1902 334C1891 297 1874 264 1849 235C1824 207 1794 193 1759 193C1706 193 1643 230 1568 303C1581 281 1596 258 1614 235C1667 168 1723 133 1782 130H1791C1808 130 1835 133 1870 138C1905 143 1931 146 1949 146C1979 146 2002 145 2019 144C2052 141 2105 122 2129 83C2144 58 2152 28 2152 -8C2152 -25 2151 -43 2149 -61ZM1684 237C1712 222 1736 214 1757 214C1782 214 1802 224 1818 245C1849 287 1856 342 1856 409C1856 416 1855 431 1855 436C1846 569 1795 675 1704 752C1659 789 1622 807 1593 807C1584 807 1574 805 1563 800C1507 772 1479 712 1479 620V610C1482 535 1499 460 1528 385C1575 318 1627 269 1684 237ZM2397 671C2345 728 2296 756 2250 756C2241 756 2233 755 2228 754C2185 745 2152 719 2128 676C2104 633 2092 583 2092 525V518C2093 515 2093 510 2093 504L2361 489C2364 476 2366 459 2366 440C2366 393 2353 353 2326 320C2299 287 2264 271 2220 271C2149 271 2022 334 2019 515V524C2019 595 2036 655 2071 703C2106 751 2156 775 2222 775C2261 775 2294 768 2319 752C2344 737 2373 713 2405 679L2397 671ZM2233 284C2284 284 2309 321 2309 394C2309 421 2306 447 2301 472L2094 488C2099 429 2115 381 2142 342C2168 303 2198 284 2233 284ZM2841 295C2825 288 2808 285 2791 285C2727 285 2666 334 2631 402V393C2627 337 2606 293 2559 293C2516 293 2473 343 2460 402L2469 406C2472 388 2481 370 2495 353C2508 336 2521 327 2532 327C2551 327 2560 349 2560 392C2560 465 2555 591 2546 771C2536 950 2528 1065 2521 1118H2473L2472 1126L2561 1139L2664 1144L2665 1136L2597 1123C2607 1034 2616 884 2624 672C2670 735 2723 767 2783 767C2790 767 2796 767 2800 766C2849 761 2885 737 2908 694C2931 652 2945 602 2948 544C2948 539 2949 524 2949 517C2949 398 2913 324 2841 295ZM2872 585C2867 620 2860 650 2845 686C2829 722 2803 745 2770 745C2717 745 2662 703 2626 647C2630 530 2632 457 2632 430C2669 353 2712 314 2760 314C2767 314 2777 316 2788 319C2819 330 2841 356 2855 397C2869 438 2876 482 2876 529C2876 545 2875 564 2872 585ZM3406 671C3411 710 3438 757 3473 769C3480 772 3488 773 3496 773C3531 773 3560 744 3585 685L3577 681C3558 722 3539 743 3518 743C3513 743 3508 742 3503 739C3486 728 3477 696 3475 645C3473 595 3472 543 3472 488C3472 451 3473 398 3474 330L3560 337V329L3434 308L3344 313L3349 319L3402 324C3404 339 3405 361 3405 390C3405 407 3404 432 3403 464C3401 496 3400 518 3400 531C3377 584 3347 633 3312 679C3276 726 3244 749 3217 749H3214C3188 747 3173 723 3170 678C3169 671 3169 659 3169 644C3169 622 3171 588 3174 543C3177 498 3178 464 3178 442C3178 411 3176 382 3171 356C3166 324 3136 290 3100 290C3093 290 3087 291 3083 292C3034 304 3016 340 3003 403L3011 411C3014 400 3017 388 3021 375C3029 350 3050 315 3071 315C3073 315 3076 316 3080 317C3091 320 3096 347 3096 398C3096 425 3094 465 3091 517C3087 570 3085 600 3085 609C3085 671 3096 717 3118 747C3135 771 3157 783 3186 783C3227 783 3274 756 3301 723C3342 672 3375 619 3399 564V581C3399 613 3401 643 3406 671ZM4040 305V298L4035 295C4022 308 3993 315 3948 315C3932 315 3875 313 3861 313H3849C3824 314 3805 315 3793 315C3725 315 3685 307 3672 292L3664 294C3663 297 3661 309 3660 328L3654 403L3662 407L3675 364C3679 355 3682 336 3687 332C3691 329 3710 325 3753 325C3761 325 3785 326 3798 326L3817 327C3812 465 3810 598 3810 726V749L3777 751V755L3856 761L3914 755V751L3885 749V700C3885 543 3887 420 3891 330H3939C3971 330 3992 331 4003 334C4014 337 4023 346 4031 361L4050 415C4052 415 4054 415 4055 414L4040 314ZM4496 671C4444 728 4395 756 4349 756C4340 756 4332 755 4327 754C4284 745 4251 719 4227 676C4203 633 4191 583 4191 525V518C4192 515 4192 510 4192 504L4460 489C4463 476 4465 459 4465 440C4465 393 4452 353 4425 320C4398 287 4363 271 4319 271C4248 271 4121 334 4118 515V524C4118 595 4135 655 4170 703C4205 751 4255 775 4321 775C4360 775 4393 768 4418 752C4443 737 4472 713 4504 679L4496 671ZM4332 284C4383 284 4408 321 4408 394C4408 421 4405 447 4400 472L4193 488C4198 429 4214 381 4241 342C4267 303 4297 284 4332 284Z\"/></svg> <svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"6.108em\" height=\"1em\" viewBox=\"0 0 6108 1000\" fill=\"currentColor\"><path d=\"M72 331C75 364 79 432 84 537C89 642 92 712 92 748H49V757L100 763L209 758V753L156 748C154 686 153 546 153 329L397 338V441C397 619 399 728 402 767H358V771L428 778C431 779 460 781 515 783L516 773L469 771C465 748 463 705 463 642C463 609 464 558 465 491C466 424 467 379 467 356V335C485 334 498 334 505 334L506 324L433 313L99 314H94C84 314 66 315 41 318L42 328ZM961 295C945 288 928 285 911 285C847 285 786 334 751 402V393C747 337 726 293 679 293C636 293 593 343 580 402L589 406C592 388 601 370 615 353C628 336 641 327 652 327C671 327 680 349 680 392C680 465 675 591 666 771C656 950 648 1065 641 1118H593L592 1126L681 1139L784 1144L785 1136L717 1123C727 1034 736 884 744 672C790 735 843 767 903 767C910 767 916 767 920 766C969 761 1005 737 1028 694C1051 652 1065 602 1068 544C1068 539 1069 524 1069 517C1069 398 1033 324 961 295ZM992 585C987 620 980 650 965 686C949 722 923 745 890 745C837 745 782 703 746 647C750 530 752 457 752 430C789 353 832 314 880 314C887 314 897 316 908 319C939 330 961 356 975 397C989 438 996 482 996 529C996 545 995 564 992 585ZM1526 671C1531 710 1558 757 1593 769C1600 772 1608 773 1616 773C1651 773 1680 744 1705 685L1697 681C1678 722 1659 743 1638 743C1633 743 1628 742 1623 739C1606 728 1597 696 1595 645C1593 595 1592 543 1592 488C1592 451 1593 398 1594 330L1680 337V329L1554 308L1464 313L1469 319L1522 324C1524 339 1525 361 1525 390C1525 407 1524 432 1523 464C1521 496 1520 518 1520 531C1497 584 1467 633 1432 679C1396 726 1364 749 1337 749H1334C1308 747 1293 723 1290 678C1289 671 1289 659 1289 644C1289 622 1291 588 1294 543C1297 498 1298 464 1298 442C1298 411 1296 382 1291 356C1286 324 1256 290 1220 290C1213 290 1207 291 1203 292C1154 304 1136 340 1123 403L1131 411C1134 400 1137 388 1141 375C1149 350 1170 315 1191 315C1193 315 1196 316 1200 317C1211 320 1216 347 1216 398C1216 425 1214 465 1211 517C1207 570 1205 600 1205 609C1205 671 1216 717 1238 747C1255 771 1277 783 1306 783C1347 783 1394 756 1421 723C1462 672 1495 619 1519 564V581C1519 613 1521 643 1526 671ZM2169 724C2158 706 2151 675 2146 630C2141 586 2135 556 2127 539C2112 507 2076 490 2033 490C2010 490 1988 495 1969 505C2080 420 2166 362 2227 329H2267L2266 323L2181 312C2174 312 2150 314 2133 315L2120 316V325L2145 327C2099 388 2024 453 1920 522C1920 521 1919 507 1917 480C1915 454 1914 431 1914 411C1914 374 1917 342 1924 315L1988 312V307L1873 296C1861 296 1834 298 1791 301V310L1844 315V379C1844 574 1846 703 1849 764C1836 765 1817 766 1790 768V777L1863 785L1959 781V775L1923 771V745C1923 672 1922 604 1920 542C1923 540 1928 536 1935 531C1993 493 2047 516 2064 579C2065 583 2069 608 2075 653C2080 699 2089 730 2100 745C2121 772 2146 786 2175 786C2219 786 2258 752 2267 704L2256 699C2249 730 2229 753 2208 753C2193 753 2180 743 2169 724ZM2700 733C2700 720 2693 586 2679 331L2710 328V324L2641 319L2572 324V328L2628 332L2582 449C2551 527 2529 580 2516 609C2496 653 2471 693 2442 729C2429 746 2403 761 2380 761C2365 761 2353 755 2346 743C2345 740 2343 736 2342 729C2343 730 2345 730 2348 730C2359 730 2370 722 2370 710C2370 706 2369 702 2367 698C2364 693 2359 690 2352 690C2345 690 2340 692 2335 696C2328 701 2324 708 2324 719C2324 739 2332 754 2348 764C2359 771 2371 774 2382 774C2408 774 2440 752 2477 708L2482 702C2519 657 2553 587 2570 540C2578 517 2588 485 2601 444C2614 403 2624 373 2631 354V736C2618 737 2607 739 2596 740L2597 750H2666L2700 752L2763 745V739ZM3252 314C3203 314 3161 336 3126 379C3090 422 3067 471 3058 525L3049 523C3031 520 3014 518 2999 518C2975 518 2956 523 2943 534C2944 503 2945 451 2947 379C2945 334 2930 309 2902 304C2899 303 2894 303 2888 303C2839 303 2811 358 2807 414L2818 418C2822 381 2832 355 2847 340C2854 333 2859 330 2864 330C2874 330 2880 349 2883 388C2883 447 2884 574 2887 769H2839V776L2890 783H2983V777L2940 773V755C2940 690 2941 622 2943 551C2959 540 2982 535 3011 535C3015 535 3025 536 3028 536C3029 536 3038 537 3056 539C3055 548 3054 562 3054 580C3054 641 3069 692 3100 734C3131 777 3178 798 3243 798C3303 798 3357 760 3389 711C3420 662 3438 612 3443 573C3444 558 3445 547 3445 540C3445 436 3391 314 3252 314ZM3362 602C3347 726 3295 783 3236 783C3208 783 3182 767 3159 735C3136 703 3124 658 3124 601C3124 584 3125 567 3127 549C3142 416 3179 342 3236 328C3241 327 3246 326 3249 326C3278 326 3305 345 3330 382C3354 419 3366 471 3366 537C3366 560 3365 581 3362 602ZM3573 348C3574 355 3574 369 3575 388C3575 427 3577 443 3581 481C3585 519 3595 541 3608 568C3621 595 3644 612 3672 620C3687 624 3701 626 3714 626C3739 626 3764 620 3789 607C3839 583 3847 570 3856 559L3865 759C3849 760 3827 761 3799 764V773L3882 780L3981 775V770L3928 765C3925 693 3924 617 3924 536C3924 511 3924 477 3925 433V339L3967 337L3966 331L3925 326H3920C3900 323 3887 321 3881 319C3874 319 3847 322 3827 323L3813 324L3814 334L3844 337C3849 408 3853 476 3855 539C3819 582 3780 603 3737 603C3731 603 3726 603 3723 602C3691 598 3669 571 3661 526C3657 504 3654 484 3653 465C3651 446 3650 423 3650 396C3650 369 3650 352 3649 343C3656 342 3663 340 3668 339L3667 330H3596L3504 339V345ZM4444 671C4392 728 4343 756 4297 756C4288 756 4280 755 4275 754C4232 745 4199 719 4175 676C4151 633 4139 583 4139 525V518C4140 515 4140 510 4140 504L4408 489C4411 476 4413 459 4413 440C4413 393 4400 353 4373 320C4346 287 4311 271 4267 271C4196 271 4069 334 4066 515V524C4066 595 4083 655 4118 703C4153 751 4203 775 4269 775C4308 775 4341 768 4366 752C4391 737 4420 713 4452 679L4444 671ZM4280 284C4331 284 4356 321 4356 394C4356 421 4353 447 4348 472L4141 488C4146 429 4162 381 4189 342C4215 303 4245 284 4280 284ZM4944 754C4941 730 4937 660 4932 545C4926 430 4923 354 4923 316H4967L4966 307L4916 300L4806 305L4807 311L4860 316C4862 378 4863 438 4863 497L4618 489V434C4618 382 4616 336 4613 297H4657V292L4588 274C4580 274 4546 277 4519 280L4500 281V291L4546 293C4550 316 4552 361 4552 429C4552 461 4552 509 4551 574C4550 639 4549 684 4549 709V751C4531 751 4518 751 4510 752V761L4583 773H4662V769L4625 760C4620 711 4617 657 4617 598C4617 582 4618 542 4618 526V507L4863 515V640C4862 693 4862 730 4862 752L4821 754V760L4862 765H4867C4899 769 4916 771 4917 772C4924 772 4946 769 4962 768L4974 767V757ZM5453 671C5458 710 5485 757 5520 769C5527 772 5535 773 5543 773C5578 773 5607 744 5632 685L5624 681C5605 722 5586 743 5565 743C5560 743 5555 742 5550 739C5533 728 5524 696 5522 645C5520 595 5519 543 5519 488C5519 451 5520 398 5521 330L5607 337V329L5481 308L5391 313L5396 319L5449 324C5451 339 5452 361 5452 390C5452 407 5451 432 5450 464C5448 496 5447 518 5447 531C5424 584 5394 633 5359 679C5323 726 5291 749 5264 749H5261C5235 747 5220 723 5217 678C5216 671 5216 659 5216 644C5216 622 5218 588 5221 543C5224 498 5225 464 5225 442C5225 411 5223 382 5218 356C5213 324 5183 290 5147 290C5140 290 5134 291 5130 292C5081 304 5063 340 5050 403L5058 411C5061 400 5064 388 5068 375C5076 350 5097 315 5118 315C5120 315 5123 316 5127 317C5138 320 5143 347 5143 398C5143 425 5141 465 5138 517C5134 570 5132 600 5132 609C5132 671 5143 717 5165 747C5182 771 5204 783 5233 783C5274 783 5321 756 5348 723C5389 672 5422 619 5446 564V581C5446 613 5448 643 5453 671ZM6079 671C6027 728 5978 756 5932 756C5923 756 5915 755 5910 754C5867 745 5834 719 5810 676C5786 633 5774 583 5774 525V518C5775 515 5775 510 5775 504L6043 489C6046 476 6048 459 6048 440C6048 393 6035 353 6008 320C5981 287 5946 271 5902 271C5831 271 5704 334 5701 515V524C5701 595 5718 655 5753 703C5788 751 5838 775 5904 775C5943 775 5976 768 6001 752C6026 737 6055 713 6087 679L6079 671ZM5915 284C5966 284 5991 321 5991 394C5991 421 5988 447 5983 472L5776 488C5781 429 5797 381 5824 342C5850 303 5880 284 5915 284Z\"/></svg></h2>\n<div class=\"playbill\">\n<div class=\"arc-frame\" aria-hidden=\"true\"><i></i><svg class=\"tracery\" viewBox=\"0 0 1000 1000\" preserveAspectRatio=\"none\"><path pathLength=\"1\" d=\"M0 998V440A500 440 0 0 1 500 0\"/><path pathLength=\"1\" d=\"M1000 998V440A500 440 0 0 0 500 0\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg></div>\n<div class=\"play-list\"><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"true\" aria-controls=\"detail-0\" id=\"choice-0\"><span>Экскурсия с гидом</span><small>от 1 390&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-0\" aria-labelledby=\"choice-0\" role=\"region\" >\n <div class=\"arch-photo frame-0\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/wand.webp\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/wand.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Юный гость с палочкой в гостиной Когтеврана\"><i></i></div>\n <div class=\"offer-copy\"><small>1 час · Цена за гостя</small><p>За полчаса гид покажет тайники четырёх гостиных. Ещё полчаса останется на фото в мантиях и чай с печеньем.</p>\n <a href=\"#visit\" data-format=\"0\" class=\"gold-link\">Рассчитать стоимость <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-1\" id=\"choice-1\"><span>Самостоятельный визит</span><small>от 890&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-1\" aria-labelledby=\"choice-1\" role=\"region\" hidden>\n <div class=\"arch-photo frame-1\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/bluehall.webp\"  loading=\"lazy\" decoding=\"async\" alt=\"Интерьер гостиной Когтеврана\"><i></i></div>\n <div class=\"offer-copy\"><small>30 минут · Цена за гостя</small><p>Примерьте мантию, разглядите реквизит и сыграйте в настольную игру. Чай, печенье и волшебные палочки уже ждут вас.</p>\n <a href=\"#visit\" data-format=\"1\" class=\"gold-link\">Выбрать билеты <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-2\" id=\"choice-2\"><span>Мастер-класс</span><small>от 1 890&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-2\" aria-labelledby=\"choice-2\" role=\"region\" hidden>\n <div class=\"arch-photo frame-2\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/por.webp\"  loading=\"lazy\" decoding=\"async\" alt=\"Участница с ведущим на уроке зельеварения\"><i></i></div>\n <div class=\"offer-copy\"><small>45 минут · Цена за гостя</small><p>Сварите зелье, сделайте свою палочку или разгадайте значение рун. Занятие можно совместить с экскурсией.</p>\n <a href=\"#visit\" data-format=\"2\" class=\"gold-link\">Рассчитать стоимость <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-3\" id=\"choice-3\"><span>Квест</span><small>от 7 900&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-3\" aria-labelledby=\"choice-3\" role=\"region\" hidden>\n <div class=\"arch-photo frame-3\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/game.webp\"  loading=\"lazy\" decoding=\"async\" alt=\"Команда ищет подсказки за игровым столом\"><i></i></div>\n <div class=\"offer-copy\"><small>До 60 минут · 6+ · 2–12 игроков · Цена за команду</small><p>Вместе с ведущим отыщите подсказки во всех четырёх гостиных. Цена от 7 900 ₽ действует в будни в 12:20. Другие сеансы и доплаты за игроков смотрите в расписании.</p>\n <a href=\"https://xn--80afcsrlra.xn--p1ai/kvest\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"gold-link\">Сюжеты и расписание <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-4\" id=\"choice-4\"><span>День рождения</span><small>от 24 900&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-4\" aria-labelledby=\"choice-4\" role=\"region\" hidden>\n <div class=\"arch-photo frame-4\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/cake.webp\"  loading=\"lazy\" decoding=\"async\" alt=\"Праздничный торт со свечами\"><i></i></div>\n <div class=\"offer-copy\"><small>От 2 часов · Цена за праздник</small><p>Соберите друзей за праздничным столом. В стоимость входят банкетная зона, мантии и палочки. Угощение можно принести с собой.</p>\n <a href=\"#occasions\" data-goto-feast class=\"gold-link\">Посмотреть праздник <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div></div></div>\n</section>\n<div class=\"flight\" aria-hidden=\"true\">\n  <svg class=\"route\" width=\"100%\" height=\"100%\" fill=\"none\"><path class=\"dotted\" stroke-width=\"1.5\" stroke-dasharray=\"4 9\" stroke-linecap=\"round\"/><path class=\"trace\" stroke-width=\"2\" stroke-linecap=\"round\" pathLength=\"1\"/></svg>\n  <div class=\"flying\"><svg viewBox=\"-80 -50 160 110\" width=\"160\" height=\"110\" fill=\"none\">\n    <defs>\n      <linearGradient id=\"metal\" x2=\".28\" y2=\"1\"><stop stop-color=\"#ab5f1a\"/><stop offset=\".24\" stop-color=\"#ffe39b\"/><stop offset=\".38\" stop-color=\"#fff5c3\"/><stop offset=\".66\" stop-color=\"#b36720\"/><stop offset=\".82\" stop-color=\"#ffe180\"/><stop offset=\"1\" stop-color=\"#9f5319\"/></linearGradient>\n      <g id=\"plume\" stroke=\"#ba8035\" stroke-width=\".85\" stroke-linejoin=\"round\">\n        <path d=\"M5-5Q28-8 39-21Q51-28 76-43Q71-29 56-23L71-28Q66-19 51-14L62-16Q53-6 44-6L53-7Q43 1 32-1L39 2Q24 10 5 1Z\" fill=\"url(#metal)\"/>\n        <path d=\"M6-3Q37-3 72-40M19-4Q29 4 41-1M29-9L48-10M38-14L56-19M48-20L62-26M25-7L37-19M36-11L46-23\" stroke=\"#814314\"/>\n        <path d=\"M8-7Q18-14 30-13Q27-9 22-8Q18 0 10 2Z\" fill=\"url(#metal)\"/>\n      </g>\n    </defs>\n    <g class=\"flutter\"><use href=\"#plume\"/><use href=\"#plume\" transform=\"scale(-1 1)\"/></g>\n    <g transform=\"rotate(-27)\" stroke=\"url(#metal)\" stroke-width=\"5\" stroke-linejoin=\"round\">\n      <path d=\"M0 10V46M0 34H13V43H9M-6 17H6M-5 25H5\"/><path d=\"M0-15C-10-28-19-10-12-6C-22 4-6 14 0 7C6 14 22 4 12-6C19-10 10-28 0-15Z\" fill=\"#391319\"/>\n      <path d=\"m0-14 8 10-8 10-8-10Z\" fill=\"#a32413\" stroke-width=\"2\"/><path d=\"m-4-4 4-6\" stroke=\"#fff9cd\" stroke-width=\"1.5\"/>\n    </g>\n    <path d=\"M-25 16q0 12 10 12-10 0-10 12 0-12-10-12 10 0 10-12M32-27q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8\" fill=\"#fff9cc\"/>\n  </svg></div>\n</div>\n<section class=\"halls chapter\" id=\"halls\" aria-labelledby=\"halls-title\" tabindex=\"-1\">\n  <h2 id=\"halls-title\" class=\"dg-sign\"><span class=\"dg-literal\">Четыре зала факультетов</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"5.492em\" height=\"1em\" viewBox=\"0 0 5492 1000\" fill=\"currentColor\"><path d=\"M21 23C26 -22 56 -61 84 -61C102 -61 114 -47 121 -19C124 -4 126 10 126 24L119 112L117 133C112 190 109 228 109 249C109 335 127 391 164 416C199 439 233 451 268 451C298 451 328 442 357 424C415 389 439 355 446 339C445 443 444 517 444 562C444 645 445 712 448 763C436 765 404 768 351 771L352 780H471L566 770L565 765L524 763C523 719 522 654 522 567C522 292 527 91 538 -34L579 -40L578 -45L485 -42H480C477 -43 449 -43 396 -43L397 -34L455 -30C454 -28 454 -25 454 -22C451 99 448 204 447 294C443 305 432 323 409 354C385 385 344 413 300 421C292 422 286 423 282 423C238 423 207 388 199 335C196 314 195 288 195 257C195 222 199 155 206 54V44C206 11 197 -20 178 -47C159 -74 137 -88 110 -88C92 -88 73 -81 54 -66C31 -50 14 -10 10 21L21 23ZM1043 671C991 728 942 756 896 756C887 756 879 755 874 754C831 745 798 719 774 676C750 633 738 583 738 525V518C739 515 739 510 739 504L1007 489C1010 476 1012 459 1012 440C1012 393 999 353 972 320C945 287 910 271 866 271C795 271 668 334 665 515V524C665 595 682 655 717 703C752 751 802 775 868 775C907 775 940 768 965 752C990 737 1019 713 1051 679L1043 671ZM879 284C930 284 955 321 955 394C955 421 952 447 947 472L740 488C745 429 761 381 788 342C814 303 844 284 879 284ZM1496 305V298L1491 295C1478 308 1449 315 1404 315C1388 315 1331 313 1317 313H1305C1280 314 1261 315 1249 315C1181 315 1141 307 1128 292L1120 294C1119 297 1117 309 1116 328L1110 403L1118 407L1131 364C1135 355 1138 336 1143 332C1147 329 1166 325 1209 325C1217 325 1241 326 1254 326L1273 327C1268 465 1266 598 1266 726V749L1233 751V755L1312 761L1370 755V751L1341 749V700C1341 543 1343 420 1347 330H1395C1427 330 1448 331 1459 334C1470 337 1479 346 1487 361L1506 415C1508 415 1510 415 1511 414L1496 314ZM2135 665C2118 717 2101 743 2086 743C2072 743 2064 723 2062 683C2060 645 2059 606 2059 567C2059 496 2062 429 2069 365H2117V356L2049 349L1972 355L1973 360L2000 362C1992 401 1988 487 1988 621C1988 655 1989 679 1990 694C1995 719 2005 739 2018 753C2030 766 2046 773 2065 773C2066 773 2074 772 2075 772C2092 769 2107 757 2120 734C2133 712 2141 690 2145 669L2135 665ZM1843 458C1838 457 1831 457 1822 457C1779 457 1743 472 1712 503C1712 498 1713 487 1713 484V470C1713 463 1714 444 1714 436C1714 366 1697 328 1663 323C1660 322 1657 322 1652 322C1607 322 1561 365 1542 416L1553 418C1572 380 1591 359 1612 354H1615L1617 353C1636 353 1646 391 1646 468C1646 484 1646 505 1645 531C1644 557 1643 573 1643 580V591C1643 670 1665 779 1759 790C1764 791 1771 791 1780 791C1852 791 1905 742 1933 671C1943 646 1948 621 1948 596C1948 525 1908 467 1843 458ZM1789 773C1784 775 1779 776 1774 776C1751 776 1734 756 1724 716C1714 676 1709 629 1709 576C1709 559 1710 539 1711 518C1734 497 1764 486 1799 486C1834 486 1859 504 1869 531C1879 559 1881 578 1881 598C1881 633 1873 667 1858 702C1843 737 1820 761 1789 773ZM2587 295C2571 288 2554 285 2537 285C2473 285 2412 334 2377 402V393C2373 337 2352 293 2305 293C2262 293 2219 343 2206 402L2215 406C2218 388 2227 370 2241 353C2254 336 2267 327 2278 327C2297 327 2306 349 2306 392C2306 465 2301 591 2292 771C2282 950 2274 1065 2267 1118H2219L2218 1126L2307 1139L2410 1144L2411 1136L2343 1123C2353 1034 2362 884 2370 672C2416 735 2469 767 2529 767C2536 767 2542 767 2546 766C2595 761 2631 737 2654 694C2677 652 2691 602 2694 544C2694 539 2695 524 2695 517C2695 398 2659 324 2587 295ZM2618 585C2613 620 2606 650 2591 686C2575 722 2549 745 2516 745C2463 745 2408 703 2372 647C2376 530 2378 457 2378 430C2415 353 2458 314 2506 314C2513 314 2523 316 2534 319C2565 330 2587 356 2601 397C2615 438 2622 482 2622 529C2622 545 2621 564 2618 585ZM3151 671C3099 728 3050 756 3004 756C2995 756 2987 755 2982 754C2939 745 2906 719 2882 676C2858 633 2846 583 2846 525V518C2847 515 2847 510 2847 504L3115 489C3118 476 3120 459 3120 440C3120 393 3107 353 3080 320C3053 287 3018 271 2974 271C2903 271 2776 334 2773 515V524C2773 595 2790 655 2825 703C2860 751 2910 775 2976 775C3015 775 3048 768 3073 752C3098 737 3127 713 3159 679L3151 671ZM2987 284C3038 284 3063 321 3063 394C3063 421 3060 447 3055 472L2848 488C2853 429 2869 381 2896 342C2922 303 2952 284 2987 284ZM3800 520C3788 517 3774 515 3758 515C3741 515 3724 517 3705 522C3725 518 3754 499 3763 487C3792 450 3807 413 3807 378C3807 329 3770 291 3718 283C3707 282 3700 281 3695 281C3648 281 3605 298 3564 333L3551 259L3546 260L3549 376C3549 381 3555 412 3567 468L3577 467L3572 394C3573 393 3575 388 3580 379C3589 360 3589 362 3598 347C3609 329 3619 317 3636 308C3651 299 3666 295 3679 295C3712 295 3737 320 3741 365C3742 368 3742 376 3742 388C3742 474 3700 529 3615 554L3618 568C3657 551 3693 543 3724 543C3762 543 3788 552 3802 571C3821 594 3830 626 3830 666C3830 714 3819 757 3798 795C3786 817 3767 838 3742 858C3716 878 3688 888 3658 888H3651C3574 884 3539 834 3539 789V785C3542 756 3561 726 3590 721C3593 720 3596 720 3601 720C3624 720 3639 729 3646 748C3634 748 3623 753 3614 764C3611 769 3610 774 3610 779V784C3613 795 3618 802 3627 804H3631C3643 804 3652 798 3659 787C3663 779 3665 771 3665 764C3665 741 3651 725 3624 714C3613 710 3603 708 3593 708C3552 708 3525 745 3525 792C3525 801 3526 811 3528 820C3541 876 3603 905 3664 905C3740 905 3799 880 3842 831C3881 787 3908 720 3908 665C3908 633 3898 603 3878 574C3857 546 3831 528 3800 520ZM4434 738C4419 748 4404 753 4390 753C4356 753 4339 712 4339 631V498C4339 351 4289 278 4188 278C4132 278 4083 307 4071 346C4070 350 4069 354 4069 358C4069 369 4071 376 4076 380C4081 385 4088 387 4098 387C4103 387 4108 386 4111 384C4119 378 4123 369 4123 357C4123 356 4122 351 4122 350C4121 337 4115 328 4104 323C4123 303 4146 293 4174 293H4182C4217 296 4240 312 4251 340C4262 368 4264 380 4267 408C4267 411 4268 413 4268 416C4272 452 4274 489 4274 528C4250 492 4200 469 4152 469C4113 469 4080 483 4051 511C4022 540 4008 575 4008 617V624C4009 679 4030 721 4051 741C4088 774 4131 780 4153 779C4217 779 4257 726 4277 657C4283 735 4313 774 4368 774C4395 774 4419 764 4440 745L4434 738ZM4157 762C4110 759 4076 708 4072 612V605C4072 528 4122 488 4174 488C4179 488 4186 489 4194 490C4223 496 4249 515 4274 548V596C4272 631 4260 668 4239 705C4218 743 4190 762 4157 762ZM4865 733C4865 720 4858 586 4844 331L4875 328V324L4806 319L4737 324V328L4793 332L4747 449C4716 527 4694 580 4681 609C4661 653 4636 693 4607 729C4594 746 4568 761 4545 761C4530 761 4518 755 4511 743C4510 740 4508 736 4507 729C4508 730 4510 730 4513 730C4524 730 4535 722 4535 710C4535 706 4534 702 4532 698C4529 693 4524 690 4517 690C4510 690 4505 692 4500 696C4493 701 4489 708 4489 719C4489 739 4497 754 4513 764C4524 771 4536 774 4547 774C4573 774 4605 752 4642 708L4647 702C4684 657 4718 587 4735 540C4743 517 4753 485 4766 444C4779 403 4789 373 4796 354V736C4783 737 4772 739 4761 740L4762 750H4831L4865 752L4928 745V739ZM5461 738C5446 748 5431 753 5417 753C5383 753 5366 712 5366 631V498C5366 351 5316 278 5215 278C5159 278 5110 307 5098 346C5097 350 5096 354 5096 358C5096 369 5098 376 5103 380C5108 385 5115 387 5125 387C5130 387 5135 386 5138 384C5146 378 5150 369 5150 357C5150 356 5149 351 5149 350C5148 337 5142 328 5131 323C5150 303 5173 293 5201 293H5209C5244 296 5267 312 5278 340C5289 368 5291 380 5294 408C5294 411 5295 413 5295 416C5299 452 5301 489 5301 528C5277 492 5227 469 5179 469C5140 469 5107 483 5078 511C5049 540 5035 575 5035 617V624C5036 679 5057 721 5078 741C5115 774 5158 780 5180 779C5244 779 5284 726 5304 657C5310 735 5340 774 5395 774C5422 774 5446 764 5467 745L5461 738ZM5184 762C5137 759 5103 708 5099 612V605C5099 528 5149 488 5201 488C5206 488 5213 489 5221 490C5250 496 5276 515 5301 548V596C5299 631 5287 668 5266 705C5245 743 5217 762 5184 762Z\"/></svg> <svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"5.47em\" height=\"1em\" viewBox=\"0 0 5470 1000\" fill=\"currentColor\"><path d=\"M622 436C611 404 593 377 566 354C539 332 512 321 483 321C442 321 409 335 383 364V268V265V262V259V256C383 253 384 247 384 246C384 244 383 232 381 210C393 208 407 205 424 202L422 193H358L273 203L274 208L315 210L324 355C310 339 289 331 260 331C257 331 251 332 250 332C199 337 154 357 114 392C73 428 48 474 39 529C36 548 34 570 34 593C34 661 56 718 85 747C113 776 141 791 164 794C169 795 177 795 187 795C232 795 275 776 314 738C302 981 293 1129 286 1180L231 1182L230 1186L336 1196C348 1196 373 1195 412 1192V1185L367 1181V1167C367 1116 370 980 377 760C397 777 424 785 457 785C521 785 584 751 611 680C629 631 638 584 638 539C638 501 633 467 622 436ZM315 717C289 751 258 768 223 768C156 768 104 698 104 581C104 574 105 562 106 545C114 452 167 369 247 348C254 346 261 345 267 345C293 345 313 355 326 376V386C326 444 322 554 315 717ZM560 619C540 718 489 764 434 764C412 764 393 757 377 742V530C381 503 383 454 383 382C403 358 426 346 453 346C520 346 557 420 563 568C563 572 564 581 564 585C564 598 563 609 560 619ZM1169 738C1154 748 1139 753 1125 753C1091 753 1074 712 1074 631V498C1074 351 1024 278 923 278C867 278 818 307 806 346C805 350 804 354 804 358C804 369 806 376 811 380C816 385 823 387 833 387C838 387 843 386 846 384C854 378 858 369 858 357C858 356 857 351 857 350C856 337 850 328 839 323C858 303 881 293 909 293H917C952 296 975 312 986 340C997 368 999 380 1002 408C1002 411 1003 413 1003 416C1007 452 1009 489 1009 528C985 492 935 469 887 469C848 469 815 483 786 511C757 540 743 575 743 617V624C744 679 765 721 786 741C823 774 866 780 888 779C952 779 992 726 1012 657C1018 735 1048 774 1103 774C1130 774 1154 764 1175 745L1169 738ZM892 762C845 759 811 708 807 612V605C807 528 857 488 909 488C914 488 921 489 929 490C958 496 984 515 1009 548V596C1007 631 995 668 974 705C953 743 925 762 892 762ZM1633 724C1622 706 1615 675 1610 630C1605 586 1599 556 1591 539C1576 507 1540 490 1497 490C1474 490 1452 495 1433 505C1544 420 1630 362 1691 329H1731L1730 323L1645 312C1638 312 1614 314 1597 315L1584 316V325L1609 327C1563 388 1488 453 1384 522C1384 521 1383 507 1381 480C1379 454 1378 431 1378 411C1378 374 1381 342 1388 315L1452 312V307L1337 296C1325 296 1298 298 1255 301V310L1308 315V379C1308 574 1310 703 1313 764C1300 765 1281 766 1254 768V777L1327 785L1423 781V775L1387 771V745C1387 672 1386 604 1384 542C1387 540 1392 536 1399 531C1457 493 1511 516 1528 579C1529 583 1533 608 1539 653C1544 699 1553 730 1564 745C1585 772 1610 786 1639 786C1683 786 1722 752 1731 704L1720 699C1713 730 1693 753 1672 753C1657 753 1644 743 1633 724ZM2212 296 2158 300V305C2174 306 2187 308 2197 312C2173 416 2139 529 2095 651L1905 283C1922 280 1938 279 1953 279V273L1862 264L1766 273V282C1780 282 1795 283 1811 284L2057 753C2025 832 1998 887 1977 920C1954 955 1926 987 1893 1016C1860 1045 1826 1061 1792 1065C1789 1065 1783 1066 1780 1066C1744 1066 1704 1050 1691 1021C1686 1010 1683 999 1683 988C1683 978 1685 970 1689 965C1696 956 1704 951 1715 951C1708 957 1704 964 1704 973C1704 975 1705 978 1706 982C1710 997 1729 1008 1745 1008H1750C1764 1006 1771 998 1771 985C1771 982 1771 980 1770 978C1769 971 1766 965 1761 960C1750 943 1735 935 1717 935C1692 935 1676 948 1670 973C1669 980 1668 985 1668 988C1668 1025 1703 1061 1740 1072C1752 1075 1766 1077 1781 1077C1910 1077 2028 919 2135 603C2141 586 2150 559 2163 522C2188 449 2212 378 2233 310C2241 308 2251 307 2264 307V301ZM2662 733C2662 720 2655 586 2641 331L2672 328V324L2603 319L2534 324V328L2590 332L2544 449C2513 527 2491 580 2478 609C2458 653 2433 693 2404 729C2391 746 2365 761 2342 761C2327 761 2315 755 2308 743C2307 740 2305 736 2304 729C2305 730 2307 730 2310 730C2321 730 2332 722 2332 710C2332 706 2331 702 2329 698C2326 693 2321 690 2314 690C2307 690 2302 692 2297 696C2290 701 2286 708 2286 719C2286 739 2294 754 2310 764C2321 771 2333 774 2344 774C2370 774 2402 752 2439 708L2444 702C2481 657 2515 587 2532 540C2540 517 2550 485 2563 444C2576 403 2586 373 2593 354V736C2580 737 2569 739 2558 740L2559 750H2628L2662 752L2725 745V739ZM2996 778C3037 778 3074 760 3107 724C3139 689 3155 646 3155 597C3155 570 3149 543 3138 516C3121 476 3088 456 3039 456C3009 456 2980 463 2953 478C2952 460 2951 404 2950 387C2946 343 2920 317 2884 317C2880 317 2874 318 2866 319C2823 328 2794 373 2789 418L2797 424C2800 408 2806 391 2816 373C2826 356 2837 347 2850 347C2854 347 2858 348 2862 350C2878 359 2886 385 2886 430C2886 445 2885 474 2885 479V573C2885 650 2903 710 2927 738C2951 766 2975 778 2996 778ZM3072 694C3051 738 3029 760 3005 760C2998 760 2991 758 2984 753C2962 739 2951 690 2951 607C2951 593 2951 574 2952 550C2953 527 2953 511 2953 504V492C2968 484 2984 480 3000 480C3023 480 3042 487 3055 500C3080 525 3093 559 3093 602C3093 632 3086 663 3072 694ZM3613 305V298L3608 295C3595 308 3566 315 3521 315C3505 315 3448 313 3434 313H3422C3397 314 3378 315 3366 315C3298 315 3258 307 3245 292L3237 294C3236 297 3234 309 3233 328L3227 403L3235 407L3248 364C3252 355 3255 336 3260 332C3264 329 3283 325 3326 325C3334 325 3358 326 3371 326L3390 327C3385 465 3383 598 3383 726V749L3350 751V755L3429 761L3487 755V751L3458 749V700C3458 543 3460 420 3464 330H3512C3544 330 3565 331 3576 334C3587 337 3596 346 3604 361L3623 415C3625 415 3627 415 3628 414L3613 314ZM4069 671C4017 728 3968 756 3922 756C3913 756 3905 755 3900 754C3857 745 3824 719 3800 676C3776 633 3764 583 3764 525V518C3765 515 3765 510 3765 504L4033 489C4036 476 4038 459 4038 440C4038 393 4025 353 3998 320C3971 287 3936 271 3892 271C3821 271 3694 334 3691 515V524C3691 595 3708 655 3743 703C3778 751 3828 775 3894 775C3933 775 3966 768 3991 752C4016 737 4045 713 4077 679L4069 671ZM3905 284C3956 284 3981 321 3981 394C3981 421 3978 447 3973 472L3766 488C3771 429 3787 381 3814 342C3840 303 3870 284 3905 284ZM4522 305V298L4517 295C4504 308 4475 315 4430 315C4414 315 4357 313 4343 313H4331C4306 314 4287 315 4275 315C4207 315 4167 307 4154 292L4146 294C4145 297 4143 309 4142 328L4136 403L4144 407L4157 364C4161 355 4164 336 4169 332C4173 329 4192 325 4235 325C4243 325 4267 326 4280 326L4299 327C4294 465 4292 598 4292 726V749L4259 751V755L4338 761L4396 755V751L4367 749V700C4367 543 4369 420 4373 330H4421C4453 330 4474 331 4485 334C4496 337 4505 346 4513 361L4532 415C4534 415 4536 415 4537 414L4522 314ZM4829 276C4781 276 4739 290 4704 319C4633 377 4607 458 4607 535C4607 574 4619 624 4644 673C4669 722 4719 760 4779 760C4937 760 4997 616 4997 500C4997 444 4982 393 4951 346C4920 299 4880 276 4829 276ZM4788 745C4729 745 4684 688 4684 564C4684 479 4700 411 4731 362C4762 313 4795 288 4830 288C4833 288 4838 289 4843 290C4898 304 4926 378 4926 511C4926 584 4911 641 4882 682C4853 724 4821 745 4788 745ZM5419 633C5417 609 5404 586 5381 563C5357 540 5325 529 5284 529H5276C5355 508 5394 471 5394 418C5394 415 5393 408 5393 405C5385 342 5331 311 5231 311H5213H5150C5149 311 5124 312 5077 314V319L5107 323C5107 328 5108 349 5110 387C5111 425 5113 470 5115 521C5117 572 5118 616 5118 652C5118 703 5116 736 5113 752L5059 754V759L5156 770C5161 770 5172 769 5176 769H5184C5196 769 5224 771 5236 771C5246 771 5258 770 5271 768C5315 761 5347 752 5366 739C5401 718 5419 684 5419 639V633ZM5309 352C5328 369 5337 391 5337 418C5337 439 5331 459 5319 478C5295 516 5266 526 5183 529H5175C5173 434 5171 366 5168 325C5169 325 5174 324 5175 324C5194 322 5210 321 5225 321C5258 321 5286 331 5309 352ZM5355 650C5355 697 5340 728 5310 744C5291 754 5268 759 5239 759C5217 759 5197 757 5180 752C5178 646 5177 576 5176 543C5193 540 5210 539 5228 539C5284 539 5324 557 5338 584C5352 611 5355 627 5355 646Z\"/></svg></h2>\n  <div class=\"house-tabs\" role=\"group\" aria-label=\"Выберите зал\">\n  <button data-hall=\"0\" aria-pressed=\"true\"><i></i>Гриффиндор</button>\n  <button data-hall=\"1\" aria-pressed=\"false\"><i></i>Слизерин</button>\n  <button data-hall=\"2\" aria-pressed=\"false\"><i></i>Когтевран</button>\n  <button data-hall=\"3\" aria-pressed=\"false\"><i></i>Пуффендуй</button>\n  </div>\n  <div class=\"theatre\" data-room=\"0\">\n    <div class=\"rooms\" aria-hidden=\"true\"><div class=\"room room0\"><i><img alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/red-medium.webp\" loading=\"lazy\" decoding=\"async\"><img class=\"with-guests\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/redroom.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room1\"><i><img alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/emerald.webp\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room2\"><i><img alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/bluehall.webp\" loading=\"lazy\" decoding=\"async\"><img class=\"with-guests\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room3\"><i><img alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/table.webp\" loading=\"lazy\" decoding=\"async\"></i></div></div>\n    <div class=\"lit\" aria-hidden=\"true\"></div>\n    <div class=\"embers\" aria-hidden=\"true\"></div>\n    <div class=\"scene-text\" aria-live=\"polite\">\n<h3>Гриффиндор</h3><p>Заходите в гостиную с красными стенами. У камина можно собраться всей компанией.</p>\n    </div>\n<button id=\"company\" type=\"button\" aria-pressed=\"false\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><span>Показать с гостями</span></button>    <div class=\"controls\"><button aria-label=\"Предыдущий зал\" id=\"prev\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></button><span id=\"counter\">01 / 04</span><button aria-label=\"Следующий зал\" id=\"next\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></button></div>\n  </div>\n  <div class=\"hall-links\"><button id=\"enlarge-room\" type=\"button\"><svg class=\"icon\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15\"/></svg>Смотреть зал целиком</button><a href=\"#visit\">Подобрать билет <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\">Ещё фото залов <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</section>\n<section id=\"reviews\" class=\"chapter guest-book\" aria-labelledby=\"reviews-title\" tabindex=\"-1\">\n <h2 id=\"reviews-title\">Гости о Доме Гарри</h2>\n <div class=\"quotes\"><figure><span aria-hidden=\"true\">“</span><blockquote>Декорации продуманы до мелочей, локации для фото отличные.</blockquote><figcaption>Марина Ч.<small>8 ноября · Яндекс Карты</small></figcaption></figure><figure><span aria-hidden=\"true\">“</span><blockquote>В зале Слизерина вообще мурашки по коже…</blockquote><figcaption>Юлия С.<small>1 сентября · Яндекс Карты</small></figcaption></figure><figure><span aria-hidden=\"true\">“</span><blockquote>Все можно потрогать, повертеть.</blockquote><figcaption>Ирина Ш.<small>25 июля · Яндекс Карты</small></figcaption></figure></div>\n <div class=\"review-actions\"><a class=\"gold-link\" href=\"https://yandex.ru/maps/org/dom_garri/217734579381/reviews/\" target=\"_blank\" rel=\"noopener noreferrer\">Все отзывы на Яндекс Картах <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n <button type=\"button\" class=\"more-reviews\" aria-controls=\"ya-holder\" aria-expanded=\"false\">Читать здесь</button></div>\n <div id=\"ya-holder\" hidden></div></section>\n<section id=\"visit\" class=\"visit chapter\" aria-labelledby=\"visit-title\" tabindex=\"-1\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><b></b></div>\n  <h2 id=\"visit-title\" class=\"dg-sign\"><span class=\"dg-literal\">Билеты и цены</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"6.961em\" height=\"1em\" viewBox=\"0 0 6961 1000\" fill=\"currentColor\"><path d=\"M430 333C422 332 406 332 383 332C318 332 260 334 209 339V-28C231 -30 259 -31 294 -31C415 -31 489 -19 516 6L534 146H543V-85H531L521 -62L172 -51L70 -43L68 -34L114 -28V758H79L74 770L172 777C188 778 213 779 248 779C269 779 300 779 343 778C385 777 416 776 437 776C490 776 539 762 584 732C629 703 658 665 671 616C677 594 680 573 680 553C680 405 519 338 430 333ZM378 762C336 762 285 761 225 760H211C212 707 213 665 213 636C213 600 212 549 211 484C210 419 209 377 209 358L235 356C287 351 327 348 356 348C420 348 469 360 503 384C556 421 592 485 593 549C593 585 584 626 560 675C535 724 480 761 405 762H378ZM1144 671C1149 710 1176 757 1211 769C1218 772 1226 773 1234 773C1269 773 1298 744 1323 685L1315 681C1296 722 1277 743 1256 743C1251 743 1246 742 1241 739C1224 728 1215 696 1213 645C1211 595 1210 543 1210 488C1210 451 1211 398 1212 330L1298 337V329L1172 308L1082 313L1087 319L1140 324C1142 339 1143 361 1143 390C1143 407 1142 432 1141 464C1139 496 1138 518 1138 531C1115 584 1085 633 1050 679C1014 726 982 749 955 749H952C926 747 911 723 908 678C907 671 907 659 907 644C907 622 909 588 912 543C915 498 916 464 916 442C916 411 914 382 909 356C904 324 874 290 838 290C831 290 825 291 821 292C772 304 754 340 741 403L749 411C752 400 755 388 759 375C767 350 788 315 809 315C811 315 814 316 818 317C829 320 834 347 834 398C834 425 832 465 829 517C825 570 823 600 823 609C823 671 834 717 856 747C873 771 895 783 924 783C965 783 1012 756 1039 723C1080 672 1113 619 1137 564V581C1137 613 1139 643 1144 671ZM1754 733C1754 720 1747 586 1733 331L1764 328V324L1695 319L1626 324V328L1682 332L1636 449C1605 527 1583 580 1570 609C1550 653 1525 693 1496 729C1483 746 1457 761 1434 761C1419 761 1407 755 1400 743C1399 740 1397 736 1396 729C1397 730 1399 730 1402 730C1413 730 1424 722 1424 710C1424 706 1423 702 1421 698C1418 693 1413 690 1406 690C1399 690 1394 692 1389 696C1382 701 1378 708 1378 719C1378 739 1386 754 1402 764C1413 771 1425 774 1436 774C1462 774 1494 752 1531 708L1536 702C1573 657 1607 587 1624 540C1632 517 1642 485 1655 444C1668 403 1678 373 1685 354V736C1672 737 1661 739 1650 740L1651 750H1720L1754 752L1817 745V739ZM2270 671C2218 728 2169 756 2123 756C2114 756 2106 755 2101 754C2058 745 2025 719 2001 676C1977 633 1965 583 1965 525V518C1966 515 1966 510 1966 504L2234 489C2237 476 2239 459 2239 440C2239 393 2226 353 2199 320C2172 287 2137 271 2093 271C2022 271 1895 334 1892 515V524C1892 595 1909 655 1944 703C1979 751 2029 775 2095 775C2134 775 2167 768 2192 752C2217 737 2246 713 2278 679L2270 671ZM2106 284C2157 284 2182 321 2182 394C2182 421 2179 447 2174 472L1967 488C1972 429 1988 381 2015 342C2041 303 2071 284 2106 284ZM2723 305V298L2718 295C2705 308 2676 315 2631 315C2615 315 2558 313 2544 313H2532C2507 314 2488 315 2476 315C2408 315 2368 307 2355 292L2347 294C2346 297 2344 309 2343 328L2337 403L2345 407L2358 364C2362 355 2365 336 2370 332C2374 329 2393 325 2436 325C2444 325 2468 326 2481 326L2500 327C2495 465 2493 598 2493 726V749L2460 751V755L2539 761L2597 755V751L2568 749V700C2568 543 2570 420 2574 330H2622C2654 330 2675 331 2686 334C2697 337 2706 346 2714 361L2733 415C2735 415 2737 415 2738 414L2723 314ZM3362 665C3345 717 3328 743 3313 743C3299 743 3291 723 3289 683C3287 645 3286 606 3286 567C3286 496 3289 429 3296 365H3344V356L3276 349L3199 355L3200 360L3227 362C3219 401 3215 487 3215 621C3215 655 3216 679 3217 694C3222 719 3232 739 3245 753C3257 766 3273 773 3292 773C3293 773 3301 772 3302 772C3319 769 3334 757 3347 734C3360 712 3368 690 3372 669L3362 665ZM3070 458C3065 457 3058 457 3049 457C3006 457 2970 472 2939 503C2939 498 2940 487 2940 484V470C2940 463 2941 444 2941 436C2941 366 2924 328 2890 323C2887 322 2884 322 2879 322C2834 322 2788 365 2769 416L2780 418C2799 380 2818 359 2839 354H2842L2844 353C2863 353 2873 391 2873 468C2873 484 2873 505 2872 531C2871 557 2870 573 2870 580V591C2870 670 2892 779 2986 790C2991 791 2998 791 3007 791C3079 791 3132 742 3160 671C3170 646 3175 621 3175 596C3175 525 3135 467 3070 458ZM3016 773C3011 775 3006 776 3001 776C2978 776 2961 756 2951 716C2941 676 2936 629 2936 576C2936 559 2937 539 2938 518C2961 497 2991 486 3026 486C3061 486 3086 504 3096 531C3106 559 3108 578 3108 598C3108 633 3100 667 3085 702C3070 737 3047 761 3016 773ZM4148 671C4153 710 4180 757 4215 769C4222 772 4230 773 4238 773C4273 773 4302 744 4327 685L4319 681C4300 722 4281 743 4260 743C4255 743 4250 742 4245 739C4228 728 4219 696 4217 645C4215 595 4214 543 4214 488C4214 451 4215 398 4216 330L4302 337V329L4176 308L4086 313L4091 319L4144 324C4146 339 4147 361 4147 390C4147 407 4146 432 4145 464C4143 496 4142 518 4142 531C4119 584 4089 633 4054 679C4018 726 3986 749 3959 749H3956C3930 747 3915 723 3912 678C3911 671 3911 659 3911 644C3911 622 3913 588 3916 543C3919 498 3920 464 3920 442C3920 411 3918 382 3913 356C3908 324 3878 290 3842 290C3835 290 3829 291 3825 292C3776 304 3758 340 3745 403L3753 411C3756 400 3759 388 3763 375C3771 350 3792 315 3813 315C3815 315 3818 316 3822 317C3833 320 3838 347 3838 398C3838 425 3836 465 3833 517C3829 570 3827 600 3827 609C3827 671 3838 717 3860 747C3877 771 3899 783 3928 783C3969 783 4016 756 4043 723C4084 672 4117 619 4141 564V581C4141 613 4143 643 4148 671ZM5377 899C5372 870 5353 856 5319 856C5287 856 5251 871 5234 890C5227 899 5223 907 5223 914C5223 919 5224 923 5227 926C5232 933 5238 936 5246 936C5255 936 5263 932 5270 924C5274 918 5276 911 5276 904C5276 898 5275 894 5274 891C5271 885 5267 881 5261 880C5280 871 5298 866 5315 866C5347 866 5363 883 5364 916C5364 939 5334 973 5302 980C5291 983 5279 984 5266 984C5212 984 5185 951 5185 886V882C5185 829 5210 776 5266 771L5282 770L5281 765V757H5194C5194 756 5194 722 5193 655C5192 588 5192 530 5192 480C5192 430 5193 372 5194 305H5255V297L5091 285V293L5115 296C5115 305 5114 358 5114 376C5114 400 5114 440 5115 496V620C5115 691 5114 738 5112 760H4888C4885 722 4883 687 4883 655C4883 629 4884 592 4886 543C4887 494 4888 460 4888 440C4888 365 4879 317 4860 296C4847 281 4833 274 4817 274C4781 274 4742 313 4725 370L4734 379C4738 367 4747 351 4761 332C4774 313 4785 303 4794 303C4800 303 4804 309 4807 320C4808 325 4809 338 4809 359C4809 382 4807 439 4804 530C4800 621 4798 689 4798 732V768L4774 770L4769 777L4889 787L5226 772C5204 783 5184 800 5165 823C5146 848 5136 873 5136 897C5136 944 5174 980 5226 991C5237 994 5250 995 5265 995C5328 995 5378 966 5378 914C5378 907 5378 902 5377 899ZM5733 671C5681 728 5632 756 5586 756C5577 756 5569 755 5564 754C5521 745 5488 719 5464 676C5440 633 5428 583 5428 525V518C5429 515 5429 510 5429 504L5697 489C5700 476 5702 459 5702 440C5702 393 5689 353 5662 320C5635 287 5600 271 5556 271C5485 271 5358 334 5355 515V524C5355 595 5372 655 5407 703C5442 751 5492 775 5558 775C5597 775 5630 768 5655 752C5680 737 5709 713 5741 679L5733 671ZM5569 284C5620 284 5645 321 5645 394C5645 421 5642 447 5637 472L5430 488C5435 429 5451 381 5478 342C5504 303 5534 284 5569 284ZM6233 754C6230 730 6226 660 6221 545C6215 430 6212 354 6212 316H6256L6255 307L6205 300L6095 305L6096 311L6149 316C6151 378 6152 438 6152 497L5907 489V434C5907 382 5905 336 5902 297H5946V292L5877 274C5869 274 5835 277 5808 280L5789 281V291L5835 293C5839 316 5841 361 5841 429C5841 461 5841 509 5840 574C5839 639 5838 684 5838 709V751C5820 751 5807 751 5799 752V761L5872 773H5951V769L5914 760C5909 711 5906 657 5906 598C5906 582 5907 542 5907 526V507L6152 515V640C6151 693 6151 730 6151 752L6110 754V760L6151 765H6156C6188 769 6205 771 6206 772C6213 772 6235 769 6251 768L6263 767V757ZM6924 665C6907 717 6890 743 6875 743C6861 743 6853 723 6851 683C6849 645 6848 606 6848 567C6848 496 6851 429 6858 365H6906V356L6838 349L6761 355L6762 360L6789 362C6781 401 6777 487 6777 621C6777 655 6778 679 6779 694C6784 719 6794 739 6807 753C6819 766 6835 773 6854 773C6855 773 6863 772 6864 772C6881 769 6896 757 6909 734C6922 712 6930 690 6934 669L6924 665ZM6632 458C6627 457 6620 457 6611 457C6568 457 6532 472 6501 503C6501 498 6502 487 6502 484V470C6502 463 6503 444 6503 436C6503 366 6486 328 6452 323C6449 322 6446 322 6441 322C6396 322 6350 365 6331 416L6342 418C6361 380 6380 359 6401 354H6404L6406 353C6425 353 6435 391 6435 468C6435 484 6435 505 6434 531C6433 557 6432 573 6432 580V591C6432 670 6454 779 6548 790C6553 791 6560 791 6569 791C6641 791 6694 742 6722 671C6732 646 6737 621 6737 596C6737 525 6697 467 6632 458ZM6578 773C6573 775 6568 776 6563 776C6540 776 6523 756 6513 716C6503 676 6498 629 6498 576C6498 559 6499 539 6500 518C6523 497 6553 486 6588 486C6623 486 6648 504 6658 531C6668 559 6670 578 6670 598C6670 633 6662 667 6647 702C6632 737 6609 761 6578 773Z\"/></svg></h2>\n<p>До 3 лет вход бесплатный. Детям 4–14 лет нужен взрослый.</p>\n  <div class=\"ticket-sheet\">\n    <div class=\"preferences\">\n      <fieldset><legend>Формат посещения</legend>\n<div class=\"types\" id=\"duration-route\">\n<label style=\"--sweep:180deg\"><input type=\"radio\" name=\"format\" value=\"1\" checked><span><svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>Без гида<b>30 мин</b></span></label><label style=\"--sweep:360deg\"><input type=\"radio\" name=\"format\" value=\"0\" ><span><svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>С гидом<b>1 час</b></span></label><label style=\"--sweep:270deg\"><input type=\"radio\" name=\"format\" value=\"2\" ><span><svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>Мастер-класс<b>45 мин</b></span></label>\n      </div></fieldset>\n      <fieldset><legend>Когда придёте?</legend>\n      <div class=\"dates\"><label><input type=\"radio\" name=\"day\" value=\"0\" checked><span>В будни</span></label><label><input type=\"radio\" name=\"day\" value=\"1\"><span>В выходные</span></label></div></fieldset>\n      <div class=\"step\"><span id=\"party-kind\">Гости</span><div><button id=\"minus\" aria-label=\"Убрать полный билет\" disabled>−</button><output id=\"count\" aria-label=\"Полных билетов\">1</output><button id=\"plus\" aria-label=\"Добавить полный билет\">+</button></div></div>\n      <div class=\"step\" id=\"adults\"><span>Сопровождающие<small>Взрослый с ребёнком 4–14 лет · 500 ₽</small></span><div><button id=\"less\" aria-label=\"Убрать сопровождающего\" disabled>−</button><output id=\"chaperones\" aria-label=\"Сопровождающих\">0</output><button id=\"more\" aria-label=\"Добавить сопровождающего\">+</button></div></div>\n<small id=\"rules\"></small>\n    </div>\n    <div class=\"stub\">\n      <img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/tower.svg\" alt=\"\" width=\"58\" height=\"66\">\n      <div class=\"calculation\" aria-live=\"polite\" aria-atomic=\"true\">\n<h3 id=\"visit-name\">Без гида</h3><span id=\"duration\">30 минут · Будни</span>\n        <div class=\"sum\" id=\"sum\">890 ₽</div><small id=\"math\"></small>\n      </div>\n      <a id=\"visit-cta\" data-tour=\"https://qtickets.ru/event/215202?base_color=1481a8\" href=\"https://xn--80afcsrlra.xn--p1ai/#bron\" target=\"_blank\" rel=\"noopener noreferrer\">Оставить заявку <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n<small id=\"visit-info\">Укажите дату на сайте Дома Гарри.</small><a class=\"help-ticket\" href=\"#answers\">Вопросы о посещении</a>\n    </div>\n  </div>\n</section>\n<section class=\"chapter feast\" id=\"occasions\" aria-labelledby=\"oc-title\" tabindex=\"-1\">\n  <div class=\"banquet\" aria-hidden=\"true\">\n<img data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/birthday.webp\" loading=\"lazy\" decoding=\"async\" alt=\"\">\n</div>\n  <div class=\"oc-body\">\n<h2 id=\"oc-title\">День рождения в Доме Гарри</h2>\n    <div class=\"oc-tabs\" role=\"group\" aria-label=\"Событие\">\n      <button data-occasion=\"0\" aria-pressed=\"true\">День рождения</button>\n      <button data-occasion=\"1\" aria-pressed=\"false\">Свидание</button>\n      <button data-occasion=\"2\" aria-pressed=\"false\">Аренда зала</button>\n      <button data-occasion=\"3\" aria-pressed=\"false\">С классом</button>\n    </div>\n    <div class=\"event-copy\" aria-live=\"polite\" aria-atomic=\"true\">\n<p>На два часа у вас будет своя банкетная зона. Мантии и палочки входят в стоимость. Торт и угощение можно принести с собой.</p>\n<strong>24 900 ₽ в будни · 39 900 ₽ в выходные</strong>\n    </div>\n    <a class=\"gold\" id=\"event-go\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/event#rec2236147281\"><span>Программы и даты</span><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a class=\"event-contact\" href=\"tel:+79309374704\">Обсудить с администратором <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n  </div>\n</section>\n<section id=\"guests\" class=\"chapter guests\" tabindex=\"-1\" aria-labelledby=\"guest-heading\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\"><use href=\"#i-star\"/></svg><b></b></div>\n  <h2 id=\"guest-heading\" class=\"dg-sign\"><span class=\"dg-literal\">Один день в Доме Гарри</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"5.021em\" height=\"1em\" viewBox=\"0 0 5021 1000\" fill=\"currentColor\"><path d=\"M476 -54C409 -54 346 -37 285 -3C224 31 174 80 135 144C96 208 76 279 76 357C76 424 90 488 119 551C148 614 190 668 247 713C303 758 367 783 438 789C457 790 470 791 479 791C752 791 841 552 841 356C841 308 826 241 788 165C769 127 746 92 719 60C666 -3 580 -51 485 -54ZM441 -32C445 -32 453 -33 456 -33C527 -33 591 5 647 82C703 159 735 256 742 373C743 379 743 389 743 402C743 481 725 561 688 637C651 714 578 769 486 774H476C433 774 393 760 355 731C316 702 285 668 262 628C214 549 184 478 179 441C175 413 173 386 173 360C173 248 212 143 265 78C318 14 384 -28 441 -32ZM1449 735C1448 734 1447 733 1447 732C1442 732 1439 732 1437 731C1428 737 1401 740 1357 740L1341 315L1398 311V307L1297 303L1228 307V311L1287 316L1018 724L931 720L924 701H915L917 753L914 888H921L936 793C951 774 974 761 1006 754C1015 753 1031 752 1052 752C1110 752 1195 755 1307 761L1348 763C1393 772 1430 794 1433 819V886L1443 884L1450 765ZM1278 736C1249 734 1171 731 1044 726L1288 338ZM1890 671C1895 710 1922 757 1957 769C1964 772 1972 773 1980 773C2015 773 2044 744 2069 685L2061 681C2042 722 2023 743 2002 743C1997 743 1992 742 1987 739C1970 728 1961 696 1959 645C1957 595 1956 543 1956 488C1956 451 1957 398 1958 330L2044 337V329L1918 308L1828 313L1833 319L1886 324C1888 339 1889 361 1889 390C1889 407 1888 432 1887 464C1885 496 1884 518 1884 531C1861 584 1831 633 1796 679C1760 726 1728 749 1701 749H1698C1672 747 1657 723 1654 678C1653 671 1653 659 1653 644C1653 622 1655 588 1658 543C1661 498 1662 464 1662 442C1662 411 1660 382 1655 356C1650 324 1620 290 1584 290C1577 290 1571 291 1567 292C1518 304 1500 340 1487 403L1495 411C1498 400 1501 388 1505 375C1513 350 1534 315 1555 315C1557 315 1560 316 1564 317C1575 320 1580 347 1580 398C1580 425 1578 465 1575 517C1571 570 1569 600 1569 609C1569 671 1580 717 1602 747C1619 771 1641 783 1670 783C1711 783 1758 756 1785 723C1826 672 1859 619 1883 564V581C1883 613 1885 643 1890 671ZM2571 754C2568 730 2564 660 2559 545C2553 430 2550 354 2550 316H2594L2593 307L2543 300L2433 305L2434 311L2487 316C2489 378 2490 438 2490 497L2245 489V434C2245 382 2243 336 2240 297H2284V292L2215 274C2207 274 2173 277 2146 280L2127 281V291L2173 293C2177 316 2179 361 2179 429C2179 461 2179 509 2178 574C2177 639 2176 684 2176 709V751C2158 751 2145 751 2137 752V761L2210 773H2289V769L2252 760C2247 711 2244 657 2244 598C2244 582 2245 542 2245 526V507L2490 515V640C2489 693 2489 730 2489 752L2448 754V760L2489 765H2494C2526 769 2543 771 2544 772C2551 772 2573 769 2589 768L2601 767V757ZM3562 735C3561 734 3560 733 3560 732C3555 732 3552 732 3550 731C3541 737 3514 740 3470 740L3454 315L3511 311V307L3410 303L3341 307V311L3400 316L3131 724L3044 720L3037 701H3028L3030 753L3027 888H3034L3049 793C3064 774 3087 761 3119 754C3128 753 3144 752 3165 752C3223 752 3308 755 3420 761L3461 763C3506 772 3543 794 3546 819V886L3556 884L3563 765ZM3391 736C3362 734 3284 731 3157 726L3401 338ZM4002 671C3950 728 3901 756 3855 756C3846 756 3838 755 3833 754C3790 745 3757 719 3733 676C3709 633 3697 583 3697 525V518C3698 515 3698 510 3698 504L3966 489C3969 476 3971 459 3971 440C3971 393 3958 353 3931 320C3904 287 3869 271 3825 271C3754 271 3627 334 3624 515V524C3624 595 3641 655 3676 703C3711 751 3761 775 3827 775C3866 775 3899 768 3924 752C3949 737 3978 713 4010 679L4002 671ZM3838 284C3889 284 3914 321 3914 394C3914 421 3911 447 3906 472L3699 488C3704 429 3720 381 3747 342C3773 303 3803 284 3838 284ZM4502 754C4499 730 4495 660 4490 545C4484 430 4481 354 4481 316H4525L4524 307L4474 300L4364 305L4365 311L4418 316C4420 378 4421 438 4421 497L4176 489V434C4176 382 4174 336 4171 297H4215V292L4146 274C4138 274 4104 277 4077 280L4058 281V291L4104 293C4108 316 4110 361 4110 429C4110 461 4110 509 4109 574C4108 639 4107 684 4107 709V751C4089 751 4076 751 4068 752V761L4141 773H4220V769L4183 760C4178 711 4175 657 4175 598C4175 582 4176 542 4176 526V507L4421 515V640C4420 693 4420 730 4420 752L4379 754V760L4420 765H4425C4457 769 4474 771 4475 772C4482 772 4504 769 4520 768L4532 767V757ZM4828 778C4869 778 4906 760 4939 724C4971 689 4987 646 4987 597C4987 570 4981 543 4970 516C4953 476 4920 456 4871 456C4841 456 4812 463 4785 478C4784 460 4783 404 4782 387C4778 343 4752 317 4716 317C4712 317 4706 318 4698 319C4655 328 4626 373 4621 418L4629 424C4632 408 4638 391 4648 373C4658 356 4669 347 4682 347C4686 347 4690 348 4694 350C4710 359 4718 385 4718 430C4718 445 4717 474 4717 479V573C4717 650 4735 710 4759 738C4783 766 4807 778 4828 778ZM4904 694C4883 738 4861 760 4837 760C4830 760 4823 758 4816 753C4794 739 4783 690 4783 607C4783 593 4783 574 4784 550C4785 527 4785 511 4785 504V492C4800 484 4816 480 4832 480C4855 480 4874 487 4887 500C4912 525 4925 559 4925 602C4925 632 4918 663 4904 694Z\"/></svg> <svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"6.451em\" height=\"1em\" viewBox=\"0 0 6451 1000\" fill=\"currentColor\"><path d=\"M366 633C364 609 351 586 328 563C304 540 272 529 231 529H223C302 508 341 471 341 418C341 415 340 408 340 405C332 342 278 311 178 311H160H97C96 311 71 312 24 314V319L54 323C54 328 55 349 57 387C58 425 60 470 62 521C64 572 65 616 65 652C65 703 63 736 60 752L6 754V759L103 770C108 770 119 769 123 769H131C143 769 171 771 183 771C193 771 205 770 218 768C262 761 294 752 313 739C348 718 366 684 366 639V633ZM256 352C275 369 284 391 284 418C284 439 278 459 266 478C242 516 213 526 130 529H122C120 434 118 366 115 325C116 325 121 324 122 324C141 322 157 321 172 321C205 321 233 331 256 352ZM302 650C302 697 287 728 257 744C238 754 215 759 186 759C164 759 144 757 127 752C125 646 124 576 123 543C140 540 157 539 175 539C231 539 271 557 285 584C299 611 302 627 302 646ZM1538 695 1531 692 1519 726 1444 729 1426 -53 1472 -57 1471 -62 1368 -66C1359 -66 1326 -62 1269 -54L1270 -45H1324L1344 -47L880 727L799 721L792 714L783 715V904H797L828 761L886 763C909 764 946 764 999 764H1110C1153 763 1177 763 1181 763H1190C1231 763 1274 763 1321 762C1418 767 1483 775 1518 788L1542 889C1545 888 1548 888 1552 888L1549 757ZM1353 -21V729L918 733ZM1870 276C1822 276 1780 290 1745 319C1674 377 1648 458 1648 535C1648 574 1660 624 1685 673C1710 722 1760 760 1820 760C1978 760 2038 616 2038 500C2038 444 2023 393 1992 346C1961 299 1921 276 1870 276ZM1829 745C1770 745 1725 688 1725 564C1725 479 1741 411 1772 362C1803 313 1836 288 1871 288C1874 288 1879 289 1884 290C1939 304 1967 378 1967 511C1967 584 1952 641 1923 682C1894 724 1862 745 1829 745ZM2694 756V305L2723 302V298L2667 293L2621 298V302L2641 304L2434 655L2273 315L2292 313V309L2224 304L2155 309V313L2195 316L2181 746L2113 753V757L2195 766H2209H2242L2243 758L2201 748L2219 358L2406 752H2413L2630 392V751C2615 752 2595 753 2570 754V762L2650 770H2764L2763 765ZM3228 671C3176 728 3127 756 3081 756C3072 756 3064 755 3059 754C3016 745 2983 719 2959 676C2935 633 2923 583 2923 525V518C2924 515 2924 510 2924 504L3192 489C3195 476 3197 459 3197 440C3197 393 3184 353 3157 320C3130 287 3095 271 3051 271C2980 271 2853 334 2850 515V524C2850 595 2867 655 2902 703C2937 751 2987 775 3053 775C3092 775 3125 768 3150 752C3175 737 3204 713 3236 679L3228 671ZM3064 284C3115 284 3140 321 3140 394C3140 421 3137 447 3132 472L2925 488C2930 429 2946 381 2973 342C2999 303 3029 284 3064 284ZM4121 19C4121 16 4118 -11 4112 -63L4101 -70L4097 -54C4081 -43 4047 -33 3995 -26C3942 -19 3886 -15 3827 -15C3805 -15 3789 -15 3778 -16L3664 -24C3664 -20 3664 -17 3663 -15L3710 -8V753H3652L3650 757C3650 758 3650 758 3651 759V760C3651 761 3651 763 3652 764L3697 771L3931 761L3930 750C3915 749 3875 748 3810 747C3810 746 3809 734 3807 711C3805 689 3804 670 3804 654C3804 591 3806 486 3810 340C3813 194 3815 108 3815 82V40C3815 30 3815 21 3814 12L3831 10C3855 7 3905 4 3948 4C4017 4 4069 11 4102 26L4124 94L4139 93L4121 19ZM4667 738C4652 748 4637 753 4623 753C4589 753 4572 712 4572 631V498C4572 351 4522 278 4421 278C4365 278 4316 307 4304 346C4303 350 4302 354 4302 358C4302 369 4304 376 4309 380C4314 385 4321 387 4331 387C4336 387 4341 386 4344 384C4352 378 4356 369 4356 357C4356 356 4355 351 4355 350C4354 337 4348 328 4337 323C4356 303 4379 293 4407 293H4415C4450 296 4473 312 4484 340C4495 368 4497 380 4500 408C4500 411 4501 413 4501 416C4505 452 4507 489 4507 528C4483 492 4433 469 4385 469C4346 469 4313 483 4284 511C4255 540 4241 575 4241 617V624C4242 679 4263 721 4284 741C4321 774 4364 780 4386 779C4450 779 4490 726 4510 657C4516 735 4546 774 4601 774C4628 774 4652 764 4673 745L4667 738ZM4390 762C4343 759 4309 708 4305 612V605C4305 528 4355 488 4407 488C4412 488 4419 489 4427 490C4456 496 4482 515 4507 548V596C4505 631 4493 668 4472 705C4451 743 4423 762 4390 762ZM5113 295C5097 288 5080 285 5063 285C4999 285 4938 334 4903 402V393C4899 337 4878 293 4831 293C4788 293 4745 343 4732 402L4741 406C4744 388 4753 370 4767 353C4780 336 4793 327 4804 327C4823 327 4832 349 4832 392C4832 465 4827 591 4818 771C4808 950 4800 1065 4793 1118H4745L4744 1126L4833 1139L4936 1144L4937 1136L4869 1123C4879 1034 4888 884 4896 672C4942 735 4995 767 5055 767C5062 767 5068 767 5072 766C5121 761 5157 737 5180 694C5203 652 5217 602 5220 544C5220 539 5221 524 5221 517C5221 398 5185 324 5113 295ZM5144 585C5139 620 5132 650 5117 686C5101 722 5075 745 5042 745C4989 745 4934 703 4898 647C4902 530 4904 457 4904 430C4941 353 4984 314 5032 314C5039 314 5049 316 5060 319C5091 330 5113 356 5127 397C5141 438 5148 482 5148 529C5148 545 5147 564 5144 585ZM5676 295C5660 288 5643 285 5626 285C5562 285 5501 334 5466 402V393C5462 337 5441 293 5394 293C5351 293 5308 343 5295 402L5304 406C5307 388 5316 370 5330 353C5343 336 5356 327 5367 327C5386 327 5395 349 5395 392C5395 465 5390 591 5381 771C5371 950 5363 1065 5356 1118H5308L5307 1126L5396 1139L5499 1144L5500 1136L5432 1123C5442 1034 5451 884 5459 672C5505 735 5558 767 5618 767C5625 767 5631 767 5635 766C5684 761 5720 737 5743 694C5766 652 5780 602 5783 544C5783 539 5784 524 5784 517C5784 398 5748 324 5676 295ZM5707 585C5702 620 5695 650 5680 686C5664 722 5638 745 5605 745C5552 745 5497 703 5461 647C5465 530 5467 457 5467 430C5504 353 5547 314 5595 314C5602 314 5612 316 5623 319C5654 330 5676 356 5690 397C5704 438 5711 482 5711 529C5711 545 5710 564 5707 585ZM6241 671C6246 710 6273 757 6308 769C6315 772 6323 773 6331 773C6366 773 6395 744 6420 685L6412 681C6393 722 6374 743 6353 743C6348 743 6343 742 6338 739C6321 728 6312 696 6310 645C6308 595 6307 543 6307 488C6307 451 6308 398 6309 330L6395 337V329L6269 308L6179 313L6184 319L6237 324C6239 339 6240 361 6240 390C6240 407 6239 432 6238 464C6236 496 6235 518 6235 531C6212 584 6182 633 6147 679C6111 726 6079 749 6052 749H6049C6023 747 6008 723 6005 678C6004 671 6004 659 6004 644C6004 622 6006 588 6009 543C6012 498 6013 464 6013 442C6013 411 6011 382 6006 356C6001 324 5971 290 5935 290C5928 290 5922 291 5918 292C5869 304 5851 340 5838 403L5846 411C5849 400 5852 388 5856 375C5864 350 5885 315 5906 315C5908 315 5911 316 5915 317C5926 320 5931 347 5931 398C5931 425 5929 465 5926 517C5922 570 5920 600 5920 609C5920 671 5931 717 5953 747C5970 771 5992 783 6021 783C6062 783 6109 756 6136 723C6177 672 6210 619 6234 564V581C6234 613 6236 643 6241 671Z\"/></svg></h2>\n  <div class=\"dg-album\">\n<button class=\"dg-print\" data-photo=\"0\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/owlgirl.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/owlgirl.webp\" alt=\"Девочка с белой совой\"><span>Встреча с совой</span></button>\n<button class=\"dg-print\" data-photo=\"1\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/redroom-thumb.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/redroom.webp\" alt=\"Дети слушают ведущую с волшебной шляпой\"><span>Знакомство у камина</span></button>\n<button class=\"dg-print\" data-photo=\"2\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friends-thumb.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friends.webp\" alt=\"Друзья на празднике в Доме Гарри\"><span>Вместе с друзьями</span></button>\n<button class=\"dg-print\" data-photo=\"3\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/letter-thumb.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/letter.webp\" alt=\"Гости разгадывают шифр на письме\"><span>Тайное послание</span></button>\n<button class=\"dg-print\" data-photo=\"4\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue-thumb.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue.webp\" alt=\"Гости в синей гостиной\"><span>В гостиной Когтеврана</span></button>\n   </div>\n  <div class=\"guest-links\">\n<a class=\"gold-link\" href=\"#reviews\">Отзывы гостей <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n    <a class=\"gold-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\">Фотографии залов <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n  </div>\n</section>\n<section class=\"chapter city\" id=\"places\" aria-labelledby=\"places-title\" tabindex=\"-1\">\n <h2 id=\"places-title\">Четыре места в Москве</h2>\n <p class=\"map-hint\">Нажмите на метку, чтобы заглянуть внутрь</p>\n <div class=\"locations\" data-active=\"0\">\n <div class=\"place-tabs\" role=\"group\" aria-label=\"Выбрать площадку\"><button type=\"button\" aria-pressed=\"true\" data-place=\"0\" aria-controls=\"spot-0\"><i>1</i><span>Дом Гарри<small>Динамо</small></span></button><button type=\"button\" aria-pressed=\"false\" data-place=\"1\" aria-controls=\"spot-1\"><i>2</i><span>Музей Гарри Поттера<small>ВДНХ</small></span></button><button type=\"button\" aria-pressed=\"false\" data-place=\"2\" aria-controls=\"spot-2\"><i>3</i><span>Подземелье Слизерин<small>Проспект Мира</small></span></button><button type=\"button\" aria-pressed=\"false\" data-place=\"3\" aria-controls=\"spot-3\"><i>4</i><span>Кофейня «Три метлы»<small>ЗИЛ</small></span></button></div>\n <div class=\"map-box\"><div class=\"city-map\">\n <img loading=\"lazy\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/moscow.svg\" width=\"1000\" height=\"1000\" alt=\"Карта Москвы с четырьмя площадками\">\n <svg class=\"sky-route\" viewBox=\"0 0 1000 1000\" aria-hidden=\"true\"><defs><radialGradient id=\"pin-glow\"><stop stop-color=\"#fff5ad\"/><stop offset=\"1\" stop-color=\"#ffab23\" stop-opacity=\"0\"/></radialGradient></defs>\n <path class=\"arc\" fill=\"none\" stroke=\"#ffe0a2\" stroke-width=\"4\" stroke-linecap=\"round\" pathLength=\"1\" stroke-dasharray=\"1\" />\n <g class=\"traveller\"><circle r=\"50\" fill=\"url(#pin-glow)\"/><path d=\"M0 -33L6 -6L31 0L6 6L0 33L-6 6L-31 0L-6 -6Z\" fill=\"#ffffdd\"/></g></svg>\n <button type=\"button\" class=\"map-pin\" data-pin=\"0\" style=\"left:34.0997%;top:35.1043%\" aria-controls=\"spot-0\" aria-label=\"Дом Гарри, Динамо\" aria-pressed=\"true\"><span>1</span></button><button type=\"button\" class=\"map-pin\" data-pin=\"1\" style=\"left:54.8381%;top:15.8313%\" aria-controls=\"spot-1\" aria-label=\"Музей Гарри Поттера, ВДНХ\" aria-pressed=\"false\"><span>2</span></button><button type=\"button\" class=\"map-pin\" data-pin=\"2\" style=\"left:59.0791%;top:43.4981%\" aria-controls=\"spot-2\" aria-label=\"Подземелье Слизерин, Проспект Мира\" aria-pressed=\"false\"><span>3</span></button><button type=\"button\" class=\"map-pin\" data-pin=\"3\" style=\"left:60.7254%;top:84.6778%\" aria-controls=\"spot-3\" aria-label=\"Кофейня «Три метлы», ЗИЛ\" aria-pressed=\"false\"><span>4</span></button></div><div class=\"map-credit\"><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://openfreemap.org/\">OpenFreeMap</a> · <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://openmaptiles.org/\">© OpenMapTiles</a> · <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.openstreetmap.org/copyright\">© OpenStreetMap</a></div></div>\n <div class=\"panels\" aria-live=\"polite\"><article class=\"spot\" id=\"spot-0\" aria-label=\"Дом Гарри\" >\n <img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire-alt.webp\" width=\"1080\" height=\"720\" alt=\"Интерьер площадки «Дом Гарри»\">\n <div class=\"spot-text\"><h3>Дом Гарри</h3>\n <a class=\"route\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://yandex.ru/maps/org/dom_garri/217734579381/\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Верхняя Масловка, 21 ↗</a>\n <p>Примерьте мантию, найдите тайники четырёх гостиных и загляните на чай после экскурсии.</p><a class=\"gold-link\" href=\"#visit\" >Выбрать билет<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n </article><article class=\"spot\" id=\"spot-1\" aria-label=\"Музей Гарри Поттера\" hidden>\n <img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/museum.webp\" width=\"1080\" height=\"720\" alt=\"Интерьер площадки «Музей Гарри Поттера»\">\n <div class=\"spot-text\"><h3>Музей Гарри Поттера</h3>\n <a class=\"route\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://yandex.ru/maps/org/muzey_magii_i_fokusov/91382280811/\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Проспект Мира, 119, стр. 519 ↗</a>\n <p>Загляните в кабинеты профессоров и большой зал. Музей ищите в правом крыле «Дома бабочек».</p><a class=\"gold-link\" href=\"https://xn--80afcsrlra.xn--p1ai/museum\" target=\"_blank\" rel=\"noopener noreferrer\">Посмотреть программы<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n </article><article class=\"spot\" id=\"spot-2\" aria-label=\"Подземелье Слизерин\" hidden>\n <img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/slytherin.webp\" width=\"1080\" height=\"720\" alt=\"Интерьер площадки «Подземелье Слизерин»\">\n <div class=\"spot-text\"><h3>Подземелье Слизерин</h3>\n <a class=\"route\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://yandex.ru/maps/org/podzemelye_tyomnogo_lorda/6916595341/\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Каланчёвская, 32 ↗</a>\n <p>Спуститесь в подземелье и исследуйте кабинет зельеварения. Во дворе у третьего подъезда ищите домофон со змеёй.</p><a class=\"gold-link\" href=\"https://xn--80afcsrlra.xn--p1ai/slytherin\" target=\"_blank\" rel=\"noopener noreferrer\">Посмотреть экскурсии<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n </article><article class=\"spot\" id=\"spot-3\" aria-label=\"Кофейня «Три метлы»\" hidden>\n <img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/cafe.webp\" width=\"1080\" height=\"720\" alt=\"Интерьер кофейни «Три метлы»\">\n <div class=\"spot-text\"><h3>Кофейня «Три метлы»</h3>\n <a class=\"route\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://yandex.ru/maps/org/tri_metly/231905423680/\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Автозаводская, 23Б, корп. 2 ↗</a>\n <p>Попробуйте сливочное пиво и волшебные десерты. Вход на углу дома, под вывеской «9¾».</p><a class=\"gold-link\" href=\"https://xn--80afcsrlra.xn--p1ai/cafe\" target=\"_blank\" rel=\"noopener noreferrer\">Заглянуть в кофейню<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n </article></div></div>\n<div class=\"passport\"><div><h3>«Пропуск в Хогвартс»</h3><p>Три экскурсии за 3 990 ₽. Выберите «Пропуск» в форме записи.</p></div><a class=\"gold-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/#bron\">Оставить заявку <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</section>\n<section class=\"chapter friends\" id=\"friends\" aria-labelledby=\"friends-title\" tabindex=\"-1\">\n <h2 id=\"friends-title\">Наши друзья</h2>\n <ul aria-label=\"Партнёры Дома Гарри\"><li><img alt=\"Первый канал\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-76.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"Пятница!\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-77.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"ВДНХ\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-78.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"2ГИС\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-79.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"Мир Квестов\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-80.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"Ассоциация частных музеев России\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-81.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"МУЗ-ТВ\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-82.webp\" loading=\"lazy\" decoding=\"async\"></li></ul>\n</section>\n<section id=\"answers\" class=\"answers chapter\" aria-labelledby=\"answers-title\" tabindex=\"-1\">\n  <div class=\"volume\" aria-hidden=\"true\"><div class=\"rings\"></div><img data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/book.webp\" loading=\"lazy\" width=\"830\" height=\"830\" alt=\"\"><div class=\"embers\"></div></div>\n  <div class=\"questions\">\n    <h2 id=\"answers-title\" class=\"dg-sign\"><span class=\"dg-literal\">Перед визитом</span><svg class=\"dg-word\" aria-hidden=\"true\" focusable=\"false\" width=\"6.973em\" height=\"1em\" viewBox=\"0 0 6973 1000\" fill=\"currentColor\"><path d=\"M700 228 711 -4C721 -5 737 -8 759 -13L757 -23L698 -27H188L40 -19V-13L120 -10L129 752L46 755V761L176 772C183 772 207 769 248 764L247 753L224 751L207 294C206 257 205 226 205 201C205 163 206 96 209 0V-6C220 -7 320 -8 509 -8C574 -8 610 -8 615 -7V745C606 746 579 747 534 749V762L641 774H757V764L711 756ZM1243 671C1191 728 1142 756 1096 756C1087 756 1079 755 1074 754C1031 745 998 719 974 676C950 633 938 583 938 525V518C939 515 939 510 939 504L1207 489C1210 476 1212 459 1212 440C1212 393 1199 353 1172 320C1145 287 1110 271 1066 271C995 271 868 334 865 515V524C865 595 882 655 917 703C952 751 1002 775 1068 775C1107 775 1140 768 1165 752C1190 737 1219 713 1251 679L1243 671ZM1079 284C1130 284 1155 321 1155 394C1155 421 1152 447 1147 472L940 488C945 429 961 381 988 342C1014 303 1044 284 1079 284ZM1687 295C1671 288 1654 285 1637 285C1573 285 1512 334 1477 402V393C1473 337 1452 293 1405 293C1362 293 1319 343 1306 402L1315 406C1318 388 1327 370 1341 353C1354 336 1367 327 1378 327C1397 327 1406 349 1406 392C1406 465 1401 591 1392 771C1382 950 1374 1065 1367 1118H1319L1318 1126L1407 1139L1510 1144L1511 1136L1443 1123C1453 1034 1462 884 1470 672C1516 735 1569 767 1629 767C1636 767 1642 767 1646 766C1695 761 1731 737 1754 694C1777 652 1791 602 1794 544C1794 539 1795 524 1795 517C1795 398 1759 324 1687 295ZM1718 585C1713 620 1706 650 1691 686C1675 722 1649 745 1616 745C1563 745 1508 703 1472 647C1476 530 1478 457 1478 430C1515 353 1558 314 1606 314C1613 314 1623 316 1634 319C1665 330 1687 356 1701 397C1715 438 1722 482 1722 529C1722 545 1721 564 1718 585ZM2251 671C2199 728 2150 756 2104 756C2095 756 2087 755 2082 754C2039 745 2006 719 1982 676C1958 633 1946 583 1946 525V518C1947 515 1947 510 1947 504L2215 489C2218 476 2220 459 2220 440C2220 393 2207 353 2180 320C2153 287 2118 271 2074 271C2003 271 1876 334 1873 515V524C1873 595 1890 655 1925 703C1960 751 2010 775 2076 775C2115 775 2148 768 2173 752C2198 737 2227 713 2259 679L2251 671ZM2087 284C2138 284 2163 321 2163 394C2163 421 2160 447 2155 472L1948 488C1953 429 1969 381 1996 342C2022 303 2052 284 2087 284ZM2847 735C2846 734 2845 733 2845 732C2840 732 2837 732 2835 731C2826 737 2799 740 2755 740L2739 315L2796 311V307L2695 303L2626 307V311L2685 316L2416 724L2329 720L2322 701H2313L2315 753L2312 888H2319L2334 793C2349 774 2372 761 2404 754C2413 753 2429 752 2450 752C2508 752 2593 755 2705 761L2746 763C2791 772 2828 794 2831 819V886L2841 884L2848 765ZM2676 736C2647 734 2569 731 2442 726L2686 338ZM3569 633C3567 609 3554 586 3531 563C3507 540 3475 529 3434 529H3426C3505 508 3544 471 3544 418C3544 415 3543 408 3543 405C3535 342 3481 311 3381 311H3363H3300C3299 311 3274 312 3227 314V319L3257 323C3257 328 3258 349 3260 387C3261 425 3263 470 3265 521C3267 572 3268 616 3268 652C3268 703 3266 736 3263 752L3209 754V759L3306 770C3311 770 3322 769 3326 769H3334C3346 769 3374 771 3386 771C3396 771 3408 770 3421 768C3465 761 3497 752 3516 739C3551 718 3569 684 3569 639V633ZM3459 352C3478 369 3487 391 3487 418C3487 439 3481 459 3469 478C3445 516 3416 526 3333 529H3325C3323 434 3321 366 3318 325C3319 325 3324 324 3325 324C3344 322 3360 321 3375 321C3408 321 3436 331 3459 352ZM3505 650C3505 697 3490 728 3460 744C3441 754 3418 759 3389 759C3367 759 3347 757 3330 752C3328 646 3327 576 3326 543C3343 540 3360 539 3378 539C3434 539 3474 557 3488 584C3502 611 3505 627 3505 646ZM4037 671C4042 710 4069 757 4104 769C4111 772 4119 773 4127 773C4162 773 4191 744 4216 685L4208 681C4189 722 4170 743 4149 743C4144 743 4139 742 4134 739C4117 728 4108 696 4106 645C4104 595 4103 543 4103 488C4103 451 4104 398 4105 330L4191 337V329L4065 308L3975 313L3980 319L4033 324C4035 339 4036 361 4036 390C4036 407 4035 432 4034 464C4032 496 4031 518 4031 531C4008 584 3978 633 3943 679C3907 726 3875 749 3848 749H3845C3819 747 3804 723 3801 678C3800 671 3800 659 3800 644C3800 622 3802 588 3805 543C3808 498 3809 464 3809 442C3809 411 3807 382 3802 356C3797 324 3767 290 3731 290C3724 290 3718 291 3714 292C3665 304 3647 340 3634 403L3642 411C3645 400 3648 388 3652 375C3660 350 3681 315 3702 315C3704 315 3707 316 3711 317C3722 320 3727 347 3727 398C3727 425 3725 465 3722 517C3718 570 3716 600 3716 609C3716 671 3727 717 3749 747C3766 771 3788 783 3817 783C3858 783 3905 756 3932 723C3973 672 4006 619 4030 564V581C4030 613 4032 643 4037 671ZM4535 520C4523 517 4509 515 4493 515C4476 515 4459 517 4440 522C4460 518 4489 499 4498 487C4527 450 4542 413 4542 378C4542 329 4505 291 4453 283C4442 282 4435 281 4430 281C4383 281 4340 298 4299 333L4286 259L4281 260L4284 376C4284 381 4290 412 4302 468L4312 467L4307 394C4308 393 4310 388 4315 379C4324 360 4324 362 4333 347C4344 329 4354 317 4371 308C4386 299 4401 295 4414 295C4447 295 4472 320 4476 365C4477 368 4477 376 4477 388C4477 474 4435 529 4350 554L4353 568C4392 551 4428 543 4459 543C4497 543 4523 552 4537 571C4556 594 4565 626 4565 666C4565 714 4554 757 4533 795C4521 817 4502 838 4477 858C4451 878 4423 888 4393 888H4386C4309 884 4274 834 4274 789V785C4277 756 4296 726 4325 721C4328 720 4331 720 4336 720C4359 720 4374 729 4381 748C4369 748 4358 753 4349 764C4346 769 4345 774 4345 779V784C4348 795 4353 802 4362 804H4366C4378 804 4387 798 4394 787C4398 779 4400 771 4400 764C4400 741 4386 725 4359 714C4348 710 4338 708 4328 708C4287 708 4260 745 4260 792C4260 801 4261 811 4263 820C4276 876 4338 905 4399 905C4475 905 4534 880 4577 831C4616 787 4643 720 4643 665C4643 633 4633 603 4613 574C4592 546 4566 528 4535 520ZM5090 671C5095 710 5122 757 5157 769C5164 772 5172 773 5180 773C5215 773 5244 744 5269 685L5261 681C5242 722 5223 743 5202 743C5197 743 5192 742 5187 739C5170 728 5161 696 5159 645C5157 595 5156 543 5156 488C5156 451 5157 398 5158 330L5244 337V329L5118 308L5028 313L5033 319L5086 324C5088 339 5089 361 5089 390C5089 407 5088 432 5087 464C5085 496 5084 518 5084 531C5061 584 5031 633 4996 679C4960 726 4928 749 4901 749H4898C4872 747 4857 723 4854 678C4853 671 4853 659 4853 644C4853 622 4855 588 4858 543C4861 498 4862 464 4862 442C4862 411 4860 382 4855 356C4850 324 4820 290 4784 290C4777 290 4771 291 4767 292C4718 304 4700 340 4687 403L4695 411C4698 400 4701 388 4705 375C4713 350 4734 315 4755 315C4757 315 4760 316 4764 317C4775 320 4780 347 4780 398C4780 425 4778 465 4775 517C4771 570 4769 600 4769 609C4769 671 4780 717 4802 747C4819 771 4841 783 4870 783C4911 783 4958 756 4985 723C5026 672 5059 619 5083 564V581C5083 613 5085 643 5090 671ZM5724 305V298L5719 295C5706 308 5677 315 5632 315C5616 315 5559 313 5545 313H5533C5508 314 5489 315 5477 315C5409 315 5369 307 5356 292L5348 294C5347 297 5345 309 5344 328L5338 403L5346 407L5359 364C5363 355 5366 336 5371 332C5375 329 5394 325 5437 325C5445 325 5469 326 5482 326L5501 327C5496 465 5494 598 5494 726V749L5461 751V755L5540 761L5598 755V751L5569 749V700C5569 543 5571 420 5575 330H5623C5655 330 5676 331 5687 334C5698 337 5707 346 5715 361L5734 415C5736 415 5738 415 5739 414L5724 314ZM6031 276C5983 276 5941 290 5906 319C5835 377 5809 458 5809 535C5809 574 5821 624 5846 673C5871 722 5921 760 5981 760C6139 760 6199 616 6199 500C6199 444 6184 393 6153 346C6122 299 6082 276 6031 276ZM5990 745C5931 745 5886 688 5886 564C5886 479 5902 411 5933 362C5964 313 5997 288 6032 288C6035 288 6040 289 6045 290C6100 304 6128 378 6128 511C6128 584 6113 641 6084 682C6055 724 6023 745 5990 745ZM6855 756V305L6884 302V298L6828 293L6782 298V302L6802 304L6595 655L6434 315L6453 313V309L6385 304L6316 309V313L6356 316L6342 746L6274 753V757L6356 766H6370H6403L6404 758L6362 748L6380 358L6567 752H6574L6791 392V751C6776 752 6756 753 6731 754V762L6811 770H6925L6924 765Z\"/></svg></h2>\n    <details><summary>Как подтвердить запись?<i></i></summary><p>Прогулку без гида и урок бронируйте в <a href=\"https://xn--80afcsrlra.xn--p1ai/#bron\" target=\"_blank\" rel=\"noopener noreferrer\">форме Дома Гарри</a>. Дождитесь подтверждения. Билет с гидом покупайте на Qtickets.</p></details>\n    <details><summary>Что входит в визит без гида?<i></i></summary><p>За полчаса можно примерить мантию, выбрать палочку, поиграть в настольные игры или выпить чаю с печеньем. Требуется предварительная запись.</p></details>\n    <details><summary>Можно совместить экскурсию с уроком?<i></i></summary><p>Да, вместе от 2 590 ₽. На выбор зельеварение, рунология или создание палочки.</p></details>\n    <details><summary>Где купить сувениры?<i></i></summary><p>В Доме Гарри продаются мантии, шарфы и палочки. О наличии спросите перед поездкой.</p></details>\n    <details><summary>Что входит в билет на экскурсию?<i></i></summary><p>Полчаса с гидом и ещё полчаса для самостоятельной прогулки. Можно взять мантию и палочку, сделать снимки и выпить чаю с печеньем.</p></details>\n    <details><summary>Можно ли прийти с ребёнком?<i></i></summary><p>До 3 лет вход со взрослым бесплатный. С 4 до 14 лет нужен взрослый. Сопровождение на экскурсии и мастер-классе стоит 500 ₽. Участие взрослого в занятии уточните при записи.</p></details>\n    <details><summary>Можно ли фотографировать?<i></i></summary><p>Да, для фотографий можно взять мантии и палочки. В доме есть лампа для селфи. Для отдельной фотосессии можно арендовать зал.</p></details>\n    <details><summary>Как устроить день рождения?<i></i></summary><p>Выберите программу и согласуйте время с администратором. Залы для праздников лучше бронировать за 3–4 недели. Можно принести угощение и безалкогольные напитки.</p></details>\n    <details><summary>Что взять с собой?<i></i></summary><p>Возьмите сменную обувь, если так удобнее. В доме также есть тапочки и бахилы.</p></details>\n  </div>\n</section>\n<section id=\"where\" class=\"arrival chapter\" aria-labelledby=\"address-title\" tabindex=\"-1\">\n  <div class=\"door-scene\" aria-hidden=\"true\"><img data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/entry.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\" width=\"900\" height=\"1350\"><i></i><div class=\"embers\"></div></div>\n  <div class=\"directions\">\n    <h2 id=\"address-title\">Ищите красную<br>дверь с метлой</h2>\n    <p>Москва, ул. Верхняя Масловка, 21</p>\n    <p>5 минут от м. «Петровский парк», выход № 4.<br>8 минут от м. «Динамо», выход № 1.</p>\n    <p>Войдите во двор и пройдите между вторым и третьим подъездами. Во дворе есть бесплатная парковка.</p>\n    <div class=\"times\"><span>Будни<b>12:00–22:00</b></span><span>Выходные<b>10:00–21:00</b></span></div>\n    <a class=\"gold\" href=\"https://yandex.ru/maps/org/dom_garri/217734579381/\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg> Открыть на карте</a>\n    <div class=\"direct\"><a href=\"tel:+79309374704\">+7 (930) 937-47-04</a><a href=\"https://t.me/MirGarry\" target=\"_blank\" rel=\"noopener noreferrer\">Написать в Telegram <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n  </div>\n</section>\n</main>\n<div class=\"passage\" hidden>\n  <button data-call=\"menu\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-menu\"/></svg>Меню</button>\n  <a class=\"top-mark\" href=\"#home\" aria-label=\"В начало страницы\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/mark.webp\" width=\"44\" height=\"44\" alt=\"\"></a>\n<a class=\"outline to-ticket\" href=\"#visit\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-ticket\"/></svg>Выбрать билет</a>\n</div>\n<footer>\n  <div class=\"foot-top\">\n   <a class=\"brand\" href=\"#home\" aria-label=\"Дом Гарри, в начало\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/mark.webp\" alt=\"\" width=\"62\" height=\"62\"><span>Дом<br>Гарри</span></a>\n   <div><a href=\"#halls\">Залы факультетов</a><a href=\"#guests\">Фото гостей</a><a href=\"#reviews\">Отзывы</a><a href=\"#programs\">Программы</a><a href=\"#visit\">Билеты и запись</a><a href=\"#occasions\">Особые события</a><a href=\"#answers\">Вопросы и ответы</a></div>\n   <div><a href=\"#places\">Все площадки</a><a href=\"https://xn--80afcsrlra.xn--p1ai/museum\" target=\"_blank\" rel=\"noopener noreferrer\">Музей на ВДНХ</a><a href=\"https://xn--80afcsrlra.xn--p1ai/slytherin\" target=\"_blank\" rel=\"noopener noreferrer\">Подземелье Слизерин</a><a href=\"https://xn--80afcsrlra.xn--p1ai/cafe\" target=\"_blank\" rel=\"noopener noreferrer\">Кофейня «Три метлы»</a><a href=\"https://xn--80afcsrlra.xn--p1ai/halls\" target=\"_blank\" rel=\"noopener noreferrer\">Аренда залов</a></div>\n   <div><a class=\"phone\" href=\"tel:+79309374704\">+7 (930) 937-47-04</a><a href=\"mailto:domgarry@yandex.ru\">domgarry@yandex.ru</a><a href=\"#where\">Как добраться</a><a href=\"#friends\">Наши друзья</a><a href=\"https://xn--80afcsrlra.xn--p1ai/#phone\" target=\"_blank\" rel=\"noopener noreferrer\">Все контакты <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n  </div>\n  <div class=\"legal\"><a href=\"https://xn--80afcsrlra.xn--p1ai/oferta\" target=\"_blank\" rel=\"noopener noreferrer\">Договор оферты</a><a href=\"https://xn--80afcsrlra.xn--p1ai/policy\" target=\"_blank\" rel=\"noopener noreferrer\">Политика конфиденциальности</a></div>\n  <div class=\"end\" style=\"color:#e1ebf2;background-color:#040e19\"><a href=\"https://xn--80afcsrlra.xn--p1ai/\" rel=\"noopener noreferrer\" target=\"_blank\">Официальный сайт <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a href=\"#home\">Наверх <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</footer>\n<dialog id=\"dialog\" aria-labelledby=\"dialog-name\">\n  <div class=\"sheet\"><button type=\"button\" class=\"close\" aria-label=\"Закрыть\" autofocus><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-x\"/></svg></button><div id=\"body\"></div></div>\n</dialog>\n<div id=\"status\" role=\"status\" aria-live=\"polite\"></div>\n<audio id=\"score\" preload=\"none\" loop src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/library.mp3\"></audio>\n<noscript><a class=\"noscript\" href=\"https://xn--80afcsrlra.xn--p1ai/\">Программы и билеты на сайте Дома Гарри</a></noscript>\n<dialog id=\"dg-viewer\" aria-label=\"Фотоальбом Дома Гарри\" aria-labelledby=\"dg-caption\">\n    <button type=\"button\" class=\"dg-close\" aria-label=\"Закрыть фото\" autofocus>×</button>\n    <div class=\"dg-focus\"></div>\n    <div class=\"dg-ribbon\"><button type=\"button\" aria-label=\"Предыдущий снимок\">←</button><span id=\"dg-caption\" aria-live=\"polite\"></span><button type=\"button\" aria-label=\"Следующий снимок\">→</button></div>\n   </dialog>\n</div></div>";
  root.prepend(styles);
  const page = root.querySelector(".dg-page");
  const body = page.firstElementChild;
  const syncDialog = () => host.toggleAttribute("data-dg-modal", !!root.querySelector("dialog[open]"));
  new MutationObserver(syncDialog).observe(page, {subtree: true, attributeFilter: ["open"]});

  // Keep the source scripts intact. Delegate UI events to this root, but keep
  // native browser events, element creation and visibility on the document.
  const nativeEvents = new Set(["visibilitychange", "DOMContentLoaded", "readystatechange",
    "fullscreenchange", "selectionchange", "scroll", "scrollend", "pointerlockchange"]);
  const locals = {
    body, documentElement: page,
    get activeElement() { return root.activeElement; },
    getElementById: id => root.getElementById(id),
    querySelector: sel => sel === "body" ? body : (sel === "html" || sel === ":root") ? page : root.querySelector(sel),
    querySelectorAll: sel => root.querySelectorAll(sel),
    dispatchEvent: event => root.dispatchEvent(event),
    addEventListener(type, ...args) {
      (nativeEvents.has(type) ? document : root).addEventListener(type, ...args);
    },
    removeEventListener(type, ...args) {
      (nativeEvents.has(type) ? document : root).removeEventListener(type, ...args);
    }
  };
  const scopedDocument = new Proxy(document, {
    get(doc, key) {
      if (Object.prototype.hasOwnProperty.call(locals, key)) return locals[key];
      const value = Reflect.get(doc, key, doc);
      return typeof value === "function" ? value.bind(doc) : value;
    }
  });
  (function (document) {
    // house.js
/* house.js */
(()=>{
'use strict';
const q=s=>document.querySelector(s), modal=q('#dialog'), content=q('#body'), close=q('.close');
const arrow='<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
const mark='<img class="sheet-mark" src="https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/tower.svg" alt="">';
const home='https://xn--80afcsrlra.xn--p1ai/', booking=home+'#bron', tour='https://qtickets.ru/event/215202?base_color=1481a8';
const programs=[
 ['Экскурсия по дому','1 час · от 1 390 ₽ за гостя','Первые полчаса гид проведёт вас по залам четырёх факультетов. Следующие полчаса оставьте на фотографии в мантии и чай с печеньем.','По будням 1 390 ₽, по выходным 1 490 ₽. Дети от 4 до 14 лет приходят со взрослым.','Выбрать сеанс',tour,'Продажа билетов на Qtickets'],
 ['Квесты','от 7 900 ₽ за команду в будни в 12:20','Соберите команду и ищите подсказки среди волшебных вещей. В одном из квестов юным волшебникам предстоит разгадать тайну четырёх факультетов.','У каждого сюжета свои площадка, возраст и размер команды. Сравните их перед записью.','Выбрать квест',home+'kvest'],
 ['Мастер-классы','45 минут · от 1 890 ₽ за гостя','Что вам ближе? Создать свою первую волшебную палочку, сварить зелье или разобраться в древних рунах?','По будням 1 890 ₽, по выходным 2 090 ₽. Можно объединить занятие с экскурсией.','Записаться',booking,'Предварительная запись на сайте Дома Гарри'],
 ['Праздники','от 24 900 ₽ за праздник','В Доме Гарри для вас подготовят банкетную зону на два часа. Мантии и палочки входят в стоимость.','Для праздника в выходные цена от 39 900 ₽. Можно выбрать программу и согласовать дату с администратором.','Подобрать праздник',home+'event#rec2236147281']
];
const option=(text,note,to)=>'<a target="_blank" rel="noopener noreferrer" href="'+to+'"><span>'+text+'<small>'+note+'</small></span>'+arrow+'</a>';
const page=(title,body,cta='',url='',sub='')=>{
 let link=url.startsWith('#')?'<a class="cardlink" href="'+url+'">'+cta+arrow+'</a>':url?'<a class="cardlink" target="_blank" rel="noopener noreferrer" href="'+url+'">'+cta+arrow+'</a>':'';
 return '<h2 id="dialog-name">'+title+'</h2>'+body+link+(sub?'<small class="out">'+sub+'</small>':'')
};
function view(kind){
if(kind==='letter')return mark+page('Вам письмо!','<p>Дорогой гость,</p><p>За красной дверью на Верхней Масловке вас ждут четыре гостиные. Мы уже приготовили для вас мантию. С чего начнём?</p><div class="options wishes"><button data-open="1">Найти тайник'+arrow+'</button><button data-open="2">Сварить зелье'+arrow+'</button><button data-open="3">Собрать друзей'+arrow+'</button></div><p class="signed">Ваш Дом Гарри</p>');
 if(kind==='menu')return page('Дом Гарри','<div class="options"><a href="#programs">Программы'+arrow+'</a><a href="#halls">Залы факультетов'+arrow+'</a><a href="#visit">Билеты и цены'+arrow+'</a><a href="#occasions">Праздники и свидания'+arrow+'</a><a href="#places">Все площадки'+arrow+'</a><a href="#answers">Вопросы и ответы'+arrow+'</a><a href="#guests">Фото гостей'+arrow+'</a><a href="#reviews">Отзывы'+arrow+'</a><a href="#where">Как добраться'+arrow+'</a></div>');
 if(kind==='about')return mark+page('Дом Гарри','<p>Недалеко от метро «Динамо» спрятался дом с четырьмя залами по мотивам факультетов Хогвартса.</p><p>Примерьте мантию, выберите волшебную палочку и отправляйтесь на экскурсию. А если хотите исследовать комнаты в своём темпе, запишитесь на самостоятельное посещение.</p>','Посмотреть программы','#programs');
 if(kind==='where')return mark+page('Как добраться','<p>Москва, ул. Верхняя Масловка, 21</p><p>От метро «Петровский парк» около 5 минут пешком, выход № 4. От «Динамо» около 8 минут, выход № 1.</p><p>Войдите во двор и найдите красную дверь с метлой между вторым и третьим подъездами.</p>','Открыть на карте','https://yandex.ru/maps/org/dom_garri/217734579381/');
 if(kind==='tickets')return mark+page('Билеты и запись','<div class="options">'+option('Экскурсия с гидом','Купить на Qtickets · от 1 390 ₽',tour)+option('Самостоятельный визит','Заявка на сайте · от 890 ₽',booking)+option('Мастер-класс','Заявка на сайте · от 1 890 ₽',booking)+'<a href="#visit">Рассчитать стоимость'+arrow+'</a><a href="#occasions">Праздники и группы'+arrow+'</a></div>','','','Предварительную запись подтверждает администратор.');
 const [name,price,first,last,label,link,sub]=programs[Number(kind)];
 return '<div class="art door-'+kind+'" aria-hidden="true"><div class="picture"><img src="'+['https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/redroom.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/game.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/por.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/cake.webp'][Number(kind)]+'" alt=""></div></div>'+page(name,'<strong>'+price+'</strong><p>'+first+'</p><p>'+last+'</p>',label,link,sub||'На официальном сайте Дома Гарри');
}
function motion(){return !document.documentElement.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches}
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
document.addEventListener('click',ev=>{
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
 on=v;sound.setAttribute('aria-pressed',String(v));sound.setAttribute('aria-label',v?'Выключить музыку':'Включить музыку');word.textContent=v?'Выключить музыку':'Включить музыку'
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
document.querySelectorAll('[data-call]').forEach(b=>b.onclick=()=>show(b.dataset.call));
document.addEventListener('magic-chime',()=>bells([440,659.26,880]));
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&on)track.pause();
 else if(on)track.play().catch(()=>state(false))
});
})();
/* album.js */
(() => {
 'use strict';
 const book=document.querySelector('#dg-viewer'),photos=Array.from(document.querySelectorAll('.dg-print'));
 if(!book||!photos.length)return;
 let index=0,from=0,hallsMode=false;
 const theatre=document.querySelector('.theatre'), rooms=Array.from(theatre.querySelectorAll('.room'));
 const names=Array.from(document.querySelectorAll('[data-hall]'),tab=>tab.textContent.trim());
 document.querySelector('#enlarge-room').addEventListener('click',()=>{
   hallsMode=true;flip(Number(theatre.dataset.room));book.showModal()
 });
 book.addEventListener('close',()=>{hallsMode=false});
 const stage=book.querySelector('.dg-focus'), caption=book.querySelector('#dg-caption');
 function flip(n) {
  stage.dataset.dir=n<index?'prev':'next';
  if(hallsMode){
   index=(n+rooms.length)%rooms.length;
   const populated=theatre.classList.contains('populated') && index===Number(theatre.dataset.room);
   const img=rooms[index].querySelector(populated?'.with-guests':'img')||rooms[index].querySelector('img');
   const full=document.createElement('img');full.alt='Гостиная факультета '+names[index];
   full.src=img.dataset.src||img.currentSrc||img.src;stage.replaceChildren(full);
   caption.textContent=names[index]+' · '+(index+1)+' / '+rooms.length;return
  }
  index=(n+photos.length)%photos.length;
  const src=photos[index], image=src.querySelector('img').cloneNode();
  image.loading='eager';image.removeAttribute('data-src');if(image.dataset.full)image.src=image.dataset.full;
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
/* chapters.js */
(() => {
'use strict';
const q=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const moving=()=>!document.documentElement.classList.contains('still') && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const chime=()=>document.dispatchEvent(new Event('magic-chime'));
const animations=new Set();
function play(element,frames,duration=700,delay=0){
 if(!moving()||!element.animate)return;
 const a=element.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.18,.7,.21,1)'});
 animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a);
 return a
}
new MutationObserver(()=>{if(!moving())animations.forEach(a=>a.cancel())}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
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
const minus=q('#minus'),plus=q('#plus'),less=q('#less'),more=q('#more'),cta=q('#visit-cta'),tickets=cta.dataset.tour;
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
let count=1,adults=0,flip;
function calc(){
 const type=Number(q('[name="format"]:checked').value),day=Number(q('[name="day"]:checked').value),rate=rates[type];
 const hadFocus=document.activeElement,unit=rate[2+day],companions=type===1?0:adults;
 const total=count*unit+companions*500,group=type===0&&count>=10,over=type===0&&count+companions>15;
 q('#party-kind').textContent=type===1?'Гости':'Полные билеты';
 q('#count').value=count;
 q('#adults').hidden=type===1;q('#chaperones').value=companions;
 minus.disabled=count<=1;less.disabled=companions===0;plus.disabled=more.disabled=type===0&&count+companions>=15;
 if(hadFocus?.disabled){
  const next=hadFocus===minus?plus:hadFocus===plus?minus:hadFocus===more?less:more;
  if(!next.disabled)next.focus({preventScroll:true});else (minus.disabled?less:minus).focus({preventScroll:true})
 }
 q('#visit-name').textContent=rate[0];
 q('#duration').textContent=rate[1]+' · '+(day?'Выходные':'Будни');
 q('#sum').textContent=over?'По запросу':money(total);
 q('#math').textContent=over?'На сеансе до 15 гостей':(group?'Без скидки · ':'')+count+' × '+money(unit)+(companions?' + '+companions+' × 500 ₽':'');
 q('#rules').textContent=type===1?'Укажите всех, кому нужен билет, включая взрослых.':type===2?'Для участия взрослого в занятии уточните тариф при записи.':over?'Согласуйте несколько сеансов с администратором.':group?'Групповой тариф от 1 190 ₽ с участника. Точную цену уточните при записи.':'До 15 гостей на сеансе. От 10 участников доступен групповой тариф.';
 const book=type!==0||group||over;
 cta.href=book?'https://xn--80afcsrlra.xn--p1ai/#bron':tickets;
 cta.firstChild.nodeValue=over?'Обсудить сеансы ':group?'Уточнить тариф ':book?'Оставить заявку ':'Купить на Qtickets ';
 q('#visit-info').textContent=book?'В форме Дома Гарри укажите программу, дату и число гостей. Запись подтвердит администратор.':'На Qtickets выберите дату и билеты заново. Цена и места зависят от сеанса.';
 flip?.cancel();flip=play(q('#sum'),[{transform:'translateY(3px)',opacity:.8},{transform:'none',opacity:1}],190)
}
minus.onclick=()=>{count=Math.max(1,count-1);calc()};
plus.onclick=()=>{count++;calc()};
less.onclick=()=>{adults=Math.max(0,adults-1);calc()};
more.onclick=()=>{adults++;calc()};
q('.preferences').addEventListener('change',()=>{calc();chime()});calc();
addEventListener('pageshow',calc);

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
}
})();
/* wonder.js */
(() => {
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement;
 const reduced=()=>root.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const home='https://xn--80afcsrlra.xn--p1ai/';
 const occasions=[
  [q('.event-copy p').textContent,q('.event-copy strong').textContent,'Программы и даты','event#rec2236147281'],
  ['Квест для двоих, полчаса с фотографом и подарок для пары. Вся встреча занимает один час.','14 900 ₽ за двоих','Записаться вдвоём','#bron'],
  ['Соберите друзей в отдельной гостиной или устройте фотосессию. Зал для торжества лучше выбрать за три или четыре недели.','Стоимость зависит от зала','Посмотреть залы','halls'],
  ['Соберите от 10 участников на групповую экскурсию. На одном сеансе до 15 мест. Время и состав группы согласуйте с администратором.','от 1 190 ₽ с участника','Оставить заявку','#bron']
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
    update(arr[i],i);document.dispatchEvent(new Event('magic-chime'))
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
})();
(()=>{const q=s=>document.querySelector(s);
// Follow the price link to the exact weekday offer. Ordinary navigation preserves choices.
 q('a.from').addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
  q('[name="day"][value="0"]').checked=true;
  const unguided=q('[name="format"][value="1"]');unguided.checked=true;
  unguided.dispatchEvent(new Event('change',{bubbles:true}))
 });
 
})();
/* live.js */
/* Real photographs stay legible without motion. Never gate ticket links behind effects. */
(() => {
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement;
 // Keep the first view independent of the album and the four halls.
 function paint(img){
   if(!img?.dataset.src)return;
   img.loading='eager';
   img.src=img.dataset.src;
   img.removeAttribute('data-src');
 }
 const wanted=img=>!img.closest('.spot[hidden]') && (!img.closest('.room') || img.closest('.room0')&&!img.classList.contains('with-guests'));
 let lazy;
 function watch(margin){
   lazy?.disconnect();
   lazy=new IntersectionObserver((entries,observer)=>{
     for(const e of entries)if(e.isIntersecting){
       paint(e.target);observer.unobserve(e.target)
     }
   },{rootMargin:margin});
   all('img[data-src]').filter(wanted).forEach(img=>lazy.observe(img))
 }
 watch('0px 0px 64px 0px');
 window.addEventListener('scroll',()=>watch('340px 0px 490px 0px'),{passive:true,once:true});
 // Start the destination's photos on the same input frame as an anchor jump.
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');
   if(a && a.hash && /^#[a-z-]+$/.test(a.hash)){
     const section=q(a.hash);
     section?.querySelectorAll('img[data-src]').forEach(img=>{if(wanted(img))paint(img)});
   }
   const photo=e.target.closest('.dg-print,.program')?.querySelector('img');
   if(photo)paint(photo);
 },true);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const quiet=()=>reduced.matches || root.classList.contains('still');
 const running=new Set();
 const shine=(el,frames,ms,delay=0)=>{
   if(quiet()||!el.animate)return;
   const anim=el.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.16,.76,.24,1)',fill:'backwards'});
   running.add(anim);
   anim.onfinish=anim.oncancel=()=>running.delete(anim);
 };
 const stop=()=>{if(quiet())running.forEach(a=>a.cancel())};
 new MutationObserver(stop).observe(root,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',stop);
 const hall=q('.theatre'), company=q('#company');
 function occupancy(yes){
   paint(hall.querySelector('.room'+hall.dataset.room+(yes?' .with-guests':' img')));
   hall.classList.toggle('populated',yes);
   company.setAttribute('aria-pressed',String(yes));
   company.querySelector('span').textContent=yes?'Показать интерьер':'Показать с гостями';
 }
 new MutationObserver(()=>{
   company.hidden=!['0','2'].includes(hall.dataset.room);
   occupancy(false);
 }).observe(hall,{attributes:true,attributeFilter:['data-room']});
 company.addEventListener('click',()=>{
   occupancy(!hall.classList.contains('populated'));
   document.dispatchEvent(new Event('magic-chime'));
 });
 const occasion=q('#occasions'), photo=q('.banquet img');
 const stills=['https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/birthday.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/red-medium.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/table.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue.webp'];
 const titles=['День рождения в Доме Гарри','Вечер вдвоём','Зал для друзей','Всем классом'];
 let serial=0;
 all('[data-occasion]').forEach((btn,i)=>btn.addEventListener('click',async ()=>{
   let current=++serial;
   
   occasion.dataset.event=i;
   q('#oc-title').textContent=titles[i];
   photo.removeAttribute("data-src");photo.src=stills[i];
   try{await photo.decode()}catch{}
   if(current===serial)shine(photo,[{opacity:.42,transform:'scale(1.055)'},{opacity:1,transform:'scale(1)'}],790)
 }));
 const entrance=new IntersectionObserver(events=>events.forEach(e=>{
   if(!e.isIntersecting)return;
   const el=e.target;
   entrance.unobserve(el);
   if(el.classList.contains('dg-album')){
     all('.dg-print img').forEach((frame,i)=>shine(frame,[{opacity:.35,transform:'translateY(25px) rotate(-5deg)'},{opacity:1,transform:'none'}],730,i*74));
   }else if(el.matches('.banquet')){
     shine(el,[{clipPath:'inset(5% 10% round 44% 44% 0 0)'},{clipPath:'inset(0 round 0 0 0 0)'}],1120)
   }else shine(el,[{opacity:.42,transform:'translateY(18px)'},{opacity:1,transform:'none'}],740);
 }),{threshold:.12});
 all('.dg-album,.banquet').forEach(el=>entrance.observe(el));
 const lightbox=q('#dg-viewer');
 new MutationObserver(()=>{
   const image=lightbox.querySelector('.dg-focus img');
   if(image)shine(image,[{opacity:.5,transform:image.parentElement.dataset.dir==='prev'?'translateX(-22px) scale(.99)':'translateX(22px) scale(.99)'},{opacity:1,transform:'none'}],360)
 }).observe(lightbox.querySelector('.dg-focus'),{childList:true});
})();
/* Leave the first paint to the photograph and controls. */
(() => {
 let started = false;
 function lightTheScene(){
   if(started)return;
   started=true;
   document.removeEventListener('click',onInput,true);
const sceneDialogs=[...document.querySelectorAll('dialog')];
const onCoverChange=[];
const isCovered=()=>document.hidden||sceneDialogs.some(dialog=>dialog.open);
let sceneCovered=isCovered();
function updateCover(){
 const covered=isCovered();
 if(covered===sceneCovered)return;
 sceneCovered=covered;
 for(const update of onCoverChange)update()
}
const modalObserver=new MutationObserver(updateCover);
for(const el of sceneDialogs)modalObserver.observe(el,{attributeFilter:['open']});
document.addEventListener('visibilitychange',updateCover);
const ambient=[...document.querySelectorAll('.hero,.flight,.theatre,.door-scene,.volume,.banquet,.town')];
const inView=new Set();
function updateAmbient(){
 for(const el of ambient)el.classList.toggle('dormant',sceneCovered||!inView.has(el))
}
const ambientObserver=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)inView.add(e.target);else inView.delete(e.target)
 }
 updateAmbient()
});
for(const el of ambient)ambientObserver.observe(el);
onCoverChange.push(updateAmbient);
/* mail.js */
/* The wind carries sealed letters behind the courier. All motion uses scene time. */
(()=>{
'use strict';
const hero=document.querySelector('.hero');
const {PI,sin,cos,min,max}=Math;
// Period, phase, scale and four control points, ordered from distant to near.
const wide=[
[16,.43,.42,1.07,.59,.97,.62,.94,.46,1.07,.36],
[18,.64,.58,.23,1.03,.41,.86,.54,.92,.49,.69],
[14,.54,.63,.127,.91,.068,.84,.01,.68,-.05,.44],
[14,.7,.39,.45,.28,.36,.19,.25,.13,.16,.17]
];
const narrow=[
[14,.44,.47,1.08,.54,.98,.46,.94,.37,1.06,.28],
[12,.69,.57,-.06,.25,-.01,.41,.05,.52,.24,.50]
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
/* scene.js */
/* One canvas for atmospheric light. All coordinates refer to the uncut landscape. */
(()=>{
'use strict';
const q=s=>document.querySelector(s), hero=q('.hero'),sky=q('#sky'), ctx=sky.getContext('2d'),
      img=q('#castle'), post=q('#letter'), pause=q('#motion'), root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let manualPause=root.classList.contains('still');
let still=manualPause||reduce.matches, visible=false, w,h,iw,ih,ix,iy,ex,ey,small,dpr;
let letterWidth=0,t=0,last=0,departure=0,frameId=0,p={x:0,y:0,dx:0,dy:0}, trail=[], burst=[];
const {PI,sin,cos,pow,min,max,random:r}=Math, range=(a,b)=>a+r()*(b-a),clamp=x=>max(0,min(1,x));
function bloom(stops) {
 const c=document.createElement('canvas');c.width=c.height=128;
 const b=c.getContext('2d'),g=b.createRadialGradient(64,64,0,64,64,64);
 stops.forEach(([s,v])=>g.addColorStop(s,v));b.fillStyle=g;b.fillRect(0,0,128,128);return c;
}
const light=bloom([[0,'#fffae7'],[.065,'#fff7c0'],[.15,'#ffce5cbd'],[.37,'#ff922f45'],[1,'#ff700000']]);
const dust=Array.from({length:96},()=>[r(),r(),r(),r(),r()]);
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
 const width=Math.round(w*dpr),height=Math.round(h*dpr);
 if(sky.width!==width)sky.width=width;
 if(sky.height!==height)sky.height=height;
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const scale=max(ar.width/1672,ar.height/941),hold=parseFloat(getComputedStyle(img).objectPosition)/100;
 iw=1672*scale;ih=941*scale;iy=ar.top-rect.top;ix=ar.left-rect.left+(ar.width-iw)*hold;
 ex=b.left+b.width*.50-rect.left;ey=b.top+b.height*.50-rect.top;small=w<=680||w/h<=.8;
 if(still&&visible&&!sceneCovered)render()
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
ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
if(!still)for(const [a,b,z,f,v] of dust){
 const u=(b+t*(.015+.009*z))%1,x=w*a+sin(t*.72+v*12)*10+p.x*19*z,y=h*(1-u)+p.y*10*z;
 if(small?y<h*.4&&x>w*.1&&x<w*.89:x>w*.46&&x<w*.94&&y<h*.78)continue;
 const opacity=sin(u*PI)*(.24+.19*sin(2*t+f*10))*(.44+z);
 point(x,y,3+6*v,opacity);
 if(f>.92)star(x,y,2+6*z,opacity)
}
 if(hero.mail)hero.mail({ctx,t,still,w,h,small,ex,ey,pointer:p});
 if(hero.courier){
  ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  hero.courier({ctx,t:t-departure,still,w,h,small,ex,ey,lunar:[w*.96,h*(small?.19:.36)],pointer:p,point,star});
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
 if(still||!visible||sceneCovered)return;
 const delta=last?min(.06,(now-last)/1000):0;
 last=now;t+=delta;p.x+=(p.dx-p.x)*delta*4;p.y+=(p.dy-p.y)*delta*4;
 trail=trail.filter(pt=>pt.b>t-.8);burst=burst.filter(pt=>pt.b>t-1.21);
 render();frameId=requestAnimationFrame(tick)
}
function sync(){
 last=0;
 if(still||sceneCovered||!visible){
  cancelAnimationFrame(frameId);frameId=0;
  if(still&&visible&&!sceneCovered)render()
 }
 else if(!frameId)frameId=requestAnimationFrame(tick);
}
function setStill(v){
 still=v;root.classList.toggle('still',v);pause.setAttribute('aria-pressed',String(v));
 pause.setAttribute('aria-disabled',String(reduce.matches));
 pause.title=reduce.matches?'Анимация отключена в настройках устройства':v?'Включить анимацию':'Остановить анимацию';
 pause.setAttribute('aria-label',pause.title);
 if(v){
  for(const area of document.querySelectorAll('.hero,.programs,#dialog')){
   for(const a of area.getAnimations({subtree:true}))if(!('animationName' in a))a.cancel()
  }
  trail=[];burst=[]
 }
 sync();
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
pause.addEventListener('click',()=>{
 if(!reduce.matches){manualPause=!still;setStill(manualPause)}
});
reduce.addEventListener('change',()=>setStill(manualPause||reduce.matches));
new MutationObserver(()=>{
 const requested=root.classList.contains('still');
 if(requested!==still){manualPause=requested;setStill(manualPause||reduce.matches)}
}).observe(root,{attributeFilter:['class']});
new ResizeObserver(measure).observe(hero);img.addEventListener('load',measure);
window.addEventListener('resize',measure);
new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;sync()}).observe(hero);
onCoverChange.push(sync);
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
document.querySelectorAll('.program').forEach(el=>cards.observe(el));
})();
/* courier.js */
(()=>{
'use strict';
const q=s=>document.querySelector(s), hero=q('.hero'),owl=q('#courier'),post=q('#letter'),replay=q('#replay');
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
const startX=w*.976;
const x=mix(startX,xEnd,s)+w*peak*(small?-.027+.023*sin(1.7*u):-.036+.042*sin(1.75*u));
const maxSize=small?min(w*.17,h*.092):min(w*.092,h*.175);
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
/* journey.js */
/* The route is measured in CSS pixels. Its path, key and highlight share one curve. */
(()=>{
'use strict';
const q=selector=>document.querySelector(selector);
const root=document.documentElement, curtain=q('.passage'), hero=q('#home'), flight=q('.flight');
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
  if(!sticky&&curtain.contains(document.activeElement))hero.focus({preventScroll:true});
  curtain.hidden=!sticky
 }
 const h=innerHeight,quiet=calm();
 if(sceneCovered||quiet||bounds.top>=h||bounds.bottom<=0){
  if(request)cancelAnimationFrame(request);
  request=0;entered=false;
  if(quiet&&point!==.5){point=.5;drawKey(point)}
  return
 }
 goal=.065+.875*limit((h-bounds.top-bounds.height*.46)/h);
 if(!entered){point=goal;entered=true;drawKey(point);return}
 if(!request&&Math.abs(goal-point)>.0005){previous=performance.now();request=requestAnimationFrame(tick)}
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
onCoverChange.push(move);
reduce.addEventListener('change',move);
addEventListener('popstate',()=>{
 if(q('#dialog').open)q('#dialog').close();
 const to=document.getElementById(location.hash.slice(1));
 if(to)to.focus({preventScroll:true})
});
new MutationObserver(move).observe(root,{attributes:true,attributeFilter:['class']});
})();
/* spell.js */
(()=>{
'use strict';
const stage=document.querySelector('.theatre');
if(!stage||stage.querySelector('.spell'))return;
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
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
 if(calm()||!visible||sceneCovered)return;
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
  if(t>2.42||!visible||calm()||sceneCovered){stop();return}
  c.clearRect(0,0,w,h);
  const approach=smooth(t/.42),leave=smooth((t-1.22)/.69);
  const n=Math.round(clamp((t-.42)/.8)*180),[px,py]=line[n];
  const x=px+(w*1.1-px)*(1-approach+leave),y=py+(floor-py)*(1-approach+leave)-scale*68*Math.sin(Math.PI*approach)+scale*18*Math.sin(Math.PI*leave);
  const pulse=Math.exp(-((t-1.1)**2)/.024),DomGarriLiveInk=smooth((t-.46)/.6)*(1-smooth((t-1.25)/.77));
  c.globalCompositeOperation='lighter';
  glow(tint,cx,cy,310*scale,.45*DomGarriLiveInk+.38*pulse);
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
   c.strokeStyle=col;c.lineWidth=width;c.globalAlpha=DomGarriLiveInk*opacity;c.stroke(glyph)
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
 if(sceneCovered||calm())stop();
 else if(visible&&!entered)cast(false)
}
new MutationObserver(check).observe(root,{attributes:true,attributeFilter:['class']});
reduce.addEventListener?.('change',check);
onCoverChange.push(check);
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{
  const e=entries[entries.length-1];visible=e.isIntersecting;
  if(!visible)stop();else if(e.intersectionRatio>=.38)check()
 },{threshold:[0,.38]});
 io.observe(stage)
}else{visible=true;check()}
})();
/* effects.js */
(() => {
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const silent=()=>reduce.matches||root.classList.contains('still');
 // A single visibility-controlled scheduler for small local effects.
 const {PI,sin,cos,min,max,exp,abs}=Math,turn=PI*2;
 const clip=t=>max(0,min(1,t)),ease=t=>clip(t)**2*(3-2*clip(t)),frac=v=>v-Math.floor(v);
 const scenes=new Map();
 const active=s=>s.show&&s.t<s.until;
 let timer=0,previous=0;
 function schedule(){
  if(sceneCovered||silent()||![...scenes.values()].some(active)){
   cancelAnimationFrame(timer);timer=previous=0;return;
  }
  if(!timer)timer=requestAnimationFrame(loop)
 }
 function loop(now){
  const dt=previous?min(.065,(now-previous)/1000):0;
  previous=now;
  let more=false;
  for(const s of scenes.values()){
   if(!active(s))continue;
   s.t+=dt;
   if(s.t>=s.until){
    s.canvas.width=s.canvas.height=1;
    continue
   }
   more=true;
   if(s.t-s.last<1/46)continue;
   s.last=s.t;paint(s)
  }
  if(more)timer=requestAnimationFrame(loop);
  else timer=previous=0
 }
 function paint(s){
  if(!s.w||!s.h)return;
  s.g.clearRect(0,0,s.w,s.h);s.g.save();s.draw(s.g,s.t,s.w,s.h,s);s.g.restore()
 }
 function fit(s){
  if(sceneCovered||silent()||!active(s))return;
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
 });
 const sizing=new ResizeObserver(entries=>entries.forEach(e=>{const s=scenes.get(e.target);if(s.show)fit(s)}));
 function scene(el,draw,canvas,until=Infinity){
  if(!canvas){
   canvas=document.createElement('canvas');canvas.className='scene-ink';
   canvas.setAttribute('aria-hidden','true');el.appendChild(canvas)
  }
  const s={el,draw,canvas,until,g:canvas.getContext('2d'),t:0,last:-1,flash:-8,id:0};
  scenes.set(el,s);observer.observe(el);sizing.observe(el);return s
 }
 function reset(){
  for(const s of scenes.values())if(active(s))fit(s);
  schedule()
 }
 onCoverChange.push(reset);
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
 },null,k*.15+.18+1.58*1.17));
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
 }
 function onInput(e){
   if(e.target.closest('#motion,#replay'))lightTheScene();
 }
 document.addEventListener('click',onInput,true);
 requestAnimationFrame(()=>requestAnimationFrame(lightTheScene));
})();
/* Local enhancements, scoped by the T123 shell. */
(()=>{
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const quiet=()=>reduce.matches||root.classList.contains('still');
 const active=new Map();
 function stop(){if(quiet()){active.forEach(a=>a.cancel());active.clear()}}
 new MutationObserver(stop).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',stop);
 function play(node,frames,ms,delay=0,ease='cubic-bezier(.19,.89,.26,1)'){
   if(!node?.animate||quiet())return;
   active.get(node)?.cancel();
   const a=node.animate(frames,{duration:ms,delay,fill:'backwards',easing:ease});
   active.set(node,a);
   a.oncancel=a.onfinish=()=>{if(active.get(node)===a)active.delete(node)}
 }
 const arrive=(node,i=0)=>play(node,[{transform:'translateY(17px)',opacity:.18},{transform:'translateY(0)',opacity:1}],690,65*i);
 const list=all('[data-place]'),pins=all('[data-pin]'),spots=all('.spot'),locations=q('.locations');
 function paint(img){
   if(!img?.dataset.src)return;
   img.loading='eager';img.src=img.dataset.src;img.removeAttribute('data-src');
 }
 const sky=q('.sky-route'),arc=sky.querySelector('.arc'),star=sky.querySelector('.traveller');
 function flight(from,to){
   if(quiet()||from===to||!star.animate)return;
   const point=n=>[parseFloat(pins[n].style.left)*10,parseFloat(pins[n].style.top)*10];
   const [x,y]=point(from),[a,b]=point(to);
   const cx=Math.max(100,Math.min(900,(x+a)/2+(b-y)*.34)),cy=Math.max(75,Math.min(920,(y+b)/2-(a-x)*.34));
   arc.setAttribute('d','M'+x+' '+y+' Q'+cx+' '+cy+' '+a+' '+b);
   const frames=[];
   for(let i=0;i<=26;i++){
     const t=i/26,u=1-t,tx=u*u*x+2*u*t*cx+t*t*a,ty=u*u*y+2*u*t*cy+t*t*b;
     frames.push({transform:'translate('+tx+'px,'+ty+'px) rotate('+Math.round(155*t)+'deg)',opacity:Math.min(1,t*9,u*9)})
   }
   play(star,frames,890,0,'cubic-bezier(.36,0,.26,1)');
   play(arc,[{opacity:.1,strokeDashoffset:1},{opacity:.95,strokeDashoffset:.28,offset:.46},{opacity:.65,strokeDashoffset:0,offset:.73},{opacity:0,strokeDashoffset:0}],1190,0,'linear');
   play(pins[to],[{boxShadow:'0 0 0 0 #f4c778c2'},{boxShadow:'0 0 0 16px #f4c77800'}],670,690)
 }
 let revision=0;
 function choose(i,source){
   const next=spots[i],img=next.querySelector('img'),token=++revision;
   const prev=Number(locations.dataset.active);
   paint(img);
   locations.dataset.active=i;
   [list,pins].forEach(set=>set.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k))));
   spots.forEach((node,k)=>node.hidden=i!==k);
   play(pins[i].querySelector('span'),[{transform:'scale(.83)'},{transform:'scale(1.13)',offset:.46},{transform:'scale(1)'}],490);
   if(i!==prev){
     flight(prev,i);
     arrive(next.querySelector('.spot-text'));
     const display=()=>{if(token===revision)play(img,[{opacity:.42,transform:'scale(1.038)'},{opacity:1,transform:'scale(1)'}],760)};
     if(img.decode)img.decode().then(display,()=>{});else display()
   }
   if(source&&innerWidth<=760){
     const box=q('.map-box'),y=box.getBoundingClientRect(),bottom=next.getBoundingClientRect().bottom;
     if(y.top<56||bottom>innerHeight+6)box.scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'})
   }
 }
 [list,pins].forEach(set=>set.forEach((btn,i)=>{
   btn.addEventListener('click',e=>choose(i,e.detail?btn:null));
   btn.addEventListener('keydown',e=>{
     const dx={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
     if(!dx)return;
     e.preventDefault();const n=(i+dx+set.length)%set.length;
     choose(n,null);set[n].focus()
   })
 }));
 const more=q('.more-reviews'),holder=q('#ya-holder');
 more.addEventListener('click',()=>{
   const open=holder.hidden;
   holder.hidden=!open;more.setAttribute('aria-expanded',String(open));
   more.textContent=open?'Скрыть отзывы':'Читать здесь';
   if(open){
     if(!holder.firstChild){
       const frame=document.createElement('iframe');
       frame.title='Отзывы о Доме Гарри на Яндекс Картах';
       frame.referrerPolicy='no-referrer';
       frame.src='https://yandex.ru/maps-reviews-widget/217734579381?comments';
       holder.appendChild(frame)
     }
     arrive(holder)
   }
 });
 const targets=new Map();
 const onview=(selector,fn)=>{const el=q(selector);if(el)targets.set(el,fn)};
 onview('#duration-route',el=>el.classList.add('visible-time'));
 onview('.map-box',()=>{if(!revision)flight(3,0);pins.forEach((pin,i)=>play(pin.querySelector('span'),[{transform:'scale(.55)',opacity:.2},{transform:'scale(1.09)',opacity:1,offset:.55},{transform:'scale(1)'}],580,i*105))});
 onview('.quotes',el=>[...el.children].forEach((node,i)=>arrive(node,i)));
 onview('.friends ul',el=>[...el.children].forEach((node,i)=>arrive(node,i)));
 onview('footer',el=>arrive(el.querySelector('.brand')));
 onview('#where',el=>play(el.querySelector('.gold .icon'),[{transform:'translateY(-9px)'},{transform:'translateY(1px)',offset:.65},{transform:'none'}],640,250));
 const entries=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
   if(isIntersecting){entries.unobserve(target);targets.get(target)(target)}
 }),{threshold:.08});
 targets.forEach((fn,el)=>entries.observe(el));
 all('.questions details').forEach(el=>el.addEventListener('toggle',()=>{
   if(el.open)play(el.querySelector('p'),[{opacity:.35,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],320)
 }));
 
})();

/* One open programme and one ticket calculation, inside the same T123 root. */
(()=>{
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,buttons=all('.offer'),panels=all('.offer-detail');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:760px)');
 const animations=new Set();
 const canPlay=()=>!reduced.matches&&!root.classList.contains('still')&&!document.hidden;
 const pause=()=>{if(!canPlay()||q('dialog[open]'))for(const a of animations)a.cancel()};
 new MutationObserver(pause).observe(root,{attributes:true,attributeFilter:['class']});
 for(const dialog of all('dialog'))new MutationObserver(pause).observe(dialog,{attributes:true,attributeFilter:['open']});
 reduced.addEventListener('change',pause);
 document.addEventListener('visibilitychange',pause);
 function motion(el,keyframes,ms,delay=0){
  if(!el?.animate||!canPlay()||q('dialog[open]'))return;
  const a=el.animate(keyframes,{duration:ms,delay,fill:'backwards',easing:'cubic-bezier(.2,.82,.22,1)'});
  animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a)
 }
 let version=0;
 function choose(i){
  if(!panels[i].hidden)return;
  const serial=++version;
  const target=buttons[i],body=panels[i],img=body.querySelector('img');
  img.loading='eager';if(!img.hasAttribute('src'))img.src=img.dataset.shot;
  img.removeAttribute('data-src');
  buttons.forEach((b,j)=>{b.setAttribute('aria-expanded',String(j===i));panels[j].hidden=j!==i});
  if(mobile.matches){
   const b=target.getBoundingClientRect();
   if(b.top<66||b.bottom+Math.min(420,innerHeight*.63)>innerHeight)target.scrollIntoView({block:'start',behavior:'instant'})
  }
  motion(body.querySelector('.offer-copy'),[{opacity:.48,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],380);
  const reveal=()=>{
   if(version!==serial)return;
   motion(img,[{opacity:.52,transform:'scale(1.055)'},{opacity:1,transform:'scale(1)'}],810);
   motion(body.querySelector('i'),[{transform:'translateX(-105%)',opacity:0},{opacity:.6,offset:.34},{transform:'translateX(110%)',opacity:0}],1040)
  };
  if(img.decode)img.decode().then(reveal,()=>{});else reveal();
 }
 buttons.forEach((btn,i)=>{
   btn.addEventListener('click',()=>choose(i));
   btn.addEventListener('keydown',e=>{
    const n=({Home:0,End:buttons.length-1,ArrowDown:(i+1)%buttons.length,ArrowUp:(i+buttons.length-1)%buttons.length})[e.key];
    if(n===undefined)return;e.preventDefault();buttons[n].focus();
   })
 });
 const plain=e=>!(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button);
 for(const a of all('a[data-format]'))a.addEventListener('click',e=>{
   if(!plain(e))return;
   const option=q('input[name="format"][value="'+a.dataset.format+'"]');
   option.checked=true;option.dispatchEvent(new Event('change',{bubbles:true}))
 });
 for(const a of all('[data-goto-feast]'))a.addEventListener('click',e=>{
   if(plain(e)&&!q('[data-occasion="0"][aria-pressed="true"]'))q('[data-occasion="0"]').click()
 });
 const bill=q('.playbill');
 const appear=new IntersectionObserver(items=>{
  if(!items.some(e=>e.isIntersecting))return;
  appear.disconnect();
  
  motion(q('.arch-photo img'),[{transform:'scale(1.06)'},{transform:'scale(1)'}],1450);
  buttons.forEach((b,i)=>motion(b.querySelector('span'),[{opacity:.55,transform:'translateX(-10px)'},{opacity:1,transform:'translateX(0)'}],570,i*55));
 },{threshold:.12});
 appear.observe(bill);
})();

/* A short travelling highlight follows the brass moulding, once per selection. */
(()=>{
 const root=document.documentElement,bill=document.querySelector('.playbill');
 const paths=[...bill.querySelectorAll('.tracery path')],gem=bill.querySelector('.arc-frame .icon');
 const quiet=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width:760px)');
 let effects=[];
 const clear=()=>{effects.forEach(a=>a.cancel());effects=[]};
 function ignite(){
   clear();
   if(root.classList.contains('still')||quiet.matches||narrow.matches||document.hidden||document.querySelector('dialog[open]')||!gem.animate)return;
   for(const p of paths)effects.push(p.animate([{strokeDashoffset:'.2',opacity:0},{opacity:1,offset:.29},{opacity:.95,offset:.77},{strokeDashoffset:'-1',opacity:0}],{duration:1200,easing:'cubic-bezier(.27,.65,.32,.99)'}));
   effects.push(gem.animate([{scale:'1',filter:'brightness(1)'},{scale:'1.22',filter:'brightness(1.7)',offset:.3},{scale:'1',filter:'brightness(1)'}],{duration:580,delay:648,easing:'ease-out'}))
 }
 const first=new IntersectionObserver(events=>{if(events.some(e=>e.isIntersecting)){ignite();first.disconnect()}},{threshold:.28});
 first.observe(bill);
 const controls=bill.querySelectorAll('button.offer');
 const change=new MutationObserver(ignite);
 controls.forEach(b=>change.observe(b,{attributeFilter:['aria-expanded']}));
 quiet.addEventListener('change',clear);document.addEventListener('visibilitychange',clear);
 new MutationObserver(clear).observe(root,{attributeFilter:['class']});
 for(const dialog of document.querySelectorAll('dialog'))new MutationObserver(clear).observe(dialog,{attributeFilter:['open']});
})();

  })(scopedDocument);
  syncDialog();

  // Native fragment navigation does not find IDs inside a shadow tree.
  function anchor(hash, scroll) {
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { id = hash.slice(1); }
    const target = id && root.getElementById(id);
    root.querySelector("[data-dg-target]")?.removeAttribute("data-dg-target");
    if (!target) return;
    target.setAttribute("data-dg-target", "");
    if (scroll) {
      if (target.hasAttribute("tabindex")) target.focus({preventScroll: true});
      target.scrollIntoView({behavior: "instant"});
    }
  }
  window.addEventListener("hashchange", () => anchor(location.hash, true));
  root.addEventListener("click", event => {
    if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || link.target || link.hasAttribute("download")) return;
    if (event.defaultPrevented) anchor(location.hash, false);
    else if (link.hash === location.hash) anchor(link.hash, true);
  });
  if (location.hash) requestAnimationFrame(() => anchor(location.hash, true));
  host.dataset.dgReady = "true";
})();
