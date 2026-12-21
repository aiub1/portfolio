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
