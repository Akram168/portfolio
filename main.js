import * as THREE from "three";

const SITE = window.SITE;
const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isTouch = matchMedia("(hover: none), (pointer: coarse)").matches || innerWidth <= 820;
if (isTouch) document.documentElement.classList.add("touch");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0 };

document.body.classList.add("is-loading");

/* ═════════════════ CONTENT ═════════════════ */
const AR = document.documentElement.lang === "ar";
const t = (v) => (v && typeof v === "object" ? v[AR ? "ar" : "en"] : v);
if (AR) $$("[data-ar]").forEach((el) => (el.textContent = el.dataset.ar));
$("#langBtn").addEventListener("click", () => { location.search = "?lang=" + (AR ? "en" : "ar"); });
if (AR) document.title = "أكرم عمارة — مدير تقنية المعلومات والأمن السيبراني";

// Arabic letters join, so Arabic is animated word by word instead of letter by letter
function splitChars(el, text = el.textContent) {
  el.innerHTML = text
    .split(" ")
    .map((w) => `<span class="word">${(AR ? [w] : [...w]).map((c) => `<span class="char">${esc(c)}</span>`).join("")}</span>`)
    .join(" ");
  return $$(".char", el);
}

$("#heroFirst").textContent = t(SITE.first);
$("#heroLast").textContent = t(SITE.last);
$("#heroArabic").textContent = t(SITE.alt);
$("#heroTag").textContent = t(SITE.tagline);
$("#heroRole").textContent = t(SITE.role);
$("#heroLoc").textContent = t(SITE.location);
$("#navStatus").textContent = t(SITE.status);
$("#eduDegree").textContent = t(SITE.education.degree);
$("#eduSchool").textContent = `${t(SITE.education.school)} · ${t(SITE.education.when)}`;
$("#year").textContent = new Date().getFullYear();
$("#mailBtn").href = `mailto:${SITE.email}`;
$("#reachMail").href = `mailto:${SITE.email}`;
$("#reachMail b").textContent = SITE.email;
$("#reachTel").href = `tel:${SITE.phone}`;
$("#reachTel b").textContent = SITE.phone;
$("#reachTel span").textContent = SITE.phoneLocal;
$("#socials").innerHTML = SITE.socials.filter((s) => s.url && s.url !== "#").map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" data-cursor="hover">${esc(s.label)}</a>`).join("");
$("#manifesto").innerHTML = t(SITE.manifesto).split(" ").map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
const total = SITE.groups.reduce((n, g) => n + g.projects.filter((p) => p.year).length, 0);
[...$("#manifesto").parentElement.querySelectorAll(".counter")].pop().dataset.to = total;

$("#mTotal").textContent = total;
const words = AR ? ["أنظمة المستشفيات", "لوحات المتابعة", "الأمن السيبراني", "التطبيقات", "ثلاثي الأبعاد", "الأتمتة"] : ["Hospital Systems", "Dashboards", "Cybersecurity", "Apps", "3D Web", "AI Automation"];
$("#marquee").innerHTML = [...words, ...words, ...words, ...words].map((w) => `<span>${esc(w)}</span>`).join("");

