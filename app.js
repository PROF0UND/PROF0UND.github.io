/* Site behavior. You should not need to edit this file. */
document.documentElement.classList.remove("no-js");

/* ---------- missing images show a placeholder ---------- */
const MISSING = "images/missing.svg";
function fallback(img){
  if (img.dataset.missing) return;
  img.dataset.missing = "1";
  img.dataset.orig = img.getAttribute("src");
  img.title = "Missing file: " + img.getAttribute("src");
  img.src = MISSING;
}
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => fallback(img));
  if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) fallback(img);
});

/* ---------- experiences: file list built from <article class="entry"> ---------- */
const entries = [...document.querySelectorAll("#detail .entry")];
const fileList = document.getElementById("file-list");
const detailTitle = document.getElementById("t-detail");
entries.forEach(a => {
  const li = document.createElement("li");
  const b = document.createElement("button");
  b.dataset.id = a.id;
  b.innerHTML = `<span class="ico" aria-hidden="true">&#9636;</span>${a.dataset.file || a.id}`;
  b.addEventListener("click", () => { location.hash = "experiences/" + a.id; });
  li.appendChild(b);
  fileList.appendChild(li);
});
function showEntry(id){
  if (!entries.length) return;
  const current = entries.find(a => a.id === id) || entries[0];
  entries.forEach(a => a.hidden = a !== current);
  detailTitle.textContent = (current.dataset.file || current.id) + ".txt";
  fileList.querySelectorAll("button").forEach(b => b.setAttribute("aria-current", String(b.dataset.id === current.id)));
}

/* ---------- pages (hash navigation: #home, #experiences, #experiences/faem ...) ---------- */
const pages = [...document.querySelectorAll(".workspace")].map(w => w.id);
function route(){
  let [page, sub] = location.hash.replace(/^#/, "").split("/");
  if (!pages.includes(page)) page = pages[0];
  pages.forEach(p => document.getElementById(p).classList.toggle("on", p === page));
  document.querySelectorAll(".ws").forEach(a => {
    if (a.getAttribute("href") === "#" + page) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (page === "experiences") showEntry(sub);
  document.getElementById(page).scrollTop = 0;
}
window.addEventListener("hashchange", route);
route();

/* ---------- windows: click to focus, button to collapse ---------- */
document.querySelectorAll(".workspace .win").forEach(w => {
  w.addEventListener("mousedown", () => {
    w.parentElement.querySelectorAll(".win").forEach(o => o.classList.remove("active"));
    w.classList.add("active");
  });
});
document.querySelectorAll("button.tb.min").forEach(b => b.addEventListener("click", () => {
  const collapsed = b.closest(".win").classList.toggle("collapsed");
  b.setAttribute("aria-expanded", String(!collapsed));
}));

/* ---------- galleries + image viewer ---------- */
const viewer = document.getElementById("viewer");
const vImg = document.getElementById("v-img");
const vCap = document.getElementById("v-cap");
const vCount = document.getElementById("v-count");
const vTitle = document.getElementById("t-viewer");
let group = [], index = 0;

function show(i){
  index = (i + group.length) % group.length;
  const fig = group[index];
  const img = fig.querySelector("img");
  const cap = fig.querySelector("figcaption");
  vImg.src = img.src;
  vImg.alt = img.alt;
  vCap.innerHTML = cap ? cap.innerHTML : "";
  vCount.textContent = group.length > 1 ? `${index + 1} / ${group.length}` : "";
  vTitle.textContent = "image_viewer: " + (img.dataset.orig || img.getAttribute("src") || "").split("/").pop() + (img.dataset.missing ? " (missing)" : "");
  document.getElementById("v-prev").hidden = document.getElementById("v-next").hidden = group.length < 2;
}
document.querySelectorAll(".gallery").forEach(gal => {
  const figs = [...gal.querySelectorAll("figure")];
  figs.forEach((fig, i) => {
    const img = fig.querySelector("img");
    if (!img) return;
    const btn = document.createElement("button");
    btn.className = "open";
    btn.setAttribute("aria-label", "Open image: " + (img.alt || "image"));
    img.replaceWith(btn);
    btn.appendChild(img);
    btn.addEventListener("click", () => { group = figs; show(i); viewer.showModal(); });
  });
});
document.getElementById("v-prev").addEventListener("click", () => show(index - 1));
document.getElementById("v-next").addEventListener("click", () => show(index + 1));
document.getElementById("v-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(index - 1);
  if (e.key === "ArrowRight") show(index + 1);
});

/* ---------- clock ---------- */
function tick(){
  document.getElementById("clock").textContent =
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
tick(); setInterval(tick, 30000);
