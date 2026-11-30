import * as THREE from 'three';
import { OrbitControls } from './lib/OrbitControls.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';

// ---------- данные: порядок компаний = порядок по спирали от центра ----------
const CORE = {
  id: 'core', name: 'NOVA', sub: 'бренд-холдинг', tag: 'мечта',
  text: 'один бренд и много компаний под ним. как virgin, только своё. каждая следующая компания вырастает из предыдущей: деньги, люди и репутация переходят дальше по цепочке.',
  role: 'растём на свои. никаких кредитов, поэтому медленнее, зато всё своё.',
  links: ['smile', 'academy', 'blago'],
};

const C = [
  { id: 'smile', name: 'NOVA SMILE', sub: 'стоматология', tag: 'база',
    text: 'с этого всё начинается. сначала ассистент, потом свой кабинет на 2-3 кресла. первые деньги, первые люди, первое имя.',
    role: 'фундамент. отсюда идут деньги и доверие на все следующие шаги.',
    links: ['lab', 'pharm', 'wear', 'blago'], shape: 'smile', tint: 0xf2efe9 },
  { id: 'lab', name: 'NOVA LAB', sub: 'анализы и зуботехническая лаборатория', tag: 'шаг 2',
    text: 'анализы крови и другие исследования, плюс своя дент-лаборатория. коронки и протезы делаем у себя, а не отдаём на сторону.',
    role: 'закрывает то, за что клиника платила чужим. работает и на своих, и на рынок.',
    links: ['smile', 'pharm', 'blago'], shape: 'lab', tint: 0xdfe8ee },
  { id: 'wear', name: 'NOVA WEAR MED', sub: 'медицинская одежда', tag: 'шаг 3',
    text: 'медицинская форма, которую хочется носить. сначала для своих клиник, потом для всех врачей вокруг.',
    role: 'первый продукт, который продаётся за пределы холдинга. бренд выходит на люди.',
    links: ['smile', 'lab', 'blago'], shape: 'wear', tint: 0xe9e4ee },
  { id: 'coffee', name: 'NOVA COFFEE', sub: 'кофейни', tag: 'шаг 4',
    text: 'кофейни с тем же характером, что и всё остальное: спокойно, чисто, узнаваемо.',
    role: 'ежедневный контакт с людьми. nova становится частью обычного дня.',
    links: ['gym', 'rent', 'academy'], shape: 'coffee', tint: 0xefe3d6 },
  { id: 'gym', name: 'NOVA GYM', sub: 'залы', tag: 'шаг 5',
    text: 'залы, куда хочется ходить. то, что сам любишь, превращённое в бизнес.',
    role: 'сообщество вокруг бренда. рядом кофейня, форма, здоровье.',
    links: ['coffee', 'wear', 'stroy'], shape: 'gym', tint: 0xe2e6ea },
  { id: 'stroy', name: 'NOVA STROY', sub: 'стройка и базы', tag: 'шаг 6',
    text: 'строим сами: клиники, кофейни, залы, базы. сначала для своих, потом на заказ.',
    role: 'перестаём зависеть от подрядчиков. каждая новая точка обходится дешевле.',
    links: ['rent', 'smile', 'gym', 'blago'], shape: 'stroy', tint: 0xeadfcf },
  { id: 'rent', name: 'NOVA RENT', sub: 'аренда', tag: 'шаг 7',
    text: 'то, что построили, сдаём. помещения и объекты работают даже когда спишь.',
    role: 'спокойный доход, который держит холдинг в плохие месяцы.',
    links: ['stroy', 'coffee', 'travel'], shape: 'rent', tint: 0xdde3e8 },
  { id: 'travel', name: 'NOVA TRAVEL', sub: 'турагентство', tag: 'шаг 8',
    text: 'поездки, собранные под человека. без лишнего, но с вниманием к мелочам.',
    role: 'мост к хаджу и к своей авиалинии.',
    links: ['hajj', 'airlines', 'rent'], shape: 'travel', tint: 0xdbe6ee },
  { id: 'hajj', name: 'NOVA HAJJ', sub: 'хадж и умра', tag: 'шаг 9',
    text: 'хадж и умра, организованные так, чтобы человек думал только о главном.',
    role: 'дело не только про деньги. связан с турагентством, авиалинией и фондом.',
    links: ['travel', 'airlines', 'blago'], shape: 'hajj', tint: 0xcfc8bd },
  { id: 'h24', name: 'NOVA 24/7', sub: 'круглосуточный формат', tag: 'шаг 10',
    text: 'то, что работает всегда. открыто ночью, открыто в праздники, рядом с домом.',
    role: 'бренд, который рядом в любой момент.',
    links: ['coffee', 'rent', 'pharm'], shape: 'h24', tint: 0xe4e9ed },
  { id: 'pharm', name: 'NOVA PHARM', sub: 'аптека при стоматологии', tag: 'шаг 11',
    text: 'аптека прямо при клинике. вышел от врача, рецепт закрыл тут же.',
    role: 'замыкает круг лечения внутри nova.',
    links: ['smile', 'lab', 'h24'], shape: 'pharm', tint: 0xe7eef0 },
  { id: 'academy', name: 'NOVA ACADEMY', sub: 'тренинги для молодых бизнесменов', tag: 'шаг 12',
    text: 'учим молодых делать бизнес по-настоящему. лучших ставим на должности в компаниях nova.',
    role: 'кузница людей. отсюда приходят те, кто поведёт следующие компании.',
    links: ['smile', 'coffee', 'gym', 'stroy', 'airlines'], shape: 'academy', tint: 0xece8df },
  { id: 'airlines', name: 'NOVA AIRLINES', sub: 'авиалиния', tag: 'шаг 13',
    text: 'своя авиалиния. самый смелый пункт плана, и именно поэтому он тут.',
    role: 'турагентство и хадж летают на своих крыльях.',
    links: ['travel', 'hajj', 'academy'], shape: 'airlines', tint: 0xe1e8ef },
  { id: 'blago', name: 'NOVA BLAGO', sub: 'фонд помощи', tag: 'цель', goal: true,
    text: 'хочу фонд, который помогает тем, кому тяжело: лечение, жильё, закрытие долгов малоимущих. лечить в своих клиниках, одевать в своё, отправлять в умру.',
    role: 'ради этого всё и строится. все компании холдинга работают и на него.',
    links: ['smile', 'lab', 'wear', 'stroy', 'hajj'], shape: 'blago', tint: 0xf4f1ea },
];
const BY = Object.fromEntries([CORE, ...C].map(c => [c.id, c]));

