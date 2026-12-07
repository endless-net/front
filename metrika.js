(() => {
  if (location.hostname !== "endlessnet.ru") return;

  const counterId = 114766600;
  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://mc.yandex.ru/metrika/tag.js?id=" + counterId;
  document.head.appendChild(tag);

  window.ym(counterId, "init", {
    ssr: true,
    clickmap: true,
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
    webvisor: false,
    params: { surface: "site" },
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin === "https://admin.endlessnet.ru") {
      window.ym(counterId, "reachGoal", "site_open_admin");
    }
  });
})();
