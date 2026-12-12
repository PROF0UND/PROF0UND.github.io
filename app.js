/* Site behavior. You should not need to edit this file. */

/* ---------- where are we? (works at any folder depth, online or opened from disk) ---------- */
const ROOT = new URL(".", document.currentScript.src).href;
const here = location.href.split(/[?#]/)[0].slice(ROOT.length).replace(/\.html$/, "") || "index";
const [pageId, entryId] = here.split("/");

/* ---------- old one-page links (#experiences/faem) go to the new pages ---------- */
if (pageId === "index" && location.hash) {
  const [page, entry] = location.hash.slice(1).split("/");
  if (page === "experiences" && EXPERIENCES.some(e => e.id === entry)) location.replace(`${ROOT}experiences/${entry}.html`);
  else if (page !== "index" && PAGES.some(p => p.id === page)) location.replace(`${ROOT}${page}.html`);
}

/* ---------- front panel (bottom bar) ---------- */
document.querySelector(".desk").insertAdjacentHTML("beforeend", `
<nav class="panel" aria-label="Pages">
 <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
 <div class="ws-group">${PAGES.map((p, i) =>
  `<a class="ws" href="${ROOT}${p.id}.html"${p.id === pageId ? ' aria-current="page"' : ""}><b>${i + 1}</b>${p.name}</a>`).join("")}</div>
 <div class="clock" id="clock" aria-hidden="true">--:--</div>
</nav>`);

/* ---------- experience list ---------- */
document.querySelectorAll(".files").forEach(list => {
  const detailed = list.classList.contains("detailed");
  list.innerHTML = EXPERIENCES.map(e => `
<li><a href="${ROOT}experiences/${e.id}.html"${e.id === entryId ? ' aria-current="page"' : ""}>
 <span class="ico" aria-hidden="true">&#9636;</span><span>${e.file}${detailed ? `<span class="about">${e.title}<br>Competency: ${e.competency}</span>` : ""}</span></a></li>`).join("");
});

/* ---------- image viewer window ---------- */
document.body.insertAdjacentHTML("beforeend", `
<dialog class="win active viewer" id="viewer" aria-labelledby="t-viewer">
 <div class="title"><span class="mbtn" aria-hidden="true"></span><h2 id="t-viewer">image_viewer</h2><button class="tb close" id="v-close" aria-label="Close image viewer">&times;</button></div>
 <div class="body">
  <img id="v-img" alt="">
  <p class="caption" id="v-cap"></p>
  <div class="v-nav"><button class="btn" id="v-prev">&lt; Prev</button><span id="v-count"></span><button class="btn" id="v-next">Next &gt;</button></div>
 </div>
</dialog>`);

/* ---------- missing images show a placeholder ---------- */
const MISSING = ROOT + "images/missing.svg";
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