// ---------- рендер ----------
const canvas = document.getElementById('gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.getElementById('err').style.display = 'flex';
  throw e;
}
const DPR = Math.min(window.devicePixelRatio || 1, 2);
renderer.setPixelRatio(DPR);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050506);
scene.fog = new THREE.FogExp2(0x050506, 0.018);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 400);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.enablePan = false;
controls.minDistance = 3;
controls.maxDistance = 90;
controls.rotateSpeed = 0.6;
controls.zoomSpeed = 0.8;
controls.maxPolarAngle = Math.PI * 0.86;

// свет: монохром, цвет только мягко в свете
scene.add(new THREE.HemisphereLight(0xcfd8e2, 0x0a0a0c, 0.35));
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(8, 14, 10); scene.add(key);
const warm = new THREE.PointLight(0xffb27a, 30, 60, 1.6); warm.position.set(-14, 5, -6); scene.add(warm);
const cool = new THREE.PointLight(0x8fb6ff, 34, 60, 1.6); cool.position.set(14, -3, 12); scene.add(cool);
const rim = new THREE.DirectionalLight(0xe8f0ff, 1.6); rim.position.set(-6, 3, -14); scene.add(rim);

// ---------- материалы ----------
const chrome = (tint = 0xeef1f4, rough = 0.12) => new THREE.MeshStandardMaterial({ color: tint, metalness: 1, roughness: rough, envMapIntensity: 1.25 });
const darkChrome = () => new THREE.MeshStandardMaterial({ color: 0x24262a, metalness: 1, roughness: 0.22, envMapIntensity: 1.1 });
const wireMat = (o = 0.5) => new THREE.LineBasicMaterial({ color: 0xe9edf1, transparent: true, opacity: o, depthWrite: false });