const glyphs = { movehis: "HIS", clinic: "+", inventory: "IT", tracker: "✓", planner: "365", verify: "✔", ivr: "☎", idcard: "ID", jobs: "CV", freelance: "</>", jacket: "24", security: "⛨", archive: "▶", sparkle: "✦" };
function art(p) {
  if (p.image) return `<img class="shot" src="${esc(p.image)}" alt="${esc(t(p.title))}" loading="lazy" />`;
  const [a, b] = p.hue;
  return `<div class="art" style="background:linear-gradient(135deg, ${a}40, #0c0c10 55%, ${b}55)">
    <div class="gridlines"></div>
    <div class="blob" style="width:55%;height:75%;left:-10%;top:-15%;background:${a}"></div>
    <div class="blob" style="width:50%;height:70%;right:-8%;bottom:-18%;background:${b}"></div>
    <div class="ring" style="width:72%;aspect-ratio:1;left:14%;top:-12%"></div>
    <div class="ring" style="width:38%;aspect-ratio:1;left:54%;top:44%"></div>
    <div class="glyph">${esc(glyphs[p.art] || "•")}</div>
  </div>`;
}
let num = 0;
function card(p) {
  const tag = p.link ? "a" : "div";
  const href = p.link ? ` href="${esc(p.link)}" target="_blank" rel="noopener"` : "";
  const open = p.link ? ` data-cursor="view" data-cursor-label="${AR ? "افتح" : "Open"}"` : "";
  return `<${tag} class="card"${href}${open}>
    <div class="card__media">
      <span class="card__num">${String(++num).padStart(2, "0")}</span>
      <div class="card__art">${art(p)}</div>
    </div>
    <div class="card__body">
      <div class="card__kind">${esc(t(p.kind))}</div>
      <h4 class="card__title">${esc(t(p.title))}${p.link ? ' <b class="card__go">↗</b>' : ""}</h4>
      <p class="card__text">${esc(t(p.text))}</p>
      <div class="card__stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
      ${p.demo ? `<div class="card__demo">${esc(t(SITE.demoNote))}</div>` : ""}
    </div>
  </${tag}>`;
}
$("#filters").innerHTML = SITE.groups.map((g) => `<a href="#g-${g.id}" data-cursor="hover">${esc(t(g.title))} <i>${g.projects.length}</i></a>`).join("");
$("#groups").innerHTML = SITE.groups.map((g) => `<div class="group" id="g-${g.id}">
  <div class="group__head"><h3>${esc(t(g.title))}</h3>${g.intro ? `<p>${esc(t(g.intro))}</p>` : ""}</div>
  <div class="grid">${g.projects.map(card).join("")}</div>
</div>`).join("");

$("#skills_list").innerHTML = SITE.capabilities
  .map((c, i) => `<li class="skill" data-cursor="hover"><span class="skill__i">(${String(i + 1).padStart(2, "0")})</span><span class="skill__name">${esc(t(c.name))}</span><span class="skill__note">${esc(t(c.note))}</span></li>`)
  .join("");

$("#expList").innerHTML = SITE.experience.map((x) => `<li class="exp__row" data-cursor="hover"><span class="exp__when">${esc(t(x.when))}</span><span class="exp__role">${esc(t(x.role))}</span><span class="exp__org">${esc(t(x.org))}</span></li>`).join("");
$("#certs").innerHTML = SITE.certs.map((c) => `<span class="cert">${esc(c)}</span>`).join("");
$("#awards").innerHTML = SITE.awards.map((a) => `<li>★ ${esc(t(a))}</li>`).join("");

// photo fallback
const img = $("#portraitImg");
const killImg = () => (img.style.display = "none");
img.addEventListener("error", killImg);
if (img.complete && img.naturalWidth === 0) killImg();

/* ═════════════════ SMOOTH SCROLL ═════════════════ */
const lenis = new window.Lenis({ lerp: reduce ? 1 : 0.085, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

$$('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id === "#top" ? 0 : $(id);
    if (target === null) return;
    e.preventDefault();
    lenis.scrollTo(target, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) });
  })
);

