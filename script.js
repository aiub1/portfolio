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