// ---------- форма для каждой компании ----------
function rounded(w, h, d, r = 0.12) {
  // скруглённый куб через выдавливание
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - r * 2, bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.9, bevelSegments: 4, curveSegments: 6 });
  g.center();
  return g;
}

function edgeLines(geo, o = 0.35, angle = 30) {
  return new THREE.LineSegments(new THREE.EdgesGeometry(geo, angle), wireMat(o));
}

function makeShape(c) {
  const g = new THREE.Group();
  const m = chrome(c.tint);
  switch (c.shape) {
    case 'smile': { // зуб: силуэт вращения с двумя корнями-намёком
      const pts = [];
      const prof = [[0, -1.05], [0.28, -1.0], [0.42, -0.6], [0.5, -0.15], [0.72, 0.15], [0.82, 0.5], [0.74, 0.86], [0.45, 1.02], [0, 0.94]];
      prof.forEach(p => pts.push(new THREE.Vector2(p[0], p[1])));
      const geo = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(40), 64);
      g.add(new THREE.Mesh(geo, chrome(c.tint, 0.08)));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.012, 8, 160), chrome(0xffffff, 0.05));
      ring.rotation.x = Math.PI / 2.3; g.add(ring);
      g.scale.setScalar(1.15);
      break;
    }
    case 'lab': {
      const geo = new THREE.OctahedronGeometry(0.95, 0);
      g.add(new THREE.Mesh(geo, m));
      g.add(edgeLines(geo, 0.55));
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 16), chrome(0xffffff, 0.02));
      inner.position.y = 1.35; g.add(inner);
      break;
    }
    case 'wear': {
      g.add(new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.24, 32, 96), m));
      const t2 = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.24, 32, 96), chrome(c.tint, 0.2));
      t2.rotation.y = Math.PI / 2; t2.scale.setScalar(0.62); g.add(t2);
      break;
    }
    case 'coffee': {
      const pts = [[0, -0.7], [0.55, -0.7], [0.62, -0.6], [0.72, 0.55], [0.76, 0.62], [0.66, 0.62], [0.6, -0.5], [0, -0.5]].map(p => new THREE.Vector2(p[0], p[1]));
      g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 64), m));
      const h = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 16, 48, Math.PI * 1.2), m);
      h.position.set(0.72, 0, 0); h.rotation.z = -Math.PI * 0.6; g.add(h);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.62, 48), darkChrome());
      disc.rotation.x = -Math.PI / 2; disc.position.y = 0.4; g.add(disc);
      break;
    }
    case 'gym': {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 24), m);
      bar.rotation.z = Math.PI / 2; g.add(bar);
      for (const s of [-1, 1]) {
        for (const k of [0, 1]) {
          const p = new THREE.Mesh(new THREE.CylinderGeometry(0.5 - k * 0.12, 0.5 - k * 0.12, 0.14, 48), k ? m : darkChrome());
          p.rotation.z = Math.PI / 2; p.position.x = s * (0.72 + k * 0.17); g.add(p);
        }
      }
      break;
    }
    case 'stroy': {
      const geo = new THREE.ConeGeometry(0.95, 1.4, 4, 1);
      geo.rotateY(Math.PI / 4);
      g.add(new THREE.Mesh(geo, m));
      g.add(edgeLines(geo, 0.5));
      const base = new THREE.Mesh(rounded(1.6, 0.14, 1.6, 0.05), darkChrome());
      base.position.y = -0.82; g.add(base);
      break;
    }
    case 'rent': {
      const hs = [1.7, 1.15, 1.4];
      hs.forEach((h, i) => {
        const geo = rounded(0.42, h, 0.42, 0.05);
        const b = new THREE.Mesh(geo, i === 1 ? darkChrome() : m);
        b.position.set((i - 1) * 0.5, h / 2 - 0.8, (i % 2) * 0.12);
        g.add(b);
      });
      break;
    }
    case 'travel': {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.62, 64, 32), m));
      for (let i = 0; i < 3; i++) {
        const r = new THREE.Mesh(new THREE.TorusGeometry(1.0 + i * 0.16, 0.012, 8, 160), chrome(0xffffff, 0.05));
        r.rotation.set(Math.PI / 2 + i * 0.35, i * 0.6, 0); g.add(r);
      }
      break;
    }
    case 'hajj': {
      const geo = rounded(1.25, 1.35, 1.25, 0.04);
      g.add(new THREE.Mesh(geo, darkChrome()));
      const band = new THREE.Mesh(rounded(1.29, 0.12, 1.29, 0.02), chrome(0xe8cf9c, 0.12));
      band.position.y = 0.36; g.add(band);
      break;
    }
    case 'h24': {
      g.add(new THREE.Mesh(new THREE.TorusKnotGeometry(0.62, 0.16, 180, 24, 2, 3), m));
      break;
    }
    case 'pharm': {
      const geo = new THREE.CapsuleGeometry(0.34, 0.9, 12, 32);
      const top = new THREE.Mesh(geo, m);
      top.rotation.z = Math.PI / 3.2; g.add(top);
      const c2 = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.02, 8, 64), darkChrome());
      c2.rotation.y = Math.PI / 2; c2.rotation.x = Math.PI / 3.2; top.add(c2); c2.rotation.set(Math.PI / 2, 0, 0);
      break;
    }
    case 'academy': {
      const geo = new THREE.DodecahedronGeometry(0.85, 0);
      g.add(new THREE.Mesh(geo, m));
      g.add(edgeLines(geo, 0.5));
      const cap = new THREE.Mesh(rounded(1.5, 0.06, 1.5, 0.02), darkChrome());
      cap.position.y = 1.02; cap.rotation.y = Math.PI / 4; g.add(cap);
      break;
    }
    case 'airlines': {
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.7, 12, 32), m);
      body.rotation.z = Math.PI / 2; g.add(body);
      const wingGeo = rounded(0.42, 0.04, 2.1, 0.02);
      const w = new THREE.Mesh(wingGeo, m); w.position.x = 0.1; g.add(w);
      const tail = new THREE.Mesh(rounded(0.28, 0.5, 0.04, 0.015), m); tail.position.set(-0.9, 0.28, 0); g.add(tail);
      const tw = new THREE.Mesh(rounded(0.22, 0.03, 0.7, 0.01), m); tw.position.set(-0.92, 0.05, 0); g.add(tw);
      g.rotation.z = 0.18;
      break;
    }
    case 'blago': {
      // цель: ещё не построено, поэтому каркас и тёплое ядро внутри
      const geo = new THREE.IcosahedronGeometry(1.05, 1);
      g.add(edgeLines(geo, 0.6, 1));
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.36, 48, 24), chrome(0xf3dcc0, 0.05));
      g.add(core);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.01, 8, 200), chrome(0xffffff, 0.05));
      halo.rotation.x = Math.PI / 2; g.add(halo);
      g.userData.goal = true;
      break;
    }
  }
  return g;
}

