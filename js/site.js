// Chaque texte français vit dans le HTML. data-en contient sa traduction.
const page = document.documentElement;
const boutonTheme = document.querySelector("#theme-toggle");
const iconeTheme = document.querySelector("#theme-icon");
const boutonMenu = document.querySelector("#menu-toggle");
const menu = document.querySelector("#menu-mobile");
const boutonsLangue = document.querySelectorAll("[data-language]");
const cartes = document.querySelectorAll(".project-card");

// Seules les cartes complétées entrent dans le compteur.
const projetsEnLigne = document.querySelectorAll(".project-card:not(.project-placeholder)").length;
const compteur = document.querySelector("#project-count");
const libelleCompteur = document.querySelector("#project-count-label");
compteur.textContent = projetsEnLigne;
if (projetsEnLigne !== 1) {
  libelleCompteur.textContent = "Projets en ligne";
  libelleCompteur.dataset.en = "Projects online";
}

// La barre suit le pourcentage écrit dans le HTML.
for (const niveau of document.querySelectorAll(".skill-level")) {
  const pourcentage = Number.parseInt(niveau.textContent, 10);
  niveau.closest(".skill").style.setProperty("--skill-level", `${pourcentage}%`);
}

const textes = document.querySelectorAll("[data-en]");
const libelles = document.querySelectorAll("[data-en-label]");
const images = document.querySelectorAll("[data-en-alt]");
for (const texte of textes) texte.dataset.fr = texte.textContent.trim();
for (const element of libelles) element.dataset.frLabel = element.getAttribute("aria-label");
for (const image of images) image.dataset.frAlt = image.alt;

const commandes = {
  fr: {
    modeClair: "Activer le mode clair",
    modeSombre: "Activer le mode sombre",
    ouvrir: "Ouvrir le menu",
    fermer: "Fermer le menu"
  },
  en: {
    modeClair: "Switch to light mode",
    modeSombre: "Switch to dark mode",
    ouvrir: "Open menu",
    fermer: "Close menu"
  }
};

function sauvegarder(cle, valeur) {
  try {
    localStorage.setItem(cle, valeur);
  } catch {
    // La page fonctionne aussi quand le navigateur limite le stockage.
  }
}

function choixDeLangue() {
  try {
    const langue = localStorage.getItem("ladylore-langue");
    if (langue === "fr" || langue === "en") return langue;
  } catch {
    // On passe à la langue du navigateur.
  }

  return navigator.language.toLowerCase().startsWith("en") ? "en" : "fr";
}

function afficherLeBoutonTheme() {
  const modeSombre = page.dataset.theme === "dark";
  const libellesTheme = commandes[page.lang];
  boutonTheme.setAttribute("aria-label", modeSombre ? libellesTheme.modeClair : libellesTheme.modeSombre);
  iconeTheme.src = modeSombre ? "./assets/icones/sun.png" : "./assets/icones/moon-stars.png";
}

function afficherLeMenu(ouvert) {
  menu.hidden = !ouvert;
  boutonMenu.textContent = ouvert ? "×" : "☰";
  boutonMenu.setAttribute("aria-expanded", ouvert);
  boutonMenu.setAttribute("aria-label", ouvert ? commandes[page.lang].fermer : commandes[page.lang].ouvrir);
}

function afficherLaLangue(langue) {
  page.lang = langue;
  const anglais = langue === "en";

  for (const texte of textes) texte.textContent = anglais ? texte.dataset.en : texte.dataset.fr;
  for (const element of libelles) {
    element.setAttribute("aria-label", anglais ? element.dataset.enLabel : element.dataset.frLabel);
  }
  for (const image of images) image.alt = anglais ? image.dataset.enAlt : image.dataset.frAlt;
  for (const bouton of boutonsLangue) {
    bouton.setAttribute("aria-pressed", bouton.dataset.language === langue);
  }

  afficherLeBoutonTheme();
  afficherLeMenu(!menu.hidden);
}

afficherLaLangue(choixDeLangue());
for (const bouton of boutonsLangue) {
  bouton.addEventListener("click", () => {
    afficherLaLangue(bouton.dataset.language);
    sauvegarder("ladylore-langue", bouton.dataset.language);
  });
}

// Mode clair et sombre
boutonTheme.addEventListener("click", () => {
  page.dataset.theme = page.dataset.theme === "dark" ? "light" : "dark";
  afficherLeBoutonTheme();
  sauvegarder("ladylore-theme", page.dataset.theme);
});

// Menu mobile
boutonMenu.addEventListener("click", () => afficherLeMenu(menu.hidden));

for (const lien of menu.querySelectorAll("a")) {
  lien.addEventListener("click", () => {
    afficherLeMenu(false);
    if (lien.hash) {
      const section = document.querySelector(lien.hash);
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    afficherLeMenu(false);
    boutonMenu.focus();
  }
});

matchMedia("(min-width: 60rem)").addEventListener("change", () => afficherLeMenu(false));

// Le soulignement suit la section affichée.
const sections = document.querySelectorAll("main > section");
const liensMenu = document.querySelectorAll("header nav a");

function actualiserLeLienActif() {
  let sectionActive = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top < 112) sectionActive = section;
  }

  const basDePage = window.scrollY + window.innerHeight >= page.scrollHeight - 1;
  if (window.scrollY > 0 && basDePage) sectionActive = sections[sections.length - 1];

  for (const lien of liensMenu) {
    if (lien.hash === "#" + sectionActive.id) {
      lien.setAttribute("aria-current", "location");
    } else {
      lien.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("scroll", actualiserLeLienActif, { passive: true });
window.addEventListener("resize", actualiserLeLienActif);
actualiserLeLienActif();

// Une carte s’anime quand elle entre pour la première fois dans l’écran.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entrees) => {
    for (const entree of entrees) {
      if (entree.isIntersecting) {
        entree.target.classList.add("project-card-arrival");
        observer.unobserve(entree.target);
      }
    }
  }, { threshold: 0.16 });

  for (const carte of cartes) observer.observe(carte);
}
