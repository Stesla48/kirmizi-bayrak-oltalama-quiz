try {
  var t = localStorage.getItem("kirmizi-bayrak-tema");
  if (t === "light") document.documentElement.dataset.theme = "light";
} catch {
}