// ---------- ядро ----------
const world = new THREE.Group(); scene.add(world);

const coreG = new THREE.Group();
{
  const s = new THREE.Mesh(new THREE.SphereGeometry(1.3, 96, 48), chrome(0xf4f6f8, 0.03));
  coreG.add(s);
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(1.9 + i * 0.32, 0.008 + (i === 0 ? 0.01 : 0), 8, 256), chrome(0xffffff, 0.04));
    r.rotation.set(Math.PI / 2 + (i - 1.5) * 0.22, i * 0.8, 0);
    r.userData.spin = (i % 2 ? -1 : 1) * (0.05 + i * 0.02);
    coreG.add(r);
  }
}
world.add(coreG);

// ---------- спираль: путь от мечты наружу ----------
const nodes = [];
const P = [new THREE.Vector3(0, 0, 0)];
C.forEach((c, i) => {
  const a = 0.9 + i * 0.78;
  const r = 5.2 + i * 1.45;
  const y = Math.sin(i * 1.1) * 1.1 + (i - 6) * 0.08;
  const pos = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
  const obj = makeShape(c);
  const holder = new THREE.Group();
  holder.position.copy(pos);
  holder.add(obj);
  // тонкое кольцо-орбита под объектом
  const orb = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.006, 6, 160), chrome(0xffffff, 0.04));
  orb.rotation.x = Math.PI / 2; orb.position.y = -1.15; holder.add(orb);
  // невидимая зона тапа: на телефоне по мелким объектам не попасть
  const hit = new THREE.Mesh(new THREE.SphereGeometry(1.7, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
  hit.userData.id = c.id; holder.add(hit);
  world.add(holder);
  nodes.push({ c, i, holder, obj, hit, pos, phase: Math.random() * 6.28 });
  P.push(pos.clone());
});
const NODE = Object.fromEntries(nodes.map(n => [n.c.id, n]));
const coreHit = new THREE.Mesh(new THREE.SphereGeometry(2.2, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
coreHit.userData.id = 'core'; world.add(coreHit);
const posOf = id => id === 'core' ? new THREE.Vector3() : NODE[id].pos;

// путь
const pathCurve = new THREE.CatmullRomCurve3(P, false, 'centripetal');
const pathPts = pathCurve.getPoints(600);
const pathGeo = new THREE.BufferGeometry().setFromPoints(pathPts);
const pathLine = new THREE.Line(pathGeo, wireMat(0.22));
world.add(pathLine);
// бегущий блик по пути
const runner = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
world.add(runner);

// связи: дуги между компаниями
const links = [];
const seen = new Set();
[CORE, ...C].forEach(c => c.links.forEach(t => {
  const k = [c.id, t].sort().join('|');
  if (seen.has(k) || !BY[t]) return; seen.add(k);
  const a = posOf(c.id), b = posOf(t);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  mid.y += 2 + a.distanceTo(b) * 0.18;
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(80)), wireMat(0.05));
  world.add(line);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
  world.add(dot);
  links.push({ a: c.id, b: t, curve, line, dot, t: Math.random() });
}));

