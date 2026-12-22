// Footer year
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Local clock (São Paulo time)
const clock = document.querySelector("[data-clock]");
if (clock) {
  const label = clock.dataset.clock;
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const tick = () => { clock.textContent = `${label} ${fmt.format(new Date())}`; };
  tick();
  setInterval(tick, 1000);
}

// Copy buttons on contact tiles
document.querySelectorAll("[data-copy]").forEach((btn) => {
  const idle = btn.textContent;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = btn.dataset.copied || idle;
      btn.classList.add("is-copied");
      setTimeout(() => {
        btn.textContent = idle;
        btn.classList.remove("is-copied");
      }, 1600);
    } catch (_) { /* clipboard unavailable: leave as is */ }
  });
});

// Mobile / narrow screens: colour the project shot of the row in the middle of the screen
const inlineShots = window.matchMedia("(hover: none), (max-width: 860px)");
const rows = document.querySelectorAll(".project-row");
if ("IntersectionObserver" in window && rows.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("is-inview", e.isIntersecting && inlineShots.matches));
  }, { rootMargin: "-40% 0px -40% 0px" });
  rows.forEach((row) => io.observe(row));
}

// Language switch: remember the visitor's choice (read by the inline script in index.html)
document.querySelectorAll("[data-lang]").forEach((link) => {
  link.addEventListener("click", () => {
    try { localStorage.setItem("lang", link.dataset.lang); } catch (_) { /* storage unavailable */ }
  });
});

// Analytics (GoatCounter, no cookies). Fill in the site code to switch it on: "aiub" for aiub.goatcounter.com
const GOATCOUNTER_CODE = "aiub";
if (GOATCOUNTER_CODE) {
  // The language redirect hides where the visitor came from; restore it
  let ref = null;
  try {
    ref = sessionStorage.getItem("ref");
    sessionStorage.removeItem("ref");
  } catch (_) { /* storage unavailable */ }
  if (ref !== null) window.goatcounter = { referrer: ref };

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.body.append(s);
}
