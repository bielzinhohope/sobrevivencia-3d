// Sobrevivência Selvagem — registro do service worker, aviso de atualização
// e botão de instalar. Progresso/recorde ficam no localStorage do jogo
// e não são apagados em atualização.
(function () {
  if (!("serviceWorker" in navigator)) return;
  var banner = null, installBtn = null, deferredPrompt = null, reloading = false;

  function showUpdate(worker) {
    if (banner) return;
    banner = document.createElement("div");
    banner.id = "pwaUpdate";
    banner.setAttribute("role", "alert");
    banner.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);" +
      "bottom:calc(14px + env(safe-area-inset-bottom));z-index:9999;display:flex;" +
      "gap:10px;align-items:center;background:rgba(10,31,20,.94);color:#fff;" +
      "border:1px solid rgba(255,255,255,.35);border-radius:14px;padding:10px 14px;" +
      "font:700 15px system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5)";
    var txt = document.createElement("span");
    txt.textContent = "Atualização disponível";
    var btn = document.createElement("button");
    btn.textContent = "Atualizar";
    btn.style.cssText = "background:#2e9e4f;color:#fff;border:0;border-radius:10px;" +
      "padding:9px 16px;font:800 15px system-ui,sans-serif;cursor:pointer";
    btn.addEventListener("click", function () {
      btn.disabled = true;
      btn.textContent = "Atualizando…";
      worker.postMessage({ type: "SKIP_WAITING" });
    });
    banner.appendChild(txt);
    banner.appendChild(btn);
    document.body.appendChild(banner);
  }

  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (reloading) return;
    reloading = true;
    window.location.reload();
  });

  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
      reg.addEventListener("updatefound", function () {
        var worker = reg.installing;
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            showUpdate(worker);
          }
        });
      });
      reg.update().catch(function () {});
    }).catch(function () {});
  });

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) return;
    installBtn = document.createElement("button");
    installBtn.id = "pwaInstall";
    installBtn.textContent = "📲 Instalar app";
    installBtn.style.cssText = "position:fixed;right:calc(12px + env(safe-area-inset-right));" +
      "bottom:calc(14px + env(safe-area-inset-bottom));z-index:9998;background:rgba(10,31,20,.9);" +
      "color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:10px 14px;" +
      "font:800 14px system-ui,sans-serif;cursor:pointer";
    installBtn.addEventListener("click", function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () {
        deferredPrompt = null;
        if (installBtn) installBtn.remove();
      });
    });
    document.body.appendChild(installBtn);
  });
  window.addEventListener("appinstalled", function () {
    if (installBtn) installBtn.remove();
  });
})();
