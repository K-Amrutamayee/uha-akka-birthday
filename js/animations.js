(() => {
  const flower = (color) => `<svg viewBox="-50 -50 100 100">${[0, 72, 144, 216, 288]
    .map((a) => `<ellipse cy="-24" rx="17" ry="24" fill="${color}" opacity=".9" transform="rotate(${a})"/>`)
    .join("")}<circle r="11" fill="#e3c27e"/></svg>`;
  document.querySelectorAll(".bouquet").forEach((b) => (b.innerHTML = flower("#cdbfe8") + flower("#f4b6c6") + flower("#b9cbb0")));

  function drop(cls, text = "", color = "") {
    if (calm || document.hidden) return;
    const el = document.createElement("span");
    el.className = cls;
    el.textContent = text;
    el.style.left = Math.random() * 100 + "%";
    if (cls === "heart") el.style.top = "90%";
    if (cls === "spark") el.style.top = Math.random() * 90 + "%";
    if (cls === "petal" || cls === "bit") el.style.animationDuration = 5 + Math.random() * 6 + "s";
    if (color) el.style.background = color;
    el.addEventListener("animationend", () => el.remove());
    $("sky").append(el);
  }
  const burst = (n, cls) => {
    const colors = ["#f4b6c6", "#cdbfe8", "#e3c27e", "#b9cbb0"];
    for (let i = 0; i < n; i++) setTimeout(() => drop(cls, "", cls === "bit" ? colors[i % 4] : ""), i * 45);
  };
  setInterval(() => drop("petal"), 900);
  setInterval(() => drop("spark", "✦"), 1600);
  setInterval(() => drop("heart", "♡"), 2800);

  $("blow").addEventListener("click", () => {
    const out = $("cake").classList.toggle("out");
    $("blow").textContent = out ? "Light the candles again" : "Blow the candles";
    if (out) { burst(60, "bit"); burst(25, "petal"); }
  });
  if (!calm) addEventListener("scroll", () => document.querySelectorAll("#home [data-depth]").forEach((el) =>
    (el.style.translate = `0 ${(scrollY / innerHeight) * el.dataset.depth}px`)), { passive: true });
  let typing;
  function type() {
    if (typing) return;
    if (calm) return ($("letter").textContent = CONFIG.letter);
    let i = 0;
    typing = setInterval(() => {
      $("letter").textContent = CONFIG.letter.slice(0, ++i);
      if (i >= CONFIG.letter.length) clearInterval(typing);
    }, 35);
  }
  const celebrate = () => { burst(70, "bit"); burst(30, "petal"); };
  $("celebrate").addEventListener("click", celebrate);

  document.addEventListener("surprise", () => {
    burst(35, "petal");
    const watch = (els, fn, threshold = 0.15) => {
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        fn(e.target);
      }), { threshold });
      els.forEach((el) => io.observe(el));
    };
    watch(document.querySelectorAll(".reveal, .card"), (el) => el.classList.add("in"));
    $("envelope").addEventListener("click", () => {
      $("envelope").classList.add("open");
      setTimeout(() => { $("envelope").hidden = true; $("paper").hidden = false; type(); }, calm ? 0 : 800);
    }, { once: true });
    watch([$("celebrate")], celebrate, 1);
  });
})();
