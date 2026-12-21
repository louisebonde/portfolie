const root = document.documentElement;

window.addEventListener("mousemove", (e) => {
  const position = Math.round((e.clientY / window.innerHeight) * 100);
  root.style.setProperty("--position", `${position}%`);
});
