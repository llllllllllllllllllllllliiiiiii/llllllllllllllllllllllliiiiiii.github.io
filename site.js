// Гифки (короткие ролики без звука) стоят на первом кадре, если в системе включено «Уменьшение движения».
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video.gif").forEach((v) => { v.autoplay = false; v.pause(); v.controls = !v.closest("a"); });
}

// Видео YouTube и Vimeo подгружаются только после нажатия. Без JavaScript ссылка ведёт на сам ролик.
document.querySelectorAll(".play").forEach((a) => {
  a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const f = document.createElement("iframe");
    f.src = a.dataset.embed;
    f.title = "Video";
    f.allow = "autoplay; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    a.replaceWith(f);
    f.focus();
  });
});

// Фильтр по типу работы в индексе.
const buttons = [...document.querySelectorAll(".filter button")];
const rows = [...document.querySelectorAll(".table li")];
buttons.forEach((b) => {
  b.addEventListener("click", () => {
    buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const t = b.dataset.type;
    rows.forEach((r) => { r.hidden = t !== "" && !r.dataset.types.split("|").includes(t); });
  });
});
