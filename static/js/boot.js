// Loaded without defer: runs before first paint so the saved theme and the one-time boot reveal never flash.
try {
  var theme = localStorage.getItem("rag-theme");
  if (theme) document.documentElement.dataset.theme = theme;
} catch (e) {}
try {
  if (!sessionStorage.getItem("rag-booted")) document.documentElement.classList.add("boot");
} catch (e) {}
