const btn = document.getElementById("toggleLang");
let currentLang = "pt"; 

btn.addEventListener("click", () => {
  currentLang = currentLang === "pt" ? "en" : "pt";
  btn.textContent = currentLang === "pt" ? "EN" : "PT"; 

  document.querySelectorAll("[data-pt]").forEach(el => {
    el.innerHTML = el.getAttribute(`data-${currentLang}`);
  });

  // dispara evento para outros scripts (ex: ficha.js)
  document.dispatchEvent(new CustomEvent("langChange", { detail: { lang: currentLang } }));
});
