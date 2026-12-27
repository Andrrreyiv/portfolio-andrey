// The comparison stays usable without the motion engine, even on a slow load.
const room = document.querySelector('.landing .finish-view');
const slider = room?.querySelector('input');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
let manual = false;
function compare(value) {
  slider.value = Math.round(value);
  room.style.setProperty('--split', slider.value + '%');
  slider.setAttribute('aria-valuetext', 'Камень ' + slider.value + ' %, дерево ' + (100 - slider.value) + ' %');
}
if (slider) {
  slider.hidden = false;
  compare(slider.value);
  for (const type of ['focus', 'pointerdown', 'input']) {
    slider.addEventListener(type, () => {
      manual = true;
      compare(slider.value);
    });
  }
}

function vector(parent, name, attributes) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
  parent.append(el);
  return el;
}

// Each strand ends on its own link. Only the selected bundle carries a pulse.
const panel = document.querySelector('.landing .brief-fibres');
const links = [...document.querySelectorAll('.landing .brief-links a')];
const contact = document.querySelector('.landing .contact');
const svg = {preserveAspectRatio:'none', 'aria-hidden':'true', fill:'none', stroke:'currentColor'};
const wires = panel && vector(panel, 'svg', {...svg,viewBox:'0 0 600 420'});
function strand(parent, d, opacity, width = 1) {
  return vector(parent,'path',{d,opacity,'stroke-width':width,'vector-effect':'non-scaling-stroke'});
}
function pulse(parent, path, width) {
  const spark = strand(parent, path, 1, width);
  spark.setAttribute('pathLength', '1000');
  spark.setAttribute('stroke-dasharray', '1 999');
  spark.setAttribute('stroke-linecap', 'round');
  return spark;
}
function light(spark, duration) {
  if (!motion.matches || !spark.animate) return;
  spark.getAnimations().forEach(a => a.cancel());
  spark.animate([{strokeDashoffset:'0',strokeDasharray:'1 999'},
    {strokeDashoffset:'-470',strokeDasharray:'65 935',offset:.48},
    {strokeDashoffset:'-1000',strokeDasharray:'1 999'}],
    {duration, easing:'cubic-bezier(.27,.48,.42,1)'});
}
if (wires && links.length) {
  const bundles = links.map((a, i) => {
    const end = (i + .5) * 420 / links.length;
    const group = vector(wires,'g',{opacity:'.42'});
    let path;
    for (let k = -3; k <= 3; k++) {
      const start = 135 + i * 31 + k * 5;
      const crest = 325 - i * 34 + k * 16;
      path = 'M0 ' + start + ' C165 ' + crest + ' 235 ' + (405 - crest) +
        ' 365 215 S500 ' + end + ' 595 ' + end;
      strand(group,path,k === 0 ? .98 : .54, k === 0 ? 1.3 : .8);
    }
    vector(group,'circle',{cx:595,cy:end,r:4,fill:'currentColor'});
    const spark = pulse(group,path,5);
    a.addEventListener('pointerenter', () => highlight(i));
    a.addEventListener('focus', () => highlight(i));
    a.addEventListener('pointerleave', () => highlight(links.indexOf(document.activeElement)));
    a.addEventListener('blur', () => highlight(-1));
    return {group, spark};
  });
  function highlight(index) {
    bundles.forEach(({group,spark},i) => {
      group.setAttribute('opacity', index < 0 ? .68 : i === index ? 1 : .21);
      group.style.color = i === index ? 'var(--accent)' : 'var(--sea, var(--accent-2))';
      if (i === index) light(spark, 650);
    });
  }
  highlight(-1);
}

const signals = [];
if (contact) {
  const shore = vector(contact, 'svg', {...svg, class:'contact-fibres', viewBox:'0 0 1300 120'});
  for (let i = 0; i < 29; i++) {
    const d = 'M0 ' + (84 - i * 2.8) + ' C375 ' + (138 + i * 1.4) +
      ' 440 ' + (8 + i * 4) + ' 700 76 S1060 ' + (16 - i * 1.9) + ' 1300 ' + (104 - i * 4.7);
    strand(shore,d,.64,.85);
    if (i % 5 === 0) signals.push(pulse(shore,d,5));
  }
  const send = () => signals.forEach((s,i) => light(s,850 + i * 125));
  for (const a of contact.querySelectorAll('.contact-acts a')) {
    a.addEventListener('pointerenter',send);
    a.addEventListener('focus',send);
  }
}

// Scrub the finish until the visitor takes control. Never reset a manual choice.
if (window.ScrollTrigger && window.gsap) {
  window.gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    if (room && !manual) {
      window.ScrollTrigger.create({
        trigger:room, start:'top 96%', end:'center 39%',
        onUpdate:({progress}) => {
          if (!manual) compare(51 + 32 * Math.sin(progress * Math.PI * 2));
        }
      });
    }
    if (wires) {
      window.gsap.from(wires.children, {
        opacity:0, y:12, stagger:.07, duration:.7, ease:'power2.out', clearProps:'opacity,transform',
        onStart:() => wires.querySelectorAll('[pathLength]').forEach((spark,i) => light(spark, 1050 + 135*i)),
        scrollTrigger:{trigger:panel,start:'top 83%',once:true}
      });
    }
    if (contact) {
      window.ScrollTrigger.create({trigger:contact,start:'top 84%',once:true,
        onEnter:() => signals.forEach((s,i) => light(s,1150 + i * 180))});
    }
    return () => {
      if (slider && !manual) compare(51);
      for (const s of [wires, contact?.querySelector('.contact-fibres')]) {
        s?.getAnimations?.({subtree:true}).forEach(a => a.cancel());
      }
    };
  });
}