// звёздная пыль
{
  const n = 1800, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const r = 40 + Math.random() * 140, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    arr[i * 3] = r * Math.sin(ph) * Math.cos(th); arr[i * 3 + 1] = r * Math.cos(ph) * 0.6; arr[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xc9d2dc, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.55, depthWrite: false })));
}
// пыль близко, медленно плывёт
const dust = (() => {
  const n = 500, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = (Math.random() - .5) * 60; arr[i * 3 + 1] = (Math.random() - .5) * 18; arr[i * 3 + 2] = (Math.random() - .5) * 60; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.35, depthWrite: false }));
  scene.add(p); return p;
})();
// плоскость орбит снизу
for (let i = 1; i <= 6; i++) {
  const r = i * 4.2;
  const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(new THREE.EllipseCurve(0, 0, r, r).getPoints(200).map(p => new THREE.Vector3(p.x, -3.2, p.y))), wireMat(0.05 - i * 0.004));
  world.add(ring);
}

// ---------- подписи ----------
const labelsEl = document.getElementById('labels');
const labels = nodes.map(n => {
  const d = document.createElement('div');
  d.className = 'lb';
  d.innerHTML = `${String(n.i + 1).padStart(2, '0')}<b>${n.c.name.replace('NOVA ', '')}</b>`;
  labelsEl.appendChild(d);
  return { n, d };
});

// ---------- камера: перелёты ----------
const fly = { on: false, t: 0, dur: 1.4, p0: new THREE.Vector3(), p1: new THREE.Vector3(), t0: new THREE.Vector3(), t1: new THREE.Vector3() };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function flyTo(pos, target, dur = 1.5) {
  fly.p0.copy(camera.position); fly.t0.copy(controls.target);
  fly.p1.copy(pos); fly.t1.copy(target);
  fly.t = 0; fly.dur = dur; fly.on = true;
}
function overviewPose() {
  const portrait = camera.aspect < 1;
  const d = portrait ? 1.0 / Math.max(camera.aspect, 0.42) : 1;
  const k = Math.min(d, 1.6);
  return { pos: new THREE.Vector3(5, 26 * k, 27 * k), target: new THREE.Vector3(0, portrait ? -4 : -1, 0) };
}
function focusPose(id) {
  const p = id === 'core' ? new THREE.Vector3() : NODE[id].holder.getWorldPosition(new THREE.Vector3());
  let out = id === 'core' ? new THREE.Vector3(0.3, 0, 1).normalize() : p.clone().setY(0).normalize();
  if (id !== 'core') out.add(new THREE.Vector3(-out.z, 0, out.x).multiplyScalar(0.7)).normalize(); // сбоку, чтобы ядро не лезло в кадр
  const portrait = camera.aspect < 1;
  const dist = (id === 'core' ? 9 : 6.5) * (portrait ? 1.5 : 1);
  // объект в верхней половине экрана, карточка внизу
  const target = p.clone().add(new THREE.Vector3(0, portrait ? -dist * 0.21 : -0.6, 0));
  const pos = p.clone().add(out.multiplyScalar(dist)).add(new THREE.Vector3(0, dist * 0.3, 0));
  return { pos, target };
}

