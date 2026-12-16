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

/* ---------- experience lists: small (.files) and photo cards (.cards) ---------- */
document.querySelectorAll(".files").forEach(list => {
  list.innerHTML = EXPERIENCES.map(e => `
<li><a href="${ROOT}experiences/${e.id}.html"${e.id === entryId ? ' aria-current="page"' : ""}><span class="ico" aria-hidden="true">&#9636;</span>${e.file}</a></li>`).join("");
});
const cards = list => list.map(e => `
<li><a href="${e.link || `${ROOT}experiences/${e.id}.html`}"${e.link ? ' target="_blank" rel="noopener"' : ""}><img src="${ROOT}images/${e.cover || `${e.id}-1.jpg`}" alt="${e.alt || ""}"><strong>${e.title}</strong><span>${e.tag}${e.link ? ` <i aria-hidden="true">&#8599;</i><em class="sr-only">(opens in a new tab)</em>` : ""}</span></a></li>`).join("");
document.querySelectorAll(".cards:not(.areas)").forEach(list => { list.innerHTML = cards(EXPERIENCES); });

/* ---------- program area popups (Home) ---------- */
document.querySelectorAll("[data-area]").forEach(link => {
  const area = AREAS.find(a => a.id === link.dataset.area);
  if (!area) return;
  const items = area.show.map(id => EXPERIENCES.find(e => e.id === id)).filter(Boolean);
  document.body.insertAdjacentHTML("beforeend", `
<dialog class="win active popup" aria-labelledby="t-area-${area.id}">
 <div class="title"><span class="mbtn" aria-hidden="true"></span><h2 id="t-area-${area.id}">${area.name}</h2><button class="tb close" aria-label="Close ${area.name}">&times;</button></div>
 <div class="body">${items.length ? `<ul class="cards">${cards(items)}</ul>` : `<p class="soon">Coming soon</p>`}</div>
</dialog>`);
  const popup = document.body.lastElementChild;
  link.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    popup.showModal();
  });
  popup.querySelector(".close").addEventListener("click", () => popup.close());
  popup.addEventListener("click", e => { if (e.target === popup) popup.close(); });
});

/* ---------- scrolling document windows: one image per page ---------- */
document.querySelectorAll(".pages").forEach(box => {
  const { src, count, label, alts } = box.dataset;
  const texts = alts ? JSON.parse(document.getElementById(alts).textContent) : [];
  box.innerHTML = Array.from({ length: Number(count) }, (_, i) =>
    `<figure><img src="${ROOT}${src}${i + 1}.webp" alt="${label} ${i + 1} of ${count}${texts[i] ? ": " + texts[i].replace(/"/g, "&quot;") : ""}" loading="lazy"></figure>`).join("");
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

/* ---------- missing images ----------
   On your computer: a box showing the file name to add to images/.
   Online: gallery photos that don't exist yet are hidden, other spots show a plain picture icon. */
const LOCAL = ["", "localhost", "127.0.0.1"].includes(location.hostname);
function placeholder(name){
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#e6e3f0"/><g transform="translate(148 ${name ? 70 : 105})"><rect width="104" height="84" fill="#6b6784"/><rect x="4" y="4" width="96" height="14" fill="#7b5ea0"/><rect x="4" y="18" width="96" height="62" fill="#bab6c9"/><circle cx="28" cy="36" r="9" fill="#e0a030"/><path d="M8 76 40 44 58 60 74 48 96 76z" fill="#6a7fa8"/></g><text x="200" y="196" text-anchor="middle" font-family="monospace" font-weight="700" font-size="22" fill="#1f1b2e">${name}</text></svg>`);
}
function fallback(img){
  if (img.dataset.missing) return;
  const name = img.getAttribute("src").split("/").pop();
  const fig = img.closest(".gallery figure");
  img.dataset.missing = "1";
  img.dataset.orig = name;
  if (fig && !LOCAL) fig.hidden = true;
  img.src = placeholder(LOCAL ? name : "");
}
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => fallback(img));
  if (img.loading !== "lazy" && img.complete && img.naturalWidth === 0 && img.getAttribute("src")) fallback(img);
});

/* ---------- windows: click to focus, button to collapse ---------- */
document.querySelectorAll(".workspace .win").forEach(w => {
  w.addEventListener("mousedown", () => {
    w.closest(".grid").querySelectorAll(".win").forEach(o => o.classList.remove("active"));
    w.classList.add("active");
  });
});
document.querySelectorAll("button.tb.min").forEach(b => b.setAttribute("aria-label", "Show or hide " + b.closest(".title").querySelector("h2").textContent));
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
  viewer.classList.toggle("reading", !!fig.closest(".pages, .poster"));
  viewer.scrollTop = 0;
  vImg.src = img.src;
  vImg.alt = img.alt;
  vCap.innerHTML = cap ? cap.innerHTML : "";
  vCount.textContent = group.length > 1 ? `${index + 1} / ${group.length}` : "";
  vTitle.textContent = "image_viewer: " + (img.dataset.orig || img.getAttribute("src") || "").split("/").pop() + (img.dataset.missing ? " (missing)" : "");
  document.getElementById("v-prev").hidden = document.getElementById("v-next").hidden = group.length < 2;
}
document.querySelectorAll(".gallery").forEach(gal => {
  gal.querySelectorAll("figure").forEach(fig => {
    const img = fig.querySelector("img");
    if (!img) return;
    const btn = document.createElement("button");
    btn.className = "open";
    btn.setAttribute("aria-label", "Open image: " + (img.alt || "image"));
    img.replaceWith(btn);
    btn.appendChild(img);
    btn.addEventListener("click", () => {
      group = [...gal.querySelectorAll("figure:not([hidden])")];
      show(group.indexOf(fig));
      viewer.showModal();
    });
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
