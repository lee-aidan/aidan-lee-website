// Shared behaviour for every page: scroll reveal + live Los Angeles clock.
(() => {
  // Scroll reveal: each cell fades up once when it enters the viewport
  // (Framer: opacity 0, y 40 → 1, 0 · tween 1s cubic-bezier(.68,0,.31,.91) · threshold 0 · once).
  const cells = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0 });
    cells.forEach((el) => io.observe(el));
  } else {
    cells.forEach((el) => el.classList.add("in"));
  }

  // Clock: 12-hour Pacific time with the PST/PDT label, updated every second.
  const clock = document.getElementById("clock");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZoneName: "short",
    });
    const tick = () => {
      const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
      clock.textContent = `${parts.hour}:${parts.minute}:${parts.second} ${parts.dayPeriod.toUpperCase()} ${parts.timeZoneName}`;
    };
    tick();
    setInterval(tick, 1000);
  }
})();