// ---------- карточка ----------
const $ = id => document.getElementById(id);
const card = $('card');
const ORDER = ['core', ...C.map(c => c.id)];
let current = null;

function select(id, opts = {}) {
  current = id;
  const c = BY[id];
  $('cIdx').textContent = id === 'core' ? '00 / начало' : `${String(ORDER.indexOf(id)).padStart(2, '0')} / ${String(C.length).padStart(2, '0')}`;
  const tag = $('cTag'); tag.textContent = c.tag; tag.classList.toggle('goal', !!c.goal || id === 'core');
  $('cName').textContent = c.name;
  $('cSub').textContent = c.sub;
  $('cText').textContent = c.text;
  $('cRole').innerHTML = `<span>роль:</span> ${c.role}`;
  const L = $('cLinks'); L.innerHTML = '';
  c.links.forEach(t => {
    const b = document.createElement('button');
    b.textContent = t === 'core' ? 'NOVA' : BY[t].name.replace('NOVA ', '');
    b.onclick = e => { e.stopPropagation(); stopTour(); select(t); };
    L.appendChild(b);
  });
  card.classList.add('show');
  const f = focusPose(id);
  flyTo(f.pos, f.target, opts.dur || 1.5);
}
function closeCard() {
  current = null;
  card.classList.remove('show');
  const o = overviewPose(); flyTo(o.pos, o.target, 1.6);
}
function step(d) {
  const i = ORDER.indexOf(current ?? 'core');
  select(ORDER[(i + d + ORDER.length) % ORDER.length]);
}
$('bNext').onclick = () => { stopTour(); step(1); };
$('bPrev').onclick = () => { stopTour(); step(-1); };
$('bClose').onclick = () => { stopTour(); closeCard(); };
$('btnAll').onclick = () => { stopTour(); closeCard(); };

// ---------- режим «путь»: сам ведёт по истории ----------
const say = $('say'), sayP = say.querySelector('p'), prog = $('prog'), outro = $('outro');
let tour = null;
const STEP_MS = 6500;
function startTour() {
  stopTour();
  $('btnTour').textContent = 'стоп';
  card.classList.remove('show'); current = null;
  sayP.textContent = 'всё началось с мальчика, у которого была мечта.';
  say.classList.add('show');
  const f = focusPose('core');
  flyTo(f.pos.clone().multiplyScalar(1.6), f.target.clone().setY(0), 2.2);
  tour = { i: -1, timer: null, t0: performance.now() };
  tour.timer = setTimeout(nextTour, 4200);
}
function nextTour() {
  if (!tour) return;
  say.classList.remove('show');
  tour.i++;
  if (tour.i >= ORDER.length) {
    // финал: отлетаем, показываем всё
    card.classList.remove('show'); current = null;
    const o = overviewPose(); flyTo(o.pos.clone().multiplyScalar(1.15), o.target, 3.2);
    outro.classList.remove('hide');
    tour.timer = setTimeout(() => { outro.classList.add('hide'); stopTour(); }, 6500);
    return;
  }
  select(ORDER[tour.i], { dur: 1.9 });
  tour.t0 = performance.now();
  tour.timer = setTimeout(nextTour, STEP_MS);
}
function stopTour() {
  if (!tour) return;
  clearTimeout(tour.timer); tour = null;
  say.classList.remove('show'); outro.classList.add('hide');
  prog.style.width = '0';
  $('btnTour').textContent = 'путь';
}
$('btnTour').onclick = () => tour ? stopTour() : startTour();