/* ═════════════════ WEBGL ═════════════════ */
const canvas = $("#gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x07070a, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0, 7);

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const blobMat = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    uDistort: { value: 0.3 },
    uFreq: { value: 1.2 },
    uHue: { value: 0 },
    uDim: { value: 1 },
    uMouse: { value: new THREE.Vector3(0, 0, 1) },
    uPush: { value: 0 },
  },
  vertexShader: /* glsl */ `
    uniform float uTime, uDistort, uFreq, uPush; uniform vec3 uMouse;
    varying vec3 vNormal; varying vec3 vView; varying float vDisp;
    ${NOISE}
    float disp(vec3 p){
      float n = snoise(p*uFreq + vec3(uTime*0.22, uTime*0.15, 0.0));
      n += 0.35*snoise(p*uFreq*2.4 - vec3(0.0, uTime*0.2, uTime*0.1));
      float bulge = pow(max(dot(normalize(p), uMouse), 0.0), 6.0) * uPush;
      return n*uDistort + bulge;
    }
    vec3 ortho(vec3 v){ return normalize(abs(v.x)>abs(v.z) ? vec3(-v.y,v.x,0.0) : vec3(0.0,-v.z,v.y)); }
    void main(){
      vec3 p = position; vec3 n = normalize(normal);
      vec3 t = ortho(n); vec3 b = normalize(cross(n,t));
      float e = 0.008;
      float d = disp(p);
      vec3 P  = p + n*d;
      vec3 P1 = (p+t*e) + n*disp(p+t*e);
      vec3 P2 = (p+b*e) + n*disp(p+b*e);
      vec3 N = normalize(cross(P1-P, P2-P));
      if (dot(N,n) < 0.0) N = -N;
      vDisp = d;
      vNormal = normalize(normalMatrix*N);
      vec4 mv = modelViewMatrix*vec4(P,1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix*mv;
    }`,
  fragmentShader: /* glsl */ `
    uniform float uHue, uDim, uTime;
    varying vec3 vNormal; varying vec3 vView; varying float vDisp;
    vec3 pal(float t){ return 0.5 + 0.5*cos(6.28318*(t + vec3(0.0, 0.33, 0.67))); }
    void main(){
      vec3 N = normalize(vNormal); vec3 V = normalize(vView);
      float ndv = max(dot(N,V), 0.0);
      float fres = pow(1.0-ndv, 2.2);
      vec3 L1 = normalize(vec3(0.6, 0.9, 0.7)); vec3 L2 = normalize(vec3(-0.8,-0.3,0.4));
      float diff = max(dot(N,L1),0.0)*0.8 + max(dot(N,L2),0.0)*0.25;
      float spec = pow(max(dot(N, normalize(L1+V)),0.0), 70.0) + 0.4*pow(max(dot(N, normalize(L2+V)),0.0), 30.0);
      vec3 iri = pal(fres*0.9 + vDisp*0.7 + uHue + N.y*0.12);
      vec3 R = reflect(-V, N);
      float sky = smoothstep(-0.1, 0.9, R.y);
      float band = smoothstep(0.02, 0.0, abs(R.y-0.15)) * 0.6;
      vec3 chrome = mix(vec3(0.03,0.03,0.05), vec3(0.85,0.85,0.95), sky) + band;
      vec3 col = mix(chrome*0.55, iri, 0.35 + fres*0.6);
      col *= 0.35 + diff*0.85;
      col += spec*vec3(1.0,0.98,0.95) + fres*iri*0.7;
      col *= uDim;
      gl_FragColor = vec4(col, 1.0);
    }`,
});
const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, isTouch ? 48 : 96), blobMat);
// the centre blob is built but not shown

// orbit rings
const ringGroup = new THREE.Group();
[[2.15, 0.004, 0.32], [2.65, 0.003, 0.16]].forEach(([r, t, o], i) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 220), new THREE.MeshBasicMaterial({ color: i ? 0xb9a7ff : 0xc6ff3d, transparent: true, opacity: o }));
  m.rotation.x = Math.PI / 2.3 + i * 0.4;
  m.rotation.y = i * 0.6;
  ringGroup.add(m);
});

// particles
const PN = isTouch ? 1400 : 3200;
const pPos = new Float32Array(PN * 3), pSeed = new Float32Array(PN);
for (let i = 0; i < PN; i++) {
  const r = 3 + Math.pow(Math.random(), 0.6) * 14;
  const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
  pPos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph) - 4], i * 3);
  pSeed[i] = Math.random();
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute("seed", new THREE.BufferAttribute(pSeed, 1));
const pMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uTime: { value: 0 }, uPR: { value: renderer.getPixelRatio() } },
  vertexShader: `
    uniform float uTime, uPR; attribute float seed; varying float vSeed; varying float vA;
    void main(){
      vec3 p = position; p.y += sin(uTime*0.3 + seed*30.0)*0.25;
      vec4 mv = modelViewMatrix*vec4(p,1.0);
      gl_PointSize = (2.0 + seed*4.0) * uPR * (6.0 / -mv.z);
      vA = (0.35 + 0.65*abs(sin(uTime*0.8 + seed*50.0))) * smoothstep(30.0, 4.0, -mv.z);
      vSeed = seed; gl_Position = projectionMatrix*mv;
    }`,
  fragmentShader: `
    varying float vSeed; varying float vA;
    void main(){
      float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
      vec3 c = mix(vec3(0.78,1.0,0.24), vec3(0.73,0.65,1.0), step(0.55, vSeed));
      if (vSeed < 0.25) c = vec3(1.0);
      gl_FragColor = vec4(c, smoothstep(0.5, 0.0, d) * vA * 0.8);
    }`,
});
const points = new THREE.Points(pGeo, pMat);
scene.add(points);

