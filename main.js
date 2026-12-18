// Modo oscuro
const darkToggle = document.getElementById("darkModeToggle");
const darkIcon = document.getElementById("darkModeIcon");

if (localStorage.getItem("dark") === "true") {
  document.body.classList.add("dark");
  darkIcon.textContent = "☀️";
}

darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  darkIcon.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("dark", isDark);
});

// Botón volver arriba
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Cambio de idioma (funciona también en la raíz de GitHub Pages)
const langToggle = document.getElementById("langToggle");
const langFlag = document.getElementById("langFlag");
const isEnglish = window.location.pathname.includes("main-english.html");

if (langFlag) {
  langFlag.className = isEnglish ? "fi fi-es" : "fi fi-us";
}
if (langToggle) {
  langToggle.addEventListener("click", () => {
    window.location.href = isEnglish ? "index.html" : "main-english.html";
  });
}

// Animación suave al hacer scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Copiar email al portapapeles
const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailText = document.getElementById("emailText");

if (copyEmailBtn && emailText) {
  const defaultLabel = copyEmailBtn.textContent.trim();
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailText.textContent.trim());
      copyEmailBtn.textContent = isEnglish ? "Copied!" : "¡Copiado!";
      setTimeout(() => {
        copyEmailBtn.textContent = defaultLabel;
      }, 2000);
    } catch {
      copyEmailBtn.textContent = isEnglish ? "Error" : "Error";
    }
  });
}