try {
  if (localStorage.getItem("ladylore-theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {
  // Le thème clair s’affiche si le stockage du navigateur est désactivé.
}
