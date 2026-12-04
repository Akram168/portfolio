(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector(".hero");
  const AR = document.documentElement.lang === "ar";

  // neon grid floor + live network that follows the finger or mouse
  const floor = document.createElement("div"); floor.className = "floor"; floor.innerHTML = "<i></i>";
  const cv = document.createElement("canvas"); cv.className = "net";
  hero.prepend(floor, cv);
  const g = cv.getContext("2d"), ptr = { x: -999, y: -999 };
  let W, H, pts = [], pulses = [], seen = true;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = hero.clientWidth; H = hero.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const n = W < 820 ? 42 : 95;
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45 }));
  }
  size(); addEventListener("resize", () => { if (hero.clientWidth !== W) size(); });
  const aim = (e) => { const r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; };
  addEventListener("pointermove", aim, { passive: true });
  addEventListener("pointerdown", (e) => {
    aim(e); pulses.push({ x: ptr.x, y: ptr.y, r: 0 });
    if (reduce) return;
    const b = document.createElement("span"); b.className = "boom"; b.style.left = e.clientX + "px"; b.style.top = e.clientY + "px";
    document.body.appendChild(b); setTimeout(() => b.remove(), 650);
  }, { passive: true });
  new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe(hero);
  function draw() {
    if (seen) {
      g.clearRect(0, 0, W, H);
      const reach = W < 820 ? 90 : 135;
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const near = Math.hypot(p.x - ptr.x, p.y - ptr.y);
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < reach) { g.strokeStyle = `rgba(185,167,255,${(1 - d / reach) * .32})`; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); }
        }
        if (near < 190) { g.strokeStyle = `rgba(198,255,61,${(1 - near / 190) * .8})`; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(ptr.x, ptr.y); g.stroke(); }
        g.fillStyle = near < 190 ? "#c6ff3d" : "rgba(242,238,230,.65)"; g.beginPath(); g.arc(p.x, p.y, near < 190 ? 2.6 : 1.5, 0, 7); g.fill();
      });
      pulses = pulses.filter((s) => s.r < 320);
      pulses.forEach((s) => { s.r += 7; g.strokeStyle = `rgba(198,255,61,${1 - s.r / 320})`; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.stroke(); });
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();

  // "decrypting" text effect
  const chars = AR ? "ابتجحخدرزسشصضطعغفقكلمنهوي" : "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&<>/";
  function decode(el) {
    const txt = el.textContent; let k = 0;
    if (reduce || !txt) return;
    const t = setInterval(() => {
      k += Math.max(1, txt.length / 32);
      el.textContent = [...txt].map((c, i) => (i < k || c === " " ? c : chars[(Math.random() * chars.length) | 0])).join("");
      if (k >= txt.length) { el.textContent = txt; clearInterval(t); }
    }, 35);
  }
  const wait = setInterval(() => { if (!document.querySelector("#loader")) { clearInterval(wait); decode(document.querySelector("#heroRole")); } }, 200);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); decode(e.target); } }), { threshold: .6 });
  document.querySelectorAll(".group__head h3, .card__kind").forEach((el) => io.observe(el));

  // cards tilt in 3D with a moving light
  document.querySelectorAll(".card").forEach((c) => {
    const m = c.querySelector(".card__media");
    c.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduce) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      m.style.transform = `perspective(900px) rotateX(${(.4 - y) * 12}deg) rotateY(${(x - .5) * 14}deg) scale(1.035)`;
      c.style.setProperty("--x", x * 100 + "%"); c.style.setProperty("--y", y * 100 + "%");
    });
    c.addEventListener("pointerleave", () => (m.style.transform = ""));
  });
})();