// ---------- тапы ----------
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const hits = [coreHit, ...nodes.map(n => n.hit)];
let down = null;
canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; if (fly.on) fly.on = false; });
canvas.addEventListener('pointerup', e => {
  if (!down) return;
  const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
  const quick = performance.now() - down.t < 450;
  down = null;
  if (moved > 10 || !quick) return;
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const h = ray.intersectObjects(hits, false)[0];
  stopTour();
  if (h) select(h.object.userData.id);
  else if (current) closeCard();
});
controls.addEventListener('start', () => { fly.on = false; });

// ---------- размер ----------
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < h ? 58 : 46;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

// стартовая позиция: далеко сверху, потом влёт
{
  const o = overviewPose();
  camera.position.copy(o.pos).multiplyScalar(2.4);
  controls.target.copy(o.target);
}

// ---------- кадр ----------
const tmp = new THREE.Vector3();
const clock = new THREE.Clock();
let running = true;
document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { clock.getDelta(); loop(); } });

function loop() {
  if (!running) return;
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  if (fly.on) {
    fly.t += dt / fly.dur;
    const k = ease(Math.min(fly.t, 1));
    camera.position.lerpVectors(fly.p0, fly.p1, k);
    controls.target.lerpVectors(fly.t0, fly.t1, k);
    if (fly.t >= 1) fly.on = false;
  } else if (!current && !tour) {
    // в обзоре мир медленно вращается
    world.rotation.y += dt * 0.025;
  }

  // ядро
  coreG.children.forEach(r => { if (r.userData.spin) r.rotation.z += r.userData.spin * dt; });
  coreG.rotation.y += dt * 0.1;

  // объекты
  nodes.forEach(n => {
    n.obj.rotation.y += dt * (n.c.id === current ? 0.5 : 0.22);
    n.obj.position.y = Math.sin(t * 0.8 + n.phase) * 0.12;
    const s = n.c.id === current ? 1.12 : 1;
    n.holder.scale.lerp(tmp.set(s, s, s), 0.08);
  });

  // блик по пути
  runner.position.copy(pathCurve.getPointAt((t * 0.035) % 1));

  // связи: подсвечиваем только у выбранного, остальные почти невидимы
  links.forEach(l => {
    const act = current && (l.a === current || l.b === current);
    const target = act ? 0.55 : (current ? 0.025 : 0.06);
    l.line.material.opacity += (target - l.line.material.opacity) * 0.08;
    l.dot.material.opacity += ((act ? 1 : 0) - l.dot.material.opacity) * 0.1;
    if (act) {
      l.t = (l.t + dt * 0.35) % 1;
      const fwd = l.a === current;
      l.dot.position.copy(l.curve.getPoint(fwd ? l.t : 1 - l.t));
    }
  });
  pathLine.material.opacity += ((current ? 0.08 : 0.22) - pathLine.material.opacity) * 0.06;

  dust.rotation.y += dt * 0.006;

  controls.update();

  // прогресс в режиме пути
  if (tour && tour.i >= 0 && tour.i < ORDER.length) prog.style.width = Math.min(100, (performance.now() - tour.t0) / STEP_MS * 100) + '%';

  // подписи
  const W = innerWidth, H = innerHeight;
  labels.forEach(({ n, d }) => {
    n.holder.getWorldPosition(tmp); tmp.y += 1.75;
    const dist = tmp.distanceTo(camera.position);
    tmp.project(camera);
    const vis = tmp.z < 1 && Math.abs(tmp.x) < 1.15 && Math.abs(tmp.y) < 1.15;
    d.style.visibility = vis ? 'visible' : 'hidden';
    if (!vis) return;
    const x = (tmp.x * .5 + .5) * W, y = (-tmp.y * .5 + .5) * H;
    d.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;
    d.classList.toggle('on', n.c.id === current);
    d.classList.toggle('dim', !!current && n.c.id !== current || dist > 70);
  });

  renderer.render(scene, camera);
}

// ---------- старт ----------
renderer.compile(scene, camera);
requestAnimationFrame(() => {
  $('loading').classList.add('hide');
  loop();
});
$('btnEnter').onclick = () => {
  $('intro').classList.add('hide');
  const o = overviewPose(); flyTo(o.pos, o.target, 3.2);
  setTimeout(startTour, 3300);
};
