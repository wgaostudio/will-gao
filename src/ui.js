const root = document.documentElement;
function theme(t) {
  root.dataset.theme = t;
  const b = document.querySelector("#theme");
  b.ariaLabel = "Switch to " + (t === "dark" ? "light" : "dark") + " mode";
  b.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6">' +
    (t === "light"
      ? '<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>'
      : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>') +
    "</svg>";
}
theme(root.dataset.theme || "light");
document.querySelector("#theme").onclick = () => {
  theme(root.dataset.theme === "light" ? "dark" : "light");
  try {
    localStorage.theme = root.dataset.theme;
  } catch {}
};
const dialog = document.querySelector("dialog");
const preview = document.querySelector("#preview");
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
for (const button of document.querySelectorAll(".avatar,button.shot")) {
  const media = button.querySelector("img,video");
  if (media instanceof HTMLVideoElement) {
    button.addEventListener("pointerenter", (e) => {
      if (motion.matches && e.pointerType === "mouse") media.play().catch(() => {});
    });
    button.addEventListener("pointerleave", () => media.pause());
  }
  button.onclick = () => {
    const copy = media.cloneNode();
    preview.replaceChildren(copy);
    dialog.showModal();
    if (copy instanceof HTMLVideoElement) {
      media.pause();
      copy.controls = true;
      copy.loop = false;
      copy.muted = true;
      copy.play().catch(() => {});
    }
  };
}
dialog.onclick = (event) => {
  if (!(event.target instanceof HTMLVideoElement)) dialog.close();
};
dialog.onclose = () => preview.replaceChildren();
