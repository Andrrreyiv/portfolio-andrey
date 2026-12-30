// Trusted, local source code bundled at build time. No HTML fetch or eval.
(() => {
  "use strict";
  const host = document.getElementById("dom-garri-live");
  if (!host || !host.attachShadow || host.dataset.dgReady==="true") return;
  const root = host.shadowRoot || host.attachShadow({mode:"open"});
  const styles = document.createElement("style");
  styles.textContent = ".dg-page{all:initial;display:block;direction:ltr}*{box-sizing:border-box}.dg-page{--night:#040e19;--gold:#edc580;--warm:#ffe0a6;--paper:#fff6e3;--edge:clamp(22px,5.4vw,112px);--ease:cubic-bezier(.22,1,.36,1);color-scheme:dark;scroll-behavior:smooth}.dg-document{margin:0;background:#040e19;background:var(--night);color:var(--paper);font:500 16px/1.5 DomGarriLiveManrope,sans-serif}.dg-page:has(dialog[open]){overflow:hidden}.dg-document,button,a{-webkit-tap-highlight-color:transparent}button,a{color:inherit;font:inherit;cursor:pointer;touch-action:manipulation}button{border:0;background:none;padding:0}a{text-decoration:none}button:focus-visible,a:focus-visible{outline:2px solid #ffc756;outline-offset:6px}button:active,a:active{filter:brightness(.88)}p,h1,h2{margin:0}img{display:block;max-width:100%;height:auto}.defs{position:absolute;width:0;height:0}.icon{width:24px;height:24px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}.skip,.noscript{position:fixed;top:14px;left:15px;z-index:20;background:#18364c;padding:12px}.skip:not(:focus){transform:translateY(-165%)}.hero{height:100vh;height:100svh;min-height:640px;position:relative;overflow:hidden;isolation:isolate;background:#021120}.landscape,.shade,#sky{position:absolute;inset:0;pointer-events:none;overflow:hidden}.landscape{z-index:-3}#sky{z-index:-1;width:100%;height:100%}#castle{position:absolute;max-width:none;top:8%;width:100%;height:94%;object-fit:cover;object-position:68% 0;mask-image:linear-gradient(180deg,transparent,#000 6%)}.shade{background:linear-gradient(180deg,rgba(0,8,18,.74),rgba(2,13,25,.25) 13%,transparent 27%,transparent 73%,rgba(1,10,19,.3) 87%,var(--night) 100%),linear-gradient(90deg,rgba(0,9,20,.43) 0%,rgba(1,12,25,.31) 35%,transparent 63%)}.mast,.bar,.tools,.brand,.mast nav,.switches,.address,#sound,.wave,.outline,.gold,.motif,.end,.more,.end a{display:flex;align-items:center}.mast,.bar{position:absolute;left:var(--edge);right:var(--edge);justify-content:space-between;z-index:3}.mast{top:0;height:clamp(86px,11.8svh,124px)}.brand{gap:12px;font:700 clamp(20px,1.53vw,26px)/.93 DomGarriLiveManor,serif;text-transform:uppercase;letter-spacing:.045em}.brand img{width:clamp(42px,3.55vw,65px)}.mast nav,.down{position:absolute;left:50%;transform:translateX(-50%)}.mast nav{gap:clamp(14px,1.9vw,38px);font-size:clamp(14px,1.05vw,18px)}.mast nav .icon{width:10px;height:15px;color:var(--gold)}.mast nav button,.mast nav a,.bar button{padding-block:12px;transition:color .25s}.mast nav :is(a,button):hover,.bar button:hover,.end a:hover{color:var(--gold)}.outline,.gold,.cardlink{--cut:polygon(0 10px,10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px));position:relative;isolation:isolate;justify-content:center;gap:12px;clip-path:var(--cut);font-weight:700;transition:transform .35s var(--ease),filter .3s}.outline{padding:14px clamp(21px,1.9vw,32px);font-size:clamp(14px,1.06vw,18px);color:var(--warm);background:var(--gold)}.outline:before{content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--cut);background:#071827;transition:background .3s}.outline:hover:before{background:#193446}.outline .icon{width:21px;transform:rotate(-16deg)}.hamburger{display:none}.cover{position:absolute;left:5.25%;width:42%;max-width:850px;top:49.9%;transform:translateY(-50%);display:flex;align-items:center;flex-direction:column;text-align:center}.cover h1{width:min(100%,78svh);position:relative;filter:drop-shadow(0 8px 17px #0007)}.cover h1 img{width:100%}.cover p{font:500 clamp(22px,1.93vw,35px)/1.3 DomGarriLiveManor,serif;letter-spacing:.005em;color:#fff4df;margin:clamp(10px,1.7svh,24px) auto clamp(23px,3.9svh,52px);text-shadow:0 2px 6px #000,0 1px 15px #03101a}.gold,.cardlink{width:max-content;padding:clamp(17px,2.1svh,26px) clamp(30px,2.75vw,57px);font-size:clamp(15px,1.16vw,20px);color:#281801;gap:21px;line-height:1.5;background:linear-gradient(113deg,#ba8645,#f7d99b 21%,#ffe4a8 47%,#dba857 88%,#f6d590)}.gold:before,.gold:after,.cardlink:before,.cardlink:after{content:\"\";position:absolute;inset:4px;clip-path:var(--cut);background:#805222b0;z-index:-1}.gold:after,.cardlink:after{inset:5px;background:inherit}.gold .icon,.cardlink .icon{width:28px;transition:transform .45s var(--ease)}.gold:hover,.cardlink:hover{transform:translateY(-3px);filter:brightness(1.09)}.gold:hover .icon,.cardlink:hover .icon,.program:hover .more .icon{transform:translateX(6px)}.outline:focus-visible,.gold:focus-visible,.cardlink:focus-visible{outline:3px solid #fff;outline-offset:-7px}#letter{position:absolute;left:68%;top:78%;width:clamp(126px,12.1vw,232px);aspect-ratio:1.65;transform:translate(-50%,-50%);perspective:700px}.envelope{display:block;position:relative;animation:hovering 6s ease-in-out infinite;filter:drop-shadow(0 8px 12px #0009)}.envelope img{transition:transform .5s var(--ease),filter .5s}#letter:hover img,#letter:focus-visible img{transform:scale(1.13) rotate(5deg);filter:brightness(1.1)}.envelope i{position:absolute;top:55%;left:51%;width:5%;height:8%;border-radius:50%;animation:pulse 3s ease-in-out infinite;background:#fff2cd;box-shadow:0 0 17px 7px #ffc644}@keyframes pulse{0%,32%,100%{opacity:0}15%{opacity:.9}}@keyframes hovering{0%,100%{transform:translateY(4px) rotate(-8deg) rotateY(8deg)}50%{transform:translateY(-9px) rotate(-4deg) rotateY(-7deg)}}.script{position:absolute;top:63%;left:108%;white-space:nowrap;font:400 clamp(22px,1.7vw,34px)/1.2 DomGarriLiveInk,cursive;color:#ffe9bb;text-shadow:0 2px 6px black;transform:rotate(-7deg)}.script svg{position:absolute;top:88%;left:-22%;width:36%}.bar{bottom:clamp(19px,3.5svh,43px);font-size:clamp(13px,1vw,16px);font-weight:600;color:#f4ead7}.address,#sound{gap:10px}.address .icon{color:var(--gold);width:20px}.metro{display:none}.down{width:54px;height:54px;color:var(--gold)}.down svg{animation:drift 3s ease-in-out infinite}@keyframes drift{50%{transform:translateY(6px)}}.switches{gap:20px}.wave{height:24px;gap:3px}.wave i{background:var(--gold);width:2px;height:6px;border-radius:4px}.wave i:nth-child(even){height:13px;animation-delay:-.5s!important}.wave i:nth-child(3){height:21px;animation-delay:-.25s!important}.wave i:nth-child(5){height:17px;animation-delay:-.8s!important}#sound[aria-pressed=true] i{animation:play 1.15s ease-in-out infinite alternate}@keyframes play{from{transform:scaleY(.35)}to{transform:scaleY(1.2)}}#motion{position:relative;display:grid;place-items:center;min-height:44px;width:44px;border-radius:50%;border:1px solid #e6ca9266;color:var(--gold)}#motion span{width:9px;height:13px;border-inline:3px solid currentColor}#motion[aria-pressed=true] span{border:7px solid transparent;border-left:10px solid;width:0;height:0;transform:translateX(5px)}.landscape picture,.cover h1 picture{display:contents}.cover h1 .glint{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.programs{position:relative;padding:clamp(55px,6.8vw,130px) var(--edge) 0;outline:none}.motif{justify-content:center;gap:12px;color:var(--gold);margin-bottom:20px}.motif b{width:clamp(56px,8vw,140px);height:1px;background:linear-gradient(90deg,transparent,#b8965a)}.motif b:last-child{transform:rotate(180deg)}.motif svg:nth-of-type(odd){width:8px}h2{font:500 clamp(43px,5.1vw,99px)/1.04 DomGarriLiveManor,serif;text-align:center;letter-spacing:-.025em;text-wrap:balance}.collection{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,2.1vw,44px);max-width:1750px;margin:clamp(44px,5vw,97px) auto 0}.program{align-self:start;display:flex;flex-direction:column;align-items:center;position:relative;transition:transform .65s var(--ease);width:100%;isolation:isolate}.door-0{--place:0 0}.door-1{--place:100% 0}.door-2{--place:0 100%}.door-3{--place:100% 100%}.portal{display:block;width:100%;aspect-ratio:1/1.26;position:relative;border-radius:48% 48% 4px 4px/39% 39% 4px 4px;overflow:hidden;background:#102537}.picture,.arch,.portal:after{position:absolute;inset:0}.picture{background-size:202% 202%;background-position:var(--place);aspect-ratio:1;height:100%;left:50%;transform:translateX(-50%);transition:transform 1.15s var(--ease),filter .65s}.portal:after{content:\"\";background:linear-gradient(transparent 53%,rgba(4,14,25,.35) 70%,var(--night) 100%)}.arch{z-index:1;inset:7px;border-radius:inherit;border:1px solid #ffdc97b0;mask-image:linear-gradient(black 42%,transparent 93%)}.portal:before{content:\"\";inset:0;position:absolute;border-radius:inherit;border:1px solid #d6ae6e;mask-image:linear-gradient(black 42%,transparent 93%);z-index:1}.crest{position:absolute;z-index:2;bottom:8%;display:grid;place-items:center;left:50%;width:44px;height:44px;color:#ffe1a3;background:#06131ff2;transform:translateX(-50%) rotate(45deg);border:1px solid #d0a25d}.crest svg{transform:rotate(-45deg);stroke-width:1.35}.caption{display:flex;align-items:center;position:relative;flex-direction:column;gap:8px;line-height:1.3;font-size:clamp(14px,1.05vw,19px);color:#bfced7}.caption strong{font:600 clamp(26px,2.46vw,51px)/1.15 DomGarriLiveManor,serif;letter-spacing:-.025em;color:var(--paper)}.more{gap:16px;margin-top:12px;color:var(--gold);font-size:clamp(15px,1.15vw,20px)}.more svg{transition:transform .5s var(--ease)}@media(hover:hover){.program:hover{transform:translateY(-8px)}.program:hover .picture{transform:translateX(-50%) scale(1.075);filter:brightness(1.16)}}.end{justify-content:space-between;gap:15px;max-width:1750px;border-top:1px solid #dbcc9a36;padding:23px 0 32px;margin:clamp(60px,6vw,112px) auto 0;color:#acbdc8;font-size:13px}.end a{min-height:44px;gap:10px}.end .icon{width:16px;transform:rotate(-45deg)}.end a:last-child .icon{transform:rotate(-90deg)}dialog{background:transparent;padding:0;max-width:none;max-height:none;overflow:visible;width:min(528px,93vw);border:none;color:var(--paper);margin:auto}dialog::backdrop{background:#000911cb;backdrop-filter:blur(7px)}.sheet{position:relative;max-height:90svh;overflow:auto;overscroll-behavior:contain;background:#0b1c2a;border:1px solid #dbb977bb;outline:1px solid #ddbd784a;outline-offset:-7px;scrollbar-width:thin}#body{padding:61px clamp(27px,4vw,47px) 46px;line-height:1.65;text-align:center;text-wrap:pretty}#body h2{font-size:clamp(35px,4.2vw,51px);font-weight:600;margin-bottom:19px}#body p+p{margin-top:14px}#body h2+strong{display:block;color:var(--gold);margin:-7px auto 18px;font-size:16px}#body .art{position:relative;overflow:hidden;margin:-61px clamp(-47px,-4vw,-27px) 4px;height:clamp(135px,26svh,240px);mask-image:linear-gradient(#000 60%,transparent)}#body .art .picture{height:auto;width:100%;top:47%;transform:translate(-50%,-50%)}#body .out{display:block;font-size:13px;color:#bccee1;margin:20px 0 0}.cardlink{margin:28px auto 0;display:flex;padding:17px 30px;font-size:15px;max-width:100%;gap:13px}.close{z-index:2;display:grid;place-items:center;width:44px;height:44px;position:absolute;top:14px;right:14px;border:1px solid #d4b37a88;border-radius:50%;background:#02101edb;color:#ffdfa8}.close:hover{background:#244159}#body .sheet-mark{width:54px;margin:-20px auto 18px}#body .options{display:grid;margin-top:26px;gap:2px}#body .options>*{display:flex;align-items:center;text-align:left;justify-content:space-between;gap:14px;min-height:50px;border-bottom:1px solid #ffebb22e;font-weight:600;padding:12px 0}#body .options .icon{color:var(--gold)}#body .options>*:hover{color:var(--gold)}#body .options small{font-weight:500;display:block;font-size:13px}#dialog[data-page=\"letter\"] .sheet{background:radial-gradient(ellipse at center,#fff6db,#efddbb 76%,#cea162);color:#301c0e;border:2px solid #95662d;outline:3px double #95662d;outline-offset:-12px}#dialog[data-page=\"letter\"] .close{background:transparent;color:inherit;border:0}#dialog[data-page=\"letter\"] .sheet-mark{filter:brightness(.38)}#dialog[data-page=\"letter\"] h2{font:400 clamp(35px,3.8vw,50px)/1 DomGarriLiveInk,cursive;color:#732617}#dialog[data-page=\"letter\"] p{font:600 clamp(20px,1.8vw,24px)/1.21 DomGarriLiveManor,serif}#dialog[data-page=\"letter\"] .cardlink{color:#fff3ce;background:#6c201b}#dialog[data-page=\"letter\"] .cardlink:before{background:#d19554}#dialog[data-page=\"letter\"] .cardlink:after{background:#6c201b}#status:not(:empty){position:fixed;bottom:7%;left:50%;transform:translateX(-50%);color:var(--warm);background:#071c2a;padding:14px 18px;z-index:10}@media(min-aspect-ratio:19/10) and (min-width:1100px){#castle{width:auto;left:auto;right:0;height:96%;top:6%;mask-image:linear-gradient(90deg,transparent,#000 22%),linear-gradient(180deg,transparent,#000 7%);mask-composite:intersect}.cover{left:8%}.cover p{font-size:min(3.55svh,33px)}}@media(max-width:1020px){.mast nav{gap:12px}.mast nav .icon{width:6px}.cover{left:3%;width:47%}.collection{grid-template-columns:repeat(2,minmax(0,1fr));gap:46px 32px;max-width:775px}.caption strong{font-size:34px}.mast{height:88px}.outline{padding:12px 17px}.programs{padding-top:48px}#letter{top:78%;left:68%}.script{top:110%;left:21%}.script svg{top:-58%;left:-24%}}@media(max-width:880px){.mast nav{display:none}.hamburger{display:grid;place-items:center;min-height:44px;width:44px;margin-right:-7px}.tools{gap:18px}#castle{height:89%;width:100%;top:9%;object-position:58% top}.shade{background:linear-gradient(0deg,#040e19,transparent 28%),linear-gradient(90deg,#010c1999,transparent 70%)}.bar{bottom:22px}.street{display:none}.metro{display:inline}}@media(max-width:680px),(max-aspect-ratio:4/5){.hero{min-height:675px}.mast{height:75px}.brand{gap:7px;font-size:17px}.brand img{width:37px}.tools{gap:10px}.outline{gap:8px;font-size:13px;padding:12px 16px}.outline .icon{width:18px;height:19px}#castle{inset:6.5% 0 auto;width:100%;height:55%;object-position:89% 0;mask-image:linear-gradient(transparent,#000 11%,#000 67%,transparent 100%)}.shade{background:linear-gradient(0deg,#040e19 0%,#051626 28%,transparent 55%,transparent 78%,#010b17bb)}.cover{width:100%;max-width:none;left:0;top:auto;bottom:12%;transform:none}.cover h1{width:min(82vw,41svh)}.cover p{font-size:clamp(20px,2.85svh,29px);line-height:1.3;margin:1.5svh auto 2.5svh}.cover .gold{padding:16px 27px;gap:17px;font-size:15px}#letter{left:21%;top:33%;width:clamp(88px,24vw,140px)}.script{font-size:clamp(18px,4vw,23px);left:9%;top:108%}.script svg{display:none}.bar{font-size:12px;bottom:15px}.switches{gap:9px}.word{display:none}.address{gap:6px}.address .icon{width:16px}.wave{gap:2px}#sound{min-width:44px;justify-content:center}.down{width:36px;height:40px}.collection{gap:33px 16px}.caption{font-size:14px;gap:4px}.caption strong{font-size:clamp(22px,4.8vw,31px)}.crest{width:32px;height:32px;bottom:12%}.crest .icon{width:19px}.more{font-size:14px;gap:9px;margin-top:6px}.more .icon{width:18px}.programs{padding-inline:4.7vw;padding-top:34px}.motif{margin-bottom:13px}.collection{margin-top:32px}.end{font-size:12px;text-align:left;padding-block:12px;margin-top:48px}.end a:first-child{max-width:180px}.end a:last-child{white-space:nowrap}.end .icon{flex-shrink:0}}@media(max-width:535px){.programs h2{font-size:clamp(36px,10.4vw,52px);max-width:9em;margin:auto}.caption>span:nth-child(2){font-size:13px;max-width:13ch;min-height:2.6em;text-wrap:balance}.portal{aspect-ratio:1/1.4}.picture{background-size:202% 202%}.arch{inset:5px}#body{font-size:15px}.cardlink{font-size:14px;padding:15px 20px}}@media(max-width:375px){.dg-page{--edge:15px}.brand{font-size:15px}.brand img{width:31px}.outline{font-size:12px;padding:12px}.mast{height:64px}.switches{gap:0}.address{font-size:11px}.cover h1{width:min(81vw,270px)}.caption strong{font-size:clamp(19px,5.7vw,22px)}.more{font-size:13px}.collection{gap:32px 10px}.cover p{font-size:19px;margin:12px 0 18px}.hero{min-height:630px}}@media(max-height:650px) and (min-width:681px){.hero{min-height:545px}.cover h1{width:min(100%,395px)}.mast{height:76px}.bar{bottom:12px}.cover p{margin:9px 0 17px}.gold{padding:15px 32px}}@media(prefers-reduced-motion:reduce){.dg-page{scroll-behavior:auto}*,*::before,*::after{transition:none!important}}.dg-page.still{scroll-behavior:auto}.still *,.still *::before,.still *::after{animation-play-state:paused!important;transition:none!important}.still .glint,.still .envelope i{display:none}#home,#halls,#visit,#answers,#where{outline:none}h2,#heading{color:#fff3dc}.end{color:#d2dde6}.gold:focus-visible,.cardlink:focus-visible,#dialog[data-page=letter] .close:focus-visible{outline-color:#341f0c}#dialog[data-page=letter] .cardlink:focus-visible{outline-color:#fff}.mast nav{white-space:nowrap;gap:clamp(12px,1.35vw,29px)}.chapter,.programs,footer{background-color:var(--night)}.chapter{position:relative;isolation:isolate;overflow:hidden}.chapter h2{font-weight:550}.halls{margin-top:clamp(100px,10.5vw,214px);text-align:center}.house-tabs,.controls,.hall-links,.hall-links a,.types,.dates,.times,.step,.step>div,.stub,.foot-top,.foot-top div a,.preferences label span,.controls button,#visit-cta{display:flex;align-items:center}.house-tabs{gap:clamp(20px,4vw,82px);justify-content:center;margin:32px auto}.house-tabs button{font:600 clamp(21px,1.8vw,33px)/1.15 DomGarriLiveManor,serif;position:relative;color:#c7cbd0;padding:13px 0;transition:color .25s}.house-tabs i{display:inline-block;width:10px;height:10px;background:var(--flag);transform:rotate(45deg);margin-right:15px;outline:1px solid #e6c27a70;outline-offset:3px}.house-tabs [data-hall=\"0\"]{--flag:#cb393c}.house-tabs [data-hall=\"1\"]{--flag:#26a786}.house-tabs [data-hall=\"2\"]{--flag:#478adf}.house-tabs [data-hall=\"3\"]{--flag:#fdbe3b}.house-tabs button:is([aria-pressed=true],:hover){color:var(--warm)}.house-tabs [aria-pressed=true] i{outline-color:var(--gold)}.house-tabs [aria-pressed=true]:after{content:\"\";position:absolute;inset:auto 0 0;height:1px;background:var(--gold)}.theatre{position:relative;height:clamp(480px,48vw,79svh);max-height:900px;isolation:isolate;overflow:hidden;touch-action:pan-y pinch-zoom}.rooms,.room,.lit,.embers,.theatre:after,.door-scene,.door-scene:after{position:absolute;inset:0;pointer-events:none}.rooms{z-index:-3}.room{overflow:hidden;opacity:0}.room.active,.theatre[data-room=\"0\"] .room0{opacity:1}.room i{position:absolute;top:50%;left:50%;width:100%;height:auto;min-width:854px;aspect-ratio:16/9;transform:translate(-50%,-50%);background:#081420}.room1 i{background-position:100% 0}.room2 i{background-position:0 100%}.room3 i{background-position:100% 100%}.theatre:after{content:\"\";z-index:-1;background:linear-gradient(180deg,var(--night) 0,transparent 16%,transparent 42%,#04101b99 74%,var(--night) 100%),linear-gradient(60deg,#040e19b8 0%,transparent 48%)}.lit{background:radial-gradient(ellipse at 18% 55%,#fc8c352e,transparent 28%);mix-blend-mode:screen;animation:flicker 2.4s ease-in-out infinite alternate}[data-room=\"1\"] .lit{background:radial-gradient(ellipse at 64% 38%,#46ffcb47,transparent 42%)}[data-room=\"2\"] .lit{background:radial-gradient(ellipse at 65% 40%,#ffc5685c,transparent 17%)}[data-room=\"3\"] .lit{background:radial-gradient(ellipse at 29% 42%,#fff5b447,transparent 29%)}@keyframes flicker{0%,32%,80%{opacity:.42}22%,60%,100%{opacity:.92}}.embers{overflow:hidden}.embers i{position:absolute;left:var(--x);bottom:0;background:#ffdd85;width:var(--size);height:var(--size);border-radius:50%;box-shadow:0 0 8px 2px #ffc14c8c;animation:rise var(--time) var(--delay) linear infinite;opacity:0}@keyframes rise{0%{transform:translate(0,0)}10%,40%{opacity:.8}30%,70%{opacity:.31}50%{transform:translate(var(--drift),-23vh)}100%{transform:translate(10px,-52vh);opacity:0}}.scene-text{position:absolute;left:calc(var(--edge)*1.32);bottom:10%;max-width:510px;text-align:left;text-shadow:0 1px 15px #03101a}.scene-text h3{margin:0 0 16px;font:600 clamp(59px,6.6vw,120px)/.95 DomGarriLiveManor,serif}.scene-text p,.directions p{font-size:clamp(16px,1.23vw,22px);max-width:26em;line-height:1.55;text-wrap:pretty}.controls{position:absolute;bottom:10%;right:calc(var(--edge)*1.32);gap:22px}.controls button{justify-content:center;border:1px solid var(--gold);color:var(--warm);width:56px;height:56px;border-radius:50%;background:#08142091;transition:background .3s}.controls button:hover{background:#885425}#prev svg{transform:rotate(180deg)}#counter{font:600 22px/1 DomGarriLiveManor,serif}.hall-links{justify-content:space-between;margin:0 calc(var(--edge)*1.32);font-size:13px;gap:12px;color:#b1c2ce}.hall-links a{gap:10px;min-height:44px;color:var(--warm)}.hall-links .icon,.foot-top .icon{width:17px;transform:rotate(-45deg)}.visit{padding:clamp(86px,9vw,162px) var(--edge) 60px;text-align:center}.visit>p{margin-top:17px;color:#d4dee8;font-size:clamp(16px,1.27vw,22px)}.answers{display:grid;grid-template-columns:.94fr 1fr;align-items:center;gap:7%;padding:clamp(74px,7vw,154px) 8% clamp(90px,9vw,170px);max-width:1740px;margin:auto}.volume{position:relative;isolation:isolate}.volume img{position:relative;animation:floatBook 8s ease-in-out infinite}.volume .embers{inset:-28% 5% 29%}@keyframes floatBook{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}.rings{position:absolute;inset:-4%;border:1px solid #ecc36950;border-radius:50%;background:radial-gradient(ellipse,#86502e4d,transparent 69%);animation:orbit 76s linear infinite}.rings:before,.rings:after{content:\"\";position:absolute;inset:4%;border-radius:50%;border:1px dashed #ecc36970}.rings:after{inset:-1.3% 48% auto;background:var(--gold);border:0;aspect-ratio:1;clip-path:polygon(50% 0,60% 41%,100% 50%,60% 59%,50% 100%,40% 59%,0 50%,40% 41%)}@keyframes orbit{to{transform:rotate(1turn)}}.questions h2,.directions h2{text-align:left;margin-bottom:32px}details{border-bottom:1px solid #e9c17745}summary{display:flex;gap:16px;justify-content:space-between;align-items:center;font:600 clamp(22px,1.8vw,34px)/1.15 DomGarriLiveManor,serif;list-style:none;padding-block:21px;cursor:pointer}summary::-webkit-details-marker{display:none}summary:focus-visible{outline:2px solid var(--gold);outline-offset:2px}summary i{width:20px;height:20px;position:relative;flex-shrink:0;transition:transform .35s var(--ease)}summary i:before,summary i:after{content:\"\";position:absolute;left:0;top:9px;width:100%;height:1.5px;background:var(--gold)}summary i:after{transform:rotate(90deg)}details[open] i{transform:rotate(45deg)}details[open] summary,summary:hover{color:var(--gold)}details p{line-height:1.65;color:#d5e0e9;padding:0 24px 24px 0}.arrival{display:flex;align-items:center;min-height:max(660px,52vw);padding:100px 8%}.door-scene{background:#040e19;z-index:-1;mask-image:linear-gradient(transparent,black 15%,black 85%,transparent)}.door-scene:after{content:\"\";background:linear-gradient(90deg,#010911b0,transparent 70%)}.door-scene i{position:absolute;inset:0;background:radial-gradient(circle at 77% 60%,#ffb12741,transparent 16%);mix-blend-mode:screen;animation:flicker 3.8s linear infinite}.door-scene .embers{left:54%;right:8%}.directions p{margin:15px 0}.directions p:first-of-type{font:600 clamp(24px,2.1vw,39px)/1.1 DomGarriLiveManor,serif;color:var(--warm)}.times{gap:32px;color:#c8d6dd;font-size:14px;margin:28px 0 35px}.times b{display:block;color:#ffdea2;font-size:18px;margin-top:3px}.directions .gold{gap:12px}footer{padding:72px var(--edge) 0}.foot-top{align-items:flex-start;justify-content:space-between;gap:24px;max-width:1750px;margin:auto}.foot-top div a{gap:9px;min-height:41px;font-size:15px;color:#d7e2e8}.foot-top div a:hover,.hall-links a:hover{color:var(--gold);text-decoration:underline}.foot-top div .phone{font:600 26px/1.15 DomGarriLiveManor,serif;color:var(--warm);font-variant-numeric:lining-nums}.legal{margin-top:32px;display:flex;flex-wrap:wrap;gap:7px 30px;color:#cfdae1;font-size:13px}.legal a{padding:10px 0;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#edc58075}.legal a:hover{color:var(--gold)}footer .end{margin-top:16px}@media(max-width:1050px){.mast nav{gap:10px}.preferences,.stub{padding:38px 29px}.preferences label span{font-size:14px}.theatre{height:56vw}.scene-text{max-width:53%}.scene-text h3{font-size:50px}.foot-top{display:grid;grid-template-columns:1fr 1fr;gap:32px}.foot-top>div:last-child{grid-row:1;grid-column:2}.arrival{padding:90px var(--edge)}.directions{max-width:55%}}@media(max-width:825px){.mast nav{display:none}.answers{gap:6%;padding-inline:6%;grid-template-columns:.72fr 1fr}.ticket-sheet{grid-template-columns:1fr;max-width:565px}.stub{border-left:0;border-top:2px dashed #936334;padding:30px}.stub img{display:none}.sum{font-size:40px}.theatre{height:510px}.room i{min-width:914px}.house-tabs{gap:18px}.house-tabs button{font-size:20px}.hall-links{margin:5px var(--edge);text-align:left}.controls{right:5%;gap:13px}.scene-text{left:5%}.directions{max-width:62%}.arrival{background:#040e19}.door-scene:after{background:linear-gradient(90deg,#020b17ee,#020b1796 54%,transparent 75%)}}@media(max-width:680px){.chapter h2{font-size:clamp(36px,10.4vw,52px);padding-inline:8px}.house-tabs{display:grid;grid-template-columns:auto auto;gap:6px 26px;margin:23px auto 8px;width:fit-content}.house-tabs button{text-align:left;min-height:47px;font-size:20px}.house-tabs i{width:8px;height:8px;margin-right:12px}.halls h2{max-width:9em;margin:auto}.theatre{height:clamp(400px,61svh,575px)}.room i{height:100%;width:auto;min-width:0}.controls{left:0;right:0;bottom:4%;justify-content:center;gap:25px}.controls button{width:46px;height:46px}.theatre:after{background:linear-gradient(180deg,var(--night),transparent 14%,transparent 29%,#040e19ba 58%,var(--night) 98%)}.scene-text{left:5%;right:5%;bottom:22%;text-align:center;max-width:none}.scene-text h3{font-size:clamp(41px,10.7vw,58px);margin-bottom:11px}.scene-text p{font-size:15px;margin:auto}.hall-links{flex-direction:column;gap:0;line-height:1.4;font-size:12px;text-align:center}.visit{padding:70px 4% 12px}.visit h2{max-width:9em;margin:auto}.visit>p{max-width:23em;text-wrap:balance;margin:14px auto 0}.ticket-sheet{margin-top:27px}.preferences{padding:32px 23px;gap:20px}.preferences legend,.step>span{font-size:21px}.types{gap:4px}.types label:last-child{flex:1.62}.types label span{font-size:clamp(12px,3.2vw,15px);padding:5px 1px}.step>div{gap:3px}.step button{font-size:22px}.ticket-sheet small{font-size:12px}.stub{gap:12px}.stub h3{font-size:31px}.answers{display:flex;flex-direction:column;align-items:stretch;gap:40px;padding-top:74px;padding-bottom:42px}.questions h2{text-align:center;margin-bottom:14px}.volume{margin:auto;width:min(64%,295px)}summary{font-size:22px;padding-block:18px}details p{font-size:15px;padding-right:4px}.arrival{display:block;padding:clamp(275px,78vw,440px) 6% 38px;min-height:0}.door-scene{bottom:auto;height:clamp(340px,93vw,530px);background-position:89% 55%;mask-image:linear-gradient(transparent,#000 16%,#000 60%,transparent)}.door-scene:after{display:none}.directions{text-align:center;max-width:none}.directions h2{text-align:center;margin-bottom:23px}.directions p{font-size:15px;max-width:27em;margin:15px auto;text-wrap:balance}.directions p:first-of-type{font-size:22px}.times{justify-content:center;margin:23px auto}.directions .gold{margin:auto}footer{padding-top:42px}.foot-top{gap:19px 13px}.foot-top div a{font-size:clamp(12px,3.25vw,16px);min-height:44px}.foot-top div .phone{font-size:clamp(16px,4.7vw,24px);white-space:nowrap}.foot-top .brand{align-self:center}footer .end{margin-top:19px}.end{font-size:12px}}@media(max-width:365px){.preferences{padding-inline:19px}.types label span{font-size:11.5px}.step>span{font-size:19px}.house-tabs{gap:4px 17px}}@media(prefers-reduced-motion:reduce){.embers i{display:none}}.still .embers i{display:none}.mist{position:absolute;inset:0;pointer-events:none;overflow:hidden}.mist:before,.mist:after{content:\"\";position:absolute;inset:-25%;opacity:0;background:radial-gradient(ellipse at 32% 51%,#3b5c72e6,transparent 36%),radial-gradient(ellipse at 59% 21%,#344557,transparent 32%),radial-gradient(ellipse at 70% 59%,#62808f99,transparent 23%),radial-gradient(ellipse at 40% 74%,#0d2941,transparent 52%),#061322be}@media(prefers-reduced-motion:no-preference){.dg-page:not(.still) .mist:before{animation:clearing 2.45s cubic-bezier(.36,0,.25,1) both}.dg-page:not(.still) .mist:after{animation:clearing 2.15s cubic-bezier(.36,0,.25,1) both;--to:38%;--up:-17%}}@keyframes clearing{0%{opacity:.91;transform:scale(.91)}100%{opacity:0;transform:translate(var(--to,-33%),var(--up,21%)) scale(1.34)}}.passage:not([hidden]){position:fixed;top:0;inset-inline:0;z-index:10;display:flex;justify-content:space-between;align-items:center;padding:8px var(--edge);background:linear-gradient(100deg,#030d17,#0b1925,#050d18);border-bottom:1px solid #dcb27170;color:var(--paper);animation:enter-bar .42s var(--ease)}.passage[hidden]{display:none}.passage [data-call=menu]{display:flex;align-items:center;gap:12px;padding:12px 0;font:600 23px/1 DomGarriLiveManor,serif}.passage [data-call=menu]:hover{color:var(--gold)}.passage a{position:absolute;left:50%;transform:translateX(-50%);padding:4px 10px}.passage img{height:41px;width:auto}.passage .outline{padding:10px 24px;color:#fff4d5}.passage .outline:before{background:linear-gradient(135deg,#73271e,#912c23,#5c1516)}.passage .outline:hover:before{background:#a33c23}.passage .outline:focus-visible{background:white}@keyframes enter-bar{from{transform:translateY(-100%)}to{transform:none}}#programs,.chapter{scroll-margin-top:74px}.dg-page{scroll-padding-bottom:12px}.turn,.faces{display:block;width:100%;position:relative}.turn{perspective:1300px}.faces{transform-style:preserve-3d;transition:transform .91s cubic-bezier(.18,.61,.23,1)}.portal,.reverse{backface-visibility:hidden;-webkit-backface-visibility:hidden}.reverse{position:absolute;inset:0;transform:rotateY(-180deg);display:flex;flex-direction:column;justify-content:center;align-items:center;border-radius:48% 48% 4px 4px/39% 39% 4px 4px;gap:clamp(15px,1.4vw,27px);padding:13% 10% 5%;font:600 clamp(20px,1.67vw,32px)/1.17 DomGarriLiveManor,serif;text-align:center;text-wrap:balance;color:#fff2cf;background:radial-gradient(ellipse at 44% 15%,#943b2b,#451619 78%,#2c1213);border:1px solid #d9b677}.reverse:before{content:\"\";position:absolute;inset:7px;border-radius:inherit;border:1px solid #c6945980}.reverse .icon{color:var(--gold);width:clamp(23px,2.1vw,39px);height:clamp(23px,2.1vw,39px)}@media(min-width:1021px) and (max-width:1220px){.reverse{font-size:18px;gap:12px;padding:14% 9% 5%}}@media(min-width:1021px){.theatre{height:clamp(446px,min(48vw,100svh - 312px),875px)}.scene-text h3{font-size:clamp(56px, min(6.6vw,10svh),110px)}.house-tabs{margin:26px auto}}@media(min-width:721px) and (max-width:1020px){.reverse{padding-inline:13%;font-size:24px}}@media(max-width:680px){#visit[data-dg-target]{scroll-margin-top:44px}}.reverse b{font:700 clamp(13px,1vw,17px)/1.3 DomGarriLiveManrope,sans-serif;color:#ffe1a0;border-bottom:1px solid #d2a35a;padding-bottom:4px}@media(hover:hover) and (pointer:fine) and (min-width:720px) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) .program:hover .faces{transition-delay:.19s;transform:rotateY(180deg)}}.flight{position:relative;height:clamp(134px,12vw,200px);pointer-events:none;overflow:hidden;margin:12px 0 0}svg.route{position:absolute;inset:0;mask-image:linear-gradient(90deg,transparent 0%,black 22%,black 77%,transparent)}.dotted{stroke:#d9b472;opacity:.63}.trace{stroke:#ffe5a0;stroke-dasharray:.052 1;filter:drop-shadow(0 1px 5px #ffd070)}.flying{width:clamp(100px,9vw,162px);position:absolute;left:0;top:0;filter:drop-shadow(0 8px 11px #d9943038)}.flying svg{display:block;width:100%;height:auto;transform-origin:50% 46%;animation:tilt-key 3.3s ease-in-out infinite alternate}.flutter{animation:beat .39s ease-in-out infinite alternate;transform-origin:0 -4px}@keyframes beat{0%{transform:scaleY(.21)}100%{transform:scaleY(1.03)}}@keyframes tilt-key{from{transform:translateY(3%) rotate(-12deg)}to{transform:translateY(-5%) rotate(9deg)}}.halls{margin-top:0}.house-tabs [aria-pressed=true] i{outline:2px solid #edc580;outline-offset:3px}.directions p{color:#f3eee6;text-shadow:0 2px 6px #020913}.room-fire{position:absolute;inset:0;pointer-events:none;width:100%;height:100%;z-index:0}.theatre .scene-text,.theatre .controls{z-index:1}@media(max-width:720px){.passage:not([hidden]){padding:6px 5%}.passage [data-call=menu]{font-size:19px;gap:5px}.passage .outline{gap:7px;padding:10px 15px;font-size:13px}.passage img{height:36px}.passage a{left:44%}.flight{height:114px;margin-top:8px}.flying{width:86px}#programs,.chapter{scroll-margin-top:62px}}@media(max-width:380px){.passage .outline .icon{display:none}.passage .outline{padding:13px 15px}.passage a{left:43%}}@media(prefers-reduced-motion:reduce){.mist,.trace{display:none}.flutter,.flying svg,.passage:not([hidden]){animation:none}}.still .trace,.still .mist{display:none}.still .passage:not([hidden]){animation:none}.still .flutter,.still .flying svg{animation:none}#occasions,#places,#guests{outline:none}.from,.questions details a{color:var(--warm);text-decoration:underline;text-underline-offset:.2em;text-decoration-color:#c08e53bb}.from{white-space:nowrap;display:inline-block;position:relative;font-variant-numeric:lining-nums;font-weight:600}.from:after{content:\"\";position:absolute;inset:-8px 0}.from:hover,.questions details a:hover{color:white;text-decoration-color:var(--warm)}.hall-links a{min-height:44px}.hall-links a[href=\"#visit\"]{font-weight:700;color:var(--warm);font-size:16px}.hall-links a[href=\"#visit\"] .icon{transform:rotate(90deg)}.hall-links a[href=\"#visit\"]:hover{color:white}.passage [hidden],#adults[hidden]{display:none}.passage a.order-now{position:relative;left:auto;transform:none;font-variant-numeric:tabular-nums;font-size:15px;min-height:44px;white-space:nowrap}.passage a.order-now:focus-visible{background:var(--warm)}.stub{gap:13px}.stub img{width:49px}#math{display:block;color:#542919;font-weight:600;margin-top:8px;font-size:15px}#visit-info{max-width:31ch}#chaperones{min-width:2ch;text-align:center;font-size:18px;font-weight:700}#adults small{font:600 13px/1.45 DomGarriLiveManrope,sans-serif;display:block;margin-top:5px}.preferences{gap:21px}.preferences label span{border-color:#795636}.caption small{font-size:clamp(13px,.95vw,17px)}@media(min-width:1500px){.scene-text{max-width:min(640px,62vw)}}#visit{padding-top:clamp(48px,5vw,86px)}#visit .ticket-sheet{margin-top:32px}#dialog[data-page=\"menu\"] #body{padding:42px 36px 29px}#dialog[data-page=\"menu\"] .options>*{min-height:46px;padding:12px 0}#dialog[data-page=\"menu\"] .options{margin-top:14px}#dialog[data-page=\"tickets\"] .options{margin-top:10px}#dialog[data-page=\"tickets\"] .options>*{padding-block:12px}#dialog[data-page=\"tickets\"] #body{padding-block:42px 34px}#dialog[data-page=\"tickets\"] .sheet-mark{width:41px;margin-bottom:12px}.direct,.gold-link,.direct a,.guest-links{display:flex;align-items:center}.gold-link,.direct a{gap:12px;min-height:46px;font-weight:700;font-size:16px;color:var(--warm);text-decoration:underline;text-decoration-color:#a38050;text-underline-offset:6px}.gold-link{width:max-content;max-width:100%}.gold-link svg,.direct svg{width:18px;transform:rotate(-44deg);transition:transform .32s}.gold-link[href^=\"#\"] svg{transform:rotate(90deg)}.gold-link:hover,.direct a:hover{color:white;text-decoration-color:currentColor}.gold-link:hover svg{transform:translateX(4px)}.direct{flex-wrap:wrap;gap:0 25px;margin-top:24px}.direct a{font-size:15px}.direct a:first-child{font-size:18px;font-variant-numeric:lining-nums}.foot-top div a{min-height:44px}.guests{padding:24px var(--edge) clamp(55px,7vw,122px);text-align:center}.guests h2{font-size:clamp(42px,4.6vw,82px)}.guests p,.gazette>p{font-size:clamp(16px,1.17vw,21px);line-height:1.55;color:#d9e3ed;text-wrap:pretty}.guests p{max-width:52ch;margin:22px auto 16px;text-wrap:balance}.guest-links{justify-content:center;gap:4px 38px;flex-wrap:wrap}.feast{position:relative;display:grid;align-items:center;padding:clamp(88px,8vw,164px) 7%;min-height:clamp(660px,48vw,950px);margin-top:44px}.banquet,.banquet:after,.lanterns,.banquet img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.banquet{z-index:-1;mask-image:linear-gradient(transparent,#000 15%,#000 85%,transparent);overflow:hidden}.banquet img{object-fit:cover;object-position:61% 57%}.banquet:after{content:\"\";background:linear-gradient(90deg,#030d17f2 0%,#030f19ba 31%,#030f1900 64%),linear-gradient(0deg,#020913aa,transparent 28%)}.oc-body{width:min(47vw,714px)}.oc-body h2,.gazette h2{text-align:left;line-height:.98}.oc-tabs{display:grid;grid-template-columns:max-content max-content;gap:0 34px;margin:32px 0 23px;width:fit-content}.oc-tabs button,.streets button{display:flex;align-items:center;gap:12px;text-align:left;position:relative;font-weight:600;font-size:clamp(16px,1.17vw,23px);color:#e1e7eb;min-height:48px;padding:12px 0;transition:color .25s}.oc-tabs button:before,.streets button:before{content:\"\";display:block;width:9px;height:9px;flex-shrink:0;transform:rotate(45deg);border:1px solid #d5b686}.oc-tabs button[aria-pressed=true]:before,.streets button[aria-pressed=true]:before{background:#ffde9e;outline:1px solid #d5b686;outline-offset:3px}.oc-tabs button[aria-pressed=true],.streets button[aria-pressed=true],.oc-tabs button:hover,.streets button:hover{color:var(--warm)}.event-copy{max-width:39ch;min-height:10em;font-size:clamp(16px,1.22vw,21px);line-height:1.52;color:#fff4e3;text-shadow:0 2px 6px #030d17}.event-copy p,.place-info p{text-wrap:pretty}.event-copy .event-cost,.place-info strong{display:block;font:600 clamp(26px,2.1vw,39px)/1.08 DomGarriLiveManor,serif;font-variant-numeric:lining-nums;color:var(--warm)}.event-copy .event-cost{margin:21px 0 29px}#event-go{max-width:100%}.lanterns i{position:absolute;width:clamp(10px,1vw,20px);height:clamp(50px,5vw,98px);border-radius:40% 40% 17% 12%/7% 7% 3% 3%;background:linear-gradient(180deg,#fff1bc,#ffc56790 20%,#84350f12 52%,#65250973),linear-gradient(90deg,#85552b,#ffe4b2 32%,#dd9b50 62%,#7e3917);animation:sway var(--period) ease-in-out var(--d) infinite alternate;transform:scale(var(--sz))}.lanterns i:after,.lanterns i:before{content:\"\";position:absolute;left:50%}.lanterns i:before{width:56%;height:30%;bottom:96%;border-radius:70% 30% 50% 50%/80% 75% 25% 20%;background:radial-gradient(ellipse at 50% 78%,white 8%,#ffe593 38%,#ff962f 72%);transform-origin:center bottom;animation:candle .57s ease-in-out var(--d) infinite alternate}.lanterns i:after{width:960%;aspect-ratio:1;transform:translate(-50%,-55%);background:radial-gradient(#ffe49c88,#ff962f35 23%,transparent 67%);mix-blend-mode:screen}@keyframes candle{from{transform:translateX(-50%) rotate(-7deg) scaleY(.88)}to{transform:translateX(-50%) rotate(9deg) scaleY(1.09)}}@keyframes sway{from{transform:translateY(-13px) rotate(-3deg) scale(var(--sz))}to{transform:translateY(15px) rotate(3deg) scale(var(--sz))}}.atlas{display:grid;grid-template-columns:1.14fr 1fr;align-items:center;gap:4%;padding:clamp(50px,6.8vw,140px) 7% 42px 4%;max-width:1990px;margin:auto}.town{position:relative;align-self:center;isolation:isolate}.town img{width:100%;mask-image:radial-gradient(ellipse 75% 69% at 50% 43%,#000 81%,transparent 97%);mix-blend-mode:lighten}.town:after{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,#040e19,transparent 19%,transparent 92%,#040e19)}.magic-ink,.town-light{position:absolute;pointer-events:none;z-index:1}.magic-ink{inset:0;width:100%;height:100%;overflow:visible}.magic-ink>path{fill:none;stroke:#ffdd9c;stroke-width:1.7;stroke-dasharray:2 8}.track path{opacity:0;fill:#fff0a1;stroke:#491b09;stroke-width:1.1;animation:steps-ink 9s linear infinite}@keyframes steps-ink{0%,30%,100%{opacity:0}2%,17%{opacity:1}}.town-light{left:49%;top:40%;width:17%;aspect-ratio:1;background:radial-gradient(#fffde6 0%,#ffcb5b88 17%,#ffc43235 35%,transparent 67%);translate:-50% -50%;transition:left 1s var(--ease),top 1s var(--ease);animation:beacon 2s ease-in-out infinite alternate}@keyframes beacon{to{scale:.68;opacity:.65}}.dormant *,.dormant *:before{animation-play-state:paused!important}.gazette>p{margin:19px 0 27px;max-width:42ch}.streets button{width:100%;border-bottom:1px solid #d6bd853e;padding:16px 3px;gap:15px}.streets button span{font:600 clamp(22px,1.92vw,37px)/1.17 DomGarriLiveManor,serif}.streets button small{margin-left:auto;font-size:clamp(13px,1vw,18px);font-weight:500;white-space:nowrap;color:#c1ced7}.place-info{margin-top:29px;min-height:7em}.place-info p{max-width:42ch;line-height:1.55;margin-top:11px;color:#e3e7ea}.still .track,.still .lanterns i:before{animation:none}.still .lanterns i:before{transform:translateX(-50%)}@media(min-width:881px) and (max-width:1150px){.mast nav{gap:10px;font-size:13px}.mast nav .icon{width:6px}.mast nav button:first-child,.mast nav svg:first-of-type{display:none}}@media(max-width:1050px){.atlas{padding:65px 6% 40px 2%;gap:3%;grid-template-columns:.94fr 1fr}.oc-body{width:51vw}.banquet img{object-position:58% 50%}.preferences{padding-inline:29px}.streets button{gap:10px}.streets button span{font-size:22px}.streets button small{font-size:13px}.direct{display:grid;gap:0}}@media(max-width:825px){.atlas{display:flex;flex-direction:column;align-items:stretch;padding-inline:7%}.town{width:min(89%,460px);margin:0 auto -4%}.gazette h2{text-align:center}.gazette>p{text-align:center;max-width:40ch;margin-inline:auto}.gazette{position:relative;z-index:2;max-width:540px;width:100%;margin:auto}.feast{display:flex;flex-direction:column;padding:0 6%;min-height:auto;margin-top:56px}.banquet{position:relative;width:114%;height:clamp(278px,64vw,506px);mask-image:linear-gradient(transparent,#000 14%,#000 69%,transparent)}.banquet img{object-position:95% 50%}.banquet:after{display:none}.oc-body{width:100%;max-width:485px;margin-top:-32px}.oc-body h2,.event-copy{text-align:center}.oc-body h2 br{display:none}.oc-body h2 br:after{content:\" \"}.oc-body h2{line-height:1.07}.oc-tabs{margin:20px auto 18px}.event-copy{min-height:0;margin-inline:auto;max-width:41ch;text-wrap:balance}.event-copy .event-cost{margin:16px 0 24px}#event-go{margin:auto}#visit{padding:33px 4% 5px}#visit>.motif,#visit>p{display:none}#visit .ticket-sheet{margin-top:23px}.preferences{padding:27px 25px;gap:15px}.preferences legend{margin-bottom:8px}.stub{gap:8px;padding:22px 24px 23px}.stub .calculation{width:100%;display:grid;grid-template-columns:minmax(0,1fr) max-content;align-items:center;column-gap:4px;row-gap:2px;text-align:left}.stub h3{margin:0;font-size:24px}.stub #duration{font-size:13px;grid-column:1}.stub .sum{grid-column:2;grid-row:1/3;font-size:clamp(28px,8.5vw,38px);margin:0}#math{grid-column:1/3;font-size:13px;margin:3px 0}#visit-cta{width:100%;padding:12px 16px;justify-content:center}#visit-info{max-width:46ch}.guests{padding-top:36px}}@media(max-width:680px){.oc-tabs{column-gap:22px}.oc-tabs button{font-size:15px;gap:10px}#adults small{font-size:12px}.step>span{font-size:20px}.step>div{flex-shrink:0}.preferences{gap:12px;padding:25px 22px}#visit h2{max-width:none;font-size:clamp(28px,8.6vw,43px)}#visit .ticket-sheet{margin-top:16px}.passage a.order-now{font-size:13px;padding:12px 14px}.passage:has(.order-now:not([hidden])) a[href=\"#home\"]{left:39%}.guest-links{flex-direction:column}.guests p{margin-block:15px}.hall-links{display:flex;flex-wrap:wrap;justify-content:center;gap:0 20px}.hall-links span{width:100%;text-align:center}.hall-links a,.hall-links a[href=\"#visit\"]{font-size:13px}.direct{justify-items:center;margin-top:12px}.town{width:108%;margin:0 -4% -6%}.gazette>p{font-size:15px;margin-bottom:14px}.streets button{padding:14px 2px;gap:10px}.streets button span{font-size:clamp(19px,5.25vw,24px)}.streets button small{font-size:12px}.place-info{min-height:0;margin-top:23px}.place-info strong{font-size:23px}.place-info p{margin:9px 0;font-size:15px}.foot-top div a{overflow-wrap:anywhere}#dialog[data-page=\"tickets\"] #body{padding:36px 23px 27px}}@media(max-width:380px){.oc-tabs button{font-size:14px}.oc-tabs{column-gap:14px}.preferences{padding-inline:18px}.step>span{font-size:18px}.step>div{gap:0}.step{gap:4px}#visit{padding-top:18px}#visit .ticket-sheet{margin-top:11px}.preferences{padding-block:18px;gap:8px}.stub{padding-block:16px;gap:6px}.stub{padding-inline:19px}.stub h3{font-size:20px}.stub .sum{font-size:26px}.passage:has(.order-now:not([hidden])) a[href=\"#home\"]{visibility:hidden}.places,.gazette{min-width:0}.streets button{flex-wrap:wrap;gap:6px 9px}.streets button small{white-space:normal}.foot-top div .phone{font-size:15px}.hall-links{column-gap:8px}.hall-links a,.hall-links a[href=\"#visit\"]{font-size:12px;gap:3px}}@media(max-height:700px){#body .art{height:92px}#body h2{margin-bottom:10px;font-size:32px}.sheet #body p{font-size:14px;line-height:1.44}.sheet #body .out{margin:11px 0 0}.sheet #body{padding-bottom:25px}.sheet #body .cardlink{margin-top:16px;padding:13px 15px}#dialog[data-page=\"tickets\"] .sheet-mark{display:none}#dialog[data-page=\"menu\"] .options>*{padding:9px 0}}@media(prefers-reduced-motion:reduce){.track{display:none}.lanterns i:before{animation:none;transform:translateX(-50%)}}#courier,#replay[hidden],.still #replay{display:none}#replay{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px;color:#ffe0ab}#replay svg{flex:none;transition:transform .65s var(--ease)}#replay:hover svg,#replay:focus-visible svg{transform:rotate(-225deg)}#replay span{font-size:14px}.cover p{line-height:1.32}#letter.postal .envelope{animation:none;transform:rotate(-5deg)}#letter.postal .envelope img{transform-origin:50% 12%}#letter.postal:hover img,#letter.postal:focus-visible img{transform:scale(1.055) rotate(3deg)}@media(max-width:1100px){#replay span{display:none}}@media(max-width:680px),(max-aspect-ratio:4/5){.cover p{line-height:1.3}.switches{gap:4px}#sound{min-width:44px;justify-content:center}}@media(max-width:380px){.switches{gap:0}.bar{left:4%;right:4%}.bar .down{display:none}.cover p{line-height:1.3}}@media(prefers-reduced-motion:reduce){#replay{display:none}}@media(max-width:380px),(max-height:700px){#dialog[data-page=\"tickets\"] #body{padding-top:59px}}@media(orientation:landscape) and (max-height:500px) and (min-width:560px){.hero{min-height:320px}.mast{height:56px}.mast nav{display:none}.brand,.mast .outline{font-size:13px}.brand img{width:29px;height:40px}.mast .outline{padding:10px 15px}.tools{gap:9px}.hamburger{display:grid;place-items:center;min-height:44px;width:44px}#castle{top:6%;width:100%;height:90%;object-position:70% 0;mask-image:linear-gradient(transparent,#000 17%,#000 85%,transparent)}.shade{background:linear-gradient(90deg,#010b18bd,#010b188a 37%,transparent 58%),linear-gradient(0deg,#020b19,transparent 20%)}.cover{top:51%;left:3%;width:44%;bottom:auto;transform:translateY(-50%)}.cover h1{width:min(90%,57svh)}.cover p{font-size:clamp(15px,4.7svh,20px);line-height:1.3;margin:5px auto 10px}.cover .gold{font-size:12px;padding:12px 19px;min-height:40px}#letter{top:69%;left:68%;width:min(15vw,26svh)}.script{font-size:16px;left:103%;top:68%}.script svg{display:none}.bar{bottom:1px;font-size:11px}.bar .word,#replay span,.street{display:none}.metro{display:inline}.switches{gap:4px}.down{width:32px;height:34px}.bar .address{gap:6px}}#letter.postal:before{content:\"\";position:absolute;left:22%;bottom:87%;height:94%;width:55%}#sound{min-width:44px;justify-content:center}@media (max-width:535px) and (max-height:700px){.hero{min-height:568px}.cover{bottom:68px}.cover h1{width:min(77vw,39svh)}.cover p{font-size:clamp(17px,3.2svh,21px);margin:7px 0 11px}.cover .gold{padding:12px 21px;min-height:46px}#letter{top:33%;width:clamp(78px,23vw,100px)}.bar{bottom:6px}}.match{position:relative;isolation:isolate;margin:18px auto 42px;scroll-margin-top:94px}.itinerary{width:min(1040px,93%);margin:clamp(22px,2.1vw,38px) auto 0;color:var(--paper)}.itinerary h2{font-size:clamp(32px,3vw,54px);line-height:1.12;margin:0 auto}.time-route{display:flex;justify-content:center;align-items:center;margin:15px auto 0;gap:clamp(15px,2.6vw,47px)}.time-route a{display:flex;gap:clamp(12px,1.3vw,23px);align-items:center;text-align:left;padding:9px 10px 12px;position:relative;color:var(--warm);line-height:1.45}.time-route a+a:before{content:\"\";position:absolute;left:clamp(-25px,-1.3vw,-7px);top:14%;height:72%;width:1px;background:linear-gradient(transparent,#b693548f,transparent)}.time-route .pocket{width:clamp(43px,4vw,70px);flex:none;overflow:visible}.pocket .hand{transform-origin:32px 38px;transform:rotate(var(--sweep))}.time-route strong{display:block;font:600 clamp(26px,2.1vw,38px)/1.2 DomGarriLiveManor,serif;color:#fff4db}.time-route a span span{display:inline-flex;align-items:center;gap:9px;font-size:clamp(14px,1vw,17px)}.time-route .icon{width:17px;height:17px}.time-route a:is(:hover,:focus-visible) span span{text-decoration:underline;text-underline-offset:5px}@media(prefers-reduced-motion:no-preference){.match.visible-time .hand{animation:wind-watch 1.35s var(--ease) backwards}.match.visible-time .time-route a:nth-child(2) .hand{animation-delay:.11s}.match.visible-time .time-route a:nth-child(3) .hand{animation-delay:.22s}.match.visible-time .time-route a:is(:hover,:focus-visible) .hand{animation:turn-watch .82s var(--ease)}.time-route .icon{transition:transform .35s var(--ease)}.time-route a:is(:hover,:focus-visible) .icon{transform:translateX(4px)}.still .match .hand{animation:none!important}@keyframes wind-watch{from{transform:rotate(0)}}@keyframes turn-watch{from{transform:rotate(calc(var(--sweep) - 360deg))}}}@media(max-width:740px){.time-route{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:8px}.itinerary{width:98%}.time-route a{flex-direction:column;justify-content:center;gap:6px;padding:8px 0 10px;text-align:center}.time-route strong{font-size:clamp(21px,5.6vw,29px)}.time-route a span span{font-size:clamp(12px,3.2vw,15px);letter-spacing:-.02em;text-decoration:underline;text-decoration-color:#bb955a8a;text-underline-offset:4px}.time-route a+a:before{left:0}.time-route .icon{display:none}.itinerary h2{font-size:clamp(27px,7vw,36px)}}.scene-ink{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}.portal .scene-ink{mix-blend-mode:screen}.banquet .scene-ink{z-index:1}.town .scene-ink,.volume .scene-ink{z-index:2}.door-scene .scene-ink{z-index:1}.still .scene-ink{display:none}@media(prefers-reduced-motion:reduce){.scene-ink{display:none}}.gallery{padding:clamp(72px,7vw,140px) var(--edge) 10px;text-align:center;scroll-margin-top:70px}.gallery h2{margin:auto;line-height:1.04;text-wrap:balance}.wall{margin:clamp(35px,4.2vw,86px) auto 0;max-width:1280px;display:grid;grid-template-columns:1fr .74fr 1fr;align-items:center;gap:clamp(18px,4vw,82px);position:relative}.wall:before{content:\"\";position:absolute;inset:-10% -14%;z-index:-1;background:repeating-linear-gradient(90deg,transparent 0 42px,#deb66312 43px,transparent 44px 48px),linear-gradient(180deg,#302125,#110f17);mask-image:radial-gradient(ellipse,black 30%,transparent 71%)}.portrait{position:relative;display:grid;justify-items:center;width:100%;isolation:isolate}.frame{width:100%;position:relative;padding:4.7%;border:1px solid #c2924d;background:linear-gradient(134deg,#512c1a 3%,#e0ad5d 15%,#663914 40%,#4c230c 60%,#c48633 74%,#281606 98%);box-shadow:0 12px 25px #000b,inset 0 0 0 3px #44220e,inset 0 0 0 4px #bf9251,inset 0 0 0 6px #231206}.frame:before,.frame:after{content:\"\";position:absolute;pointer-events:none}.frame:before{inset:2.4%;border:2px dotted #e8ba74;outline:1px solid #593c1c;outline-offset:1px}.frame:after{inset:4%;border:2px ridge #aa7831;box-shadow:inset 0 2px 16px #000c;z-index:2}.painting{display:block;position:relative;width:100%;aspect-ratio:672/700;overflow:hidden;background:#241912}.painting img{display:block;position:absolute;inset:0 auto auto 0;width:200%;max-width:none;height:108%;top:-2.57%;object-fit:fill;pointer-events:none}[data-portrait=\"2\"] .painting img{left:-100%}.painting canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.frame:after{z-index:2}.portrait:focus-visible{outline-offset:7px}.portrait .brass{display:block;position:relative;padding:7px 18px;font:700 clamp(17px,1.5vw,25px)/1.28 DomGarriLiveManor,serif;color:#ffdea6;background:linear-gradient(90deg,#211308,#573617 48%,#23130b);border:1px solid #c59b5e;outline:1px solid #2e1b09;box-shadow:0 3px 8px #0009;z-index:2;margin-top:-3%}.portrait:is(:hover,:focus-visible) .brass{color:#fffce2;border-color:#fff1b3}.orrery{width:100%;aspect-ratio:1;align-self:center;position:relative;z-index:3}.dial{display:block;width:100%;height:auto}#whisper{margin:26px auto 0;min-height:2.6em;font:500 clamp(20px,1.8vw,30px)/1.3 DomGarriLiveManor,serif;font-style:italic;max-width:39em;color:#ffe1ab;text-wrap:balance}@media(max-width:720px){.gallery{padding:60px 4% 2px}.gallery h2{max-width:11em}.wall{grid-template-columns:1fr 1fr;gap:14px 10px}.portrait{grid-row:1}.orrery{grid-row:2;grid-column:1/-1;width:clamp(106px,32vw,160px);justify-self:center}.portrait .brass{padding:6px 3px;font-size:clamp(13px,3.8vw,18px);width:94%;margin-top:0}.frame{padding:5.7%;box-shadow:0 5px 16px #0008,inset 0 0 0 2px #402008}.frame:before{border-width:1px}.frame:after{inset:4.6%}#whisper{font-size:20px;margin-top:12px;min-height:4em}}.banquet img{object-position:72% 45%}.banquet:after{background:linear-gradient(92deg,#030b17f9 2%,#030f19dc 28%,#030f199e 42%,transparent 67%),linear-gradient(0deg,#020913b8,transparent 30%)}@media(max-width:760px){.banquet img{object-position:77% 42%}.banquet:after{background:none}}@media(max-width:1024px) and (min-width:761px){.banquet:after{background:linear-gradient(93deg,#030b17f7 4%,#030f19c9 46%,transparent 83%)}}@media(prefers-reduced-motion:no-preference){.chapter:not(.onscreen) .volume img,.chapter:not(.onscreen) .rings,.chapter:not(.onscreen) .door-scene i{animation-play-state:paused}}.souvenir,.enclosure{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:44px;font-weight:600;line-height:1.55;font-size:clamp(14px,1.14vw,18px);color:var(--warm);padding:10px 12px}.souvenir:is(:hover,:focus-visible),.enclosure:is(:hover,:focus-visible){text-decoration:underline;text-underline-offset:5px}.souvenir svg{flex:none}.enclosure{color:#62211b;margin:7px auto -12px;font-size:15px}#dialog[data-page=\"souvenir\"]{width:min(94vw,103svh,950px)}#dialog[data-page=\"souvenir\"] #body{padding:19px 18px 13px}#dialog[data-page=\"souvenir\"] #body h2{padding:0 50px;font-size:clamp(24px,3vw,36px);line-height:1.16;margin-bottom:16px}#dialog[data-page=\"souvenir\"] .gold-link{justify-content:center;margin:8px auto 0;min-height:42px}.keepsake{width:100%;height:auto;display:block}@media(max-height:500px){#dialog[data-page=\"souvenir\"]{width:92svh}#dialog[data-page=\"souvenir\"] #body{padding:12px}#dialog[data-page=\"souvenir\"] #body h2{font-size:20px;margin:6px auto 16px}}@media(max-width:540px){#dialog[data-page=\"souvenir\"] #body h2{padding-inline:29px}#dialog[data-page=\"souvenir\"] .close{top:8px;right:9px}.souvenir{gap:9px;padding-inline:0}}@media(prefers-reduced-motion:no-preference){.dg-page:not(.still) .house-tabs i{transition:transform .28s var(--ease)}.dg-page:not(.still) .house-tabs [aria-pressed=true] i{transform:rotate(135deg);box-shadow:0 0 15px var(--flag)}.dg-page:not(.still) .theatre.in-light :is(.room.active,.room0:first-child:not(.active)) i{animation:dg-settle 4.8s var(--ease) both}.dg-page:not(.still) .theatre:not(.in-light) .lit{animation-play-state:paused}.dg-page:not(.still) .town.atlas-lit .town-light{display:none}.dg-page:not(.still) .volume .scene-ink{animation:floatBook 8s ease-in-out infinite}.dg-page:not(.still) .chapter:not(.onscreen) .volume .scene-ink{animation-play-state:paused}.dg-page:not(.still) .stub:before{content:\"\";position:absolute;inset:0;pointer-events:none;transform:translateX(-70%);background:linear-gradient(115deg,transparent 36%,#ffe4a890 47%,#fff9e7ad 49%,transparent 51%,#fffcdd66 55%,transparent 61%)}.dg-page:not(.still) .stub>*{position:relative}.dg-page:not(.still) .stub.in-light.stamped:before{animation:dg-foil .25s ease both}.dg-page:not(.still) .step button{transition:transform .14s var(--ease)}.dg-page:not(.still) .step button:active{transform:scale(.92)}.dg-page:not(.still) .guests .motif .icon{width:24px}.dg-page:not(.still) .guests.in-light .motif .icon{animation:dg-star 1.5s var(--ease) both}.dg-page:not(.still) .guests.in-light .motif b{animation:dg-draw 1.3s var(--ease) both}.dg-page:not(.still) .guest-links .gold-link{position:relative}.dg-page:not(.still) .guest-links .gold-link:after{content:\"\";position:absolute;inset:auto 0 5px;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,var(--warm));transform:scaleX(.12);transform-origin:left;opacity:0;transition:opacity .2s,transform .28s var(--ease)}.dg-page:not(.still) .guest-links .gold-link:focus-visible:after{transform:none;opacity:1}.dg-page:not(.still) footer .end{position:relative;overflow:hidden}.dg-page:not(.still) footer .end.in-light:before{content:\"\";position:absolute;top:0;width:25%;left:0;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,#ffe8aa);animation:dg-return 1.7s ease both}.dg-page:not(.still) footer .end a:last-child .icon{transition:transform .25s var(--ease)}.dg-page:not(.still) footer .end a:last-child:focus-visible .icon{transform:translateY(-5px) rotate(-90deg)}}@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) .guest-links .gold-link:hover:after{transform:none;opacity:1}.dg-page:not(.still) footer .end a:last-child:hover .icon{transform:translateY(-5px) rotate(-90deg)}}@keyframes dg-settle{from{transform:translate(-50%,-50%) scale(1.055)}to{transform:translate(-50%,-50%)}}@keyframes dg-star{from{opacity:.35;transform:rotate(-120deg) scale(.92)}52%{transform:rotate(12deg) scale(1.18)}to{opacity:1;transform:none}}@keyframes dg-draw{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0)}}@keyframes dg-foil{from{transform:translateX(-79%)}to{transform:translateX(79%)}}@keyframes dg-return{0%{opacity:0;transform:translateX(-100%)}20%,82%{opacity:1}100%{opacity:0;transform:translateX(310%)}}.brand img[src$=\"mark.webp\"],.brand img[width=\"62\"]{width:clamp(54px,5.4vw,85px);height:auto;margin:-6px -4px -6px -6px}.theatre .room i{aspect-ratio:auto;width:100%;height:100%;min-width:0}.room img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 46%}.theatre .room1 img{object-position:34% 50%}.theatre .room2 img{object-position:64% 57%}.theatre .room3 img{object-position:49% 56%}.theatre:after{background:linear-gradient(180deg,var(--night) 0%,transparent 14%,transparent 44%,#03101b8a 77%,var(--night) 100%),linear-gradient(48deg,#030912e0,transparent 58%)}.theatre .lit{opacity:.23}.dg-album{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(15px,2.4vw,45px);max-width:1530px;margin:40px auto}.dg-print{display:block;position:relative;text-align:center;isolation:isolate}.dg-print:before,.dg-print:after{content:\"\";position:absolute;inset:0 auto auto 0;width:38px;height:38px;border:solid #d2ad71;border-width:1px 0 0 1px;z-index:1;pointer-events:none}.dg-print:after{inset:auto 0 0 auto;transform:rotate(180deg)}.dg-print img{display:block;margin:6px auto 0;width:calc(100% - 12px);height:auto;aspect-ratio:1.55;object-fit:cover;transition:filter .38s,transform .52s var(--ease)}.dg-print span{display:inline-flex;align-items:center;gap:12px;padding:14px 0 17px;color:var(--paper);font:600 clamp(21px,1.9vw,31px)/1.15 DomGarriLiveManor,serif}.dg-print span:after{content:\"\";width:13px;height:13px;background:linear-gradient(currentColor,currentColor) center / 100% 1px no-repeat,linear-gradient(currentColor,currentColor) center / 1px 100% no-repeat;color:var(--gold)}@media(hover:hover) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) .dg-print:hover img{transform:translateY(-5px);filter:brightness(1.09)}}#dg-viewer{width:min(94vw,1060px);color:var(--paper);max-height:97dvh;overflow:auto;overscroll-behavior:contain}#dg-viewer::backdrop{background:#010a15ed}.dg-close,.dg-ribbon button{width:46px;height:46px;flex-shrink:0;border:1px solid #d5b987bd;border-radius:50%;font:24px/1 Georgia,serif;background:#04101ae6;color:var(--gold)}.dg-close{display:block;margin:2px 3px 9px auto}.dg-focus{touch-action:pan-y pinch-zoom}.dg-focus img{display:block;max-height:calc(93dvh - 130px);width:100%;height:auto;object-fit:contain}.dg-ribbon{display:flex;justify-content:center;align-items:center;gap:14px;margin:13px 3px 5px}#dg-caption{font:600 clamp(18px,2.1vw,30px)/1.12 DomGarriLiveManor,serif;min-width:min(320px,40vw)}@media(max-width:680px){.brand img[width=\"62\"]{width:47px;margin-right:-3px}.theatre:after{background:linear-gradient(180deg,var(--night),transparent 14%,transparent 31%,#030f19d1 62%,var(--night) 98%)}.dg-album{grid-template-columns:1fr 1fr;gap:22px 10px;margin:25px auto}.dg-print img{aspect-ratio:1.12}.dg-print span:after{display:none}.dg-print span{font-size:clamp(17px,4.6vw,23px);line-height:1.18;padding:11px 6px 15px}.dg-print:not(:first-child) span:after{display:none}}@media(min-width:560px) and (max-height:500px){.brand img[width=\"62\"]{width:42px}}.dg-print[data-photo=\"0\"] img{object-position:30% center}.dg-print[data-photo=\"1\"] img{object-position:46% center}.dg-print[data-photo=\"2\"] img{object-position:54% center}.dg-album{row-gap:clamp(23px,3vw,54px)}.arrival .door-scene{background:#040e19;overflow:hidden}.arrival .door-scene>img{display:block;position:absolute;right:5%;top:0;width:54%;height:100%;object-fit:cover;object-position:50% 48%;mask-image:linear-gradient(90deg,transparent 0,#000 27%,#000 85%,transparent)}.arrival .door-scene:after{background:linear-gradient(90deg,#030f1aec,transparent 69%)}@media(max-width:680px){.arrival .door-scene>img{right:0;width:100%;object-position:center 45%;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}.dg-print{min-height:100%;display:flex;flex-direction:column;justify-content:flex-start;align-items:center}.dg-print span{margin:auto;min-height:57px;line-height:1.14;text-wrap:balance}}#guests{scroll-margin-top:78px;background:linear-gradient(180deg,transparent 0%,#101b25 40%,#101a23 72%,transparent)}.dg-album{max-width:1360px;gap:clamp(20px,3vw,52px);padding:4px 1.8%}.dg-print{--lean:-1.1deg;--brass:#e9c78e;--mat:#111d27;background:var(--mat);border:1px solid #aa865948;padding:10px 10px 0;box-shadow:0 12px 24px #0005, inset 0 0 0 4px var(--mat),inset 0 0 0 5px #b3956336;transform:rotate(var(--lean));transition:transform .55s var(--ease),box-shadow .45s}.dg-print:nth-child(2n){--lean:.9deg}.dg-print:nth-child(3){--lean:-.65deg}.dg-print:nth-child(4){--lean:1.15deg}.dg-print img{margin:0;width:100%;aspect-ratio:1.51;filter:sepia(.13) brightness(.98);border:1px solid #a48a61;outline:1px solid #120e0b}.dg-print:before,.dg-print:after{width:clamp(28px,3.8vw,52px);height:auto;aspect-ratio:1;inset:3px auto auto 3px;border:0;background:linear-gradient(135deg,#896534 0%,#ebcd8b 16%,#c39653 22%,#55412b 23% 26%,#ffe8ac 27%,#9d692c 34%,#f3d9a1 35%,#d1a459 38%,#684218 43%,transparent 44%),\n linear-gradient(135deg,transparent 46%,#d3a454 47%,#d3a454 48%,transparent 49%);clip-path:polygon(0 0,100% 0,0 100%)}.dg-print:after{inset:auto 3px 3px auto}.dg-print span{font:400 clamp(23px,2.1vw,36px)/1.2 DomGarriLiveInk,cursive;color:#f5dcad;padding:11px 6px 15px}.dg-print span:after{display:none}.dg-print:focus-visible{outline:2px solid #ffde9a;outline-offset:6px}#dg-viewer .dg-focus img{border:0}@media(min-width:681px) and (hover:hover) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) .dg-print:is(:hover,:focus-visible){transform:translateY(-6px) rotate(0) scale(1.025);box-shadow:0 18px 35px #0009,inset 0 0 0 4px var(--mat),inset 0 0 0 5px #be9b66}.dg-page:not(.still) .dg-print:is(:hover,:focus-visible) img{transform:none;filter:none}}@media(max-width:680px){.dg-album{gap:16px 10px;padding:0}.dg-print{padding:7px 7px 0;box-shadow:0 8px 14px #0005}.dg-print span{font:600 clamp(16px,4.2vw,21px)/1.14 DomGarriLiveManor,serif;padding:10px 7px 13px;min-height:60px;text-align:center}.dg-print img{aspect-ratio:1.22}.dg-print:before,.dg-print:after{width:24px}}@media(prefers-reduced-motion:reduce){.dg-print,.dg-print img{transition:none}}.dg-page{--gold:#e2cb81;--warm:#f1e4ae;--paper:#fff8e6}.passage:not([hidden]){background:linear-gradient(112deg,#18141c,#241827 45%,#1b1818);border-bottom-color:#e2cb815c}.passage .outline:before{background:linear-gradient(135deg,#4f070e,#93121e 64%,#4f070e)}.passage a[href=\"#home\"] img{width:48px;height:auto;display:block;margin-block:-5px}#programs{background:linear-gradient(180deg,var(--night),#21182b 25%,#301d35 59%,#171521 88%,var(--night))}#guests{background:linear-gradient(180deg,var(--night),#24172c 23%,#46264f 50%,#201426 82%,var(--night))}#visit{background:linear-gradient(180deg,var(--night),#092521 38%,#092521 63%,var(--night))}#halls{background:linear-gradient(180deg,transparent,#211726 20%,var(--night) 55%);scroll-margin-top:76px}#halls .theatre{background-color:var(--night)}#guests .dg-print{background-color:#1b1818}.dg-pass{color:var(--warm);display:inline-block;text-decoration:underline;text-decoration-color:#e2cb8166;text-underline-offset:.25em}.dg-pass:hover{color:white}.dg-literal{position:absolute;width:1px;height:1px;clip-path:inset(50%);white-space:nowrap;overflow:hidden}.dg-word{display:inline-block;vertical-align:middle;overflow:visible;max-width:100%;height:auto;pointer-events:none}.dg-word path{stroke:currentColor;stroke-width:6;stroke-linejoin:round}h2.dg-sign{font-size:clamp(35px,4.52vw,82px);line-height:1.16;word-spacing:.06em;color:#fcf1d5}h2.dg-sign#gallery-title{font-size:clamp(30px,3.8vw,72px);color:var(--warm)}@media(max-width:850px){.dg-word path{stroke-width:10}h2.dg-sign#heading,h2.dg-sign#halls-title,h2.dg-sign#guest-heading{font-size:clamp(31px,8.75vw,48px)}h2.dg-sign#gallery-title{font-size:clamp(22px,6.6vw,36px)}h2.dg-sign#answers-title,h2.dg-sign#visit-title{font-size:clamp(25px,7.8vw,40px)}.passage a[href=\"#home\"] img{width:41px}}.hero{background:#060d14}.hero .landscape{background:radial-gradient(ellipse at 29% 42%,#521b18 0%,#1e1014 33%,#090d14 60%,var(--night))}.hero #castle{inset:5% 0 auto auto;width:76%;height:94%;object-position:49% 35%;mask-image:linear-gradient(90deg,transparent 0%,#0002 8%,#000a 25%,black 40%);filter:saturate(.89) contrast(1.025)}.hero .shade{background:linear-gradient(180deg,#040c17 0%,#060b12e0 5%,#060b1260 15%,transparent 26%,transparent 72%,#040e19bd 93%,#040e19 100%),linear-gradient(90deg,#090e19c9,transparent 31%,#120c110f 83%,#0a0a0d66)}.hero .brand{font-size:clamp(21px,1.85vw,33px);letter-spacing:.035em;text-shadow:0 2px 6px #000}.mast nav{white-space:nowrap;gap:clamp(10px,1.4vw,27px);text-shadow:0 1px 5px #000}.mast .outline{background:#0d0e1596;backdrop-filter:blur(8px)}.hero .cover{left:3.6%;width:41.5%;top:49.5%;bottom:auto;transform:translateY(-50%)}.hero .cover h1{width:min(100%,73svh)}.hero .cover p{font-size:clamp(23px,2.1vw,38px);font-weight:600;line-height:1.16;margin:clamp(12px,1.9svh,32px) 0 clamp(20px,3.8svh,52px);text-shadow:0 1px 14px #000}.live-actions,.discover,.bar .peek,#company,#wish{display:flex;align-items:center;justify-content:center}.live-actions{gap:clamp(17px,2.1vw,42px)}.hero .live-actions a.gold.from{display:inline-flex;align-items:center;justify-content:center;padding:18px clamp(23px,2vw,40px);gap:13px;font:750 clamp(14px,1.12vw,20px)/1.15 DomGarriLiveManrope,sans-serif;letter-spacing:0;text-shadow:none;color:#271804;text-decoration:none}.discover,.bar .peek{font-weight:650;gap:8px;min-height:44px;font-size:clamp(14px,1.1vw,18px)}.discover .icon,.bar .peek .icon{transform:rotate(90deg);color:var(--gold);width:18px}.discover:hover,.bar .peek:hover{color:var(--warm)}.hero #letter{left:88.5%;top:74%;width:clamp(102px,10.7vw,207px)}#letter .script{left:50%;top:105%;transform:translateX(-50%) rotate(-5deg);font-size:clamp(20px,1.72vw,32px);text-shadow:0 1px 4px #000,0 1px 11px #000}.bar .peek{position:absolute;left:50%;transform:translateX(-50%);flex-direction:row-reverse}.bar .hours{display:block;color:#dbccb1;text-align:left;font-size:.88em;font-weight:550;margin-top:3px}.bar .address{text-align:left}.hero .bar{bottom:clamp(10px,2.4svh,36px)}.live-actions a:focus-visible,#company:focus-visible,#wish:focus-visible{outline:2px solid var(--warm);outline-offset:3px}#programs .program .picture,#body .art .picture{position:absolute;inset:0;transform:none;width:100%;height:100%;aspect-ratio:auto}.picture img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s var(--ease)}.door-2 .picture img{object-position:center 36%}#programs .program .faces{transform:none}#programs .program .reverse{display:none}@media (hover:hover) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) #programs .program:hover img{transform:scale(1.07)}.dg-page:not(.still) .hero.in-light #castle{animation:attic 15s ease-in-out infinite alternate}}@keyframes attic{to{transform:scale(1.034)}}#body .signed{font:400 27px/1.3 DomGarriLiveInk,cursive;text-align:right}#body .wishes button{font-size:17px}.theatre .room i{position:relative;display:block}.theatre .room .with-guests{position:absolute;inset:0;opacity:0;transition:opacity .85s,clip-path 1s var(--ease);clip-path:circle(3% at 50% 48%)}.theatre.populated .with-guests{opacity:1;clip-path:circle(77% at 50% 48%)}#company,#wish{position:absolute;z-index:5;gap:10px;font:650 clamp(13px,1.04vw,17px)/1.3 DomGarriLiveManrope,sans-serif;min-height:46px;padding:10px 19px;border:1px solid #e6bf78ab;border-radius:40px;color:#ffebc5;background:#0b0c14d6;backdrop-filter:blur(7px);box-shadow:0 2px 20px #0004}#company .icon,#wish .icon{width:18px;height:18px;color:#f6cb80}#company{top:6%;right:4%}#company:hover,#wish:hover{background:#231a14;border-color:#ffe7b0}#company[hidden],#wish[hidden]{display:none}#occasions{isolation:isolate;overflow:clip}#occasions .banquet img{width:68%;left:auto;right:0;object-position:50% 42%;mask-image:linear-gradient(90deg,transparent,#000 36%)}#occasions .oc-body h2{font-size:clamp(53px,5.3vw,101px)}#occasions .banquet:after{background:linear-gradient(90deg,#040e19 0%,#040e19aa 38%,transparent 70%),linear-gradient(0deg,#03081285,transparent 36%)}#wish{right:13%;bottom:16%}.wish-star{position:absolute;z-index:4;width:var(--z);height:var(--z);background:#ffdf91;clip-path:polygon(50% 0,58% 40%,100% 50%,58% 60%,50% 100%,42% 60%,0 50%,42% 40%);pointer-events:none}#guests .dg-print img{filter:none;object-position:50% 38%}#guests .dg-print:first-child img{object-position:50% 29%}@media(max-width:1150px){.hero .mast nav{display:none}.hero .tools{gap:18px}.hero .hamburger{display:grid;place-items:center;min-height:44px;width:44px}.hero .cover{width:46%;left:2%}.hero .live-actions a.gold.from{padding:15px 20px;font-size:14px}.live-actions{gap:15px}}@media(max-width:825px){#occasions .banquet img{width:100%;object-position:center 45%;mask-image:none}#occasions .banquet:after{display:none}#occasions .oc-body h2{font-size:clamp(40px,10vw,62px)}#wish{bottom:auto;right:auto;left:50%;transform:translateX(-50%);top:calc(clamp(278px,64vw,506px) - 109px);white-space:nowrap}#company{top:16px;right:17px;min-height:44px;padding:8px 13px}}@media(max-width:680px),(max-aspect-ratio:4/5){.hero{min-height:640px;height:100svh}.hero .landscape{background:radial-gradient(ellipse at 42% 52%,#441613,#190f13 54%,var(--night) 86%)}.hero #castle{inset:0;width:100%;height:64%;mask-image:linear-gradient(180deg,black 64%,transparent 100%);object-position:50% 40%}.hero .shade{background:linear-gradient(180deg,#040b15dc,#03081285 7%,transparent 16%,transparent 42%,#0a0c1455 50%,transparent 65%,var(--night) 100%)}.hero .mast{height:clamp(62px,8.6svh,85px);left:4%;right:4%}.hero .brand{gap:7px;letter-spacing:.01em;font-size:clamp(18px,5vw,26px)}.hero .brand img{width:clamp(28px,8.5vw,45px);height:auto}.hero .tools{gap:5px}.hero .mast .outline{padding:9px 13px;gap:6px;min-height:40px;font-size:12px}.hero .mast .outline span{display:inline}.hero .mast .outline .icon{width:17px}.hero .cover{width:100%;left:0;top:auto;bottom:clamp(74px,10svh,104px);transform:none}.hero .cover h1{width:min(82vw,39svh)}.hero .cover p{font-size:clamp(19px,2.7svh,29px);line-height:1.13;margin:1.1svh auto 2.4svh}.hero .live-actions a.gold.from{padding:13px 20px;gap:8px;min-height:49px;font-size:14px}.hero .live-actions a.gold.from .icon{width:20px}.hero #letter{top:43.2%;left:86%;width:min(20vw,10svh)}#letter .script{font-size:clamp(15px,3.8vw,22px);left:47%;top:102%}.bar .peek{display:none}.hero .bar{left:4%;right:4%;bottom:max(9px,env(safe-area-inset-bottom))}.hero .address{gap:4px;font-size:12px}.bar .hours{font-size:10px;letter-spacing:-.02em}.bar .address .icon{display:none}.hero .switches{gap:2px}.discover{font-size:14px;gap:5px}}@media(min-width:681px) and (max-aspect-ratio:4/5){.hero .cover h1{width:min(57vw,37svh)}.hero .mast .outline{font-size:15px}.hero #castle{height:59%;object-position:center 25%}.bar .peek{display:flex}}@media(max-width:365px),(max-height:700px) and (max-width:680px){.hero .live-actions a.gold.from{padding:11px 15px;font-size:13px;gap:6px;min-height:44px}.hero .live-actions{gap:12px}.discover{font-size:13px}.hero .cover h1{width:min(76vw,36svh)}.hero .cover{bottom:69px}.hero .cover p{font-size:18px;margin:6px 0 12px}.hero .mast .outline{padding:8px 10px}.hero .mast .outline .icon{display:none}.hero .address{font-size:11px}.bar .hours{max-width:155px}.hero .switches{gap:0}.hero .bar{bottom:3px}#letter .script{left:37%;font-size:14px}}@media(orientation:landscape) and (max-height:520px) and (min-width:560px){.hero{min-height:355px;height:100svh}.hero .cover{top:49%;bottom:auto;left:2%;transform:translateY(-50%);width:45%}.hero .cover h1{width:min(85%,53svh)}.hero .cover p{font-size:16px;margin:4px 0 10px}.hero .live-actions a.gold.from{padding:10px 12px;min-height:40px;font-size:12px}.hero .live-actions a.gold.from .icon{display:none}.hero .live-actions{gap:11px}.discover{font-size:12px}.hero .mast{height:56px}.hero .brand{font-size:16px}.hero #letter{top:70%;left:88%;width:11vw}#letter .script{font-size:15px;top:97%}.hero .bar{bottom:0}.bar .hours{display:none}.bar .peek{display:flex;font-size:12px}.hero #castle{inset:0 0 0 auto;width:72%;height:100%;mask-image:linear-gradient(90deg,transparent 0%,black 42%)}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}.still *,.still *::before,.still *::after{animation-play-state:paused!important;transition:none!important}@media(min-width:681px) and (min-aspect-ratio:4/5) and (min-height:521px){.hero #castle{top:0;width:69%;height:100%;object-position:32% 23%;mask-image:linear-gradient(90deg,transparent 0%,#0001 9%,#000b 26%,black 37%)}.hero .cover{width:39.5%;left:3.3%}.hero .shade{background:linear-gradient(180deg,#040c17f5 0%,#060b12ad 8%,transparent 23%,transparent 70%,#040e19bd 93%,#040e19 100%),linear-gradient(90deg,#090e19c9,transparent 31%,#120c110f 83%,#0a0a0d66)}.bar .address .metro{display:inline}}@media(min-width:681px) and (max-width:970px) and (min-aspect-ratio:4/5){.hero .live-actions{flex-wrap:wrap;gap:4px 16px}.hero .cover{width:45%;left:1%}.hero .cover p{font-size:21px}}@media(max-width:680px){.hero .address .hours{font-size:clamp(10px,2.8vw,13px)}.hero .bar .address{line-height:1.35}.hero .bar{bottom:clamp(6px,1.5svh,18px)}.bar #sound .word{display:block;font-size:10px;line-height:1.1}.bar #sound{flex-direction:column;gap:3px;padding:3px 4px;position:relative}.hero #letter{left:85%;top:43.5%}}@media(max-width:383px){.bar #sound .word{display:none}.bar .hours{max-width:145px}.hero .bar{bottom:0}.hero .address{padding:7px 0}}#home .rooms-link{border-bottom:1px solid #e8c58982}#home .rooms-link:hover{color:var(--warm)}.hero .hours b{font-weight:inherit}@media(max-width:680px){.hero .hours b{display:block}.hero .hours span{display:none}.hero .address{line-height:1.24;padding-block:4px}.hero .bar #sound .word{font-size:0}.hero .bar #sound .word:after{font-size:11px;content:\"Музыка\"}.hero .bar #sound[aria-pressed=true] .word:after{content:\"Выкл.\"}}@media(max-width:382px){.hero .bar #sound .word{display:block}.hero .bar #sound{padding-inline:1px}}@media(max-width:344px){.hero .bar #sound .word{display:none}}.hero #castle{object-position:49% 49%;filter:none}.hero .shade{background:linear-gradient(180deg,#040c17f5 0%,#060b12bd 7%,transparent 25%,transparent 73%,#040e19d6 95%,#040e19 100%),linear-gradient(90deg,#090e19c9,transparent 31%,#120c110f 83%,#0a0a0d66)}.hero .hearth{position:absolute;width:0;aspect-ratio:2.1;transform:translate(-50%,-50%);pointer-events:none;mix-blend-mode:screen;opacity:.34;background:radial-gradient(ellipse 29% 42% at 64% 48%,#ffb43994,#ff682a30 53%,transparent),\n radial-gradient(ellipse 38% 36% at 36% 54%,#ff7b3280,#fa431125 55%,transparent)}@keyframes firelight{0%,100%{opacity:.33}11%,52%{opacity:.42}18%,40%{opacity:.35}26%{opacity:.46}36%,73%{opacity:.31}68%{opacity:.39}82%{opacity:.36}91%{opacity:.43}}@media(prefers-reduced-motion:no-preference){.dg-page:not(.still) .hero.in-light .hearth{animation:firelight 3.8s ease-in-out infinite}}@media(max-width:1180px){.hero .mast nav{gap:10px;font-size:14px}}@media(max-width:680px),(max-aspect-ratio:4/5){.hero .shade{background:linear-gradient(180deg,#040b15df,#03081280 8%,transparent 18%,transparent 41%,#0a0c1455 50%,transparent 65%,var(--night) 100%)}}.city,.guest-book,.friends{text-align:center;position:relative;isolation:isolate;padding:clamp(50px,5vw,110px) var(--edge);scroll-margin-top:54px}.city{background:radial-gradient(ellipse at 29% 56%,#11344255,transparent 58%)}.city h2,.friends h2,.guest-book h2{margin:0 auto;line-height:1.04;text-wrap:balance;font-size:clamp(40px,4.7vw,86px)}.map-hint{margin:14px auto 34px;font-size:clamp(15px,1.14vw,20px);color:#e1d3be}.locations{position:relative;margin:0 auto;max-width:1230px;display:grid;grid-template-columns:46fr 54fr;border:1px solid #dcb77180;background:#0b1821;scroll-margin-top:62px;text-align:left;box-shadow:0 20px 70px #0003}.locations:before{content:'';position:absolute;inset:-6px;border:1px solid #dab37745;pointer-events:none}.place-tabs{display:grid;grid-column:1/-1;grid-template-columns:.84fr 1.1fr 1.1fr 1.14fr;border-bottom:1px solid #bc9a6466;background:#0b151e}.place-tabs button{position:relative;display:flex;align-items:center;text-align:left;padding:clamp(14px,1.32vw,24px) clamp(10px,1.25vw,24px);gap:clamp(8px,.86vw,17px);font:600 clamp(17px,1.57vw,26px)/1.07 DomGarriLiveManor,serif;color:#fff4e0;transition:background .28s,color .28s}.place-tabs button+button{border-left:1px solid #bc9a643d}.place-tabs i,.map-pin span{display:grid;place-items:center;flex:none;border-radius:50%;font:600 19px/1 DomGarriLiveManor,serif;border:1px solid #d4ae72aa;color:#fce0a5;width:34px;height:34px}.place-tabs small{display:block;color:#d4cbbe;font:500 clamp(12px,.89vw,15px)/1.18 DomGarriLiveManrope,sans-serif;margin-top:6px}.place-tabs button:after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;transform:scaleX(0);transition:transform .48s var(--ease);background:var(--gold)}.place-tabs button:hover,.place-tabs button:focus-visible{background:#15242e}.place-tabs button[aria-pressed=true]{background:linear-gradient(120deg,#601729,#32121a);color:#ffe8b3}.place-tabs [aria-pressed=true]:after{transform:scaleX(1)}.place-tabs [aria-pressed=true] i,.map-pin[aria-pressed=true] span{background:linear-gradient(135deg,#c99446,#fff0b0 48%,#e0ad5a);color:#28121b;border-color:#ffe8b6}.map-box{display:flex;flex-direction:column;justify-content:center;position:relative;min-width:0;background:#0e2230;border-right:1px solid #bd9c6982}.city-map{position:relative;aspect-ratio:1;width:100%;isolation:isolate}.city-map>img,.sky-route{display:block;position:absolute;width:100%;height:100%;inset:0;pointer-events:none}.city-map:after{content:'';inset:0;position:absolute;box-shadow:inset 0 0 46px #04142266;pointer-events:none}.arc,.traveller{opacity:0}.map-pin{position:absolute;width:46px;height:46px;transform:translate(-50%,-50%);border-radius:50%;display:grid;place-items:center;z-index:1;touch-action:manipulation}.map-pin span{font-size:23px;background:#78182b;color:#fff5da;border:2px solid #ecc27d;width:39px;height:39px;box-shadow:0 1px 5px #000a,0 0 0 3px #311623bf;transition:transform .36s var(--ease)}.map-pin[aria-pressed=true] span{box-shadow:0 0 0 4px #5d1b25,0 0 0 5px #f4cd93c9,0 0 25px 6px #ffc44d99}.map-pin:hover span,.map-pin:focus-visible span{transform:scale(1.13)}.map-credit{font:500 clamp(10px,.83vw,13px)/1.25 DomGarriLiveManrope,sans-serif;position:absolute;inset:auto 0 0;text-align:center;padding:8px 0;color:#e4e6dd;background:linear-gradient(transparent,#04101de6 22%)}.map-credit a{display:inline-block;padding:6px 0 3px}.map-credit a:hover{text-decoration:underline}.panels{position:relative;display:grid;overflow:hidden;background:linear-gradient(135deg,#101d24,#120f19)}.spot:not([hidden]){position:relative;display:flex;flex-direction:column;justify-content:end;grid-area:1/1}.spot[hidden]{display:none}.spot>img{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%}.spot:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 27%,#080b144d 42%,#060b12e0 66%,#060b12fa 97%)}.spot-text{position:relative;z-index:1;padding:clamp(20px,2.4vw,48px);color:var(--paper);text-shadow:0 2px 6px #000}.spot-text h3{margin:0;font:600 clamp(31px,3vw,53px)/1.05 DomGarriLiveManor,serif;text-wrap:balance}.spot-text .route{display:inline-flex;align-items:center;gap:7px;line-height:1.35;color:#ffe0a2;font-size:clamp(14px,1.1vw,18px);font-weight:600;min-height:38px}.route .icon{width:17px}.spot-text p{margin:5px 0 12px;color:#f8f1e7;max-width:49ch;font-size:clamp(15px,1.12vw,18px);line-height:1.55}.spot-text .gold-link,.review-actions .gold-link{min-height:41px;margin:0;font-weight:650}.city .pass{display:inline-flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 21px;margin:35px auto 0;font:600 clamp(21px,1.8vw,33px)/1.2 DomGarriLiveManor,serif;color:var(--paper);text-wrap:balance}.pass span{display:inline-flex;gap:8px;align-items:center;font:600 clamp(14px,1vw,18px)/1.5 DomGarriLiveManrope,sans-serif;color:var(--warm);border-bottom:1px solid #ffd49066}.pass .icon{width:17px}.guest-book{padding-bottom:clamp(26px,3.8vw,68px);background:radial-gradient(ellipse at center,#41192675,transparent 70%)}.quotes{width:min(1230px,100%);margin:clamp(30px,3.75vw,62px) auto 25px;display:grid;grid-template-columns:repeat(3,1fr);color:#fff3dc}.quotes figure{display:flex;flex-direction:column;margin:0;padding:0 clamp(16px,2.4vw,40px);align-items:center}.quotes figure+figure{border-left:1px solid #e8c67b4a}.quotes figure>span{display:block;color:var(--gold);font:600 80px/1 DomGarriLiveManor,serif;height:39px}.quotes blockquote{margin:8px auto 19px;max-width:26ch;font:500 clamp(23px,2.05vw,36px)/1.18 DomGarriLiveManor,serif;text-wrap:balance}.quotes figcaption{margin-top:auto;font-size:15px;font-weight:650;color:var(--warm)}.quotes small{font-size:13px;font-weight:450;color:#d2c8bc;display:block;margin-top:4px}.review-actions{display:flex;gap:10px 24px;align-items:center;justify-content:center;flex-wrap:wrap;margin:32px auto 0}.more-reviews{color:#ece3cf;border-bottom:1px dotted #e8c67b74;font-size:15px;padding:8px 2px}#ya-holder{max-width:650px;margin:24px auto 0}#ya-holder iframe{border:0;width:100%;height:min(64svh,570px);background:#fff}.friends{padding-top:32px}.friends h2{font-size:clamp(36px,3.2vw,61px)}.friends ul{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-around;list-style:none;padding:clamp(16px,1.65vw,32px) 2%;margin:30px auto 0;max-width:1230px;background:#f9f4e9;box-shadow:0 0 0 4px var(--night),0 0 0 5px #d5ab6999}.friends li{width:12%;display:grid;place-items:center}.friends img{width:100%;height:clamp(54px,5.9vw,92px);object-fit:contain;mix-blend-mode:multiply}@media(min-width:761px) and (max-width:1020px){.city{padding-inline:3.4%}.place-tabs i{height:28px;width:28px;font-size:16px}.place-tabs button{font-size:17px;gap:7px;padding:13px 8px}.spot-text{padding:18px}.spot-text p{font-size:14px;line-height:1.37;margin:2px 0 5px}.spot-text h3{font-size:28px}.spot:after{background:linear-gradient(transparent 14%,#070915de 52%,#070914 100%)}}@media(max-width:760px){.city,.guest-book,.friends{padding-inline:5.3%;scroll-margin-top:43px}.locations{grid-template-columns:1fr;max-width:490px}.place-tabs{grid-template-columns:1fr 1fr}.place-tabs button{padding:10px 7px;gap:7px;font-size:clamp(16px,4.2vw,20px)}.place-tabs button:nth-child(odd){border-left:0}.place-tabs button:nth-child(-n+2){border-bottom:1px solid #bc9a643d}.place-tabs small{font-size:12px;margin-top:4px}.place-tabs i{width:24px;height:24px;font-size:15px}.map-box{border:0;border-bottom:1px solid #bd9c6982}.map-pin span{width:31px;height:31px;font-size:19px}.map-hint{margin:12px auto 24px;text-wrap:balance}.map-credit{font-size:10px;padding:2px 1px}.map-credit a{padding:7px 0 3px}.spot:not([hidden]){min-height:clamp(360px,92vw,455px)}.spot-text{padding:21px 17px 15px}.spot:after{background:linear-gradient(transparent 24%,#080b14c2 48%,#060b12f5 72%,#060b12 100%)}.spot-text p{font-size:14px;line-height:1.46;margin:3px 0 6px}.spot-text .route{min-height:40px;font-size:14px}.spot-text h3{font-size:clamp(27px,6.7vw,34px)}.city .pass{gap:15px;font-size:23px}.quotes{grid-template-columns:1fr;margin:7px auto 0}.quotes figure{padding:26px 4px}.quotes figure+figure{border-left:0;border-top:1px solid #e8c67b42}.quotes blockquote{font-size:clamp(23px,6vw,29px);margin:3px auto 12px}.quotes figure>span{font-size:59px;height:26px}.quotes figcaption{font-size:14px}.quotes small{display:inline;margin-left:10px;font-size:12px}.review-actions{margin-top:0;gap:6px;flex-direction:column}.friends ul{gap:13px 6px;justify-content:center}.friends li{width:22%}.friends img{height:clamp(48px,12vw,70px)}}@media(max-width:365px){.place-tabs i{width:21px;height:21px}.place-tabs button{gap:5px;line-height:1.06;font-size:15px}.spot:not([hidden]){min-height:360px}.spot-text{padding-inline:14px}}.still .locations *{animation:none!important;transition:none!important}@media(prefers-reduced-motion:reduce){.locations *{animation:none!important;transition:none!important}}.map-box{scroll-margin-top:68px}.city .map-pin span,.city .place-tabs i{font-family:DomGarriLiveManrope,sans-serif;font-size:16px;font-weight:700}.city .place-tabs i{font-size:14px}@media(min-width:1021px){.city{padding-top:clamp(35px,3.3vw,82px)}.city .map-hint{margin-bottom:26px}}@media(max-width:760px){.city .map-pin span{font-size:14px}.city .place-tabs i{font-size:12px}}#enlarge-room{display:inline-flex;align-items:center;justify-content:center;min-height:44px;gap:8px;color:var(--warm);font-size:15px}#enlarge-room .icon{width:20px;transition:transform .28s}#enlarge-room:hover .icon{transform:scale(1.13)}.theatre .room0 img{filter:brightness(1.075) saturate(.95)}.theatre .room1 img{filter:brightness(1.105) contrast(1.02)}.theatre .room2 img{filter:brightness(1.05) saturate(.96)}.theatre .room3 img{filter:brightness(1.06) contrast(1.035)}.theatre .room img.with-guests{filter:brightness(1.065) contrast(1.025)}#reviews{background:linear-gradient(180deg,var(--night),#1b1520 49%,var(--night))}.quotes blockquote{line-height:1.31}#reviews .more-reviews{min-height:44px}#visit{scroll-margin-top:54px}#visit>p{display:block;color:#ede1c5;line-height:1.4;margin:13px auto 0;text-wrap:balance}#visit .ticket-sheet{margin-top:30px}#duration-route label span{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px;font-size:clamp(13px,1.08vw,16px);line-height:1.22}#duration-route b{font-size:.9em;font-weight:550}#duration-route svg{width:32px;height:34px;margin-bottom:1px}#duration-route input:checked+span svg{color:#ffdc94}#duration-route input:focus-visible+span{outline:2px solid #44110a;outline-offset:3px}#visit-cta{min-height:48px}.help-ticket{display:inline-flex;align-items:center;min-height:40px;font-size:14px;color:#613323;text-decoration:underline;text-underline-offset:4px}#rules,#visit-info{font-size:14px;text-wrap:pretty;line-height:1.48}#visit .preferences{gap:20px}#visit .stub{gap:9px}@media(prefers-reduced-motion:no-preference){.dg-page:not(.still) #duration-route.visible-time input:checked+span .hand{animation:wind-watch .42s var(--ease) backwards}}#occasions .event-copy{max-width:44ch;min-height:0}#occasions .event-copy .event-cost{line-height:1.25;font-size:clamp(22px,1.82vw,32px);max-width:23em;text-wrap:balance}#occasions .banquet img{filter:brightness(1.06) saturate(.96) contrast(1.025)}#occasions .event-contact{margin-top:10px;width:fit-content;display:flex;font-size:15px;font-weight:600}#occasions .oc-body h2{line-height:1.06;text-wrap:balance}#occasions .oc-tabs{margin-top:22px}#guests{background:linear-gradient(180deg,var(--night),#24161e 52%,var(--night))}#guests .dg-album{display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-template-rows:repeat(2,clamp(200px,19.5vw,314px));gap:clamp(12px,1.35vw,22px);max-width:1270px;padding:0}#guests .dg-print{display:block;position:relative;overflow:hidden;padding:0;border:1px solid #e3c18073;min-height:0;transform:none;box-shadow:none;background:#19141b}#guests .dg-print:first-child{grid-row:span 2}#guests .dg-print img{display:block;width:100%;height:100%;position:absolute;inset:0;filter:brightness(1.08) contrast(1.025) saturate(.96);object-fit:cover;outline:none;border:none}#guests .dg-print:first-child img{object-position:44% 34%;filter:brightness(1.035) saturate(.96)}#guests .dg-print[data-photo=\"3\"] img{filter:brightness(1.105) contrast(1.025);object-position:55% 40%}#guests .dg-print:before{display:none}#guests .dg-print:after{content:'';position:absolute;inset:0;transform:none;z-index:1;aspect-ratio:auto;width:auto;height:auto;clip-path:none;background:linear-gradient(0deg,#070e19ee,transparent 42%);border:none;pointer-events:none}#guests .dg-print:first-child:after{background:linear-gradient(0deg,#060c15de,transparent 29%)}#guests .dg-print span{position:absolute;inset:auto 0 0;z-index:2;padding:6% 6% 4%;margin:0;display:flex;align-items:center;justify-content:space-between;font:600 clamp(21px,1.77vw,30px)/1.07 DomGarriLiveManor,serif;color:#fff4d8;text-shadow:0 2px 6px #03080c;text-align:left;min-height:0}#guests .dg-print span:after{display:block;flex-shrink:0}#guests .dg-print:first-child span{font:400 clamp(27px,2.4vw,36px)/1.1 DomGarriLiveInk,cursive;color:#ffe9ac}@media(hover:hover) and (prefers-reduced-motion:no-preference){.dg-page:not(.still) #guests .dg-print:hover img{transform:scale(1.045)}}#places .map-credit{font-size:12px;line-height:1.45}.spot-text p{text-wrap:pretty}.spot>img,.spot-photo img{filter:brightness(1.055) contrast(1.02)}.passport{max-width:1230px;margin:12px auto 0;display:flex;align-items:center;text-align:left;justify-content:space-between;gap:16px;padding:20px 4%;border:1px solid #dfb26c91;background:#21151c}.passport h3{margin:0 0 5px;color:var(--warm);font:600 clamp(25px,2vw,33px)/1.14 DomGarriLiveManor,serif}.passport p{font-size:15px;color:#f8eed8}.passport .gold-link,.offer-copy .gold-link{text-decoration:none;margin:0}#friends{padding-top:8px;padding-bottom:24px}#answers .questions summary{line-height:1.22;text-wrap:pretty}#where .door-scene img{filter:brightness(1.075) contrast(1.04) saturate(.98)}@media(max-width:900px){#guests .dg-album{grid-template-columns:1fr 1fr;grid-template-rows:clamp(230px,61vw,375px) repeat(2,clamp(152px,38vw,290px));gap:12px}#guests .dg-print:first-child{grid-row:span 1;grid-column:span 2}#guests .dg-print span{font-size:clamp(18px,3.8vw,25px)}#guests .dg-print:first-child span{padding:4%;font-size:clamp(26px,5.8vw,35px)}#guests .dg-print:after{background:linear-gradient(0deg,#030912f2,transparent 59%)}#guests .dg-print:first-child:after{background:linear-gradient(0deg,#030912cc,transparent 40%)}.passport{flex-direction:column;padding:22px;gap:8px;text-align:center;text-wrap:balance}.passport p{font-size:14px}}@media(max-width:760px){#enlarge-room{font-size:14px}#visit>p{display:block;font-size:15px;margin-top:8px}#visit .ticket-sheet{margin-top:18px}#visit .preferences{gap:15px}#visit .preferences legend,.step>span{font-size:21px}#duration-route svg{width:25px;height:26px}#duration-route label span{font-size:clamp(12px,3.24vw,15px);padding:8px 5px}#duration-route b{font-size:12px}#rules,#visit-info{font-size:13px}#visit .stub{gap:7px}#guests .dg-print span:after{display:none}#guests .dg-print span{padding:10px}#guests .dg-album{gap:9px}#places .map-credit{font-size:11px;padding-inline:3px}#answers .volume{width:min(43%,210px)}#occasions .event-contact{margin:10px auto 0}#occasions .event-copy .event-cost{margin:16px auto 21px}#occasions .oc-tabs{margin-block:12px 16px}}@media(max-width:365px){#duration-route label:last-child{flex:1.18}#duration-route label span{font-size:11.5px}#guests .dg-print span{font-size:17px}}@media(prefers-reduced-motion:reduce){.offer i:after,.offer-copy .icon,.event-contact .icon,.passport .icon,#enlarge-room .icon{transition:none}}.hero #castle{filter:brightness(1.035) saturate(.95) contrast(1.025)}.hero .coal{display:none}.filigree{display:block;width:73%;height:clamp(17px,2.7svh,32px);margin-top:clamp(7px,1.9svh,22px)}.hero .cover p{line-height:1.31;font-size:clamp(21px,1.97vw,35px);margin:clamp(5px,1.25svh,18px) 0 clamp(16px,3svh,42px)}.cover-note{display:flex;align-items:center;gap:12px;margin-top:clamp(12px,2svh,19px);font-size:clamp(13px,1vw,17px);color:#e6d3b9;text-shadow:0 1px 5px #090508}.cover-note .icon{color:var(--gold);width:10px;height:12px}.passage a.to-ticket{position:relative;left:auto;transform:none;min-height:44px;white-space:nowrap;display:inline-flex}.hero .bar #motion{display:flex;justify-content:center;align-items:center;gap:8px;width:auto;padding:0 5px 0 15px;border:none;border-left:1px solid #e6ca9266;border-radius:0}#motion small{font-size:13px;font-weight:650}@media(min-width:1021px) and (max-width:1180px){.hero .mast nav{font-size:13px;gap:7px}.mast .outline{padding-inline:13px}.hero .mast nav .icon{width:5px}}@media(max-width:1020px){.hero .mast nav{display:none}.hero .hamburger{display:grid;place-items:center;min-height:44px;width:44px}.bar .peek{display:none}}@media(max-width:680px),(max-aspect-ratio:4/5){.hero .cover .filigree{width:52%;margin-top:6px;height:16px}.hero .cover p{font-size:clamp(18px,2.52svh,27px);margin:4px 0 1.75svh}.hero .cover{bottom:clamp(74px,9.3svh,112px)}.hero .cover h1{width:min(78vw,35.6svh)}.hero .cover-note{margin-top:11px;font-size:clamp(11px,3.2vw,15px);gap:4px}.hero .bar #motion{width:52px;flex-direction:column;gap:6px;border:0;padding:4px}.hero #motion small{font-size:10px;line-height:1}.hero .bar #sound .word{display:block}.hero .live-actions a.gold.from{padding:12px 15px}.hero .discover{font-size:13px}}@media(max-width:380px){.hero .live-actions{gap:10px}.hero .live-actions a.gold.from{padding:10px 12px;font-size:13px;min-height:44px}.hero .live-actions a.gold.from .icon{display:none}.hero #letter{top:39.5%}.hero .mast .outline{padding:11px 9px}.hero .tools{gap:3px}.hero .mast .outline .icon{display:none}.hero .bar #motion{width:46px}.hero .cover h1{width:min(72vw,32svh)}.hero .address{max-width:148px}}@media(max-height:740px) and (max-width:680px){.hero .cover .filigree{display:none}.hero .cover p{font-size:18px;margin:6px 0 10px}.hero .cover-note{margin-top:7px}.hero .cover h1{width:min(71vw,31svh)}.hero .cover{bottom:68px}.hero #letter{top:40%}}@media(min-width:681px) and (max-height:700px){.hero .cover h1{width:min(94%,56svh)}.hero .cover p{font-size:clamp(17px,3.1svh,22px);margin:8px auto 16px}.filigree{display:none}.hero .cover-note{margin-top:8px;font-size:12px}.hero .live-actions a.gold.from{padding:14px}.hero .live-actions{gap:12px}.hero .discover{font-size:13px}}@media(max-height:500px) and (min-width:681px){.hero .cover-note{display:none}.hero .cover h1{width:min(78%,50svh)}.hero .live-actions a.gold.from .icon{display:none}}#programs{background:radial-gradient(ellipse at 30% 67%,#391a24a8,transparent 58%);scroll-margin-top:44px}.playbill{--photo:44%;max-width:1200px;display:flex;align-items:center;text-align:left;position:relative;min-height:clamp(548px,44vw,635px);margin:clamp(42px,4.4vw,86px) auto clamp(35px,4vw,68px);isolation:isolate}.play-list{width:49%;margin-left:auto}.offer-line{border-bottom:1px solid #c2a26552}.offer-line:first-child{border-top:1px solid #c2a26552}.offer-line h3{margin:0}.offer{display:flex;align-items:center;gap:clamp(12px,1.2vw,20px);width:100%;text-align:left;padding:clamp(16px,1.42vw,24px) 0;scroll-margin-top:64px}.offer span{display:block;flex:1;font:600 clamp(24px,2.48vw,41px)/1.07 DomGarriLiveManor,serif;letter-spacing:-.02em;text-wrap:balance}.offer small{color:#f4dfb2;font:600 clamp(14px,1.08vw,18px)/1.2 DomGarriLiveManrope,sans-serif;white-space:nowrap}.offer i{position:relative;width:17px;height:17px;color:var(--gold);flex:none}.offer i:before,.offer i:after{content:'';position:absolute;top:50%;width:100%;height:1.5px;background:currentColor;transition:transform .35s var(--ease)}.offer[aria-expanded=false] i:after{transform:rotate(90deg)}.offer:is(:hover,[aria-expanded=true]){color:var(--warm)}.offer[aria-expanded=true]{padding-bottom:10px}.offer-copy{padding:0 4% clamp(18px,1.65vw,32px) 0}.offer-copy small{color:#e4c992;font-size:clamp(13px,1.04vw,16px)}.offer-copy p{color:#eee6db;max-width:51ch;margin:12px 0;font:500 clamp(16px,1.22vw,20px)/1.58 DomGarriLiveManrope,sans-serif;text-wrap:pretty}.offer-copy .gold-link,.passport .gold-link,.event-contact{display:inline-flex;align-items:center;gap:12px;min-height:44px;font-weight:650;color:var(--warm);border-bottom:1px solid #f5d39988}.offer-copy .icon,.passport .icon,.event-contact .icon{width:19px;transition:transform .44s var(--ease)}:is(.offer-copy a,.event-contact,.passport a):hover .icon{transform:translateX(5px)}.arch-photo,.arc-frame{position:absolute;inset:0 auto 0 0;width:var(--photo);border-radius:52% 52% 3px 3px / 44% 44% 3px 3px}.arch-photo{overflow:hidden;background:#190f13}.arch-photo img,.arch-photo i{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.arch-photo i{background:linear-gradient(112deg,transparent 20%,#fff5b738 46%,transparent 65%);opacity:0}.arch-photo:after,.arc-frame i{content:'';position:absolute;inset:7px;border-radius:inherit;border:1px solid #ffe4a2aa;pointer-events:none}.arc-frame{border:1px solid #cba256;z-index:1;pointer-events:none}.arc-frame i{inset:-8px;border-color:#dbb66a80}.arc-frame .icon{position:absolute;left:50%;top:-7px;transform:translate(-50%,-50%);height:40px;width:56px;padding:4px 11px;background:#0b111b;color:#f4cc77}.frame-0 img{object-position:49% 46%;filter:brightness(1.08) contrast(1.035) saturate(.96)}.frame-1 img{object-position:42% center;filter:brightness(1.08) contrast(1.05)}.frame-2 img{object-position:60% 50%;filter:brightness(1.07) saturate(.97)}.frame-3 img{object-position:50% 48%;filter:brightness(1.09) contrast(1.02)}.frame-4 img{object-position:50% 55%;filter:brightness(1.04) contrast(1.03)}@media(max-width:1000px){.playbill{--photo:41%;min-height:470px}.play-list{width:53%}.offer span{font-size:23px}.offer-copy p{font-size:15px}.offer{gap:10px}}@media(max-width:760px){.playbill{display:block;margin:26px auto 12px;min-height:0;max-width:520px}.play-list{width:100%}.arc-frame{display:none}.offer{gap:10px;padding-block:17px}.offer span{font-size:clamp(22px,6.2vw,30px)}.offer small{font-size:13px}.offer i{width:14px}.arch-photo{position:relative;inset:auto;width:100%;height:clamp(194px,57vw,300px);border-radius:45% 45% 1px 1px / 29% 29% 1px 1px;border:1px solid #ceac67;margin:6px 0 11px}.arch-photo:after{inset:5px}.offer-copy{padding:0 0 16px}.offer-copy p{margin:7px 0 4px;line-height:1.48}.offer-copy .gold-link{font-size:15px}}@media(max-width:359px){.offer span{font-size:20px}.offer small{font-size:12px}.offer{gap:7px}}#places .map-credit,#places .place-tabs small,#visit .step small,#reviews .quotes small,#duration-route b,.hero .bar .address .hours{font-size:13px}#company,.locations{box-shadow:none}#friends ul{box-shadow:none;outline:1px solid #d5ab6999;outline-offset:4px}.hero .cover .cover-note{font-size:clamp(13px,1vw,17px)}@media(max-width:680px){#home #letter{left:82%}#home .bar .address{font-size:13px}#home .bar .address .hours{font-size:clamp(11px,3.16vw,13px)}#home #motion small,#home .bar #sound .word:after{font-size:12px}#home #motion{width:58px}#home .cover .cover-note{gap:4px;font-size:clamp(12px,3.4vw,14px)}.foot-top div a,footer .end,#places .map-credit,#places .place-tabs small{font-size:13px}#places .map-credit{line-height:1.2}#places .map-credit a{padding:3px 0}#places .place-tabs button{min-height:74px}#home .cover{bottom:max(77px,9.3svh)}}@media(max-width:359px){#home #letter{left:80.5%}#home .bar #motion{width:48px}#home .bar #motion small{font-size:11px}#home .bar .address{font-size:12px}#home .cover{bottom:69px}#places .map-credit{font-size:11px}#home .bar .switches{gap:0}}#occasions #oc-title{max-width:12em;text-wrap:balance}@media(max-width:760px){#occasions #oc-title{margin-inline:auto}}.arch-photo,.arc-frame{border-radius:50% 50% 3px 3px / 44% 44% 3px 3px}.arc-frame .tracery{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:#fff4bb;filter:drop-shadow(0 0 4px #ffbd51);stroke-width:3}.tracery path{opacity:0;stroke-dasharray:.18 1.24;stroke-linecap:round}.arc-frame .icon{background:#300e18;color:#ffe1a0;top:-7px;transform:translate(-50%,-50%);padding:6px;width:40px;height:40px;outline:1px solid #dcb572;outline-offset:-3px;box-shadow:0 0 0 1px #b88a58;border-radius:50%}.offer-copy a.gold-link,.passport a.gold-link{text-decoration:none}#programs .frame-0 img{object-position:49% 42%;filter:brightness(1.06) contrast(1.02) saturate(.98)}#programs .frame-2 img{object-position:54% 37%}#programs .frame-3 img{object-position:42% 52%}#programs .frame-4 img{object-position:56% 45%}#programs .offer small{font-variant-numeric:tabular-nums}#friends{scroll-margin-top:68px;padding-top:24px}#places .spot-text p{text-wrap:balance}#occasions .event-copy .event-cost{font-variant-numeric:lining-nums}#occasions[data-event=\"0\"] .event-copy .event-cost,#occasions:not([data-event]) .event-copy .event-cost{white-space:pre-line}#visit #rules,#visit #visit-info{color:#4d2d18}@media(min-width:761px){#programs{padding-top:clamp(52px,4.4vw,86px)}.playbill{margin-top:clamp(37px,3.8vw,72px);min-height:clamp(498px,39vw,615px)}.play-list{width:50%}.offer{padding-block:clamp(14px,1.3vw,23px)}.offer-copy p{font-size:clamp(15px,1.17vw,19px)}.offer-copy{padding-right:1%}.offer small{font-size:clamp(14px,1.16vw,18px)}.playbill .offer span{font-size:clamp(23px,2.38vw,39px)}}@media(min-width:761px) and (max-width:1000px){.play-list{width:53%}.offer span{max-width:14em}.offer small{font-size:13px}}@media(max-width:760px){.arch-photo{border-radius:46% 46% 2px 2px / 32% 32% 2px 2px}#programs .frame-2 img{object-position:50% 30%}#programs .frame-0 img{object-position:50% 47%}#programs .offer-copy{padding-right:0}#programs .offer-copy p{font-size:15px}#guests .dg-print[data-photo=\"1\"] img{object-position:30% center}#places .map-hint{margin-bottom:22px}#friends{scroll-margin-top:64px}.hero .bar #motion,.hero .bar #sound{min-height:44px;min-width:44px}}@media(max-width:370px){.hero .tools{gap:4px}.hero .brand{gap:3px}.hero .tools .outline{font-size:11.5px}}@media(prefers-reduced-motion:reduce){.hero .bar #motion{display:none}}.dg-page:has(dialog[open]) :is(.coal i,.hearth,.embers i,.flutter,.volume img,.envelope){animation-play-state:paused!important}@media(max-width:760px){#duration-route label:last-child{flex:1.28}}#home .cover h1,main section h2[id],#occasions #oc-title,#programs h2#heading{font-family:DomGarriLiveHouseDisplay,DomGarriLiveManor,serif;font-weight:400;line-height:1.13;font-size:clamp(39px,4.4vw,82px);text-transform:uppercase;letter-spacing:.025em;word-spacing:.04em;color:#ffe7b0;font-synthesis:none;text-wrap:balance;max-width:none;text-shadow:0 2px 6px #0005}#home.hero{height:clamp(585px,80svh,865px);min-height:0}#home .mast{height:clamp(72px,9.5svh,104px);left:4%;right:4%}#home .mast nav{position:static;transform:none;gap:clamp(9px,1vw,22px)}#home .mast .tools,.compact-actions{display:flex;align-items:center;gap:clamp(14px,1.7vw,36px)}#home .mast .call-now,.passage a.call-now{display:inline-flex;position:static;transform:none;align-items:center;gap:8px;min-height:44px;font:700 clamp(14px,1.12vw,20px)/1.15 DomGarriLiveManrope,sans-serif;white-space:nowrap;color:#fff4db;font-variant-numeric:tabular-nums;padding:0}.call-now .icon{width:1.15em;height:1.15em;fill:none;stroke:#ffd27f;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}#home .mast .call-now:hover,.passage a.call-now:hover{color:#ffd27f}#home .cover h1{width:100%;margin:0 auto;font-size:min(8.65vw,13.2svh,152px);line-height:1.01;text-shadow:none;filter:drop-shadow(0 4px 6px #0009)}#home .cover h1 span{display:block;white-space:nowrap}#home .cover h1 span+span{font-size:1.15em}@supports (background-clip:text){#home .cover h1 span{background:linear-gradient(112deg,transparent 35%,#fff5cecc 49%,transparent 62%) 185% 50% / 230% 100% no-repeat,linear-gradient(175deg,#ffe9a4 10%,#fff4c7 31%,#f6b953 64%,#ffd986 78%,#b9742c 95%);background-clip:text;color:transparent}@media(prefers-reduced-motion:no-preference){.dg-page:not(.still) #home .cover h1 span{animation:lit-letters 1.65s .22s ease-out both}}}@keyframes lit-letters{from{background-position:165% 50%,0 0}to{background-position:-72% 50%,0 0}}#home .cover p{font:400 clamp(15px,1.36vw,24px)/1.55 DomGarriLiveHouseReading,serif;letter-spacing:.003em;margin:8px auto clamp(16px,2.4svh,26px)}#home .cover .filigree{margin-top:5px;width:62%;height:21px}#home .bar{bottom:clamp(9px,1.5svh,24px)}#home .live-actions a.gold.from{min-height:46px;padding-block:15px}#programs{background:radial-gradient(ellipse at 29% 56%,#652628aa,transparent 62%),linear-gradient(180deg,#040e19,#211323 49%,#101722);padding-top:clamp(24px,2.6vw,48px)}#programs h2#heading{margin:0 auto}#programs .playbill{margin:clamp(18px,2vw,40px) auto clamp(21px,2vw,38px);min-height:clamp(408px,32vw,538px)}#programs .offer{padding:clamp(10px,.87vw,16px) 0;min-height:48px}#programs .offer span{font-size:clamp(23px,2.03vw,36px)}#programs .offer-copy{padding-bottom:12px}#programs .offer-copy p{margin:6px 0 2px;line-height:1.5}#programs .arch-photo.frame-0 img{object-position:50% 49%}#visit{background:radial-gradient(ellipse at 68% 32%,#17475788,transparent 66%),linear-gradient(180deg,#0d2533,#061522);padding-top:clamp(40px,4.3vw,82px)}#visit .preferences *{transition-duration:.15s}#reviews{background:radial-gradient(ellipse at 50% 12%,#fff9e9,transparent 82%),#f4e3bf;color:#361e1b;box-shadow:inset 0 7px #f4e3bf,inset 0 8px #ae80577d,inset 0 -7px #f4e3bf,inset 0 -8px #ae80577d;padding-block:clamp(35px,3.8vw,72px);overflow:hidden}#reviews h2#reviews-title{color:#6e2022;text-shadow:none}#reviews .quotes figure+figure{border-color:#a5774c60}#reviews .quotes figure>span{color:#ae7743}#reviews blockquote{font:400 clamp(16px,1.35vw,23px)/1.54 DomGarriLiveHouseReading,serif;color:#372421;max-width:29ch}#reviews .quotes figcaption,#reviews .review-actions a{color:#772923}#reviews .quotes small{color:#624e41}#reviews .review-actions a{border-color:#9f653a88}#reviews .review-actions a:hover{color:#46101a}#occasions #oc-title{max-width:11em;font-size:clamp(38px,4vw,76px)}#occasions .event-contact[hidden]{display:none}#occasions .oc-tabs{margin-block:17px}#guests .dg-album{grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,clamp(177px,16vw,265px));gap:clamp(9px,1vw,17px)}#guests .dg-print:first-child{grid-row:span 2;grid-column:auto}#guests .dg-print span,#guests .dg-print:first-child span{display:block;text-align:left;padding:13px 15px;min-height:auto;color:#fff4dc;font:600 clamp(20px,1.65vw,30px)/1.09 DomGarriLiveManor,serif;text-shadow:0 2px 6px #000}#guests .dg-print span small{display:block;font:600 clamp(12px,.96vw,16px)/1.38 DomGarriLiveManrope,sans-serif;margin-top:5px;color:#ffdf9a}#guests .dg-print span:after{display:none}#guests .dg-print:after{background:linear-gradient(0deg,#070e19f5 1%,#080d168f 19%,transparent 53%)}#guests .dg-print:first-child:after{background:linear-gradient(0deg,#070e19f5 2%,#080d16b0 13%,transparent 38%)}#guests .dg-print[data-photo=\"5\"] img{object-position:50% 34%}#guests .dg-print[data-photo=\"6\"] img{object-position:47% 38%}#where.arrival{display:grid;grid-template-columns:1fr .93fr;gap:6vw;align-items:center;min-height:0;padding:clamp(45px,5.6vw,110px) max(6%,(100% - 1220px)/2);background:radial-gradient(ellipse at 81% 75%,#672c2d77,transparent 60%),linear-gradient(145deg,#101d2a,#301723);text-align:left}#where .directions{max-width:none;width:auto;margin:0;padding:0}#where .directions h2{margin:0;text-align:left}#where .directions p:first-of-type{color:#fff7e2;font:400 clamp(17px,1.38vw,23px)/1.5 DomGarriLiveHouseReading,serif;letter-spacing:0;margin:20px auto 10px}#where .entrance-note{display:flex;gap:7px;align-items:center;margin:0;font:500 clamp(15px,1.09vw,19px)/1.5 DomGarriLiveManrope,sans-serif}#where .entrance-note .icon{width:18px;height:20px;color:#f5ce89}#where .times{margin:20px 0 26px}#where .direct{margin-top:13px}#where .way-card{background:linear-gradient(145deg,#391b22,#521f28 45%,#381820);border:1px solid #efcc81;outline:1px solid #d6aa6277;outline-offset:-8px;padding:clamp(24px,3.5vw,56px);box-shadow:0 16px 34px #0003}.way-crest{display:flex;align-items:center;justify-content:center;gap:16px;color:#d7ad6c}.way-crest:before,.way-crest:after{content:'';height:1px;flex:auto;background:linear-gradient(90deg,transparent,#e3be80)}.way-crest:after{transform:rotate(180deg)}.way-crest .icon{width:10px;height:13px}.way-crest img{height:auto;width:64px}.way-card h3{margin:12px auto 21px;text-align:center;color:#ffebbe;font:600 clamp(28px,2.6vw,46px)/1.1 DomGarriLiveManor,serif}.way-card ul{margin:0;padding:0;list-style:none}.way-card li{display:flex;gap:14px;align-items:baseline;color:#fff4d8;font:400 clamp(16px,1.23vw,21px)/1.5 DomGarriLiveHouseReading,serif;padding-block:14px}.way-card li+li{border-top:1px solid #f6d79e55}.way-card li i{display:block;flex:none;width:11px;height:11px;background:#a0e7eb;border:2px solid #381820;outline:1px solid #a0e7eb;border-radius:50%}.way-card li+li i{background:#75d491;outline-color:#75d491}.way-card small,.way-card b{display:block;font:500 14px/1.5 DomGarriLiveManrope,sans-serif;color:#f6ddd4;margin-top:4px}.way-card b{margin-left:auto;color:#ffdf9a;font-weight:700;white-space:nowrap}@media(max-width:1150px){#home .mast nav{display:none}#home .hamburger{display:grid;place-items:center;min-height:44px;width:44px}#home .cover h1{font-size:min(8.55vw,13svh)}}@media(max-width:900px){.passage .top-mark{display:none}#guests .dg-album{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:clamp(226px,63vw,370px) repeat(3,clamp(149px,42vw,290px))}#guests .dg-print:first-child{grid-row:span 1;grid-column:span 2}#guests .dg-print:first-child:after{background:linear-gradient(0deg,#070e19ed,transparent 55%)}#guests .dg-print span,#guests .dg-print:first-child span{font-size:clamp(18px,4.7vw,25px);padding:11px}#where.arrival{gap:4%}}@media(max-width:760px){main section h2[id],#programs h2#heading,#occasions #oc-title{font-size:clamp(26px,7.75vw,45px);line-height:1.21;letter-spacing:.01em}#programs{padding-top:23px}#programs .playbill{min-height:0;margin:14px auto 11px}#programs .offer{padding-block:10px;gap:9px;min-height:49px}#programs .offer span{font-size:clamp(19px,5.5vw,25px)}#programs .offer-copy p{font-size:15px}#programs .arch-photo{height:clamp(155px,47vw,255px);margin:3px 0 9px}#programs .arch-photo.frame-0 img{object-position:50% 43%}#reviews .quotes figure{padding-block:18px}#reviews blockquote{font-size:16px}#where.arrival{grid-template-columns:1fr;gap:23px;padding:36px 6%}#where .directions,#where .directions h2{text-align:center}#where .times,#where .direct,#where .entrance-note{justify-content:center}#where .way-card{margin:auto;width:min(100%,480px)}#occasions .oc-tabs{column-gap:23px;margin-block:12px}#occasions .oc-tabs button{font-size:15px}}@media(max-width:680px),(max-aspect-ratio:4/5){#home.hero{height:clamp(595px,80svh,895px)}#home .mast{height:61px;left:4%;right:2.5%}#home .cover{bottom:74px}#home .cover h1{font-size:min(15.7vw,8.35svh + 9px,95px);line-height:.98}#home .cover p{font-size:clamp(14px,3.79vw,20px);line-height:1.52;margin:5px auto 13px}#home .cover .filigree{height:13px;width:48%;margin-top:2px}#home #letter{top:39%;left:83%}#home .mast .tools,.compact-actions{gap:9px}#home .bar{bottom:9px}#home .live-actions a.gold.from{padding:12px 16px}}@media(max-width:680px){#home .mast .outline{display:none}#home .mast .call-now,.passage a.call-now{font-size:clamp(12.5px,3.44vw,15px);gap:5px}.passage:not([hidden]){padding-inline:3.5%}.passage .to-ticket{font-size:12px;padding:11px 12px}.passage .to-ticket .icon{display:none}#home .hamburger{width:39px}}@media(max-width:435px){.passage [data-call=menu]{font-size:0;width:38px;gap:0}.passage [data-call=menu] .icon{width:23px;height:23px}}@media(max-width:370px){#home .brand{font-size:16px;gap:4px}#home .mast .tools,.compact-actions{gap:5px}#home .mast .call-now .icon,.passage a.call-now .icon{display:none}#home .live-actions a.gold.from{padding-inline:11px}#occasions .oc-tabs{column-gap:14px}#occasions .oc-tabs button{font-size:13px;gap:9px}#where .way-card{padding:21px}.way-card li{gap:9px;font-size:14px}.way-card b{font-size:13px}}@media(max-height:520px) and (min-aspect-ratio:5/4){#home.hero{height:clamp(370px,99svh,515px);min-height:0}#home .mast{height:50px}#home .cover{width:52%;top:50%;left:1%;bottom:auto;transform:translateY(-50%)}#home .cover h1{font-size:min(9vw,12svh);line-height:.95}#home .cover p{font-size:14px;margin:2px auto 7px}#home .cover .filigree{display:none}#home #letter{top:66%;left:86%;width:78px}#home .live-actions a.gold.from{padding:11px;font-size:13px}#home .live-actions .discover{font-size:13px}#home .live-actions{gap:14px}#home .bar{bottom:3px}}@media(prefers-reduced-motion:reduce){#home .cover h1 span{animation:none}}@media(forced-colors:active){#home .cover h1 span{color:CanvasText;background:none}}#reviews .more-reviews{color:#75231b;border-bottom:1px dotted #8f6145;font-weight:650}#reviews .more-reviews:hover{color:#48170f;border-color:currentColor}#reviews :focus-visible{outline-color:#78221b}#home .mast:before{content:'';position:absolute;inset:0 -6vw -19px;z-index:-1;background:linear-gradient(#03091366,#03091336 62%,transparent);pointer-events:none}#home .mast a.call-now{text-shadow:0 2px 6px #000}#home .mast .hamburger{min-width:44px}#occasions .event-copy [hidden],.passage .short-label{display:none}#occasions .hire-prices{margin:14px 0 23px;text-shadow:none;text-align:left}.hire-prices table{width:100%;border-collapse:collapse;font:600 clamp(14px,1.07vw,19px)/1.35 DomGarriLiveManrope,sans-serif;font-variant-numeric:tabular-nums}.hire-prices th,.hire-prices td{padding:10px 6px;border-bottom:1px solid #f6d39547;text-align:right;white-space:nowrap}.hire-prices th:first-child{text-align:left;white-space:normal;padding-left:0}.hire-prices th:last-child,.hire-prices td:last-child{padding-right:0}.hire-prices thead th{color:#e4cbaa;font-weight:500;font-size:.95em}.hire-prices tbody tr:first-child{color:#ffdc91;font-weight:800}.hire-prices small{display:block;color:#ffefe0;font:500 clamp(13px,1vw,17px)/1.5 DomGarriLiveManrope,sans-serif;margin:12px 0}#occasions[data-event=\"2\"] .banquet:after{background:linear-gradient(90deg,#030d17f9,#040f1ccf 41%,transparent 77%)}#occasions .event-copy .event-cost{white-space:pre-line}#occasions .event-copy p{line-height:1.55}@media(min-width:761px){#occasions[data-event=\"2\"]{padding-block:58px}}@media(max-width:760px){#occasions[data-event=\"2\"] .banquet:after{background:linear-gradient(0deg,#040e19,transparent 50%)}#occasions .hire-prices small{text-align:center;text-wrap:balance}#programs .frame-0.arch-photo img{object-position:50% 52.5%}#programs .frame-0.arch-photo{height:clamp(170px,51vw,264px)}#guests .dg-print[data-photo=\"3\"] img{object-position:32% 40%}}@media(max-width:390px){.passage .regular-label{display:none}.passage .short-label{display:inline}.passage .compact-actions{gap:14px}.passage a.call-now .icon{display:block}.passage .to-ticket{padding-inline:15px}#occasions .hire-prices td,#occasions .hire-prices th{padding:9px 3px;font-size:13px}}@media(max-width:360px){#home .mast .tools{gap:1px}#home .mast .brand{gap:3px;font-size:15px}.passage .compact-actions{gap:9px}}@media(max-width:680px) and (max-height:605px) and (orientation:portrait){#home.hero{height:565px}#home .cover h1{font-size:min(14.8vw,54px)}}@media(max-height:520px) and (min-aspect-ratio:5/4){#home .mast .outline{display:none}#home .bar .peek,#home .switches #replay span,#home .bar #motion small{display:none}#home .switches{gap:8px}#home .bar .address{line-height:1.2}#home .live-actions a.gold.from .icon{display:none}#home .live-actions{gap:9px}#home .cover p{font-size:clamp(12px,2.4vw,14px)}}#reviews .quote-mark:before{content:'“'}#counter{font:650 clamp(14px,1.1vw,19px)/1.4 DomGarriLiveManrope,sans-serif;font-variant-numeric:tabular-nums}#halls nav.hall-links{padding-bottom:13px}#halls nav.hall-links a{font-size:max(13px,1.02vw)}#occasions .event-copy p.event-cost{white-space:pre-line;line-height:1.26}@media(min-width:370px) and (max-width:680px){#home #motion small,#home .bar #sound .word:after{font-size:13px}#guests .dg-print span small{font-size:13px}}#places .map-box{container-type:inline-size}#places .map-credit{position:static;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:0 8px;gap:0 clamp(6px,2.4cqi,14px);padding:4px 11px;background:#0b1821;font:500 12px/1.35 DomGarriLiveManrope,sans-serif;font-size:clamp(11px,3.78cqi,13px)}#places .map-credit a{display:inline-flex;align-items:center;min-height:32px;padding:6px 0;white-space:nowrap}#places .map-credit a:focus-visible{outline-offset:1px}#places .place-tabs button{padding-inline:max(10px,1.25vw)}#visit .guest-options{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(42px,auto);gap:10px;align-items:center}#visit #adults{grid-area:1/1}#visit #adults[hidden]{display:flex;visibility:hidden}#visit #rules{grid-area:2/1}#visit #adults[hidden]+#rules{grid-row:1/3}#visit #visit-info{min-height:2lh}#visit #visit-cta{width:min(100%,252px);justify-content:center;padding-inline:12px}#programs .offer-copy p{min-height:2lh}#occasions .event-copy{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto}#occasions .event-copy p:first-child{grid-area:1/1;align-self:end;margin:0}#occasions .event-copy p.event-cost{grid-area:2/1;align-self:start;margin-block:14px}#occasions .event-copy .hire-prices{grid-area:1/1/3/2;align-self:center;margin:0 0 6px}#occasions .event-copy .hire-prices[hidden]{display:block;visibility:hidden}#occasions .event-contact[hidden]{display:flex;visibility:hidden}#occasions .hire-prices :is(th,td){padding-block:7px}#occasions .hire-prices small{margin-block:10px}#occasions #event-go{justify-content:center;min-width:min(100%,266px)}@media(min-width:761px){#occasions,#occasions[data-event=\"2\"]{padding-block:clamp(58px,6vw,120px)}}@media(max-width:760px){#programs .arch-photo,#programs .frame-0.arch-photo{height:clamp(170px,51vw,264px)}#visit #visit-cta{width:100%}#visit .stub .calculation{grid-template-columns:minmax(0,1fr) max-content}}@media(max-width:420px),(min-width:761px) and (max-width:970px){#programs .offer-copy p{min-height:3lh}}#home .mast .hamburger{display:grid;place-items:center;min-height:44px;width:44px}#home .mast nav .icon{display:none}#home .mast nav{gap:clamp(17px,2.1vw,38px)}#home .mast .brand{gap:8px}#home .mast .call-now{font-weight:600}#home .bar #motion,#home .bar #replay{display:none}#home .bar .address{font-size:clamp(14px,1.04vw,18px);font-weight:500;min-height:44px;display:inline-flex;align-items:center;gap:8px;line-height:1.35}#home .address .icon{display:inline-block;width:17px;height:20px}#home .bar #sound{flex-direction:row;align-items:center;gap:9px;min-height:44px}#home .bar #sound .word{font:500 clamp(14px,1.04vw,18px)/1.3 DomGarriLiveManrope,sans-serif}#home .bar #sound .word:after{display:none}#home .cover h1{font-size:min(7.7vw,12.4svh,148px);line-height:1.04}#home .cover p{margin:8px 0 clamp(20px,3.3svh,38px);font:500 clamp(16px,1.35vw,25px)/1.42 DomGarriLiveManrope,sans-serif;letter-spacing:0}#home .cover .filigree{margin-top:12px;width:55%}#home .live-actions a.gold.from{padding:16px 36px;min-height:54px;font-size:clamp(16px,1.2vw,20px)}#home .live-actions{justify-content:center}#home.hero{height:clamp(594px,86svh,970px)}main section h2[id],#programs h2#heading,#occasions #oc-title,#where .directions h2{font:600 clamp(45px,4.55vw,84px)/1.06 DomGarriLiveManor,Georgia,serif;text-transform:none;letter-spacing:-.025em;word-spacing:normal;text-shadow:none;text-wrap:balance}#programs h2#heading{margin-block:0}#home .bar{bottom:clamp(12px,2svh,30px)}#dialog .letter-back{position:absolute;top:15px;left:16px;z-index:5;display:flex;align-items:center;justify-content:center;padding:11px 16px;min-height:44px;color:#ffe6b4;background:#091621;border:1px solid #c09863;border-radius:4px;font:650 15px/1.35 DomGarriLiveManrope,sans-serif}#dialog .letter-back:hover,#dialog .letter-back:focus-visible{background:#56212b;color:#fff4d8}#dialog .menu-tools{display:flex;gap:8px;margin:12px 0 16px}#dialog .menu-tools button{flex:1;min-height:48px;color:#ffe1a3;font:600 14px/1.45 DomGarriLiveManrope,sans-serif;padding:9px 12px;border:1px solid #d5b68166}#dialog .menu-tools button:disabled{opacity:.64;cursor:default}#dialog .menu-tools button:not(:disabled):hover{background:#1d3445}#dialog .door-small{display:block;width:min(78%,270px);height:auto;max-height:32svh;object-fit:cover;object-position:center 63%;margin:16px auto}#where .way-card{background:none;box-shadow:none;padding:0;outline:0;border:0}#where .way-card .entrance-photo{display:block;position:static;width:100%;height:auto;aspect-ratio:1.45;object-fit:cover;object-position:50% 62%;border:1px solid #d8ac6c}#where .way-card h3{margin:18px 0 6px}#where .way-card li{padding-block:10px}#where .way-card small{display:inline;margin-left:10px}#answers .faq-more{font:650 15px/1.5 DomGarriLiveManrope,sans-serif;color:var(--gold);min-height:48px;margin-top:8px}#answers .faq-more:after{content:\" ↓\"}#answers .faq-more[aria-expanded=true]:after{content:\" ↑\"}#answers #extra-faq[hidden],#dialog [hidden]{display:none}#reviews .quotes figure{min-width:0}#reviews .quotes blockquote{text-wrap:pretty;font:500 clamp(20px,1.75vw,30px)/1.27 DomGarriLiveManor,Georgia,serif;letter-spacing:0}#guests .dg-print img{aspect-ratio:3/2;object-fit:cover}@media(min-width:1151px) and (max-width:1300px){#home .mast nav{gap:16px;font-size:14px}}@media(max-width:760px),(max-aspect-ratio:4/5){main section h2[id],#programs h2#heading,#occasions #oc-title,#where .directions h2{font-size:clamp(34px,9vw,54px);line-height:1.05;letter-spacing:-.022em}#reviews .quotes blockquote{font-size:clamp(21px,5.6vw,27px)}}@media(max-width:680px),(max-aspect-ratio:4/5){#home.hero{height:clamp(558px,88svh,940px)}#home .mast{height:64px;left:5%;right:3%}#home .mast .brand{font-size:clamp(16px,4.55vw,27px)}#home .mast .call-now{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;font-size:0;gap:0}#home .mast .call-now .icon{display:inline-block;width:21px;height:21px}#home .mast .tools{gap:3px}#home .cover{bottom:clamp(63px,9svh,102px);top:auto;transform:none;width:100%;left:0}#home .cover h1{font-size:min(13.45vw,7.15svh + 3px,88px);line-height:1.05}#home .cover .filigree{display:none}#home .cover p{font-size:clamp(14px,3.89vw,22px);margin:clamp(11px,1.9svh,18px) 0 clamp(15px,2.6svh,24px)}#home .live-actions a.gold.from{padding:14px 30px;font-size:clamp(16px,4.2vw,19px);min-height:51px}#home .bar{bottom:10px;left:6%;right:6%}#home #letter{top:39%;left:82%;width:min(19vw,10svh)}#home #letter .script{font-size:clamp(15px,4vw,20px);left:48%;margin-left:min(0px,18vw - 66px)}#home .bar .address,#home .bar #sound .word{font-size:clamp(13px,3.4vw,17px)}#home .bar #sound .word{font-size:0}#home .bar #sound .word:after{display:inline;content:'Музыка';font:500 clamp(13px,3.4vw,17px)/1.25 DomGarriLiveManrope,sans-serif}#home .bar #sound[aria-pressed=true] .word:after{content:'Выкл. звук'}#home .bar .address .icon{width:15px}#home .bar #sound .wave{transform:scale(.85)}}@media(max-width:760px){#where .way-card{width:100%;max-width:480px;margin:auto}#where.arrival{gap:32px}#where .way-card small{display:block;margin-left:0}}@media(max-height:500px) and (min-width:550px){#home.hero{height:max(370px,100svh)}#home .mast{height:48px}#home .cover{left:1%;width:48%;top:50%;bottom:auto;transform:translateY(-50%)}#home .cover h1{font-size:min(9vw,12svh)}#home .cover p{font-size:clamp(12px,1.75vw,16px);margin:6px auto 13px}#home .cover .filigree{display:none}#home .live-actions a.gold.from{min-height:44px;font-size:14px;padding:10px 24px}#home .bar{bottom:2px}#home #letter{left:83%;top:59%}}@media(max-width:360px) and (max-height:650px){#home #letter{top:36%}#home .mast{height:52px}}#where .entrance-note .icon{display:none}#where .way-card .entrance-photo{aspect-ratio:1.28;object-position:center 61%}#home .bar #sound .word{letter-spacing:normal}#visit #adults[hidden]+#rules{border-block:1px solid #783e223a;display:flex;align-items:center;padding:15px 6px;gap:12px;line-height:1.5}#visit #adults[hidden]+#rules:before{content:'✧';font:24px/1 Georgia,serif;color:#80471b}#halls .theatre .room3 img{object-position:70% 55%}#halls .theatre .room2 img:not(.with-guests){object-position:58% 40%}@media(max-width:760px){#where .entrance-note{max-width:29ch;margin-inline:auto}#where .way-card .entrance-photo{aspect-ratio:1.09}}:is(main section h2[id],#programs h2#heading,#occasions #oc-title,#where .directions h2){font:400 clamp(38px,4.2vw,79px)/1.16 DomGarriLiveHouseDisplay,DomGarriLiveManor,serif;text-transform:uppercase;letter-spacing:.025em;word-spacing:.055em}#home .cover p{font-family:DomGarriLiveHouseReading,serif;font-weight:400;letter-spacing:.005em}@media(max-width:760px),(max-aspect-ratio:4/5){:is(main section h2[id],#programs h2#heading,#occasions #oc-title,#where .directions h2){font-size:clamp(26px,7.65vw,44px);line-height:1.2;letter-spacing:.018em}}#visit{padding-bottom:clamp(34px,4.7vw,86px)}#visit .admit,#visit .admit-notes{max-width:1120px;padding:0;text-align:left;margin:clamp(20px,2.4vw,36px) auto 0}#visit .admit{list-style:none;display:grid;gap:12px}#visit .admit-row{--trim:#d5b87966;--cut:clamp(236px,21vw,286px);display:grid;grid-template-columns:minmax(0,1fr) clamp(245px,23vw,324px) var(--cut);align-items:center;position:relative;border:1px solid var(--trim);scroll-margin-top:92px;background:linear-gradient(112deg,#183a48aa,#0b2132c9 82%,#102d3a);}#visit .admit-row.is-chosen,#visit .admit-row:focus-within{--trim:var(--gold);background:linear-gradient(112deg,#21495a,#102a3b 80%,#193649);border-color:var(--gold);outline:1px solid var(--gold);outline-offset:3px}#visit .admit-name{display:flex;align-items:center;gap:clamp(14px,1.5vw,25px);padding:19px 0 19px clamp(18px,2vw,38px)}#visit .admit-name .pocket{width:clamp(39px,3.8vw,60px);flex:none;color:var(--gold);overflow:visible}#visit .admit-name h3{margin:0 0 4px;color:var(--paper);font:650 clamp(23px,2vw,32px)/1.08 DomGarriLiveManor,serif;text-wrap:balance}#visit .admit-name span,#visit .admit-row dt{font:500 14px/1.45 DomGarriLiveManrope,sans-serif;color:#d4dfdf}#visit .admit-row dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));text-align:center;margin:0}#visit .admit-row dd{margin:3px 0 0;font:650 clamp(19px,1.58vw,24px)/1.35 DomGarriLiveManrope,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--warm)}#visit .admit-cut{border-left:1px dashed var(--trim);align-self:stretch;display:grid;align-items:center;padding:18px clamp(16px,1.9vw,30px)}#visit .admit-cut a{min-height:48px;display:flex;align-items:center;justify-content:center;gap:12px;border:1px solid var(--gold);color:var(--warm);font:700 15px/1.35 DomGarriLiveManrope,sans-serif;padding:10px 6px}#visit .admit-cut .icon{width:20px;height:20px}#visit [data-ticket=\"0\"] .admit-cut a,#visit .admit-cut a:is(:hover,:focus-visible){color:#201609;background:linear-gradient(110deg,#ecd392,#ffe9ad 56%,#e0bb70)}#visit [data-ticket=\"0\"] .admit-cut a:hover{filter:brightness(1.09)}#visit .admit-notes{display:grid;grid-template-columns:1fr 1fr;gap:14px 4%;margin-top:19px;line-height:1.55;color:#d9e2e4;font-size:15px}#visit .admit-notes>p{grid-column:1/-1;text-align:center;text-wrap:balance}#visit .admit-notes details{border-top:1px solid #d5b87955}#visit .admit-notes summary{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 1px;min-height:48px;cursor:pointer;font-weight:650;color:var(--warm);list-style:none}#visit .admit-notes summary::-webkit-details-marker{display:none}#visit .admit-notes summary:after{content:'';flex:none;width:9px;height:9px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);margin:0 6px 5px}#visit .admit-notes details[open] summary:after{transform:rotate(225deg);margin-bottom:-4px}#visit .admit-notes a{text-decoration:underline;text-underline-offset:3px;color:var(--warm)}#visit :is(a,summary):focus-visible{outline:2px solid #fff3c7;outline-offset:3px}@media(max-width:900px){#visit .admit-row{grid-template-columns:minmax(0,1fr) 214px 219px}#visit .admit-name{padding:16px 0 16px 14px;gap:12px}#visit .admit-cut{padding:12px}#visit .admit-cut a{font-size:14px}}@media(max-width:760px){#visit .admit,#visit .admit-notes{max-width:530px}#visit .admit{gap:10px}#visit .admit-row{grid-template-columns:1fr;scroll-margin-top:80px;padding:13px 15px 14px}#visit .admit-name{padding:0;gap:13px}#visit .admit-name h3{font-size:clamp(21px,5.9vw,26px);margin-bottom:3px}#visit .admit-name span,#visit .admit-row dt{font-size:13px}#visit .admit-row dl{padding:9px 0 11px;margin-top:8px;border-top:1px dashed var(--trim)}#visit .admit-row dl>div+div{border-left:1px solid var(--trim)}#visit .admit-row dd{margin:0;font-size:18px}#visit .admit-cut{border:none;padding:0}#visit .admit-cut a{min-height:44px}#visit .admit-notes{grid-template-columns:1fr;font-size:14px;gap:0}#visit .admit-notes>p{text-align:left;margin-bottom:16px}#visit .admit-notes details p{padding:0 0 15px}}.dg-venues{position:relative;text-align:left}#home .mast nav .dg-venue-toggle,#dialog .dg-venue-toggle{display:flex;align-items:center;gap:10px;justify-content:space-between;min-height:44px;text-align:left}.dg-venue-toggle:after{content:\"\";width:7px;height:7px;flex:none;border:solid var(--gold);border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg);margin-right:3px}.dg-venue-toggle[aria-expanded=true]:after{transform:translateY(2px) rotate(225deg)}.dg-venues .dg-venue-toggle[aria-expanded=true],.dg-venues .dg-venue-toggle:hover{color:var(--warm)}.dg-venues .dg-venue-panel[hidden]{display:none}#home .mast .dg-venue-panel{position:absolute;top:100%;left:50%;transform:translateX(-50%);width:314px;max-height:calc(100svh - 92px);overflow:auto;overscroll-behavior:contain;background:#0b1c2a;border:1px solid #dbb977bb;padding:6px 16px;box-shadow:0 16px 42px #0008;z-index:5}#dialog[data-page=\"menu\"] #body .options>.dg-venues{display:block;padding:0;color:var(--paper)}#dialog .dg-venue-toggle{width:100%;min-height:46px}#dialog .dg-venue-panel{margin-bottom:5px;border-top:1px solid #ffebb22e}#home .mast .dg-venue-panel a,#dialog .dg-venue-panel a{display:flex;align-items:center;gap:10px;min-height:46px;padding:10px 4px;color:var(--paper);font:600 15px/1.26 DomGarriLiveManrope,sans-serif;white-space:normal;text-shadow:none}.dg-venue-panel a+a{border-top:1px solid #ffebb22e}.dg-venue-panel i{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;border:1px solid #d4ae72aa;color:var(--warm);font:600 13px/1 DomGarriLiveManrope,sans-serif}.dg-venue-panel b{color:var(--gold);margin-left:auto;font:400 18px/1 Arial,sans-serif}.dg-venue-panel small{display:block;margin-top:3px;color:#d4cbbe;font:500 13px/1.2 DomGarriLiveManrope,sans-serif}#home .mast .dg-venue-panel .dg-venue-map,#dialog .dg-venue-panel .dg-venue-map{color:var(--warm)}#home .mast .dg-venue-panel a:is(:hover,:focus-visible),#dialog .dg-venue-panel a:is(:hover,:focus-visible){color:var(--warm);background:#193041}.dg-venue-panel a:focus-visible{outline-offset:0}#places .spot{scroll-margin-top:clamp(72px,13svh,124px)}#places .dg-venue-links{display:flex;align-items:center;flex-wrap:wrap;column-gap:clamp(12px,1.8vw,30px)}#places .spot-text .gold-link{min-height:44px}@media(max-width:390px){#dialog .dg-venue-panel a{font-size:14px;gap:7px;padding-inline:0}#places .dg-venue-links .gold-link{gap:5px;font-size:14px}}#party{--wax:#70251f;--gilt:#946238;--ink:#351b12;--line:#89583078;--gutter:clamp(34px,3.8vw,56px);outline:none;scroll-margin-top:54px;text-align:center;padding:clamp(38px,4vw,70px) 4.3% clamp(50px,5.4vw,94px);background:radial-gradient(ellipse at 50% 46%,#19485988,transparent 71%),linear-gradient(180deg,var(--night),#0b202e 45%,var(--night));}#party #party-title{font:400 clamp(36px,4.52vw,82px)/1.16 DomGarriLiveHouseDisplay,DomGarriLiveManor,serif;color:#f5dd9f;margin:0 auto}#party .party-book{position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);margin:clamp(25px,2.4vw,40px) auto 0;max-width:1170px;padding:8px 8px 12px;color:var(--ink);color-scheme:light;border:1px solid #b4844e;border-radius:12px;background:linear-gradient(90deg,#702c1f,#441516 45%,#22080a 51%,#571b18 60%,#6b281f);box-shadow:inset 0 0 0 3px #37100c,inset 0 0 0 4px #b58b4f,0 17px 30px #0006;}#party .party-page{position:relative;min-width:0;padding:36px var(--gutter) 38px;background-color:#f7e1b4;background-image:var(--bind),repeating-linear-gradient(45deg,#93673208,#93673208 1px,transparent 1px,transparent 4px),linear-gradient(103deg,#c2945a56,#fff3d4a3 32%,#f7eac466 73%,#d1a96a5e);box-shadow:0 1px #88572e,0 3px #e6c691,0 4px #865028,0 6px #cfb077,0 8px 4px #220b08aa;}#party .party-page::before{content:\"\";position:absolute;inset:10px;border:3px double var(--gilt);pointer-events:none;opacity:.78;}#party .party-options{--bind:linear-gradient(90deg,transparent 84%,#ae743723 92%,#fff7d93b 96%,#582c1475);border-radius:6px 6% 3% 6px / 6px 9px 10px 6px;display:grid;align-content:space-between;gap:21px;text-align:left;}#party .party-result{--bind:linear-gradient(90deg,#4c220ec7,#8b552f6b 1.5%,#fdf1d156 5%,transparent 13%);border-radius:5% 6px 6px 4% / 10px 6px 6px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;}#party fieldset{margin:0;padding:0;min-width:0;border:0}#party legend,#party .party-guests label{font:700 clamp(22px,1.8vw,26px)/1.1 DomGarriLiveManor,serif;letter-spacing:-.02em;padding:0;margin:0 0 10px;display:block}#party .party-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}#party .party-row label{position:relative;display:flex}#party .party-row input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:pointer}#party .party-row span{width:100%;display:flex;align-items:center;justify-content:center;gap:7px;text-align:center;min-height:46px;padding:7px 4px;border:1px solid #845631b3;font:700 clamp(14px,1.08vw,16px)/1.22 DomGarriLiveManrope,sans-serif;transition:color .16s ease,background-color .16s ease,border-color .16s ease;}#party .party-kinds span{flex-direction:column;padding:11px 5px}#party .party-kinds b{font-weight:inherit;text-wrap:balance}#party .party-kinds .icon{width:34px;height:34px;stroke-width:1.45;color:#794520}#party .party-row input:checked+span,#party .party-actions a{background:var(--wax);color:#fff3d4;border-color:#60201c}#party .party-row input:checked+span .icon{color:#f7d893}#party .party-guests{display:grid;grid-template-columns:1fr 1fr}#party .party-guests>div+div{border-left:1px solid var(--line);padding-left:clamp(20px,3vw,45px)}#party .party-step{display:flex;align-items:center}#party .party-step button{width:44px;height:44px;display:grid;place-items:center;font:500 24px/1 DomGarriLiveManrope,sans-serif;border:1px solid var(--gilt);border-radius:50%;}#party .party-step button:disabled{opacity:.42;cursor:default}#party .party-step input{padding:0;width:60px;height:44px;border:0;border-radius:0;text-align:center;color:var(--ink);font:700 19px/1 DomGarriLiveManrope,sans-serif;background:none;font-variant-numeric:tabular-nums;}#party .party-step input::placeholder{color:#79512d;opacity:1}#party .party-wishes span::before{content:\"\";flex:none;width:13px;height:13px;border:1px solid var(--gilt)}#party .party-wishes input:checked+span::before{width:6px;height:12px;border:solid #ffe5a7;border-width:0 2px 2px 0;transform:translate(-1px,-1px) rotate(45deg)}#party .party-wishes{grid-template-columns:.86fr 1fr 1.14fr}#party .party-stamp{position:relative;display:grid;place-items:center;width:58px;height:58px;border-radius:48% 55% 52% 47%;color:#ffe1a0;background:radial-gradient(circle at 65% 80%,#a83225,#651415 65%,#b64227);box-shadow:inset 1px 2px 1px #e28e51a6,inset -2px -2px 2px #4f1712,1px 3px 4px #4e210b5c;transform:rotate(-9deg);}#party .party-stamp::before{content:\"\";position:absolute;inset:6px;border:1px solid #e3a15e;border-radius:50%;box-shadow:0 0 0 2px #4e0a0c88}#party .party-stamp .icon{width:36px;height:36px;stroke-width:1.55}#party h3{margin:0;font:700 clamp(27px,2.45vw,36px)/1.08 DomGarriLiveManor,serif;letter-spacing:-.025em;text-wrap:balance}#party .party-letter{width:100%;white-space:pre-line;text-align:left;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;font:400 clamp(15px,1.22vw,18px)/1.52 DomGarriLiveHouseReading,serif;min-height:7lh;padding:12px 0;box-sizing:content-box;border-block:1px solid var(--line);margin:0;}#party .party-note,#party .party-status{font:550 14px/1.45 DomGarriLiveManrope,sans-serif;color:#55331e;text-wrap:balance}#party .party-note{width:100%;min-height:3lh;display:flex;flex-direction:column;align-items:center;justify-content:center}#party .party-note a{font-weight:750;color:var(--wax);text-decoration:underline;text-underline-offset:3px;padding:12px 0;margin:-3px 0 -7px}#party .party-note a[hidden]{display:none}#party .party-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-self:stretch}#party .party-actions>*{display:flex;justify-content:center;align-items:center;gap:7px;min-height:50px;border:1px solid var(--wax);color:var(--wax);padding:9px 8px;font:750 clamp(14px,1.03vw,16px)/1.3 DomGarriLiveManrope,sans-serif;text-wrap:balance;}#party .party-actions .icon{width:20px;height:20px}#party .party-row input:focus-visible+span,#party :is(button,a,.party-step input):focus-visible{outline:2px solid #2c1309;outline-offset:2px}@media(hover:hover){#party .party-row input:enabled:not(:checked):hover+span,#party .party-step button:not(:disabled):hover,#party .party-actions button:hover{background:#a0662529;border-color:var(--wax)}#party .party-actions a:hover{background:#8c3224}}@media(max-width:1110px){#party{--gutter:30px;padding-inline:2.5%}#party .party-result{gap:11px}}@media(max-width:900px){#party{--gutter:clamp(22px,6.6vw,46px);padding-inline:3%;scroll-margin-top:44px}#party .party-book{grid-template-columns:100%;max-width:610px;padding:6px 6px 10px}#party .party-options{gap:17px}#party .party-page{border-radius:5px;padding-block:28px;--bind:linear-gradient(180deg,#c3904e37,transparent 8%,transparent 90%,#b0823d28)}#party .party-page::before{inset:7px}#party .party-result{margin-top:7px}#party .party-letter{min-height:0;font-size:16px}#party .party-note{min-height:0}#party .party-stamp{width:49px;height:49px}#party .party-stamp .icon{width:31px;height:31px}#party .party-guests>div+div{padding-left:0}#party .party-guests{text-align:center}#party .party-step{justify-content:center}}@media(max-width:510px){#party{padding-top:27px}#party #party-title{font-size:clamp(30px,8.75vw,39px);max-width:11em}#party .party-book{margin-top:20px}#party .party-row{gap:5px}#party .party-row span{font-size:13px;padding:6px 3px;gap:4px}#party .party-kinds .icon{width:28px;height:28px}#party .party-step input{width:46px;font-size:17px}#party .party-actions{grid-template-columns:1fr}#party .party-actions>*{min-height:46px;font-size:15px}#party .party-wishes{grid-template-columns:.8fr 1fr 1.2fr}#party .party-wishes span{flex-direction:column;gap:6px;min-height:62px}#party .party-note,#party .party-status{font-size:13px}}@media(max-width:370px){#party{--gutter:17px;padding-inline:2%}#party .party-step input{width:36px;font-size:16px}#party .party-row span{font-size:12px}#party .party-row{gap:4px}#party .party-letter{font-size:15px}}@media(prefers-reduced-motion:reduce){#party .party-row span{transition:none}}@media(max-width:410px){#party .party-guests{position:relative;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:18px}#party .party-guests>div+div{border-left:none}#party .party-guests::before{content:\"\";position:absolute;left:50%;top:0;bottom:0;width:1px;background:var(--line);pointer-events:none}#party .party-step input:focus-visible{outline-offset:-1px}}@media(max-width:380px){#party .party-step input{width:33px;font-size:16px;letter-spacing:-.02em}}#home .live-actions{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px clamp(14px,1.58vw,26px)}#home .live-actions .visit-quick{display:inline-flex;align-items:center;justify-content:center;min-height:44px;font:700 clamp(14px,1.08vw,17px)/1.35 DomGarriLiveManrope,sans-serif;white-space:nowrap;letter-spacing:0;color:var(--paper);text-decoration:underline;text-decoration-color:#dbb9779c;text-underline-offset:6px}#home .live-actions .visit-quick:hover{color:var(--warm)}#programs .frame-4 img{object-position:50% 45%}#programs .frame-5 img{object-position:50% 45%}#party{scroll-margin-top:64px}@media(max-width:1100px){#home .live-actions .gold{padding-inline:19px;font-size:15px}#home .live-actions .visit-quick{font-size:14px}}@media(max-width:460px){#home .live-actions{gap:10px}#home .live-actions .gold{padding-inline:14px;font-size:14px}#home .live-actions .visit-quick{font-size:13px}}@media(max-width:365px){#home .live-actions .gold svg{display:none}#home .live-actions .gold{padding-inline:12px}#home .live-actions .visit-quick{font-size:12px}}#party .party-options{align-content:space-between;gap:15px}#party fieldset[hidden]{display:none}#party .dg-days,#party .dg-package{grid-template-columns:repeat(2,minmax(0,1fr))}#party .dg-package span{flex-direction:column;gap:3px;padding:8px 3px}#party .dg-package b{font:700 clamp(16px,1.48vw,22px)/1.07 DomGarriLiveManor,serif;text-wrap:balance}#party .dg-package em,#party .dg-package small{font:550 13px/1.26 DomGarriLiveManrope,sans-serif}#party .dg-package small{font-weight:750}#party .party-estimate{width:100%;text-align:center;min-height:145px}#party .party-estimate b{font:700 15px/1.4 DomGarriLiveManrope,sans-serif}#party .party-estimate strong{display:block;font:700 clamp(32px,3.2vw,48px)/1.08 DomGarriLiveManor,serif;color:#72271a;letter-spacing:-.03em;padding:3px 0 7px;text-wrap:balance}#party .party-estimate p{font:550 15px/1.42 DomGarriLiveManrope,sans-serif;text-wrap:balance}#party .party-result{gap:11px}#party .party-stamp{width:44px;height:44px}#party .party-stamp .icon{width:25px;height:25px}#party .party-letter{min-height:7.6em;line-height:1.32;padding:12px 0}#party .party-note{min-height:5.2em}#party .party-wishes{margin-bottom:80px}@media(max-width:900px){#party .party-wishes{margin:0}#party .party-estimate{min-height:0}#party .party-letter,#party .party-note{min-height:0}#party .party-estimate p{font-size:14px}}@media(max-width:480px){#party .party-options{gap:12px}#party .party-options legend,#party .party-guests label{margin-bottom:6px}#party .dg-package span{padding:7px 3px}#party .dg-package b{font-size:16px}#party .dg-package em,#party .dg-package small{font-size:12px}}#home .mast .hamburger{margin-right:0}#party .dg-package span{min-height:80px}#party .party-wishes{margin-bottom:0}#party .party-estimate p{max-width:31em;margin-inline:auto}#party .party-estimate strong{font-variant-numeric:tabular-nums}#party .party-options fieldset:last-child{min-height:203px}#party .party-wishes span{flex-direction:column;min-height:80px;gap:12px}#party .party-wishes input:checked+span::before{transform:translateY(-2px) rotate(45deg)}#party .party-estimate strong.dg-question{font-size:clamp(23px,2.1vw,32px);line-height:1.12}@media(min-width:901px){#party .party-result{gap:9px}#party .party-letter{min-height:8.6em}}@media(max-width:480px){#party .party-options fieldset:last-child{min-height:194px}#party .party-wishes span{font-size:12px}}#party .party-options :is(.dg-plans,.dg-graduation,fieldset:last-child){min-height:calc(clamp(22px,1.8vw,26px)*1.1 + 178px)}#party .party-note{min-height:77px}#party .wish-help{display:block;font:550 14px/1.45 DomGarriLiveManrope,sans-serif;color:#55331e;padding-top:12px}#party .party-estimate p{min-height:2.9em}@media(min-width:901px) and (max-width:970px){#party .party-note{min-height:96px}}@media(max-width:900px){#party .party-estimate{min-height:116px}#party .party-letter{box-sizing:border-box;min-height:158px}#party .party-note{min-height:78px}}@media(max-width:575px){#party .party-estimate{min-height:131px}#party .party-letter{min-height:187px}#party .party-note{min-height:94px}}@media(max-width:480px){#party .party-options :is(.dg-plans,.dg-graduation,fieldset:last-child){min-height:198px}#party .party-letter{min-height:200px}#party .party-note{min-height:91px}}@media(max-width:370px){#party .party-letter{min-height:206px}#party .party-estimate{min-height:139px}}#party .dg-shows{grid-template-columns:repeat(2,minmax(0,1fr))}#party .dg-shows span{min-height:46px}#party .dg-package input:disabled{cursor:not-allowed}#party .dg-package input:disabled+span{color:#775639;border:1px dashed #956b49;background:transparent}#party .dg-package input:disabled+span small{color:#713825}@media(max-width:480px){#party .dg-graduation .wish-help{padding-top:9px;font-size:13px}}\n.dg-page main .dg-journal{box-sizing:border-box;display:grid;grid-template-columns:minmax(170px,27%) minmax(0,540px);gap:clamp(22px,4vw,70px);align-items:center;justify-content:center;max-width:1076px;width:calc(100% - 2 * var(--gap,6vw));margin:18px auto;padding:26px 0 29px;border-block:1px solid #dcb77169;text-align:left;color:#fff4df}\n.dg-page main .dg-journal .dg-journal-etch{width:100%;height:auto;max-width:275px;display:block;justify-self:center;overflow:visible}\n.dg-page main .dg-journal #dg-journal-title{max-width:none;letter-spacing:-.02em;color:#ffdf97;text-align:inherit;text-transform:none;font:600 clamp(32px,3.55vw,52px)/1.08 Manor,Georgia,serif;margin:0 0 13px;text-wrap:balance}\n.dg-page main .dg-journal p{font:inherit;font-size:clamp(17px,1.34vw,20px);line-height:1.55;text-wrap:pretty;margin:0;max-width:49ch;color:inherit}\n@media (max-width:700px){.dg-page main .dg-journal{grid-template-columns:1fr;text-align:center;gap:12px;padding:22px 0 26px;margin-block:8px}.dg-page main .dg-journal .dg-journal-etch{width:min(52vw,180px)}.dg-page main .dg-journal #dg-journal-title{font-size:clamp(29px,7vw,36px);margin-bottom:10px}.dg-page main .dg-journal p{margin-inline:auto;font-size:16px;text-wrap:balance}}\n@media(prefers-reduced-motion:no-preference){.dg-page main .dg-journal.dg-turned .dg-wheel{animation:dg-lucky-turn 2.45s cubic-bezier(.16,.68,.22,1) both;transform-origin:0 0}}\n@keyframes dg-lucky-turn{from{transform:rotate(-255deg)}to{transform:rotate(0)}}\n\n.r22-way,.r22-awards,.r22-enlarged{font:inherit;line-height:1.4;box-sizing:border-box}\n.r22-way.r22-way{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch;gap:clamp(10px,1.3vw,20px);width:100%;margin:12px auto 20px}\n.r22-way.r22-way a{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;padding:0;text-align:center;color:#ffdf97;text-decoration:none;background:none;border:none;line-height:1.32;font-size:clamp(15px,1.18vw,19px);font-weight:600;cursor:zoom-in}\n.r22-way.r22-way a>img{display:block;position:static;width:100%;height:auto;max-height:none;aspect-ratio:1/1;object-fit:cover;object-position:center;border-radius:4px;box-shadow:none;outline:1px solid #cfab6573;outline-offset:-1px;opacity:1;transform:none;transition:outline-color .18s}\n.r22-way.r22-way a>img.r22-map{object-fit:contain;background:#fff2cb}\n.r22-way.r22-way a:hover img{outline:2px solid #ffdc8a}\n.r22-way.r22-way a.r22-walk{height:100%;cursor:pointer;color:#ffe8b1;background:#0e272c;justify-content:flex-start}\n.r22-way a.r22-walk>span:first-child{box-sizing:border-box;display:grid;place-items:center;aspect-ratio:1;width:100%;border:1px solid #cba36191;border-radius:4px;background:linear-gradient(150deg,#143637,#102231)}\n.r22-way a.r22-walk svg{width:80%;height:auto;max-height:none;stroke:currentColor;fill:none;stroke-width:1.2}\n.r22-way.r22-way a:focus-visible,.r22-enlarged :focus-visible{outline:2px solid gold;outline-offset:3px}\n.r22-awards.r22-awards{display:flex;align-items:center;gap:clamp(14px,2.4vw,36px);width:fit-content;max-width:100%;margin:clamp(15px,3vw,37px) auto;padding:10px 0 16px}\n.r22-awards.r22-awards img{display:block;width:auto;max-width:34%;object-fit:contain;height:clamp(78px,8.4vw,112px);border:0;border-radius:0}\n.r22-awards.r22-awards img:last-child{height:clamp(65px,6.8vw,95px)}\n.r22-awards.r22-awards span{font-size:clamp(16px,1.45vw,22px);font-weight:500;line-height:1.32;text-align:center;max-width:12em;text-wrap:balance}\n.r22-awards.r22-awards small{display:block;color:inherit;font-size:.86em;letter-spacing:.13em;margin-top:6px}\ndialog.r22-enlarged:not([open]){display:none!important}\ndialog.r22-enlarged[open]{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;gap:10px;background:#08121f;color:#fff4da;border:1px solid #b59457;width:fit-content;max-width:96vw;max-height:96vh;max-height:96dvh;margin:auto;padding:12px;overscroll-behavior:contain}\ndialog.r22-enlarged::backdrop{background:rgba(1,6,14,.91)}\ndialog.r22-enlarged>header{display:flex;align-items:center;justify-content:space-between;background:none;position:static;gap:10px;width:100%;padding:0;line-height:1.25;font-size:18px}\ndialog.r22-enlarged>header button{color:inherit;border:1px solid #b59457;background:none;min-width:44px;min-height:44px;border-radius:50%;font:28px/1 sans-serif;cursor:pointer}\ndialog.r22-enlarged>img{display:block;max-height:calc(94vh - 142px);max-height:calc(94dvh - 142px);max-width:calc(96vw - 26px);height:auto;width:auto;object-fit:contain}\ndialog.r22-enlarged>a{color:#ffdc8a!important;font:500 16px/1.35 sans-serif;padding:9px 5px}\n@media(max-width:450px){.r22-awards.r22-awards{gap:9px}.r22-way.r22-way a{font-size:15px}}\n\n\n#places .spot:not([hidden]){justify-content:center;min-width:0}\n#places .spot:after{display:none}\n#places .panels{min-width:0;grid-template-columns:minmax(0,1fr)}\n#places .spot .r22-way{margin:0;padding:clamp(16px,1.8vw,30px) clamp(18px,2.4vw,48px) 0}\n#places .spot-text{padding-top:clamp(14px,1.45vw,22px)}\n#places .spot-text p{text-wrap:pretty}\n#where .way-card{min-width:0}\n#where .way-card .r22-way{margin:0}\n#where .way-card h3{margin-top:18px;margin-bottom:6px}\n#where .way-card li{justify-content:flex-start}\n#reviews .r22-awards{color:#572821}\n@media(max-width:760px){#places .spot:not([hidden]){min-height:0}#places .spot .r22-way{padding:16px 15px 0}}\n";
  const allContent="<div lang=\"ru\" class=\"dg-page\"><div class=\"dg-document\">\n<svg class=\"defs\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs>\n<symbol id=\"i-spark\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" stroke=\"none\" d=\"M12 0C13 10 14 11 22 12 14 13 13 14 12 24 11 14 10 13 2 12 10 11 11 10 12 0Z\"/></symbol>\n<symbol id=\"i-watch\" viewBox=\"0 0 64 68\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\"><path d=\"M25 10a7 7 0 1 1 14 0m-9 2V7h4v5M27 7h10M4 39H0m60 0h4M32 63v4\"/><circle cx=\"32\" cy=\"38\" r=\"26\"/><circle cx=\"32\" cy=\"38\" r=\"23\" stroke-width=\".65\"/><circle cx=\"32\" cy=\"38\" r=\"19.8\" stroke-dasharray=\".1 5.08\" stroke-width=\"1.45\"/><path d=\"M32 18v4m0 32v4M12 38h4m32 0h4M32 35l-1-8 1-3 1 3-1 8m-2 2-7-5\"/><path d=\"M27 38l4-1 1-4 1 4 4 1-4 1-1 4-1-4Z\" fill=\"currentColor\"/></g></symbol>\n<symbol id=\"i-ticket\" viewBox=\"0 0 24 24\"><path d=\"M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6ZM15 5v2m0 3v1m0 2v1m0 3v2\"/><path d=\"m9 8 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z\" stroke-width=\".8\" fill=\"currentColor\"/></symbol>\n<symbol id=\"i-pin\" viewBox=\"0 0 24 24\"><path d=\"M19.5 9.5c0 5-7.5 12.5-7.5 12.5S4.5 14.5 4.5 9.5a7.5 7.5 0 1 1 15 0Z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.7\"/></symbol>\n<symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14m0-14L5 19\"/></symbol>\n<symbol id=\"i-arrow\" viewBox=\"0 0 24 24\"><path d=\"M2 12h20m-7-6q1 4 7 6-6 2-7 6\"/></symbol>\n<symbol id=\"i-menu\" viewBox=\"0 0 24 24\"><path d=\"M2 6h20M2 12h20M8 18h14\"/></symbol>\n<symbol id=\"i-star\" viewBox=\"0 0 24 24\"><path d=\"M12 0 14 9 23 12 14 15 12 24 10 15 1 12 10 9Z\" stroke-width=\"1\"/><path d=\"m4 4 16 16M4 20 20 4\" stroke-width=\".8\"/></symbol>\n<symbol id=\"i-book\" viewBox=\"0 0 24 24\"><path d=\"M12 7C9 4.5 6 4 2 4v14q7 0 10 3 3-3 10-3V4q-6 0-10 3v14M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1\"/></symbol>\n<symbol id=\"i-key\" viewBox=\"0 0 24 24\"><path d=\"m10 14-8 8m2-2 2 2m1-5 2 2m2-6q-5-6 3-7 1-7 6-3t-2 7q-1 8-7 3Z\"/><circle cx=\"16\" cy=\"8\" r=\"1.5\"/></symbol>\n<symbol id=\"i-potion\" viewBox=\"0 0 24 24\"><path d=\"M8 3h8v3H8zM10 6v4a6.6 6.6 0 1 0 4 0V6M6 15q3-2 6 0t6 0M12 18v1m8-13v5m-2-2h4M4 5v3M2 7h4\"/></symbol>\n<symbol id=\"i-party\" viewBox=\"0 0 24 24\"><path d=\"M3 19V9h18v10l-18 0ZM2 22h20M3 12c0 5 6 5 6 0 0 5 6 5 6 0 0 5 6 5 6 0M8 9V6m4 3V5m4 4V6M8 3v.1M12 2v.1M16 3v.1\"/></symbol>\n</defs></svg>\n<a class=\"skip\" href=\"#programs\">Перейти к программам</a>\n<main>\n<section class=\"hero\" id=\"home\" tabindex=\"-1\" aria-label=\"Дом Гарри в Москве\">\n  <div class=\"landscape\" aria-hidden=\"true\">\n<picture><source type=\"image/avif\" media=\"(max-width: 680px)\" srcset=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire-sm.avif\"><source media=\"(max-width: 680px)\" srcset=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire-sm.webp\"><source type=\"image/avif\" srcset=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire.avif\"><img id=\"castle\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/fire.webp\" alt=\"\" width=\"1680\" height=\"1120\" fetchpriority=\"high\"></picture>\n<div class=\"shade\"></div><div class=\"hearth\"></div><div class=\"coal\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i><i></i></div>\n  </div>\n  <img fetchpriority=\"low\" id=\"courier\" decoding=\"async\" data-poster=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/snow.webp\" width=\"1254\" height=\"1254\" alt=\"\" hidden>\n  <canvas id=\"sky\" aria-hidden=\"true\"></canvas>\n  <header class=\"mast\">\n    <a class=\"brand\" href=\"#home\" aria-label=\"Дом Гарри, в начало\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/mark.webp\" alt=\"\" width=\"62\" height=\"62\"><span>Дом&nbsp;Гарри</span></a>\n    <nav aria-label=\"Главное меню\">\n<a href=\"#party\">Праздники</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#programs\">Программы</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#halls\">Залы</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <div class=\"dg-venues\"><button type=\"button\" class=\"dg-venue-toggle\" aria-expanded=\"false\" aria-controls=\"dg-venue-header\">Наши локации</button><div class=\"dg-venue-panel\" id=\"dg-venue-header\" hidden><a href=\"#spot-0\"><i aria-hidden=\"true\">1</i><span>Дом Гарри<small>Динамо</small></span><b aria-hidden=\"true\">↓</b></a><a href=\"https://xn--80afcsrlra.xn--p1ai/museum\" target=\"_blank\" rel=\"noopener noreferrer\"><i aria-hidden=\"true\">2</i><span>Музей Гарри Поттера<small>ВДНХ</small></span><b aria-hidden=\"true\">↗</b></a><a href=\"https://xn--80afcsrlra.xn--p1ai/slytherin\" target=\"_blank\" rel=\"noopener noreferrer\"><i aria-hidden=\"true\">3</i><span>Подземелье Слизерин<small>Проспект Мира</small></span><b aria-hidden=\"true\">↗</b></a><a href=\"https://xn--80afcsrlra.xn--p1ai/cafe\" target=\"_blank\" rel=\"noopener noreferrer\"><i aria-hidden=\"true\">4</i><span>Кофейня «Три метлы»<small>ЗИЛ</small></span><b aria-hidden=\"true\">↗</b></a><a class=\"dg-venue-map\" href=\"#places\">Все локации на карте<b aria-hidden=\"true\">↓</b></a></div></div> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#reviews\">Отзывы</a> <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg> <a href=\"#where\">Контакты</a>\n    </nav>\n    <div class=\"tools\"><a class=\"call-now\" href=\"tel:+79309374704\" aria-label=\"Позвонить в Дом Гарри, +7 (930) 937-47-04\"><svg class=\"icon\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M7.6 3.2 10 8c.3.8-.1 1.4-.7 1.9l-1.6 1.3c1.2 2.4 3.1 4.3 5.5 5.5l1.5-1.9c.4-.6 1.1-.7 1.7-.4l4.6 2.2c.8.4.8 1.4.5 2.1-.5 1.7-2 2.9-3.8 2.8C10.8 21.1 3 13.2 2.6 6.3c0-1.5 1.2-3.3 3-3.7.7-.2 1.6-.2 2 .6Z\"/></svg>+7 (930) 937-47-04</a>\n\n      <button class=\"hamburger\" data-open=\"menu\" aria-label=\"Открыть меню\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-menu\"/></svg></button>\n    </div>\n  </header>\n  <div class=\"cover\">\n<h1><span>Дом Гарри</span> <span>Поттера</span></h1><svg class=\"filigree\" viewBox=\"0 0 480 32\" width=\"480\" height=\"32\" fill=\"none\" aria-hidden=\"true\">\n<defs><linearGradient id=\"vellum\"><stop stop-color=\"#f0c482\" stop-opacity=\"0\"/><stop offset=\".34\" stop-color=\"#ecc88a\"/><stop offset=\".5\" stop-color=\"#fff3c6\"/><stop offset=\".66\" stop-color=\"#ecc88a\"/><stop offset=\"1\" stop-color=\"#f0c482\" stop-opacity=\"0\"/></linearGradient></defs>\n<path stroke=\"url(#vellum)\" d=\"M1 16H178C215 16 214 4 200 8C186 12 211 27 228 16M479 16H302C265 16 266 4 280 8C294 12 269 27 252 16M231 16L240 3 249 16 240 29Z\"/>\n<path fill=\"#f3cf86\" d=\"M240 7Q240 16 247 16Q240 16 240 25Q240 16 233 16Q240 16 240 7M184 12L186 16 184 20 182 16ZM296 12L298 16 296 20 294 16Z\"/></svg>\n<p>Дни рождения, выпускные и&nbsp;квесты</p>\n<div class=\"live-actions\"><a class=\"gold\" href=\"#party\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-party\"/></svg>Собрать праздник</a><a href=\"#visit\" class=\"from visit-quick\">Билеты от 890&nbsp;₽</a>\n</div>\n  </div>\n  <button id=\"letter\" aria-label=\"Открыть письмо из Дома Гарри\" data-open=\"letter\">\n    <span class=\"envelope\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/invitation.webp\" decoding=\"async\" alt=\"\" width=\"450\" height=\"250\"><i></i></span>\n<span class=\"script\">Открыть письмо</span>\n  </button>\n  <div class=\"bar\">\n    <button class=\"address\" data-open=\"where\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg><span>Москва · м. Динамо</span></button>\n\n    <div class=\"switches\">\n      <button id=\"replay\" type=\"button\" aria-label=\"Повторить полёт совы\" title=\"Повторить полёт совы\" hidden><svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><path d=\"M3.3 10a9 9 0 1 1 1.8 7.7M3.3 4v6h6\"/><path d=\"m9.5 13 3.4-3.5 3.4 3.5-3.4 3.5z\" fill=\"currentColor\" stroke-width=\".5\"/></svg><span>Полёт совы</span></button>\n      <button id=\"sound\" aria-label=\"Включить музыку\" aria-pressed=\"false\"><span class=\"wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class=\"word\">Включить музыку</span></button>\n      <button id=\"motion\" aria-label=\"Остановить анимацию\" aria-pressed=\"false\" title=\"Остановить анимацию\"><span></span><small>Эффекты</small></button>\n    </div>\n  </div>\n</section>\n<section class=\"programs\" id=\"programs\" aria-labelledby=\"heading\" tabindex=\"-1\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><b></b></div>\n  <h2 id=\"heading\" class=\"dg-sign\">Программы</h2>\n<div class=\"playbill\">\n<div class=\"arc-frame\" aria-hidden=\"true\"><i></i><svg class=\"tracery\" viewBox=\"0 0 1000 1000\" preserveAspectRatio=\"none\"><path pathLength=\"1\" d=\"M0 998V440A500 440 0 0 1 500 0\"/><path pathLength=\"1\" d=\"M1000 998V440A500 440 0 0 0 500 0\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg></div>\n<div class=\"play-list\"><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"true\" aria-controls=\"detail-4\" id=\"choice-4\"><span>День рождения</span><small>от 24 900&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-4\" aria-labelledby=\"choice-4\" role=\"region\">\n <div class=\"arch-photo frame-4\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/birthday.webp\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/birthday.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Именинница задувает свечи на торте\"><i></i></div>\n <div class=\"offer-copy\"><small>Мини-праздник в будни</small><p>«Алохомора» для компании до 5 детей заканчивается до 18:00. Для большой компании выберите праздник с квестом.</p>\n <a href=\"#party\" data-party-kind=\"birthday\" class=\"gold-link\">Собрать праздник <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-5\" id=\"choice-5\"><span>Выпускной для класса</span><small>от 149&nbsp;000&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-5\" aria-labelledby=\"choice-5\" role=\"region\" hidden>\n <div class=\"arch-photo frame-5\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue.webp\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Ребята в мантиях в синей гостиной\"><i></i></div>\n <div class=\"offer-copy\"><small>Сезонная программа · 3 часа · до 30 человек</small><p>Распределение по факультетам, квест, гадание с профессором Трелони, шоу на выбор и дискотека.</p>\n <a href=\"#party\" data-party-kind=\"graduation\" class=\"gold-link\">Выбрать шоу <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-3\" id=\"choice-3\"><span>Квест</span><small>от 7 900&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-3\" aria-labelledby=\"choice-3\" role=\"region\" hidden>\n <div class=\"arch-photo frame-3\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/game.webp\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/game.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Команда ищет подсказки за игровым столом\"><i></i></div>\n <div class=\"offer-copy\"><small>До 60 минут · 6+ · 2–12 игроков</small><p>«Для юных волшебников» в 12:20 по акции. До 8 игроков за 7 900 ₽, каждый следующий участник ещё 800 ₽.</p>\n <a href=\"https://xn--80afcsrlra.xn--p1ai/kvest\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"gold-link\">Сюжеты и расписание <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-0\" id=\"choice-0\"><span>Экскурсия со старостой факультета</span><small>от 1 390&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-0\" aria-labelledby=\"choice-0\" role=\"region\" hidden>\n <div class=\"arch-photo frame-0\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/secret.webp\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/secret.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Друзья вместе расшифровывают записку\"><i></i></div>\n <div class=\"offer-copy\"><small>1 час · Цена за гостя</small><p>За полчаса староста покажет четыре гостиные. Ещё полчаса останется на фото в мантиях и чай с печеньем.</p>\n <a href=\"#visit\" data-format=\"0\" class=\"gold-link\">Сравнить цены <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-2\" id=\"choice-2\"><span>Мастер-класс</span><small>от 1 890&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-2\" aria-labelledby=\"choice-2\" role=\"region\" hidden>\n <div class=\"arch-photo frame-2\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/por.webp\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/por.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Участница с ведущим на уроке зельеварения\"><i></i></div>\n <div class=\"offer-copy\"><small>45 минут · Цена за гостя</small><p>Сварите зелье, создайте палочку или изучите руны.</p>\n <a href=\"#visit\" data-format=\"2\" class=\"gold-link\">Сравнить цены <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div><div class=\"offer-line\">\n <h3><button type=\"button\" class=\"offer\" aria-expanded=\"false\" aria-controls=\"detail-1\" id=\"choice-1\"><span>Самостоятельный визит</span><small>от 890&nbsp;₽</small><i aria-hidden=\"true\"></i></button></h3>\n <div class=\"offer-detail\" id=\"detail-1\" aria-labelledby=\"choice-1\" role=\"region\" hidden>\n <div class=\"arch-photo frame-1\"><img data-shot=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/wand.webp\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/wand.webp\" loading=\"lazy\" decoding=\"async\" alt=\"Гость пробует волшебную палочку\"><i></i></div>\n <div class=\"offer-copy\"><small>30 минут · Цена за гостя</small><p>Исследуйте гостиные в мантии и с волшебной палочкой.</p>\n <a href=\"#visit\" data-format=\"1\" class=\"gold-link\">Выбрать билеты <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div></div></div></div>\n</section>\n<section id=\"party\" class=\"chapter\" tabindex=\"-1\" aria-labelledby=\"party-title\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\"><use href=\"#i-spark\"/></svg><svg class=\"icon\"><use href=\"#i-star\"/></svg><svg class=\"icon\"><use href=\"#i-spark\"/></svg><b></b></div>\n  <h2 id=\"party-title\" class=\"dg-sign\">Соберите свой праздник</h2>\n  <div class=\"party-book\">\n    <div class=\"party-page party-options\">\n      <fieldset>\n        <legend>Что отмечаем?</legend>\n        <div class=\"party-row party-kinds\">\n          <label><input type=\"radio\" name=\"dg-party-kind\" value=\"birthday\" checked><span>\n            <svg class=\"icon\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M5 26V15q0-2 2-2h18q2 0 2 2v11M3 27h26M5 18q3.5 6 7.3 0 3.7 6 7.4 0 3.8 6 7.3 0M10 13V9m6 4V8m6 5V9M10 7V5m6 1V3m6 4V5m-8 18h4\"/></svg>\n            <b>День рождения</b></span></label>\n          <label><input type=\"radio\" name=\"dg-party-kind\" value=\"graduation\"><span>\n            <svg class=\"icon\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M2 12 16 5l14 7-14 7ZM7 15v7q9 7 18 0v-7M16 12l12 3v7m0 0-1 4h2Z\"/><circle cx=\"16\" cy=\"12\" r=\"1\"/></svg>\n            <b>Выпускной</b></span></label>\n          <label><input type=\"radio\" name=\"dg-party-kind\" value=\"group\"><span>\n            <svg class=\"icon\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"11\" r=\"4.5\"/><path d=\"M9 10a3.5 3.5 0 1 0 0 6M23 10a3.5 3.5 0 1 1 0 6M8 26v-1a8 7 0 0 1 16 0v1Zm-5-2v-1q0-5 5-5m21 6v-1q0-5-5-5\"/></svg>\n            <b>Для группы</b></span></label>\n        </div>\n      </fieldset>\n      <fieldset>\n        <legend>Когда удобно?</legend>\n        <div class=\"party-row dg-days\">\n          <label><input type=\"radio\" name=\"dg-party-day\" value=\"В будни\" checked><span>В будни</span></label>\n          <label><input type=\"radio\" name=\"dg-party-day\" value=\"В выходные\"><span>В выходные</span></label>\n        </div>\n      </fieldset>\n      <div class=\"party-guests\">\n        <div>\n          <label for=\"party-kids\">Дети</label>\n          <div class=\"party-step\">\n            <button type=\"button\" aria-label=\"Уменьшить число детей\" data-delta=\"-1\" disabled>−</button>\n            <input id=\"party-kids\" inputmode=\"numeric\" placeholder=\"0\" maxlength=\"3\" autocomplete=\"off\">\n            <button type=\"button\" aria-label=\"Увеличить число детей\" data-delta=\"1\">+</button>\n          </div>\n        </div>\n        <div>\n          <label for=\"party-adults\">Взрослые</label>\n          <div class=\"party-step\">\n            <button type=\"button\" aria-label=\"Уменьшить число взрослых\" data-delta=\"-1\" disabled>−</button>\n            <input id=\"party-adults\" inputmode=\"numeric\" placeholder=\"0\" maxlength=\"3\" autocomplete=\"off\">\n            <button type=\"button\" aria-label=\"Увеличить число взрослых\" data-delta=\"1\">+</button>\n          </div>\n        </div>\n      </div>\n      <fieldset class=\"dg-plans\"><legend>Программа</legend><div class=\"party-row dg-package\"><label><input type=\"radio\" name=\"dg-pack\" value=\"mini\"><span><b>Алохомора</b><em>до 5 детей</em><small></small></span></label><label><input type=\"radio\" name=\"dg-pack\" value=\"accio\" checked><span><b>Акцио</b><em>2 часа</em><small></small></span></label><label><input type=\"radio\" name=\"dg-pack\" value=\"lumus\"><span><b>Люмус</b><em>3 часа</em><small></small></span></label><label><input type=\"radio\" name=\"dg-pack\" value=\"max\"><span><b>Люмос Максимум</b><em>4 часа</em><small></small></span></label></div></fieldset>\n      <fieldset class=\"dg-graduation\" data-start=\"149000\" data-limit=\"30\" hidden>\n        <legend>Шоу на выбор</legend>\n        <div class=\"party-row dg-shows\">\n          <label><input type=\"radio\" name=\"dg-show\" value=\"шоу фокусов\"><span>Фокусы</span></label>\n          <label><input type=\"radio\" name=\"dg-show\" value=\"Тесла-шоу\"><span>Тесла-шоу</span></label>\n          <label><input type=\"radio\" name=\"dg-show\" value=\"крио-шоу\"><span>Крио-шоу</span></label>\n          <label><input type=\"radio\" name=\"dg-show\" value=\"\" checked><span>Выберем позже</span></label>\n        </div>\n        <span class=\"wish-help\">В программу входят квест с двумя аниматорами, дискотека и фотограф.</span>\n      </fieldset>\n      <fieldset hidden>\n        <legend>Что интересно?</legend>\n        <div class=\"party-row party-wishes\">\n          <label><input type=\"checkbox\" value=\"квест\"><span>Квест</span></label>\n          <label><input type=\"checkbox\" value=\"экскурсию\"><span>Экскурсия</span></label>\n          <label><input type=\"checkbox\" value=\"мастер-класс\"><span>Мастер-класс</span></label>\n        </div>\n        <span class=\"wish-help\">Можно выбрать несколько занятий. Администратор подскажет, как их совместить.</span>\n      </fieldset>\n    </div>\n    <div class=\"party-page party-result\">\n      <div class=\"party-estimate\" role=\"status\" aria-atomic=\"true\"><b></b><strong data-party-amount></strong><p data-party-formula></p></div><div class=\"party-stamp\" aria-hidden=\"true\">\n        <svg class=\"icon\" viewBox=\"0 0 42 42\"><path d=\"M6 11h30v21H6zM6 11l15 12 15-12M6 32l11-12m19 12L25 20\"/><circle cx=\"21\" cy=\"22\" r=\"4\" fill=\"currentColor\"/></svg>\n      </div>\n      <h3>Письмо администратору</h3>\n      <p class=\"party-letter\" aria-live=\"polite\" aria-atomic=\"true\"></p>\n      <div class=\"party-note\">\n        <p data-party-rate></p>\n        <a href=\"https://xn--80afcsrlra.xn--p1ai/event#rec2236147281\" target=\"_blank\" rel=\"noopener noreferrer\">О дне рождения</a>\n      </div>\n      <div class=\"party-actions\">\n        <button type=\"button\" data-party-copy><svg class=\"icon\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><rect x=\"8\" y=\"7\" width=\"12\" height=\"15\" rx=\"1\"/><path d=\"M15 4V2H3v15h2\"/></svg>Скопировать письмо</button>\n        <a href=\"https://t.me/MirGarry\" target=\"_blank\" rel=\"noopener noreferrer\">Написать в Telegram<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n      </div>\n      <p class=\"party-status\" role=\"status\">Скопируйте письмо и вставьте его в чат.</p>\n    </div>\n  </div>\n</section>\n\n\n<div class=\"flight\" aria-hidden=\"true\">\n  <svg class=\"route\" width=\"100%\" height=\"100%\" fill=\"none\"><path class=\"dotted\" stroke-width=\"1.5\" stroke-dasharray=\"4 9\" stroke-linecap=\"round\"/><path class=\"trace\" stroke-width=\"2\" stroke-linecap=\"round\" pathLength=\"1\"/></svg>\n  <div class=\"flying\"><svg viewBox=\"-80 -50 160 110\" width=\"160\" height=\"110\" fill=\"none\">\n    <defs>\n      <linearGradient id=\"metal\" x2=\".28\" y2=\"1\"><stop stop-color=\"#ab5f1a\"/><stop offset=\".24\" stop-color=\"#ffe39b\"/><stop offset=\".38\" stop-color=\"#fff5c3\"/><stop offset=\".66\" stop-color=\"#b36720\"/><stop offset=\".82\" stop-color=\"#ffe180\"/><stop offset=\"1\" stop-color=\"#9f5319\"/></linearGradient>\n      <g id=\"plume\" stroke=\"#ba8035\" stroke-width=\".85\" stroke-linejoin=\"round\">\n        <path d=\"M5-5Q28-8 39-21Q51-28 76-43Q71-29 56-23L71-28Q66-19 51-14L62-16Q53-6 44-6L53-7Q43 1 32-1L39 2Q24 10 5 1Z\" fill=\"url(#metal)\"/>\n        <path d=\"M6-3Q37-3 72-40M19-4Q29 4 41-1M29-9L48-10M38-14L56-19M48-20L62-26M25-7L37-19M36-11L46-23\" stroke=\"#814314\"/>\n        <path d=\"M8-7Q18-14 30-13Q27-9 22-8Q18 0 10 2Z\" fill=\"url(#metal)\"/>\n      </g>\n    </defs>\n    <g class=\"flutter\"><use href=\"#plume\"/><use href=\"#plume\" transform=\"scale(-1 1)\"/></g>\n    <g transform=\"rotate(-27)\" stroke=\"url(#metal)\" stroke-width=\"5\" stroke-linejoin=\"round\">\n      <path d=\"M0 10V46M0 34H13V43H9M-6 17H6M-5 25H5\"/><path d=\"M0-15C-10-28-19-10-12-6C-22 4-6 14 0 7C6 14 22 4 12-6C19-10 10-28 0-15Z\" fill=\"#391319\"/>\n      <path d=\"m0-14 8 10-8 10-8-10Z\" fill=\"#a32413\" stroke-width=\"2\"/><path d=\"m-4-4 4-6\" stroke=\"#fff9cd\" stroke-width=\"1.5\"/>\n    </g>\n    <path d=\"M-25 16q0 12 10 12-10 0-10 12 0-12-10-12 10 0 10-12M32-27q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8\" fill=\"#fff9cc\"/>\n  </svg></div>\n</div>\n<section class=\"halls chapter\" id=\"halls\" aria-labelledby=\"halls-title\" tabindex=\"-1\">\n  <h2 id=\"halls-title\" class=\"dg-sign\">Четыре зала факультетов</h2>\n  <div class=\"house-tabs\" role=\"group\" aria-label=\"Выберите зал\">\n  <button data-hall=\"0\" aria-pressed=\"true\"><i></i>Гриффиндор</button>\n  <button data-hall=\"1\" aria-pressed=\"false\"><i></i>Слизерин</button>\n  <button data-hall=\"2\" aria-pressed=\"false\"><i></i>Когтевран</button>\n  <button data-hall=\"3\" aria-pressed=\"false\"><i></i>Пуффендуй</button>\n  </div>\n  <div class=\"theatre\" data-room=\"0\">\n    <div class=\"rooms\" aria-hidden=\"true\"><div class=\"room room0\"><i><img alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/redroom.webp\" loading=\"lazy\" decoding=\"async\"><img class=\"with-guests\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/red-medium.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room1\"><i><img alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/hall-3817.webp\" loading=\"lazy\" decoding=\"async\"><img class=\"with-guests\" alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/emerald.webp\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room2\"><i><img alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/hall-3738.webp\" loading=\"lazy\" decoding=\"async\"><img class=\"with-guests\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/bluehall.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\"></i></div><div class=\"room room3\"><i><img alt=\"\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/banquet-may.webp\" loading=\"lazy\" decoding=\"async\"></i></div></div>\n    <div class=\"lit\" aria-hidden=\"true\"></div>\n    <div class=\"embers\" aria-hidden=\"true\"></div>\n    <div class=\"scene-text\" aria-live=\"polite\">\n<h3>Гриффиндор</h3><p>Заходите в гостиную с красными стенами. У камина можно собраться всей компанией.</p>\n    </div>\n<button id=\"company\" type=\"button\" aria-pressed=\"false\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><span>Показать интерьер</span></button>    <div class=\"controls\"><button aria-label=\"Предыдущий зал\" id=\"prev\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></button><span id=\"counter\" aria-live=\"polite\">Зал 1 из 4</span><button aria-label=\"Следующий зал\" id=\"next\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></button></div>\n  </div>\n  <nav class=\"hall-links\" aria-label=\"Залы и билеты\"><button id=\"enlarge-room\" type=\"button\"><svg class=\"icon\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15\"/></svg>Смотреть зал целиком</button><a href=\"#visit\">Подобрать билет <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\">Ещё фото залов <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></nav>\n</section>\n<section id=\"reviews\" class=\"chapter guest-book\" aria-labelledby=\"reviews-title\" tabindex=\"-1\">\n <h2 id=\"reviews-title\">Гости о Доме Гарри</h2>\n <aside class=\"r22-awards\" aria-label=\"Награды площадок Мира Гарри\"><img loading=\"lazy\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/yandex-2022.webp\" alt=\"Хорошее место Яндекса\" width=\"240\" height=\"400\"><span>Награды наших площадок<small>2022</small></span><img loading=\"lazy\" decoding=\"async\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/2gis-2022.webp\" alt=\"Премия 2ГИС\" width=\"504\" height=\"320\"></aside>\n <div class=\"quotes\"><figure><span class=\"quote-mark\" aria-hidden=\"true\"></span><blockquote>С кричащей мандрагорой даже сняли видео. Дочь осталась очень довольна!</blockquote><figcaption>Вера<small>21 июля · Яндекс Карты</small></figcaption></figure><figure><span class=\"quote-mark\" aria-hidden=\"true\"></span><blockquote>Рассказали про все факультеты, за ответы выдают галеоны, которые можно обменять на подарки.</blockquote><figcaption>Дарья Г.<small>9 июля · Яндекс Карты</small></figcaption></figure><figure><span class=\"quote-mark\" aria-hidden=\"true\"></span><blockquote>Квест очень понравился! Даже взрослым было интересно.</blockquote><figcaption>Оксана К.<small>20 августа · Яндекс Карты</small></figcaption></figure></div>\n <div class=\"review-actions\"><a class=\"gold-link\" href=\"https://yandex.ru/maps/org/dom_garri/217734579381/reviews/\" target=\"_blank\" rel=\"noopener noreferrer\">Все отзывы на Яндекс Картах <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n <button type=\"button\" class=\"more-reviews\" aria-controls=\"ya-holder\" aria-expanded=\"false\">Читать здесь</button></div>\n <div id=\"ya-holder\" hidden></div></section>\n<section id=\"visit\" class=\"visit chapter\" aria-labelledby=\"visit-title\" tabindex=\"-1\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-star\"/></svg><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-spark\"/></svg><b></b></div>\n  <h2 id=\"visit-title\" class=\"dg-sign\">Билеты и цены</h2>\n<p>Цена за одного гостя. Дети до 3&nbsp;лет проходят со взрослым бесплатно.</p>\n <ul class=\"admit\" role=\"list\">\n  <li class=\"admit-row\" data-ticket=\"0\" tabindex=\"-1\" aria-labelledby=\"admit-0\">\n  <div class=\"admit-name\">\n    <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\" style=\"--sweep:360deg\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\n    <div><h3 id=\"admit-0\">Экскурсия со&nbsp;старостой факультета</h3><span>1 час</span></div>\n  </div>\n  <dl><div><dt>Будни</dt><dd>1 390&nbsp;₽</dd></div><div><dt>Выходные</dt><dd>1 490&nbsp;₽</dd></div></dl>\n  <div class=\"admit-cut\"><a href=\"https://qtickets.ru/event/215202?base_color=1481a8\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Купить на Qtickets, экскурсия со старостой факультета (в новой вкладке)\">Купить на Qtickets<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</li>\n  <li class=\"admit-row\" data-ticket=\"1\" tabindex=\"-1\" aria-labelledby=\"admit-1\">\n  <div class=\"admit-name\">\n    <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\" style=\"--sweep:180deg\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\n    <div><h3 id=\"admit-1\">Самостоятельное посещение</h3><span>30 минут</span></div>\n  </div>\n  <dl><div><dt>Будни</dt><dd>890&nbsp;₽</dd></div><div><dt>Выходные</dt><dd>990&nbsp;₽</dd></div></dl>\n  <div class=\"admit-cut\"><a href=\"https://xn--80afcsrlra.xn--p1ai/#bron\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Оставить заявку, самостоятельное посещение (в новой вкладке)\">Оставить заявку<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</li>\n  <li class=\"admit-row\" data-ticket=\"2\" tabindex=\"-1\" aria-labelledby=\"admit-2\">\n  <div class=\"admit-name\">\n    <svg viewBox=\"0 0 64 68\" class=\"pocket\" aria-hidden=\"true\" style=\"--sweep:270deg\"><use href=\"#i-watch\"/><path class=\"hand\" d=\"M32 38l-1-13 1-4 1 4Z\" fill=\"currentColor\"/></svg>\n    <div><h3 id=\"admit-2\">Мастер-класс</h3><span>45 минут</span></div>\n  </div>\n  <dl><div><dt>Будни</dt><dd>1 890&nbsp;₽</dd></div><div><dt>Выходные</dt><dd>2 090&nbsp;₽</dd></div></dl>\n  <div class=\"admit-cut\"><a href=\"https://xn--80afcsrlra.xn--p1ai/#bron\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Оставить заявку, мастер-класс (в новой вкладке)\">Оставить заявку<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</li>\n </ul>\n <div class=\"admit-notes\">\n  <p>На Qtickets цена зависит от сеанса. Если оставили заявку на сайте Дома Гарри, дождитесь подтверждения.</p>\n  <details><summary>Билеты для детей и взрослых</summary>\n    <p>Дети 4–14 лет приходят со взрослым. Семейный билет на экскурсию стоит 1&nbsp;890&nbsp;₽ в будни и 1&nbsp;990&nbsp;₽ в выходные. Уточните состав билета при записи. Для самостоятельного посещения укажите в заявке и детей, и взрослых.</p>\n  </details>\n  <details><summary>Группы от 10 человек</summary>\n    <p>На отдельной экскурсии для группы весь сеанс ваш. В будни 1&nbsp;290&nbsp;₽ за гостя, в выходные 1&nbsp;390&nbsp;₽. На одном сеансе до 15 гостей вместе с сопровождающими. Если вас больше, договоритесь о нескольких сеансах. <a href=\"https://xn--80afcsrlra.xn--p1ai/#bron\" target=\"_blank\" rel=\"noopener noreferrer\">Уточнить условия в Доме Гарри</a></p>\n  </details>\n </div>\n</section>\n<section class=\"chapter feast\" id=\"occasions\" aria-labelledby=\"oc-title\" tabindex=\"-1\">\n  <div class=\"banquet\" aria-hidden=\"true\">\n<img data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/birthday.webp\" loading=\"lazy\" decoding=\"async\" alt=\"\">\n</div>\n  <div class=\"oc-body\">\n<h2 id=\"oc-title\">День рождения</h2>\n    <div class=\"oc-tabs\" role=\"group\" aria-label=\"Событие\">\n      <button data-occasion=\"0\" aria-pressed=\"true\">День рождения</button>\n      <button data-occasion=\"1\" aria-pressed=\"false\">Свидание</button>\n      <button data-occasion=\"2\" aria-pressed=\"false\">Аренда площадки</button>\n      <button data-occasion=\"3\" aria-pressed=\"false\">С классом</button>\n    </div>\n    <div class=\"event-copy\" aria-live=\"polite\" aria-atomic=\"true\">\n<p>«Акцио» на Динамо. Два часа с квестом и актёром для компании до 10 участников.</p>\n<p class=\"event-cost\">34 900 ₽ в будни\n49 900 ₽ в выходные</p>\n<div class=\"hire-prices\" hidden>\n<table aria-label=\"Стоимость одного часа аренды всей площадки\">\n<thead><tr><th scope=\"col\">Площадка</th><th scope=\"col\">Будни</th><th scope=\"col\">Выходные</th></tr></thead>\n<tbody>\n<tr><th scope=\"row\">Дом Гарри</th><td>8 000 ₽</td><td>15 000 ₽</td></tr>\n<tr><th scope=\"row\">Музей на ВДНХ</th><td>19 900 ₽</td><td>29 900 ₽</td></tr>\n<tr><th scope=\"row\">Подземелье Слизерин</th><td>5 000 ₽</td><td>7 500 ₽</td></tr>\n</tbody></table>\n<small>Цены за один час аренды всей площадки.</small></div>\n    </div>\n    <a class=\"gold\" id=\"event-go\" data-party-kind=\"birthday\" href=\"#party\" rel=\"noopener noreferrer\"><span>Собрать праздник</span><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a class=\"event-contact\" href=\"tel:+79309374704\">Обсудить с администратором <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n  </div>\n</section>\n<section id=\"guests\" class=\"chapter guests\" tabindex=\"-1\" aria-labelledby=\"guest-heading\">\n  <div class=\"motif\" aria-hidden=\"true\"><b></b><svg class=\"icon\"><use href=\"#i-star\"/></svg><b></b></div>\n  <h2 id=\"guest-heading\" class=\"dg-sign\">Один день в Доме Гарри</h2>\n  <div class=\"dg-album\">\n<button class=\"dg-print\" data-photo=\"0\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/owlgirl.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/owlgirl.webp\" alt=\"Девочка с белой совой\"><span>Встреча с совой <small>По предварительному заказу</small></span></button>\n<button class=\"dg-print\" data-photo=\"1\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/redroom-thumb.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/redroom.webp\" alt=\"Дети слушают ведущую с волшебной шляпой\"><span>Знакомство у камина</span></button>\n<button class=\"dg-print\" data-photo=\"2\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friends-thumb.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friends.webp\" alt=\"Друзья на празднике в Доме Гарри\"><span>Вместе с друзьями</span></button>\n<button class=\"dg-print\" data-photo=\"3\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/game.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/game.webp\" alt=\"Участники квеста вместе ищут подсказки за столом\"><span>Ищем подсказки</span></button>\n<button class=\"dg-print\" data-photo=\"4\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue-thumb.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue.webp\" alt=\"Гости в синей гостиной\"><span>В гостиной Когтеврана</span></button>\n<button class=\"dg-print\" data-photo=\"5\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/por.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/por.webp\" alt=\"Юная гостья с преподавателем за столом с зельями\"><span>Урок зельеварения</span></button>\n<button class=\"dg-print\" data-photo=\"6\" aria-haspopup=\"dialog\"><img loading=\"lazy\" decoding=\"async\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/birthday.webp\" data-full=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/birthday.webp\" alt=\"Именинница задувает свечи на торте\"><span>Загадываем желание</span></button>\n   </div>\n  <div class=\"guest-links\">\n<a class=\"gold-link\" href=\"#reviews\">Отзывы гостей <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n    <a class=\"gold-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\">Фотографии залов <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a>\n  </div>\n</section>\n<aside class=\"dg-journal\" aria-labelledby=\"dg-journal-title\"><svg class=\"dg-journal-etch\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 282 190\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n <defs>\n <linearGradient id=\"dg-leather\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\"><stop stop-color=\"#863e40\"/><stop offset=\".45\" stop-color=\"#522538\"/><stop offset=\"1\" stop-color=\"#311f2c\"/></linearGradient>\n <linearGradient id=\"dg-metal\" x1=\"0\" y1=\"1\" x2=\".8\" y2=\"0\"><stop stop-color=\"#936338\"/><stop offset=\".35\" stop-color=\"#f8cd7c\"/><stop offset=\".74\" stop-color=\"#ae793f\"/><stop offset=\"1\" stop-color=\"#ffe4a6\"/></linearGradient>\n </defs>\n <g transform=\"translate(42 25) rotate(-12 56 70)\" stroke=\"#eac276\">\n <path fill=\"#381c24\" d=\"M8 6H113V142H9Q0 142 0 133V14Q0 6 8 6Z\"/>\n <path fill=\"#fae1ac\" d=\"M111 128H10Q2 128 3 133Q3 139 10 139H111Z\"/>\n <path d=\"M9 132H111M9 136H111\" stroke=\"#99643c\"/>\n <path fill=\"#ac4345\" stroke=\"#e3b46e\" d=\"M25 133L23 160L31 154L37 160L39 133Z\"/>\n <path fill=\"url(#dg-leather)\" d=\"M0 133V8Q0 0 9 0H114V128H9Q2 128 0 133Z\"/>\n <path stroke=\"url(#dg-metal)\" stroke-width=\"2.6\" d=\"M14 1V127M5 5V125\"/>\n <path d=\"M20 6H108V122H20Z M24 20Q35 19 35 10H93Q94 20 104 20V108Q94 109 93 118H35Q35 109 24 108Z\"/>\n <path fill=\"url(#dg-metal)\" stroke=\"none\" d=\"M1 12H14V16H1ZM1 26H14V29H1ZM1 100H14V103H1ZM1 112H14V116H1ZM24 10H32L24 17ZM104 10V17L96 10ZM24 118V111L32 118Z\"/>\n <g transform=\"translate(64 64)\" stroke=\"url(#dg-metal)\">\n <ellipse rx=\"25\" ry=\"33\"/><ellipse rx=\"28\" ry=\"36\" stroke-dasharray=\"1 3\"/>\n <path d=\"M0 -42L5 -8L16 -17L9 -4L32 0L9 4L16 17L5 8L0 42L-5 8L-16 17L-9 4L-32 0L-9 -4L-16 -17L-5 -8Z\"/>\n <path fill=\"#f3c67d\" d=\"M0 -24L4 -4L18 0L4 4L0 24L-4 4L-18 0L-4 -4Z\"/>\n <circle r=\"4\" fill=\"#6d323d\" stroke=\"#f8d69e\"/>\n </g></g>\n <g transform=\"translate(188 111)\">\n <circle r=\"62\" fill=\"#121522\" stroke=\"#f9d998\" stroke-width=\"1.5\"/>\n <circle r=\"59\" stroke=\"url(#dg-metal)\" stroke-width=\"4\"/>\n <g class=\"dg-wheel\"><g transform=\"rotate(0)\"><path fill=\"#612c35\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M0 -7L2 -2 6 0 2 2 0 7 -2 2 -6 0 -2 -2Z\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(30)\"><path fill=\"#103e43\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M-1 -6A6 6 0 1 0 5 4A7 7 0 0 1 -1 -6Z\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(60)\"><path fill=\"#273352\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M0 -6L5 0 0 6 -5 0Z M0 -2V2\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(90)\"><path fill=\"#754626\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M-4 -1a4 4 0 1 1 8 0a4 4 0 1 1 -8 0M0 3V8M-2 6H2\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(120)\"><path fill=\"#612c35\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M0 -7L2 -2 6 0 2 2 0 7 -2 2 -6 0 -2 -2Z\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(150)\"><path fill=\"#103e43\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M-1 -6A6 6 0 1 0 5 4A7 7 0 0 1 -1 -6Z\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(180)\"><path fill=\"#273352\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M0 -6L5 0 0 6 -5 0Z M0 -2V2\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(210)\"><path fill=\"#754626\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M-4 -1a4 4 0 1 1 8 0a4 4 0 1 1 -8 0M0 3V8M-2 6H2\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(240)\"><path fill=\"#612c35\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M0 -7L2 -2 6 0 2 2 0 7 -2 2 -6 0 -2 -2Z\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(270)\"><path fill=\"#103e43\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M-1 -6A6 6 0 1 0 5 4A7 7 0 0 1 -1 -6Z\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(300)\"><path fill=\"#273352\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M0 -6L5 0 0 6 -5 0Z M0 -2V2\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><g transform=\"rotate(330)\"><path fill=\"#754626\" stroke=\"#d7a860\" stroke-width=\".85\" d=\"M0 0L-12.94 -48.3A50 50 0 0 1 12.94 -48.3Z\"/><path transform=\"translate(0 -35)\" stroke=\"#ffdf98\" stroke-width=\"1.25\" d=\"M-4 -1a4 4 0 1 1 8 0a4 4 0 1 1 -8 0M0 3V8M-2 6H2\"/><circle fill=\"#ffda8d\" cy=\"-54\" r=\"1.65\"/></g><circle r=\"17\" stroke=\"#e5b973\" fill=\"#182536\"/><circle r=\"13\" stroke=\"#be8b51\"/>\n <path fill=\"url(#dg-metal)\" d=\"M0 -12L3 -4L9 -8L4 -2L12 0L4 2L9 8L3 4L0 12L-3 4L-9 8L-4 2L-12 0L-4 -2L-9 -8L-3 -4Z\"/></g>\n <path fill=\"url(#dg-metal)\" stroke=\"#ffdc93\" d=\"M0 -72L8 -63L0 -47L-8 -63Z\"/><circle cy=\"-62\" r=\"2.6\" fill=\"#492633\"/>\n </g>\n <g stroke=\"#ffdf97\"><path d=\"M30 46q0 11 -9 11q9 0 9 11q0 -11 9 -11q-9 0 -9 -11ZM226 23q0 13 -10 13q10 0 10 13q0 -13 10 -13q-10 0 -10 -13ZM259 116v10m-5 -5h10M174 11v9m-4 -4h8\"/>\n <path d=\"M38 151h8m-4 -4v8M248 67h6m-3 -3v6\"/></g></svg><div><h2 id=\"dg-journal-title\">Дневник волшебника</h2><p>Получите дневник на первой локации «Мира Гарри». Когда побываете с ним на всех четырёх площадках, сможете покрутить колесо фортуны и выиграть приз.</p></div></aside>\n<section class=\"chapter city\" id=\"places\" aria-labelledby=\"places-title\" tabindex=\"-1\">\n <h2 id=\"places-title\">Четыре места в Москве</h2>\n <p class=\"map-hint\">Выберите название или метку на карте, чтобы увидеть фото и адрес</p>\n <div class=\"locations\" data-active=\"0\">\n <div class=\"place-tabs\" role=\"group\" aria-label=\"Выбрать площадку\"><button type=\"button\" aria-pressed=\"true\" data-place=\"0\" aria-controls=\"spot-0\"><i>1</i><span>Дом Гарри<small>Динамо</small></span></button><button type=\"button\" aria-pressed=\"false\" data-place=\"1\" aria-controls=\"spot-1\"><i>2</i><span>Музей Гарри Поттера<small>ВДНХ</small></span></button><button type=\"button\" aria-pressed=\"false\" data-place=\"2\" aria-controls=\"spot-2\"><i>3</i><span>Подземелье Слизерин<small>Проспект Мира</small></span></button><button type=\"button\" aria-pressed=\"false\" data-place=\"3\" aria-controls=\"spot-3\"><i>4</i><span>Кофейня «Три метлы»<small>ЗИЛ</small></span></button></div>\n <div class=\"map-box\"><div class=\"city-map\">\n <img loading=\"lazy\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/moscow.svg\" width=\"1000\" height=\"1000\" alt=\"Карта Москвы с четырьмя площадками\">\n <svg class=\"sky-route\" viewBox=\"0 0 1000 1000\" aria-hidden=\"true\"><defs><radialGradient id=\"pin-glow\"><stop stop-color=\"#fff5ad\"/><stop offset=\"1\" stop-color=\"#ffab23\" stop-opacity=\"0\"/></radialGradient></defs>\n <path class=\"arc\" fill=\"none\" stroke=\"#ffe0a2\" stroke-width=\"4\" stroke-linecap=\"round\" pathLength=\"1\" stroke-dasharray=\"1\" />\n <g class=\"traveller\"><circle r=\"50\" fill=\"url(#pin-glow)\"/><path d=\"M0 -33L6 -6L31 0L6 6L0 33L-6 6L-31 0L-6 -6Z\" fill=\"#ffffdd\"/></g></svg>\n <button type=\"button\" class=\"map-pin\" data-pin=\"0\" style=\"left:34.0997%;top:35.1043%\" aria-controls=\"spot-0\" aria-label=\"Дом Гарри, Динамо\" aria-pressed=\"true\"><span>1</span></button><button type=\"button\" class=\"map-pin\" data-pin=\"1\" style=\"left:54.8381%;top:15.8313%\" aria-controls=\"spot-1\" aria-label=\"Музей Гарри Поттера, ВДНХ\" aria-pressed=\"false\"><span>2</span></button><button type=\"button\" class=\"map-pin\" data-pin=\"2\" style=\"left:59.0791%;top:43.4981%\" aria-controls=\"spot-2\" aria-label=\"Подземелье Слизерин, Проспект Мира\" aria-pressed=\"false\"><span>3</span></button><button type=\"button\" class=\"map-pin\" data-pin=\"3\" style=\"left:60.7254%;top:84.6778%\" aria-controls=\"spot-3\" aria-label=\"Кофейня «Три метлы», ЗИЛ\" aria-pressed=\"false\"><span>4</span></button></div><div class=\"map-credit\"><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://openfreemap.org/\">OpenFreeMap</a> <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://openmaptiles.org/\">© OpenMapTiles</a> <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.openstreetmap.org/copyright\">© OpenStreetMap</a></div></div>\n <div class=\"panels\" aria-live=\"polite\"><article class=\"spot\" id=\"spot-0\" tabindex=\"-1\" aria-label=\"Дом Гарри\" >\n <div class=\"r22-way\" data-route=\"home\"><a data-r22-photo=\"Дом Гарри · Фото входа\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-entrance.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Дом Гарри · Фото входа\"><img class=\"r22-entrance\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-entrance.webp\" alt=\"Красная дверь под тёмным козырьком на Верхней Масловке\"><span>Фото входа ↗</span></a><a data-r22-photo=\"Дом Гарри · Схема прохода\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-map.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Дом Гарри · Схема прохода\"><img class=\"r22-map\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-map.webp\" alt=\"Дом Гарри. Схема пешего маршрута\"><span>Схема прохода ↗</span></a></div>\n <div class=\"spot-text\"><h3>Дом Гарри</h3>\n <a class=\"route\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://yandex.ru/maps/org/dom_garri/217734579381/\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Верхняя Масловка, 21 ↗</a>\n <p>Примерьте мантию, найдите тайники четырёх гостиных и загляните на чай после экскурсии.</p><div class=\"dg-venue-links\"><a class=\"gold-link\" href=\"https://xn--80afcsrlra.xn--p1ai/halls\" target=\"_blank\" rel=\"noopener noreferrer\">Фото залов<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a class=\"gold-link\" href=\"#visit\" >Выбрать билет<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div></div>\n </article><article class=\"spot\" id=\"spot-1\" aria-label=\"Музей Гарри Поттера\" hidden>\n <div class=\"r22-way\" data-route=\"museum\"><a data-r22-photo=\"Музей · Фасад музея\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-museum-entrance.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Музей · Фасад музея\"><img class=\"r22-entrance\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-museum-entrance.webp\" alt=\"Фасад музея на ВДНХ\"><span>Фасад музея ↗</span></a><a data-r22-photo=\"Музей · Схема прохода\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-museum-map.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Музей · Схема прохода\"><img class=\"r22-map\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-museum-map.webp\" alt=\"Музей. Схема пешего маршрута\"><span>Схема прохода ↗</span></a></div>\n <div class=\"spot-text\"><h3>Музей Гарри Поттера</h3>\n <a class=\"route\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://yandex.ru/maps/org/muzey_magii_i_fokusov/91382280811/\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Проспект Мира, 119, стр. 519 ↗</a>\n <p>Пройдите распределение по факультетам и загляните в кабинеты профессоров. Музей в правом крыле «Дома бабочек».</p><a class=\"gold-link\" href=\"https://xn--80afcsrlra.xn--p1ai/museum\" target=\"_blank\" rel=\"noopener noreferrer\">Страница музея<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n </article><article class=\"spot\" id=\"spot-2\" aria-label=\"Подземелье Слизерин\" hidden>\n <div class=\"r22-way\" data-route=\"slytherin\"><a data-r22-photo=\"Подземелье · Фото входа\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-slytherin-entrance.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Подземелье · Фото входа\"><img class=\"r22-entrance\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-slytherin-entrance.webp\" alt=\"Чёрные двойные двери в светлой кирпичной стене\"><span>Фото входа ↗</span></a><a data-r22-photo=\"Подземелье · Схема прохода\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-slytherin-map.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Подземелье · Схема прохода\"><img class=\"r22-map\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-slytherin-map.webp\" alt=\"Подземелье. Схема пешего маршрута\"><span>Схема прохода ↗</span></a></div>\n <div class=\"spot-text\"><h3>Подземелье Слизерин</h3>\n <a class=\"route\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://yandex.ru/maps/org/podzemelye_tyomnogo_lorda/6916595341/\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Каланчёвская, 32 ↗</a>\n <p>Спуститесь в подземелье и исследуйте кабинет зельеварения. Во дворе у третьего подъезда ищите домофон со змеёй.</p><a class=\"gold-link\" href=\"https://xn--80afcsrlra.xn--p1ai/slytherin\" target=\"_blank\" rel=\"noopener noreferrer\">Страница подземелья<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n </article><article class=\"spot\" id=\"spot-3\" aria-label=\"Кофейня «Три метлы»\" hidden>\n <div class=\"r22-way\" data-route=\"cafe\"><a data-r22-photo=\"Три метлы · Фото входа\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-cafe-entrance.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Три метлы · Фото входа\"><img class=\"r22-entrance\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-cafe-entrance.webp\" alt=\"Вход в кофейню с вывеской «Три метлы» и знаком 9¾\"><span>Фото входа ↗</span></a><a class=\"r22-walk\" target=\"_blank\" rel=\"noopener\" href=\"https://yandex.ru/maps/?rtext=~55.701262%2C37.651592&amp;rtt=pd\" aria-label=\"Построить пеший маршрут до кофейни в Яндекс Картах\"><span><svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><path d=\"M12 27 36 18 64 28 88 19V73L64 82 36 72 12 81ZM36 18V72M64 60V82\" opacity=\".55\"/><path d=\"M24 64C24 39 42 63 48 51S65 57 70 48\" stroke-dasharray=\"3 4\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"64\" r=\"4\"/><path d=\"M70 48Q55 34 55 25A15 15 0 1 1 85 25Q85 34 70 48Z\" fill=\"#ffdf97\"/><circle cx=\"70\" cy=\"25\" r=\"6\" fill=\"#142334\"/></svg></span><span>Как пройти ↗</span></a></div>\n <div class=\"spot-text\"><h3>Кофейня «Три метлы»</h3>\n <a class=\"route\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://yandex.ru/maps/org/tri_metly/231905423680/\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Автозаводская, 23Б, корп. 2 ↗</a>\n <p>Попробуйте сливочное пиво и волшебные десерты. Вход на углу дома, под вывеской «9¾».</p><a class=\"gold-link\" href=\"https://xn--80afcsrlra.xn--p1ai/cafe\" target=\"_blank\" rel=\"noopener noreferrer\">Страница кофейни<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n </article></div></div>\n<div class=\"passport\"><div><h3>«Пропуск в Хогвартс»</h3><p>Три экскурсии по Москве. Уточните стоимость и даты при записи.</p></div><a class=\"gold-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://xn--80afcsrlra.xn--p1ai/#bron\">Оставить заявку <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</section>\n<section class=\"chapter friends\" id=\"friends\" aria-labelledby=\"friends-title\" tabindex=\"-1\">\n <h2 id=\"friends-title\">Наши друзья</h2>\n <ul aria-label=\"Партнёры Дома Гарри\"><li><img alt=\"Первый канал\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-76.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"Пятница!\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-77.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"ВДНХ\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-78.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"2ГИС\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-79.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"Мир Квестов\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-80.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"Ассоциация частных музеев России\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-81.webp\" loading=\"lazy\" decoding=\"async\"></li><li><img alt=\"МУЗ-ТВ\" data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/friend-82.webp\" loading=\"lazy\" decoding=\"async\"></li></ul>\n</section>\n<section id=\"answers\" class=\"answers chapter\" aria-labelledby=\"answers-title\" tabindex=\"-1\">\n  <div class=\"volume\" aria-hidden=\"true\"><div class=\"rings\"></div><img data-src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/book.webp\" loading=\"lazy\" width=\"830\" height=\"830\" alt=\"\"><div class=\"embers\"></div></div>\n  <div class=\"questions\">\n    <h2 id=\"answers-title\" class=\"dg-sign\">Перед визитом</h2>\n    <details><summary>Как подтвердить запись?<i></i></summary><p>Самостоятельный визит и урок бронируйте в <a href=\"https://xn--80afcsrlra.xn--p1ai/#bron\" target=\"_blank\" rel=\"noopener noreferrer\">форме Дома Гарри</a>. Дождитесь подтверждения. Билет на экскурсию покупайте на Qtickets.</p></details>\n<details><summary>Можно ли прийти с ребёнком?<i></i></summary><p>До 3 лет вход со взрослым бесплатный. С 4 до 14 лет нужен взрослый. Условия для сопровождающих уточните при записи.</p></details>\n<details><summary>Что входит в билет на экскурсию?<i></i></summary><p>Полчаса со старостой факультета и ещё полчаса для самостоятельной прогулки. Можно взять мантию и палочку, сделать снимки и выпить чаю с печеньем.</p></details>\n<details><summary>Как устроить день рождения?<i></i></summary><p><a href=\"#party\">Соберите праздник</a> и согласуйте время с администратором. Дату лучше выбрать за 3–4 недели. Можно принести угощение и безалкогольные напитки.</p></details>\n<details><summary>Можно арендовать один зал?<i></i></summary><p>Нет, в аренду сдаётся только вся площадка целиком. <a href=\"#occasions\" data-rental>Узнать об аренде</a></p></details>\n<button class=\"faq-more\" type=\"button\" aria-expanded=\"false\" aria-controls=\"extra-faq\">Ещё 5 вопросов</button>\n<div id=\"extra-faq\" hidden><details><summary>Что входит в самостоятельный визит?<i></i></summary><p>За полчаса можно примерить мантию, выбрать палочку, поиграть в настольные игры или выпить чаю с печеньем. Требуется предварительная запись.</p></details>\n<details><summary>Можно совместить экскурсию с уроком?<i></i></summary><p>Да, вместе 2 590 ₽ в будни и 2 790 ₽ в выходные. На выбор зельеварение, рунология или создание палочки.</p></details>\n<details><summary>Где купить сувениры?<i></i></summary><p>На всех четырёх локациях «Мира Гарри» можно купить мантии, шарфы, палочки и другие атрибуты волшебника.</p></details>\n<details><summary>Можно ли фотографировать?<i></i></summary><p>Да, для фотографий можно взять мантии и палочки. В доме есть лампа для селфи.</p></details>\n<details><summary>Что взять с собой?<i></i></summary><p>Возьмите сменную обувь, если так удобнее. В доме также есть тапочки и бахилы.</p></details></div>\n  </div>\n</section>\n<section id=\"where\" class=\"arrival chapter\" aria-labelledby=\"address-title\" tabindex=\"-1\">\n  <div class=\"directions\">\n<h2 id=\"address-title\">Как нас найти</h2>\n<p>Москва, ул. Верхняя Масловка, 21</p>\n<p class=\"entrance-note\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg>Во дворе между вторым и третьим подъездами спуститесь к красной двери под навесом.</p>\n<div class=\"times\"><span>Будни<b>12:00–22:00</b></span><span>Выходные<b>10:00–21:00</b></span></div>\n<a class=\"gold\" href=\"https://yandex.ru/maps/org/dom_garri/217734579381/\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pin\"/></svg> Открыть на карте</a>\n<div class=\"direct\"><a href=\"tel:+79309374704\">+7 (930) 937-47-04</a><a href=\"https://t.me/MirGarry\" target=\"_blank\" rel=\"noopener noreferrer\">Написать в Telegram <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</div>\n<aside class=\"way-card\" aria-label=\"Пешком от метро\">\n<div class=\"r22-way\" data-route=\"home\"><a data-r22-photo=\"Дом Гарри · Фото входа\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-entrance.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Дом Гарри · Фото входа\"><img class=\"r22-entrance\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-entrance.webp\" alt=\"Красная дверь под тёмным козырьком на Верхней Масловке\"><span>Фото входа ↗</span></a><a data-r22-photo=\"Дом Гарри · Схема прохода\" href=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-map.webp\" target=\"_blank\" rel=\"noopener\" aria-label=\"Увеличить. Дом Гарри · Схема прохода\"><img class=\"r22-map\" decoding=\"async\" loading=\"lazy\" src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-map.webp\" alt=\"Дом Гарри. Схема пешего маршрута\"><span>Схема прохода ↗</span></a></div>\n<h3>Пешком от метро</h3>\n<ul>\n<li><i aria-hidden=\"true\"></i><div>Петровский парк</div><b>5 минут</b></li>\n<li><i aria-hidden=\"true\"></i><div>Динамо<small>Выход № 1</small></div><b>8 минут</b></li>\n</ul>\n</aside>\n\n</section>\n</main>\n<div class=\"passage\" hidden>\n  <button data-call=\"menu\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-menu\"/></svg>Меню</button>\n  <a class=\"top-mark\" href=\"#home\" aria-label=\"В начало страницы\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/mark.webp\" width=\"44\" height=\"44\" alt=\"\"></a>\n<div class=\"compact-actions\"><a class=\"call-now\" href=\"tel:+79309374704\" aria-label=\"Позвонить в Дом Гарри, +7 (930) 937-47-04\"><svg class=\"icon\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M7.6 3.2 10 8c.3.8-.1 1.4-.7 1.9l-1.6 1.3c1.2 2.4 3.1 4.3 5.5 5.5l1.5-1.9c.4-.6 1.1-.7 1.7-.4l4.6 2.2c.8.4.8 1.4.5 2.1-.5 1.7-2 2.9-3.8 2.8C10.8 21.1 3 13.2 2.6 6.3c0-1.5 1.2-3.3 3-3.7.7-.2 1.6-.2 2 .6Z\"/></svg>+7 (930) 937-47-04</a><a class=\"outline to-ticket\" href=\"#visit\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-ticket\"/></svg><span class=\"regular-label\">Выбрать билет</span><span class=\"short-label\">Билеты</span></a></div>\n</div>\n<footer>\n  <div class=\"foot-top\">\n   <a class=\"brand\" href=\"#home\" aria-label=\"Дом Гарри, в начало\"><img src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/mark.webp\" alt=\"\" width=\"62\" height=\"62\"><span>Дом<br>Гарри</span></a>\n   <div><a href=\"#party\">Собрать праздник</a><a href=\"#halls\">Залы факультетов</a><a href=\"#guests\">Фото гостей</a><a href=\"#reviews\">Отзывы</a><a href=\"#programs\">Программы</a><a href=\"#visit\">Билеты и запись</a><a href=\"#occasions\">Особые события</a><a href=\"#answers\">Вопросы и ответы</a></div>\n   <div><a href=\"#places\">Все площадки</a><a href=\"https://xn--80afcsrlra.xn--p1ai/museum\" target=\"_blank\" rel=\"noopener noreferrer\">Музей на ВДНХ</a><a href=\"https://xn--80afcsrlra.xn--p1ai/slytherin\" target=\"_blank\" rel=\"noopener noreferrer\">Подземелье Слизерин</a><a href=\"https://xn--80afcsrlra.xn--p1ai/cafe\" target=\"_blank\" rel=\"noopener noreferrer\">Кофейня «Три метлы»</a><a href=\"#occasions\" data-rental>Аренда площадки</a></div>\n   <div><a class=\"phone\" href=\"tel:+79309374704\">+7 (930) 937-47-04</a><a href=\"mailto:domgarry@yandex.ru\">domgarry@yandex.ru</a><a href=\"#where\">Как добраться</a><a href=\"#friends\">Наши друзья</a><a href=\"https://xn--80afcsrlra.xn--p1ai/#phone\" target=\"_blank\" rel=\"noopener noreferrer\">Все контакты <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n  </div>\n  <div class=\"legal\"><a href=\"https://xn--80afcsrlra.xn--p1ai/oferta\" target=\"_blank\" rel=\"noopener noreferrer\">Договор оферты</a><a href=\"https://xn--80afcsrlra.xn--p1ai/policy\" target=\"_blank\" rel=\"noopener noreferrer\">Политика конфиденциальности</a></div>\n  <div class=\"end\" style=\"color:#e1ebf2;background-color:#040e19\"><a href=\"https://xn--80afcsrlra.xn--p1ai/\" rel=\"noopener noreferrer\" target=\"_blank\">Официальный сайт <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a><a href=\"#home\">Наверх <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg></a></div>\n</footer>\n<dialog id=\"dialog\" aria-labelledby=\"dialog-name\">\n  <div class=\"sheet\"><button type=\"button\" class=\"close\" aria-label=\"Закрыть\" autofocus><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-x\"/></svg></button><div id=\"body\"></div></div>\n</dialog>\n<div id=\"status\" role=\"status\" aria-live=\"polite\"></div>\n<audio id=\"score\" preload=\"none\" loop src=\"https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/library.mp3\"></audio>\n<noscript><a class=\"noscript\" href=\"https://xn--80afcsrlra.xn--p1ai/\">Программы и билеты на сайте Дома Гарри</a></noscript>\n<dialog id=\"dg-viewer\" aria-label=\"Фотоальбом Дома Гарри\" aria-labelledby=\"dg-caption\">\n    <button type=\"button\" class=\"dg-close\" aria-label=\"Закрыть фото\" autofocus>×</button>\n    <div class=\"dg-focus\"></div>\n    <div class=\"dg-ribbon\"><button type=\"button\" aria-label=\"Предыдущий снимок\">←</button><span id=\"dg-caption\" aria-live=\"polite\"></span><button type=\"button\" aria-label=\"Следующий снимок\">→</button></div>\n   </dialog>\n</div></div>";
  if(host.dataset.dgStage==='first' && root.querySelector('#home')){
    const tail=allContent.slice(allContent.indexOf('</section>')+10,-12).split('</main>');
    root.querySelector('main').insertAdjacentHTML('beforeend',tail[0]);
    root.querySelector('.dg-document').insertAdjacentHTML('beforeend',tail[1]);
    root.querySelector('style').remove();
  } else {
    root.innerHTML=allContent;
  }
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
 ['Экскурсия со старостой факультета','1 час · от 1 390 ₽ за гостя','Первые полчаса староста факультета проведёт вас по залам четырёх факультетов. Следующие полчаса оставьте на фотографии в мантии и чай с печеньем.','По будням 1 390 ₽, по выходным 1 490 ₽. Дети от 4 до 14 лет приходят со взрослым.','Выбрать сеанс',tour,'Продажа билетов на Qtickets'],
 ['Квесты','от 7 900 ₽ по акции в 12:20','Соберите команду и ищите подсказки среди волшебных вещей. В одном из квестов юным волшебникам предстоит разгадать тайну четырёх факультетов.','У каждого сюжета свои площадка, возраст и размер команды. Сравните их перед записью.','Выбрать квест',home+'kvest'],
 ['Мастер-классы','45 минут · от 1 890 ₽ за гостя','Что вам ближе? Создать свою первую волшебную палочку, сварить зелье или разобраться в древних рунах?','По будням 1 890 ₽, по выходным 2 090 ₽. Можно объединить занятие с экскурсией.','Записаться',booking,'Предварительная запись на сайте Дома Гарри'],
 ['Праздники','от 24 900 ₽ в будни','«Алохомора» с аниматором для компании до 5 детей проходит в будни, кроме праздников, и заканчивается до 18:00.','Для компании побольше есть «Акцио» с квестом и актёром. Два часа стоят от 34 900 ₽ в будни и от 49 900 ₽ в выходные.','Собрать праздник','#party','Выберите день и укажите число гостей.']
];
const option=(text,note,to)=>'<a target="_blank" rel="noopener noreferrer" href="'+to+'"><span>'+text+'<small>'+note+'</small></span>'+arrow+'</a>';
const page=(title,body,cta='',url='',sub='')=>{
 let link=url.startsWith('#')?'<a class="cardlink" href="'+url+'">'+cta+arrow+'</a>':url?'<a class="cardlink" target="_blank" rel="noopener noreferrer" href="'+url+'">'+cta+arrow+'</a>':'';
 return '<h2 id="dialog-name">'+title+'</h2>'+body+link+(sub?'<small class="out">'+sub+'</small>':'')
};
function view(kind){
if(kind==='letter')return mark+page('Вам письмо!','<p>Дорогой гость,</p><p>За красной дверью на Верхней Масловке вас ждут четыре гостиные. Мы уже приготовили для вас мантию. С чего начнём?</p><div class="options wishes"><button data-open="3">Собрать друзей'+arrow+'</button><button data-open="1">Найти тайник'+arrow+'</button><button data-open="2">Сварить зелье'+arrow+'</button></div><p class="signed">Ваш Дом Гарри</p>');
 if(kind==='menu')return page('Меню','<div class="menu-tools"><button type="button" data-effects="motion"></button><button type="button" data-effects="replay">Повторить полёт совы</button></div><div class="options"><a href="#party">Собрать праздник'+arrow+'</a><a href="#programs">Программы'+arrow+'</a><a href="#halls">Залы факультетов'+arrow+'</a><a href="#visit">Билеты и цены'+arrow+'</a><a href="#occasions">События и аренда'+arrow+'</a><div class="dg-venues"><button type="button" class="dg-venue-toggle" aria-expanded="false" aria-controls="dg-venue-dialog">Наши локации</button><div class="dg-venue-panel" id="dg-venue-dialog" hidden><a href="#spot-0"><i aria-hidden="true">1</i><span>Дом Гарри<small>Динамо</small></span><b aria-hidden="true">↓</b></a><a href="https://xn--80afcsrlra.xn--p1ai/museum" target="_blank" rel="noopener noreferrer"><i aria-hidden="true">2</i><span>Музей Гарри Поттера<small>ВДНХ</small></span><b aria-hidden="true">↗</b></a><a href="https://xn--80afcsrlra.xn--p1ai/slytherin" target="_blank" rel="noopener noreferrer"><i aria-hidden="true">3</i><span>Подземелье Слизерин<small>Проспект Мира</small></span><b aria-hidden="true">↗</b></a><a href="https://xn--80afcsrlra.xn--p1ai/cafe" target="_blank" rel="noopener noreferrer"><i aria-hidden="true">4</i><span>Кофейня «Три метлы»<small>ЗИЛ</small></span><b aria-hidden="true">↗</b></a><a class="dg-venue-map" href="#places">Все локации на карте<b aria-hidden="true">↓</b></a></div></div><a href="#answers">Вопросы и ответы'+arrow+'</a><a href="#guests">Фото гостей'+arrow+'</a><a href="#reviews">Отзывы'+arrow+'</a><a href="#where">Как добраться'+arrow+'</a></div>');
 if(kind==='about')return mark+page('Дом Гарри','<p>Недалеко от метро «Динамо» спрятался дом с четырьмя залами по мотивам факультетов Хогвартса.</p><p>Примерьте мантию, выберите волшебную палочку и отправляйтесь на экскурсию. А если хотите исследовать комнаты в своём темпе, запишитесь на самостоятельное посещение.</p>','Посмотреть программы','#programs');
 if(kind==='where')return mark+page('Как добраться','<p>Москва, ул. Верхняя Масловка, 21</p><p>От метро «Петровский парк» около 5 минут пешком. От «Динамо» около 8 минут, выход № 1.</p><p>Во дворе между вторым и третьим подъездами спуститесь к красной двери под навесом.</p><img class="door-small" src="https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/r22-home-entrance.webp" width="874" height="904" alt="Красная дверь под чёрным навесом во дворе">','Открыть на карте','https://yandex.ru/maps/org/dom_garri/217734579381/');
 if(kind==='tickets')return mark+page('Билеты и запись','<div class="options">'+option('Экскурсия со старостой факультета','Купить на Qtickets · от 1 390 ₽',tour)+option('Самостоятельный визит','Заявка на сайте · от 890 ₽',booking)+option('Мастер-класс','Заявка на сайте · от 1 890 ₽',booking)+'<a href="#visit">Сравнить цены'+arrow+'</a><a href="#party">Праздники и группы'+arrow+'</a></div>','','','Предварительную запись подтверждает администратор.');
 const [name,price,first,last,label,link,sub]=programs[Number(kind)];
 return '<div class="art door-'+kind+'" aria-hidden="true"><div class="picture"><img src="'+['https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/redroom.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/game.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/por.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/cake.webp'][Number(kind)]+'" alt=""></div></div>'+page(name,'<strong>'+price+'</strong><p>'+first+'</p><p>'+last+'</p>',label,link,sub||'На официальном сайте Дома Гарри');
}
function motion(){return !document.documentElement.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches}
let choice='';
function syncTools(){
 const m=q('[data-effects="motion"]'), r=q('[data-effects="replay"]'), ctrl=q('#motion');
 if(!m||!r)return;
 m.textContent=ctrl.title;
 m.disabled=ctrl.getAttribute('aria-disabled')==='true';
 r.hidden=q('#replay').hidden || m.disabled;
 r.disabled=document.documentElement.classList.contains('still');
}
function show(kind,returning=false){
 const before=q('#letter').getBoundingClientRect();
 const wasOpen=modal.open;
 const fromLetter=wasOpen && modal.dataset.page==='letter' && /^[1-3]$/.test(kind);
 if(fromLetter)choice=kind;
 modal.dataset.page=kind;content.innerHTML=view(kind);
 if(fromLetter)content.insertAdjacentHTML('afterbegin','<button type="button" class="letter-back" data-back-letter>← К письму</button>');
 if(kind==='menu')syncTools();
 if(!wasOpen)modal.showModal();close.focus({preventScroll:true});q('.sheet').scrollTop=0;
 modal.getAnimations({subtree:true}).forEach(a=>a.cancel());
 if(returning){
  content.querySelector('[data-open="'+choice+'"]')?.focus({preventScroll:true});
  if(motion())content.animate([{opacity:.55},{opacity:1}],{duration:160});
  return
 }
 if(fromLetter)q('[data-back-letter]').focus({preventScroll:true});
 if(!motion()||kind==='souvenir')return;
 const sheet=q('.sheet'),ease='cubic-bezier(.18,.8,.25,1)';
 if(kind==='letter'){
  const dest=sheet.getBoundingClientRect(),dx=before.x+before.width/2-dest.x-dest.width/2,dy=before.y+before.height/2-dest.y-dest.height/2;
  sheet.animate([{transform:'perspective(1200px) translate('+dx+'px,'+dy+'px) rotateZ(-11deg) rotateX(47deg) scale(.27)',clipPath:'inset(34% 0)',opacity:.3},{transform:'perspective(1200px) translate(0,0) rotateZ(2deg) rotateX(9deg) scale(.94)',clipPath:'inset(24% 0)',opacity:1,offset:.46},{transform:'perspective(1200px) rotateX(0deg)',clipPath:'inset(0% 0)',opacity:1}],{duration:450,easing:'cubic-bezier(.3,.02,.1,1)'});
  [...content.children].forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:400,delay:345+i*70,easing:ease,fill:'backwards'}));
  bells([554.37,830.61,1108.73]);
 }else{sheet.animate([{opacity:.18,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:400,easing:ease});bells([554.37,830.61])}
}
function hide(){modal.close()}
q('.faq-more').addEventListener('click',ev=>{
 const btn=ev.currentTarget, extra=q('#extra-faq');
 extra.hidden=!extra.hidden;
 btn.setAttribute('aria-expanded',String(!extra.hidden));
 btn.textContent=extra.hidden?'Ещё 5 вопросов':'Свернуть вопросы';
});
close.addEventListener('click',hide);
modal.addEventListener('click',ev=>{if(ev.target===modal)hide()});
document.addEventListener('click',ev=>{
 if(ev.target.closest('[data-back-letter]')){show('letter',true);return}
 const tool=ev.target.closest('[data-effects]');
 if(tool){
   if(tool.dataset.effects==='motion'){q('#motion').click();syncTools()}
   else{hide();q('#home').scrollIntoView({behavior:'instant'});requestAnimationFrame(()=>q('#replay').click())}
   return
 }
 const trigger=ev.target.closest('[data-open]');
 if(trigger){show(trigger.dataset.open);return}
 const link=ev.target.closest('a[href^="#"]');
 if(!link)return;
 let target=q(link.hash);if(!target)return;
 if(target.id==='visit' && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && !ev.altKey && !ev.button){
  const key=link.dataset.format ?? (link.classList.contains('from')?'1':'');
  for(const row of target.querySelectorAll('[data-ticket]')){
    const active=row.dataset.ticket===key;
    row.classList.toggle('is-chosen',active);
    if(active)target=row
  }
  if(target.dataset.ticket)document.dispatchEvent(new Event('magic-chime'))
 }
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
  caption.textContent=(src.dataset.photo==='0'?'Встреча с совой по предварительному заказу':src.querySelector('span').textContent)+' · '+(index+1)+' / '+photos.length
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
 'Рассмотрите портреты на зелёных стенах и найдите герб со змеёй.',
 'Соберитесь с друзьями в синей гостиной и найдите герб Когтеврана.',
 'За длинным столом под парящими свечами собираются на день рождения.'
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
 q('#counter').textContent='Зал '+(next+1)+' из '+tabs.length;
 changes=[
  play(before,[{opacity:1},{opacity:1,offset:.46},{opacity:0}],520),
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
    play(node,[{opacity:.24,clipPath:'inset(5% 13% round 28%)'},{opacity:1,clipPath:'inset(0 0 round 0%)'}],670)
   }else if(node.matches('.admit-row')){
    play(node,[{transform:'perspective(850px) rotateY(-12deg)',transformOrigin:'left center',opacity:.9},{transform:'none',transformOrigin:'left center',opacity:1}],220,0)
   }else{
    play(node,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],360)
   }
  }
 },{threshold:.12});
 all('.chapter h2,.theatre,.admit-row,.volume,.questions details,.door-scene,.directions p').forEach(node=>once.observe(node));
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
  [q('.event-copy p').textContent,q('.event-copy .event-cost').textContent,'Собрать праздник','#party'],
  ['Квест для двоих, полчаса с фотографом и подарок для пары. Встреча длится час.','14 900 ₽ за двоих в будни','Записаться вдвоём','#bron'],
  ['','','Обсудить аренду','tel:+79309374704'],
  ['Отдельный сеанс для класса. До 15 человек вместе с сопровождающими.','1 290 ₽ в будни, 1 390 ₽ в выходные за гостя','Оставить заявку','#bron']
 ];
 const running=new Map();
 function reveal(el){
  running.get(el)?.cancel();
  if(reduced()||!el.animate)return;
  running.set(el,el.animate([{opacity:.34,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'}))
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
    copy.querySelector('p').hidden=index===2;copy.querySelector('p').textContent=desc;copy.querySelector('.event-cost').textContent=cost;
    link.querySelector('span').textContent=label;link.href=slug.startsWith('tel:')||slug==='#party'?slug:home+slug;
    if(index===2||index===0)link.removeAttribute('target');else link.target='_blank';
    section.querySelector('.event-contact').hidden=index===2;
    copy.querySelector('.event-cost').hidden=index===2;
    copy.querySelector('.hire-prices').hidden=index!==2;
    if(section===panel)reveal(copy)
   })
  })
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
 watch('0px');
 function anticipate(){
   for(const name of ['scroll','wheel','touchstart','keydown'])window.removeEventListener(name,anticipate);
   watch('340px 0px 490px 0px');
 }
 for(const name of ['scroll','wheel','touchstart','keydown'])window.addEventListener(name,anticipate,{passive:true,once:true});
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
   company.querySelector('span').textContent=yes?'Показать с гостями':'Показать интерьер';
 }
 new MutationObserver(()=>{
   company.hidden=hall.dataset.room==='3';
   occupancy(false);
 }).observe(hall,{attributes:true,attributeFilter:['data-room']});
 company.addEventListener('click',()=>{
   occupancy(!hall.classList.contains('populated'));
   document.dispatchEvent(new Event('magic-chime'));
 });

 const occasion=q('#occasions'), banquet=occasion.querySelector('.banquet');
 const stills=['https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/birthday.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/red-medium.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/banquet-may.webp','https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/blue.webp'];
 const titles=['День рождения','Вечер вдвоём','Аренда площадки','Всем классом'];
 let request=0, shown=0, selected=0;
 // Keep the displayed frame in place until the requested file has decoded.
 async function changePhoto(i){
   if(i===selected)return;
   selected=i;
   const token=++request;
   occasion.dataset.event=i;
   q('#oc-title').textContent=titles[i];
   if(i===shown)return;
   const frame=new Image();
   frame.alt='';frame.decoding='async';
   try{
     if(frame.decode){
       frame.src=stills[i];await frame.decode()
     }else{
       await new Promise((ok,fail)=>{frame.onload=ok;frame.onerror=fail;frame.src=stills[i]})
     }
   }catch{
     if(token===request)selected=-1;
     return
   }
   if(token!==request||!frame.naturalWidth)return;
   const previous=banquet.querySelector('img');
   lazy?.unobserve(previous);
   previous.replaceWith(frame);
   shown=i
 }
 occasion.querySelectorAll('[data-occasion]').forEach(btn=>{
   btn.addEventListener('click',()=>changePhoto(Number(btn.dataset.occasion)))
 });
 const entrance=new IntersectionObserver(events=>events.forEach(e=>{
   if(!e.isIntersecting)return;
   const el=e.target;
   entrance.unobserve(el);
   if(el.classList.contains('dg-album')){
     all('.dg-print img').forEach((frame,i)=>shine(frame,[{opacity:.35,transform:'translateY(25px) rotate(-5deg)'},{opacity:1,transform:'none'}],425,i*38));
   }else if(el.matches('.banquet')){
     shine(el,[{clipPath:'inset(5% 10% round 44% 44% 0 0)'},{clipPath:'inset(0 round 0 0 0 0)'}],625)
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
[18,.64,.58,.41,1.08,.49,.82,.59,.88,.53,.69],
[14,.54,.63,.127,.91,.068,.84,.01,.68,-.05,.44],
[14,.7,.39,.69,.31,.59,.18,.55,.21,.46,.21]
];
const narrow=[
[14,.44,.47,1.08,.16,.92,.19,.91,.26,1.06,.28],
[12,.69,.57,-.06,.22,-.01,.32,.05,.41,.24,.38]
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
 const guard=small?1:fade((x-w*.44)/(w*.075))+fade((w*.07-x)/(w*.055));
 if(!guard)continue;
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha=opacity*guard;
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
 const hearth=hero.querySelector('.hearth');
 if(hearth&&img.naturalWidth){
  const [ox,oy]=getComputedStyle(img).objectPosition.split(' ').map(v=>parseFloat(v)/100);
  const scale=max(img.offsetWidth/img.naturalWidth,img.offsetHeight/img.naturalHeight);
  iw=img.naturalWidth*scale;ih=img.naturalHeight*scale;
  ix=img.offsetLeft+(img.offsetWidth-iw)*ox;iy=img.offsetTop+(img.offsetHeight-ih)*oy;
  hearth.style.left=(ix+iw*.516)+'px';hearth.style.top=(iy+ih*.678)+'px';
  hearth.style.width=iw*.125+'px';
 }
 ex=b.left+b.width*.50-rect.left;ey=b.top+b.height*.50-rect.top;small=matchMedia('(max-width:680px),(max-aspect-ratio:4/5)').matches&&!(w/h>1.3&&h<=520);
 if(still&&visible&&!sceneCovered)render()
}
function render(){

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
  hero.courier({ctx,t:t-departure,still,w,h,small,ex,ey,letterWidth,pointer:p,point,star});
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
 const delta=last?min(.095,(now-last)/1000):0;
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
const sceneSize=new ResizeObserver(measure);[hero,img,post].forEach(el=>sceneSize.observe(el));img.addEventListener('load',measure);
window.addEventListener('resize',measure);
new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;sync()}).observe(hero);
onCoverChange.push(sync);
hero.addEventListener('postflight',()=>{departure=t;measure();if(!still)sync()});
measure();setStill(still);
if(!still){
 const ease='cubic-bezier(.18,.8,.24,1)';
 if(performance.now()<900)q('.cover h1').animate([{opacity:.84,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:420,easing:ease});
 post.animate([{opacity:.55},{opacity:1}],{duration:450,easing:ease})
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
const {sin,PI,max,min,exp}=Math;
const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
const ramp=(t,a,b)=>ease((t-a)/(b-a)),bell=(t,c,r)=>exp(-(((t-c)/r)**2));
const W=704,H=448,root=document.documentElement;
const video=document.createElement('video');
video.muted=video.defaultMuted=video.playsInline=video.disablePictureInPicture=true;
video.setAttribute('muted','');video.setAttribute('playsinline','');
video.setAttribute('aria-hidden','true'); video.tabIndex=-1;
video.style.cssText='position:absolute;width:2px;height:2px;top:50%;left:50%;pointer-events:none;opacity:.001';
video.preload='none';
hero.prepend(video);
const strip=document.createElement('canvas');
let ctx,frame=-1,decoded=-1,started=false,finished=false,failed=false,visible=false,pending=false,timeout;
const manualData=navigator.connection?.saveData===true;
let poster=manualData,serial=0;
let landing;
function closing(t){
 // Project the last downstroke about the two shoulders. One body and a single source frame.
 const u=ramp(t,2.407,2.64);
 if(u<=0)return strip;
 if(!landing){
   const cel=document.createElement('canvas');
   cel.width=W;cel.height=H;
   landing=cel.getContext('2d',{alpha:true});
 }
 const l=landing;
 l.clearRect(0,0,W,H);
 const reach=Math.cos(1.562*u);
 const drop=.34*sin(1.66*u);
 const chord=1-.31*u;
 for(const [a,b,pivot,side] of [[0,310,310,-1],[394,W,394,1]]){
   l.save();l.translate(pivot,234);
   l.transform(reach,side*drop,0,chord,0,0);
   l.drawImage(strip,a,0,b-a,H,a-pivot,-234,b-a,H);
   l.restore();
 }
 l.drawImage(strip,310,0,84,H,310,0,84,H);
 return l.canvas;
}
function readFrame(){
 const k=video.requestVideoFrameCallback?decoded:Math.floor(video.currentTime*30);
 if(k===frame&&ctx)return;
 if(!ctx){
   strip.width=W;strip.height=H*2;
   ctx=strip.getContext('2d',{alpha:true,willReadFrequently:true})
 }
 ctx.drawImage(video,0,0,W,H*2);
 // Single H.264 stream keeps colour and matte in sync in Safari and Chromium.
 const f=ctx.getImageData(0,0,W,H*2),pixels=f.data,offset=W*H*4;
 for(let i=0;i<offset;i+=4){
   const a=pixels[i+offset+1];
   if(a<=7)pixels[i+3]=0;
   else if(a<248){
     const f=255/a;
     pixels[i]=(pixels[i]-160)*f+160;
     pixels[i+1]=(pixels[i+1]-160)*f+160;
     pixels[i+2]=(pixels[i+2]-160)*f+160;
     pixels[i+3]=a
   }else pixels[i+3]=255
 }
 ctx.putImageData(f,0,0,0,0,W,H);frame=k
}
function onVideoFrame(now,meta){
 decoded=meta.mediaTime;
 if(!failed)video.requestVideoFrameCallback(onVideoFrame)
}
if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(onVideoFrame);
function redraw(){hero.dispatchEvent(new Event('postflight'))}
const still=()=>root.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
// Only the visible scene advances. Once the stream stalls, keep its last
// decoded frame and drive the same flight path to the original perch.
let active=false,gliding=false,cursor=0,painted=0,progress=0;
function glide(){
 gliding=true;pending=false;serial++;clearTimeout(timeout);video.pause()
}
function flightTime(){
 const now=performance.now();
 if(!active||document.hidden){painted=progress=0;return cursor}
 const step=painted?min(.06,(now-painted)/1000):0;
 painted=now;
 if(gliding){
   cursor=min(3.10,cursor+step);
   if(cursor>=3.10&&owl.naturalWidth){poster=true;gliding=false}
 }else if(video.currentTime>cursor){
   cursor=video.currentTime;progress=now
 }else if(!progress){
   progress=now
 }else if(now-progress>=780&&cursor<3.10){
   if(ctx&&cursor>0)glide();
   else fallback()
 }
 return cursor
}
function fallback(){
 video.pause();clearTimeout(timeout);poster=true;pending=false;serial++;redraw()
}
let settled=false;
const hearth=q('#castle');
const startAfterPaint=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
  setTimeout(()=>{settled=true;run()},450)
}));
if(hearth?.decode)hearth.decode().then(startAfterPaint,startAfterPaint);
else if(hearth&&!hearth.complete){
 hearth.addEventListener('load',startAfterPaint,{once:true});
 hearth.addEventListener('error',startAfterPaint,{once:true});
}else startAfterPaint();
function run(){
 const blocked=!settled||still()||!visible||document.hidden||!!q('dialog[open]');
 active=!blocked;
 if(blocked){painted=progress=0;serial++;pending=false;clearTimeout(timeout);video.pause();return}
 if(gliding||failed||poster||finished||pending||!video.paused)return;
 if(!owl.hasAttribute('src')&&owl.dataset.poster)owl.src=owl.dataset.poster;
 if(!video.hasAttribute('src')){
   video.crossOrigin='anonymous';video.src='https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/assets/flight.mp4'
 }
 pending=true;const id=++serial;
 // Bound startup separately from a stall during playback.
 timeout=setTimeout(()=>{
   if(id!==serial)return;
   if(video.readyState>=2&&!video.paused&&video.currentTime>0){
     started=true;pending=false;return
   }
   if(ctx&&cursor>0)glide();else fallback()
 },3200);
 video.play().then(()=>{
   if(id!==serial)return;
   pending=false;started=true;clearTimeout(timeout)
 }).catch(()=>{if(id===serial){if(ctx&&cursor>0)glide();else fallback()}})
}
video.addEventListener('ended',()=>{finished=true});
video.addEventListener('error',()=>{if(ctx&&cursor>0)glide();else fallback()});
function restart(){
 if(still())return;
 settled=true;
 serial++;video.pause();clearTimeout(timeout);pending=poster=finished=started=false;
 gliding=failed=false;cursor=painted=progress=0;
 if(video.error){video.removeAttribute('src');video.load()}
 else if(video.readyState)video.currentTime=0;
 frame=decoded=-1;ctx=null;redraw();run()
}
function flight({ctx:g,still,w,h,small,ex,ey,letterWidth:width,point,star}){
 const rest=min(width*.92,h*(small?.125:.185));
 const xEnd=ex-.015*width,yEnd=ey-.185*width,perch=yEnd-rest*.612;
 function atRest(){
  if(!owl.hasAttribute('src')&&owl.dataset.poster)owl.src=owl.dataset.poster;
  if(owl.naturalWidth)g.drawImage(owl,374,452,482,795,xEnd-.303*rest,yEnd-.967*rest,.604*rest,.995*rest)
 }
 if(poster||failed||still){atRest();return}
 if(!started||(!gliding&&video.seeking))return;
 // End before the baked-in second set of wings. Never blend the two poses.
 const u=flightTime(),land=3.10,fold=2.64;
 if(poster){atRest();return}
 const folded=finished||u>=fold||decoded>=fold;
 if(folded&&!owl.naturalWidth&&!ctx)return;
 if(folded){/* Keep the last clean frame if the poster is still decoding. */}
 else if(gliding||video.readyState<2){if(!ctx)return}
 else{try{readFrame()}catch{failed=true;fallback();atRest();return}}
 const path=t=>{
  const s=clamp(t/land);
  const x=mix(w*(small?.116:.47),xEnd,1-(1-s)**1.37)-rest*(small?.40:.145)*sin(PI*s)*s;
  const size=rest*(.188+.812*ramp(t,.18,land)**1.44);
  const arc=mix(h*(small?.172:.213),perch,1-(1-s)**1.52)
    +min(rest*.38,h*.077)*sin(PI*s)*sin(3.75*s+.52)
    -rest*(.29*bell(t,2.75,.34)+.079);
  return [x,mix(arc,perch,ramp(t,2.82,land)),size]
 };
 const [x,y,size]=path(u);
 if(u<3.86){
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<54;i++){
   const t=i*.051,age=(u-t)/1.12;if(age<=0||age>=1)continue;
   const [px,py,r]=path(t),v=sin(9.27*i),a=sin(PI*age)*.61*(1-ramp(t,2.14,2.71));
   (i%7===1?star:point)(px+r*v*.82,py+r*(.03+.09*sin(i))+(26+11*v)*age*age,(i%7===1?3.9:2.4)*(.95+.22*v),a);
  }
  g.restore()
 }
 g.save();g.globalAlpha=ramp(u,0,.24);
 g.imageSmoothingQuality='high';
 if(folded&&owl.naturalWidth){
  // Match the head, keeping the resting owl's source proportions throughout.
  const pose=ramp(u,fold,land),r=size*mix(.80,1,pose);
  g.drawImage(owl,374,452,482,795,x-.303*r+.034*size*(1-ramp(u,fold,2.85)),y-.355*r-.043*size*(1-ramp(u,fold,2.85)),.604*r,.995*r);
  g.restore();return
 }
 const k=size/210;
 g.drawImage(closing(u),0,0,W,H,x-352*k,y-242*k,W*k,H*k);
 g.restore()
}
hero.courier=flight;post.classList.add('postal');
replay.hidden=false;replay.addEventListener('click',restart);
owl.addEventListener('load',redraw,{once:true});
if((manualData || still())&&!owl.hasAttribute('src'))owl.src=owl.dataset.poster;
document.addEventListener('visibilitychange',run);
new MutationObserver(run).observe(root,{attributeFilter:['class']});
for(const dlg of document.querySelectorAll('dialog'))new MutationObserver(run).observe(dlg,{attributeFilter:['open']});
new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;run()}).observe(hero);
redraw()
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
    if(effect?.getKeyframes().some(f=>f.opacity==='0'))effect.updateTiming({delay:135,duration:575,easing:'linear'});
    continue
   }
   const center=(cx/w*100)+'% '+(cy/h*100)+'%';
   effect.setKeyframes([0,105].map(r=>({clipPath:'circle('+r+'% at '+center+')',zIndex:2})));
   effect.updateTiming({delay:135,duration:575,easing:'cubic-bezier(.49,.03,.19,1)'})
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
 all('.hero,.theatre,.guests,footer .end').forEach(el=>accents.observe(el));
 // The watch stamps the selected ticket when it enters the viewport.
 for(const row of all('#visit .admit-row')){
  const watch=row.querySelector('.pocket');
  let flash;
  const cancelStamp=()=>flash?.cancel();
  const stamp=()=>{
   cancelStamp();
   if(silent()||!row.classList.contains('in-light')||!row.classList.contains('is-chosen'))return;
   flash=watch.animate?.([{transform:'scale(1.18) rotate(-8deg)',opacity:.5},{transform:'scale(.94) rotate(2deg)',offset:.52},{transform:'none',opacity:1}],235)
  };
  new MutationObserver(stamp).observe(row,{attributes:true,attributeFilter:['class']});
  new MutationObserver(cancelStamp).observe(root,{attributes:true,attributeFilter:['class']});
  reduce.addEventListener('change',cancelStamp);
  accents.observe(row)
 }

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
 const arrive=(node,i=0)=>play(node,[{transform:'translateY(17px)',opacity:.18},{transform:'translateY(0)',opacity:1}],375,35*i);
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
   next.querySelectorAll('img[data-src]').forEach(paint);
   locations.dataset.active=i;
   [list,pins].forEach(set=>set.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k))));
   spots.forEach((node,k)=>node.hidden=i!==k);
   play(pins[i].querySelector('span'),[{transform:'scale(.83)'},{transform:'scale(1.13)',offset:.46},{transform:'scale(1)'}],490);
   if(i!==prev){
     flight(prev,i);
     arrive(next.querySelector('.spot-text'));
     const display=()=>{if(token===revision)play(img,[{opacity:.42,transform:'scale(1.038)'},{opacity:1,transform:'scale(1)'}],760)};
     if(img?.decode)img.decode().then(display,()=>{});else if(img) display()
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

 // The navigation and map share the same active card. The dialog recreates
 // its markup each time, so resolve its controls when the user opens it.
 function toggleVenues(wrap,open){
   wrap.querySelector('.dg-venue-toggle').setAttribute('aria-expanded',String(open));
   wrap.querySelector('.dg-venue-panel').hidden=!open;
 }
 function closeVenues(restore=false){
   const toggle=q('.dg-venue-toggle[aria-expanded=true]');
   if(!toggle)return;
   toggleVenues(toggle.parentElement,false);
   if(restore)toggle.focus({preventScroll:true});
 }
 function outsideVenues(event){
   const toggle=q('.dg-venue-toggle[aria-expanded=true]');
   if(toggle&&!event.composedPath().includes(toggle.parentElement))closeVenues();
 }
 // Use composedPath so a click on adjacent Tilda blocks also dismisses the disclosure.
 window.addEventListener('click',outsideVenues,true);
 // A focus change inside one shadow tree does not bubble past its host.
 function venueFocus(event){
   if(event.composedPath()[0]?.matches?.(':focus-visible'))outsideVenues(event)
 }
 document.addEventListener('focusin',venueFocus,true);
 if(locations.getRootNode()!==window.document)window.addEventListener('focusin',venueFocus,true);
 document.addEventListener('click',event=>{
   const wrap=event.target.closest('.dg-venues');
   if(!wrap)return;
   if(event.target.closest('.dg-venue-toggle')){
     const panel=wrap.querySelector('.dg-venue-panel'),open=panel.hidden;
     toggleVenues(wrap,open);
     if(open&&wrap.closest('dialog'))wrap.scrollIntoView({block:'nearest',behavior:'instant'});
     return
   }
   const link=event.target.closest('a');
   if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   if(link.hash==='#spot-0')choose(0,null);
   closeVenues(!!link.target);
   if(link.target)wrap.closest('dialog')?.close()
 },true);
 document.addEventListener('keydown',event=>{
   if(event.key!=='Escape'||!q('.dg-venue-toggle[aria-expanded=true]'))return;
   event.preventDefault();
   closeVenues(true)
 });
 q('#dialog').addEventListener('close',()=>closeVenues());
 window.addEventListener('hashchange',()=>{
   if(location.hash==='#spot-0'&&spots[0].hidden)choose(0,null)
 });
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

/* One open programme and direct ticket links, inside the same T123 root. */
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
 let version=0,restore=null;
 let shown=panels.find(panel=>!panel.hidden).querySelector('.arch-photo');
 function choose(i){
  if(!panels[i].hidden)return;
  const serial=++version;
   restore?.();
  const target=buttons[i],body=panels[i],img=body.querySelector('img');
  img.loading='eager';if(!img.hasAttribute('src'))img.src=img.dataset.shot;
  img.removeAttribute('data-src');
   // Move the existing frame, including its crop, until the new one has decoded.
   // The open panel, copy, links and keyboard controls change immediately.
   const next=img.parentElement,old=shown.querySelector('img'),owner=shown.parentElement;
   if(shown!==next && old.complete && old.naturalWidth){
     shown.setAttribute('aria-hidden','true');
     next.replaceWith(shown);
     restore=()=>{
       shown.replaceWith(next);owner.prepend(shown);
       shown.removeAttribute('aria-hidden');restore=null;
     }
   }
  buttons.forEach((b,j)=>{b.setAttribute('aria-expanded',String(j===i));panels[j].hidden=j!==i});
  if(mobile.matches){
   const b=target.getBoundingClientRect();
   if(b.top<66||b.bottom+Math.min(420,innerHeight*.63)>innerHeight)target.scrollIntoView({block:'start',behavior:'instant'})
  }
  motion(body.querySelector('.offer-copy'),[{opacity:.48,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],220);
  const reveal=()=>{
     if(version!==serial)return;
     restore?.();
     shown=next;
   };
   if(img.decode)img.decode().then(reveal,reveal);
   else if(img.complete)reveal();
   else{
     img.addEventListener('load',reveal,{once:true});
     img.addEventListener('error',reveal,{once:true});
   }
 }
 buttons.forEach((btn,i)=>{
   btn.addEventListener('click',()=>choose(i));
   btn.addEventListener('keydown',e=>{
    const n=({Home:0,End:buttons.length-1,ArrowDown:(i+1)%buttons.length,ArrowUp:(i+buttons.length-1)%buttons.length})[e.key];
    if(n===undefined)return;e.preventDefault();buttons[n].focus();
   })
 });
 const plain=e=>!(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button);
 for(const a of all('[data-party-kind]'))a.addEventListener('click',e=>{
  if(plain(e)&&a.hash==='#party')q('#party').dispatchEvent(new CustomEvent('partytype',{detail:a.dataset.partyKind}))
 });
 for(const a of all('[data-goto-feast]'))a.addEventListener('click',e=>{
   if(plain(e)&&!q('[data-occasion="0"][aria-pressed="true"]'))q('[data-occasion="0"]').click()
 });
 for(const a of all('[data-rental]'))a.addEventListener('click',e=>{
    if(plain(e))q('[data-occasion="2"]').click()
  });
  const bill=q('.playbill');
 const appear=new IntersectionObserver(items=>{
  if(!items.some(e=>e.isIntersecting))return;
  appear.disconnect();

  motion(q('.arch-photo img'),[{transform:'scale(1.06)'},{transform:'scale(1)'}],670);
  buttons.forEach((b,i)=>motion(b.querySelector('span'),[{opacity:.55,transform:'translateX(-10px)'},{opacity:1,transform:'translateX(0)'}],320,i*32));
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
   for(const p of paths)effects.push(p.animate([{strokeDashoffset:'.2',opacity:0},{opacity:1,offset:.29},{opacity:.95,offset:.77},{strokeDashoffset:'-1',opacity:0}],{duration:740,easing:'cubic-bezier(.27,.65,.32,.99)'}));
   effects.push(gem.animate([{scale:'1',filter:'brightness(1)'},{scale:'1.22',filter:'brightness(1.7)',offset:.3},{scale:'1',filter:'brightness(1)'}],{duration:360,delay:340,easing:'ease-out'}))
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

;
(() => {
  'use strict';
  const book = document.querySelector('#party');
  if (!book || book.dataset.ready) return;
  book.dataset.ready = 'true';
  const find = sel => book.querySelector(sel);
  const letter = find('.party-letter'), status = find('.party-status');
  const copy = find('[data-party-copy]'), note = find('[data-party-rate]');
  const initial = status.textContent;
  const kinds = [...book.querySelectorAll('[name="dg-party-kind"]')];
  const steps = [...book.querySelectorAll('.party-step')];
  const occasion = {
    birthday: 'отметить день рождения',
    graduation: 'провести выпускной',
    group: 'устроить групповой праздник'
  };

  const tariffs = {
    mini: { title:'Алохомора', weekday:24900, weekend:null, base:5, add:0, from:true, description:'До 5 детей с аниматором. Праздник заканчивается до 18:00. Только в будни, кроме праздничных дней.' },
    accio: { title:'Акцио', weekday:34900, weekend:49900, base:10, add:800, description:'2 часа, квест с актёром. До 10 детей, далее 800 ₽ за ребёнка.' },
    lumus: { title:'Люмус', weekday:49900, weekend:59900, base:10, add:1800, description:'3 часа, квест и мастер-класс. До 10 детей, далее 1 800 ₽ за ребёнка.' },
    max: { title:'Люмос Максимум', weekday:99900, weekend:129900, base:12, add:1800, from:true, description:'4 часа с тремя актёрами. До 12 детей, далее 1 800 ₽ за ребёнка.' }
  };

  function numberWithNoun(n, forms) {
    const last = n % 10, teens = n % 100 >= 11 && n % 100 <= 14;
    return n + ' ' + forms[teens ? 2 : last === 1 ? 0 : last >= 2 && last <= 4 ? 1 : 2];
  }
  const join = values => values.length > 1
    ? values.slice(0, -1).join(', ') + ' и ' + values[values.length - 1]
    : values.join('');
  function update() {
    const kind = find('[name="dg-party-kind"]:checked').value;
    const day = find('[name="dg-party-day"]:checked').value;
    const guests = [];
    steps.forEach((step,i) => {
      const field = step.querySelector('input');
      const count = field.value;
      step.firstElementChild.disabled = Number(count) === 0;
      step.lastElementChild.disabled = count === '999';
      if (Number(count)) guests.push(numberWithNoun(count, i
        ? ['взрослый', 'взрослых', 'взрослых']
        : ['ребёнок', 'ребёнка', 'детей']));
    });
    const birthday = kind === 'birthday', graduation = kind === 'graduation';
    const seasonal = find('.dg-graduation');
    find('.dg-plans').hidden = !birthday;
    seasonal.hidden = !graduation;
    find('.party-wishes').closest('fieldset').hidden = kind !== 'group';
    const kids = Number(find('#party-kids').value), adults = Number(find('#party-adults').value);
    const weekend = day === 'В выходные';
    const currency = n => n.toLocaleString('ru-RU') + '\u00a0₽';
    const amount = find('[data-party-amount]'), formula = find('[data-party-formula]');
    const quote = find('.party-estimate');
    let remark = '';
    for (const opt of book.querySelectorAll('[name="dg-pack"]')) {
      const t = tariffs[opt.value];
      const v = weekend ? t.weekend : t.weekday;
      opt.disabled = v === null;
      if (opt.disabled) opt.checked = false;
      opt.nextElementSibling.querySelector('small').textContent = opt.disabled ? 'Только будни' : (t.from ? 'от ' : '') + currency(v);
    }
    // Never switch a visitor to a more expensive package automatically.
    if (!weekend && !find('[name="dg-pack"]:checked')) find('[name="dg-pack"][value="mini"]').checked = true;
    const selected = find('[name="dg-pack"]:checked')?.value;
    const p = tariffs[selected];
    const unavailable = !p || (selected === 'mini' && kids > p.base);
    amount.classList.toggle('dg-question', birthday && unavailable);
    const set = (el, text) => {
      if(el.textContent === text)return;
      if(el===amount && el.textContent && !document.documentElement.classList.contains('still') && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        find('.party-stamp').animate?.([{transform:'scale(1)'},{transform:'scale(1.09) rotate(-8deg)'},{transform:'scale(1)'}],{duration:380,easing:'ease-out'});
      }
      el.textContent = text;
    };
    set(quote.querySelector('b'), birthday ? 'День рождения на Динамо' : kind === 'group' ? 'Праздник для группы' : 'Выпускной на Динамо');
    if (graduation) {
      // The seasonal offer specifies a team size, not a per-child fee.
      const limit = Number(seasonal.dataset.limit);
      const review = kids + adults > limit;
      const show = find('[name="dg-show"]:checked').value;
      set(amount, review ? 'По запросу' : 'от ' + currency(Number(seasonal.dataset.start)));
      set(formula, review
        ? 'Программа рассчитана на команду до ' + limit + ' человек. Уточните условия для вашей группы.'
        : 'За команду до ' + limit + ' человек. Три часа в Доме Гарри, одно шоу на выбор.');
      set(note, 'Менеджер подтвердит дату, число сопровождающих и стоимость выпускного.');
      remark = show ? 'Хотим ' + show + '.' : 'Шоу выберем позже.';
    } else if (kind === 'group') {
      set(amount, 'По запросу');
      set(formula, 'Администратор предложит программу и рассчитает стоимость для вашей группы.');
      set(note, 'Укажите число гостей и выберите, что вам интересно.');
    } else {
      set(note, 'Взрослые бесплатно. Сколько их может прийти – менеджер подскажет по числу детей.');
      if (unavailable) {
        set(amount, 'Выберите программу');
        set(formula, !p ? '«Алохомора» проходит только в будни. Выберите один из трёх праздников на выходные.' : '«Алохомора» рассчитана на 5 детей. Для вашей компании подойдёт «Акцио» или «Люмус».');
        remark = 'Помогите подобрать программу.';
      } else {
        const rate = weekend ? p.weekend : p.weekday;
        const count = Math.max(0, kids - p.base);
        const extra = count * p.add;
        const calc = extra ? ' ' + currency(rate) + ' + ' + count + ' × ' + currency(p.add) + '.' : '';
        set(amount, (p.from || extra ? 'от ' : '') + currency(rate + extra));
        set(formula, p.description + calc);
        remark = 'Интересует «' + p.title + '».';
      }
    }
    find('.party-note a').hidden = !birthday;
    const interests = kind === 'group' ? [...book.querySelectorAll('.party-wishes input:checked')].map(el => el.value) : [];
    const lines = [
      'Здравствуйте! Хотим ' + occasion[kind] + ' в Доме Гарри на Динамо ' + day.toLowerCase() + '.',
      guests.length ? 'В группе ' + join(guests) + '.' : '',
      remark,
      interests.length ? 'Хотели бы ' + join(interests) + '.' : '',
      guests.length ? 'Подойдёт ли такой состав?' : '',
      'Какие даты свободны и сколько стоит праздник?'
    ];
    const next = lines.filter(Boolean).join(' ');
    if (letter.textContent !== next) {
      letter.textContent = next;
      status.textContent = initial;
    }
  }


  book.addEventListener('input', event => {
    const input = event.target;
    if (input.matches('.party-step input')) {
      input.value = input.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    }
    update();
  });
  book.addEventListener('click', event => {
    const button = event.target.closest('[data-delta]');
    if (!button) return;
    const input = button.parentElement.querySelector('input');
    input.value = String(Number(input.value) + Number(button.dataset.delta));
    update();
  });
  book.addEventListener('partytype', event => {
    const choice = kinds.find(el => el.value === event.detail);
    if (!choice) return;
    choice.checked = true;
    update();
  });
  copy.addEventListener('click', async () => {
    const text = letter.textContent;
    try {
      await navigator.clipboard.writeText(text);
      if (text === letter.textContent) status.textContent = 'Письмо скопировано. Вставьте его в чат.';
    } catch {
      if (text !== letter.textContent) return;
      const selection = window.getSelection();
      if (selection) selection.selectAllChildren(letter);
      status.textContent = 'Скопируйте текст письма вручную и вставьте в чат.';
    }
  });
  update();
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
;(()=>{
 const diary=root.querySelector('.dg-journal');
 if(!diary||!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const io=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return;
   if(!diary.closest('.mg-still,.still')&&!document.documentElement.classList.contains('still'))diary.classList.add('dg-turned');
   io.disconnect()
 },{threshold:.28});
 io.observe(diary)
})();
  ;((container)=>{
(function (container) {
  const doc = container.ownerDocument || document;
  const dialog = doc.createElement('dialog');
  if (!dialog.showModal) return;
  dialog.className = 'r22-enlarged';
  dialog.innerHTML = '<header><strong></strong><button type="button" aria-label="Закрыть">×</button></header><img alt=""><a target="_blank" rel="noopener">Открыть в полном размере ↗</a>';
  (container.querySelector('.dg-page') || container).append(dialog);
  const large = dialog.querySelector('img');
  let caller, oldOverflow;
  container.addEventListener('click', function(e) {
    const link = e.target.closest('a[data-r22-photo]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
    e.preventDefault();
    caller = link;
    dialog.querySelector('strong').textContent = link.dataset.r22Photo;
    dialog.setAttribute('aria-label',link.dataset.r22Photo);
    large.alt = link.querySelector('img').alt;
    large.src = link.href;
    dialog.querySelector('a').href = link.href;
    oldOverflow = doc.documentElement.style.overflow;
    doc.documentElement.style.overflow = 'hidden';
    dialog.showModal();
  });
  dialog.addEventListener('click',function(e) {
    if (e.target.closest('button') || e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close',function(){
    doc.documentElement.style.overflow = oldOverflow;
    large.removeAttribute('src');
    if (caller?.isConnected) caller.focus({preventScroll:true});
  });
})(container);

  })(root);
  host.dataset.dgReady = "true";
})();