/* scene keyframes, one per [data-scene] section */
const K = [
  { x: 0.0, y: 0.05, s: 1.0, d: 0.3, f: 1.15, h: 0.0, dim: 1.0 },  // hero
  { x: -1.85, y: 0.0, s: 0.72, d: 0.55, f: 1.6, h: 0.22, dim: 0.9 }, // about
  { x: 0.0, y: -0.15, s: 1.6, d: 0.2, f: 0.9, h: 0.45, dim: 0.42 }, // work
  { x: 2.0, y: 0.1, s: 0.55, d: 0.85, f: 2.0, h: 0.68, dim: 0.5 }, // skills
  { x: 0.0, y: 0.35, s: 1.05, d: 0.42, f: 1.3, h: 0.92, dim: 1.0 }, // contact
];
const sceneSTs = $$("[data-scene]").map((el, i) => (i === 0 ? null : ScrollTrigger.create({ trigger: el, start: "top 65%", end: "top 5%" })));
const cur = { ...K[0] };
const intro = { scale: 0, spin: 0 };
const lerp = (a, b, t) => a + (b - a) * t;

function sceneTarget() {
  let idx = 0, t = 0;
  for (let i = 1; i < sceneSTs.length; i++) if (sceneSTs[i].progress > 0) { idx = i; t = sceneSTs[i].progress; }
  if (idx === 0) return K[0];
  const a = K[idx - 1], b = K[idx], e = t * t * (3 - 2 * t), o = {};
  for (const k in a) o[k] = lerp(a[k], b[k], e);
  return o;
}

const mouseDir = new THREE.Vector3(0, 0, 1);
const tmpV = new THREE.Vector3();
let push = 0;
gsap.ticker.add((time, dt) => {
  const T = sceneTarget();
  const k = Math.min(1, dt * 0.004);
  for (const key in cur) cur[key] = lerp(cur[key], T[key], k);

  const narrow = Math.min(1, camera.aspect / 1.35);
  const vel = Math.min(Math.abs(lenis.velocity || 0) * 0.012, 0.4);

  blob.position.set(cur.x * narrow + mouse.nx * 0.12, cur.y - mouse.ny * 0.08, 0);
  blob.scale.setScalar(cur.s * intro.scale * (0.75 + narrow * 0.25));
  blob.rotation.y += 0.0016 + vel * 0.02;
  blob.rotation.x = lerp(blob.rotation.x, mouse.ny * 0.35, 0.04);
  blob.rotation.z = lerp(blob.rotation.z, -mouse.nx * 0.25, 0.04);
  ringGroup.position.copy(blob.position);
  ringGroup.scale.copy(blob.scale);
  ringGroup.rotation.y += 0.0025 + vel * 0.03;
  ringGroup.rotation.z = intro.spin;

  tmpV.set(mouse.nx, -mouse.ny, 0.7).normalize();
  tmpV.applyQuaternion(blob.quaternion.clone().invert());
  mouseDir.lerp(tmpV, 0.08).normalize();
  push = lerp(push, isTouch ? 0 : 0.28, 0.02);

  const u = blobMat.uniforms;
  u.uTime.value = time;
  u.uDistort.value = cur.d + vel;
  u.uFreq.value = cur.f;
  u.uHue.value = cur.h + time * 0.02;
  u.uDim.value = cur.dim;
  u.uMouse.value.copy(mouseDir);
  u.uPush.value = push;

  pMat.uniforms.uTime.value = time;
  points.rotation.y = time * 0.015 + window.scrollY * 0.0002;
  points.rotation.x = window.scrollY * 0.00008;

  camera.position.x = lerp(camera.position.x, mouse.nx * 0.25, 0.03);
  camera.position.y = lerp(camera.position.y, -mouse.ny * 0.18, 0.03);
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

/* ═════════════════ CURSOR ═════════════════ */
const cursor = $("#cursor"), dot = $("#cursorDot"), cLabel = $("#cursorLabel");
const cx = gsap.quickTo(cursor, "x", { duration: 0.55, ease: "power3" });
const cy = gsap.quickTo(cursor, "y", { duration: 0.55, ease: "power3" });
const dx = gsap.quickTo(dot, "x", { duration: 0.1 });
const dy = gsap.quickTo(dot, "y", { duration: 0.1 });
addEventListener("pointermove", (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  mouse.nx = (e.clientX / innerWidth) * 2 - 1;
  mouse.ny = (e.clientY / innerHeight) * 2 - 1;
  cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY);
});
document.addEventListener("mouseover", (e) => {
  const t = e.target.closest("[data-cursor]");
  cursor.classList.toggle("is-hover", !!t && t.dataset.cursor === "hover");
  cursor.classList.toggle("is-view", !!t && t.dataset.cursor === "view");
  if (t && t.dataset.cursor === "view") cLabel.textContent = t.dataset.cursorLabel || "View";
});

/* ═════════════════ SCROLL ANIMATIONS ═════════════════ */
const heroChars = [...splitChars($("#heroFirst")), ...splitChars($("#heroLast"))];
gsap.set(heroChars, { yPercent: 115, rotate: 8 });
gsap.set("#heroArabic", { opacity: 0, x: -30 });
gsap.set(".reveal-up", { opacity: 0, y: 30 });

// progress bar
const prog = $("#progress");
lenis.on("scroll", ({ progress }) => gsap.set(prog, { scaleX: progress || 0 }));

// hero exit
gsap.to(".hero__title", { yPercent: -35, scale: 0.94, opacity: 0.15, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
gsap.to(".hero__tag, .hero__scroll, .hero__meta", { y: -80, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "10% top", end: "60% top", scrub: true } });

// manifesto word-by-word
gsap.to("#manifesto .w", { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "#manifesto", start: "top 80%", end: "bottom 45%", scrub: true } });

// portrait
const frame = $(".portrait__frame");
gsap.to(frame, { clipPath: "inset(0% 0% 0% 0% round 26px)", duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: "#portrait", start: "top 78%" } });
gsap.fromTo(img, { scale: 1.35, yPercent: -6 }, { scale: 1.02, yPercent: 6, ease: "none", scrollTrigger: { trigger: "#portrait", start: "top bottom", end: "bottom top", scrub: true } });
if (!isTouch) {
  const rx = gsap.quickTo(frame, "rotationX", { duration: 0.8, ease: "power3" });
  const ry = gsap.quickTo(frame, "rotationY", { duration: 0.8, ease: "power3" });
  const port = $("#portrait");
  port.addEventListener("pointermove", (e) => {
    const r = port.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    ry((px - 0.5) * 16); rx(-(py - 0.5) * 16);
    frame.style.setProperty("--mx", px * 100 + "%");
    frame.style.setProperty("--my", py * 100 + "%");
  });
  port.addEventListener("pointerleave", () => { rx(0); ry(0); });
}

