(function () {
  const hints = [
    "Dica: rode `docker compose up -d` na raiz do projeto.",
    "A pasta app/ é o document root dentro do container.",
    "Experimente mudar o CSS e dar F5 — sem rebuild.",
    "Porta padrão: http://localhost:8080",
    "GitHub + README = portfólio mais claro para recrutadores.",
  ];

  const hintEl = document.getElementById("hint-text");
  const btnSurprise = document.getElementById("btn-surprise");
  const btnTheme = document.getElementById("btn-theme");
  const countEl = document.getElementById("click-count");

  let count = Number(sessionStorage.getItem("demoClicks") || 0);
  if (countEl) countEl.textContent = String(count);

  function bumpClicks() {
    count += 1;
    sessionStorage.setItem("demoClicks", String(count));
    if (countEl) countEl.textContent = String(count);
  }

  btnSurprise?.addEventListener("click", () => {
    bumpClicks();
    const msg = hints[Math.floor(Math.random() * hints.length)];
    if (hintEl) {
      hintEl.textContent = msg;
    }
  });

  const storedTheme = localStorage.getItem("theme");
  if (storedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }

  btnTheme?.addEventListener("click", () => {
    bumpClicks();
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    if (next === "light") {
      root.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    } else {
      root.removeAttribute("data-theme");
      localStorage.removeItem("theme");
    }
  });
})();