// counters
$$(".counter").forEach((el) => {
  const o = { v: 0 };
  gsap.to(o, { v: +el.dataset.to, duration: 2, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: "top 90%" } });
});

// marquee (direction follows scroll)
const mq = $("#marquee");
let mqX = 0, mqDir = 1;
gsap.ticker.add((t, dt) => {
  const v = lenis.velocity || 0;
  if (Math.abs(v) > 0.1) mqDir = Math.sign(v);
  mqX -= (0.06 + Math.min(Math.abs(v) * 0.04, 1.4)) * mqDir * dt;
  const half = mq.scrollWidth / 2;
  if (half) { mqX %= half; if (mqX > 0) mqX -= half; }
  mq.style.transform = `translate3d(${mqX}px,0,0)`;
});

// work — cards rise in as they enter the screen
$$(".card").forEach((c) => gsap.from(c, { opacity: 0, y: 60, duration: 1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 94%", once: true } }));
gsap.utils.toArray(".art .blob").forEach((b) =>
  gsap.to(b, { x: gsap.utils.random(-50, 50), y: gsap.utils.random(-40, 40), scale: gsap.utils.random(0.85, 1.2), duration: gsap.utils.random(4, 7), repeat: -1, yoyo: true, ease: "sine.inOut" })
);

// skills
$$(".skill").forEach((s, i) =>
  gsap.from(s, { opacity: 0, x: i % 2 ? 40 : -40, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 92%" } })
);

gsap.from(".exp__row, .cert, .awards li", { opacity: 0, y: 40, stagger: 0.06, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".exp", start: "top 80%" } });

// contact
const contactChars = $$(".contact__title .split").flatMap((el) => splitChars(el));
gsap.from(contactChars, { yPercent: 115, rotate: 6, stagger: 0.025, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".contact__title", start: "top 80%" } });
gsap.from(".magnet", { scale: 0, rotate: -90, duration: 1.4, ease: "elastic.out(1, 0.6)", scrollTrigger: { trigger: ".magnet", start: "top 95%" } });

// magnetic button
const mag = $("#mailBtn"), magIn = $(".magnet__inner");
if (!isTouch) {
  const mx = gsap.quickTo(mag, "x", { duration: 0.8, ease: "power3" }), my = gsap.quickTo(mag, "y", { duration: 0.8, ease: "power3" });
  const ix = gsap.quickTo(magIn, "x", { duration: 0.8, ease: "power3" }), iy = gsap.quickTo(magIn, "y", { duration: 0.8, ease: "power3" });
  addEventListener("pointermove", (e) => {
    const r = mag.getBoundingClientRect();
    const ox = e.clientX - (r.left + r.width / 2), oy = e.clientY - (r.top + r.height / 2);
    const near = Math.hypot(ox, oy) < r.width;
    mx(near ? ox * 0.35 : 0); my(near ? oy * 0.35 : 0);
    ix(near ? ox * 0.15 : 0); iy(near ? oy * 0.15 : 0);
  });
}

/* ═════════════════ PRELOADER → INTRO ═════════════════ */
const count = { v: 0 };
const countEl2 = $("#loaderCount"), bar = $("#loaderBar");
const ready = Promise.all([
  document.fonts ? document.fonts.ready : Promise.resolve(),
  new Promise((r) => (img.complete ? r() : (img.onload = img.onerror = r))),
]);
const loadTl = gsap.timeline();
loadTl
  .to(".loader__name span", { y: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
  .to(count, {
    v: 100, duration: reduce ? 0.3 : 2.1, ease: "power2.inOut",
    onUpdate: () => { countEl2.textContent = String(Math.round(count.v)).padStart(3, "0"); bar.style.width = count.v + "%"; },
  }, 0.1);

Promise.all([ready, loadTl.then()]).then(() => {
  const tl = gsap.timeline({
    onComplete: () => {
      $("#loader").remove();
      document.body.classList.remove("is-loading");
      lenis.start();
      ScrollTrigger.refresh();
    },
  });
  tl.to(".loader__inner", { yPercent: -40, opacity: 0, duration: 0.7, ease: "power3.in" })
    .to("#loader", { clipPath: "inset(0 0 100% 0)", duration: 1.2, ease: "expo.inOut" }, "-=0.2")
    .to(intro, { scale: 1, spin: Math.PI * 2, duration: 2.4, ease: "expo.out" }, "-=0.7")
    .to(heroChars, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.045, ease: "expo.out" }, "<0.1")
    .to("#heroArabic", { opacity: 1, x: 0, duration: 1.2, ease: "expo.out" }, "<0.5")
    .to(".reveal-up", { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, ease: "expo.out" }, "<0.1");
});

/* ═════════════════ PHONE ═════════════════ */
// bottom bar highlights the section you are in
const dockLinks = $$("#dock a");
const dockIds = ["#top", "#about", "#work", "#skills", "#contact"];
function dockUpdate() {
  let on = 0;
  dockIds.forEach((id, i) => { if (i && $(id).getBoundingClientRect().top < innerHeight * 0.55) on = i; });
  dockLinks.forEach((a, i) => a.classList.toggle("is-on", i === on));
}
addEventListener("scroll", dockUpdate, { passive: true });
dockUpdate();

// swipe rows: the card in the middle lights up and a counter follows it
$$(".group").forEach((g) => {
  const row = $(".grid", g), cs = $$(".card", row);
  const hint = document.createElement("div");
  hint.className = "swipe";
  hint.innerHTML = `<span>${AR ? "← اسحب" : "Swipe →"}</span><b></b>`;
  g.appendChild(hint);
  const update = () => {
    const mid = row.getBoundingClientRect().left + row.clientWidth / 2;
    let best = 0, dist = Infinity;
    cs.forEach((c, i) => { const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < dist) { dist = d; best = i; } });
    cs.forEach((c, i) => c.classList.toggle("is-mid", i === best));
    $("b", hint).textContent = `${best + 1} / ${cs.length}`;
  };
  row.addEventListener("scroll", update, { passive: true });
  update();
});
