# GCSP E-Portfolio

A Solaris CDE-style portfolio site with four pages (Home, Experiences, Competencies, Contact). It's plain HTML and CSS with no build step, so any static host can serve it.

```
index.html          Home page
experiences.html    list of experiences (fills itself from site.js)
experiences/        one file per experience, e.g. faem.html
competencies.html   Competencies page
contact.html        Contact page
site.js             list of pages and experiences (edit when you add one)
style.css           colors, fonts, layout
app.js              bottom bar, image viewer (no need to edit)
images/             your photos
docs/               PDFs and their page images
```

To preview it, double-click `index.html` and it opens in your browser.

## Editing text

Open the page you want to change in any editor (VS Code, Kate, or GitHub's web editor). Each window is a `<section class="win">`.

Change the words between the tags and leave the tags alone:

```html
<p>This is a paragraph. Edit these words.</p>
```

To rename a window, edit its title, e.g. `<h2 id="t-about">about_me.txt</h2>`.

## Adding images

Save the photo in `images/` under the name below. Nothing else needs editing.

| Photo | File names |
|---|---|
| Headshot, About me | `headshot.jpg`, `about.jpg` (both added) |
| GCSP logo (Home) | `gcsplogo.jpg` (added) |
| Why I joined (Home) | `why-1.jpg` (large), `why-2.jpg` to `why-5.jpg` (photo strip) |
| Program areas (Home) | `research.jpg`, `globalperspectives.jpg`, `interdisciplinary.jpg`, `service.jpg`, `entrepenuer.jpg` (all added) |
| Failure-Aware Episodic Memory | `faem-1.jpg` (poster, added), `faem-2.jpg` (Results), `faem-3.jpg` (Presenting the research) |
| Autonomous Aircraft for SUAS | `skypiea.webp` (added), `suas-2.jpg` (The team), `suas-3.jpg` (Aerial map) |
| Post-Quantum Cryptography | `PQC.jpeg`, `PQC2.jpeg` (both added) |
| C2PA Certificate Revocation | `c2pa-1.jpg` (poster), `c2pa-workflow`, `-revocation`, `-enroll`, `-cpsa`, `-rkp` `.webp` (from the slides), `C2PA_team.jpg`, `withDrNeal.jpg` (all added) |
| Dynamic Thrust Test Stand | `thrust-stand-1.jpg` (board render, added), `thrust-stand-2.jpg` (schematic, added), `thrust-stand-3.jpg` (the stand) |
| Teaching ENES 101 | `ENES101_entireclass.jpg`, `ENES101Class.jpg` (also the cover), `enes101_comp.jpg` (all added) |

Photo 1 of each experience is also its cover on the Experiences page, unless its line in `site.js` sets `cover: "name.jpg"`. Adding `link: "https://..."` to that line makes the thumbnail open another site. When you open the site on your computer, empty spots show the file name they need. Online, empty gallery spots are hidden.

**A gallery** (clicking any image opens it full size with Prev/Next). Paste this inside any window and add one `<figure>` per photo (use `../images/` in an experience file):

```html
<div class="gallery">
  <figure>
    <img src="images/photo-1.jpg" alt="What the photo shows">
    <figcaption>Short caption</figcaption>
  </figure>
  <figure>
    <img src="images/photo-2.jpg" alt="What the photo shows">
    <figcaption>Short caption</figcaption>
  </figure>
</div>
```

**Image tips**
- File names are case-sensitive once the site is online, so `Photo.JPG` and `photo.jpg` are different files.
- Convert iPhone `.HEIC` photos to `.jpg` first, since most browsers can't show HEIC.
- Resize photos to about 1600 px on the long side so pages load fast. With ImageMagick:
  `mogrify -resize 1600x1600\> -quality 82 images/*.jpg`

## Scrolling documents (slides, reports)

`experiences/c2pa.html` shows slides and a report in scrolling windows. Each page is an image, e.g. `docs/c2pa/slide-1.webp`, and the window's `data-count` is the number of pages. If you change a PDF, its page images need to be exported again:

`pdftoppm -r 150 -png docs/c2pa-report.pdf page`, then convert each to `.webp`.

## Alt text

Every image needs an `alt="..."` that says what it shows, for people who use screen readers. Update it when you swap a photo. Cover photos use `alt` in `site.js`. Slides and report pages use the two lists at the bottom of `experiences/c2pa.html`.

## Adding an experience

1. Copy `experiences/faem.html` to a new file in the same folder, e.g. `experiences/robot.html`.
2. In the copy, change the `<title>`, the description, the hidden `<h1>`, the window title (`faem_research.txt`), the text, and the image names.
3. In `site.js`, add a line to `EXPERIENCES`. The `id` must match the file name, and the cover photo is `images/<id>-1.jpg`:

```js
{ id: "robot", file: "robot_project", title: "Robot Project", tag: "Hardware" },
```

It then appears in every experience list automatically. To show it in a program area popup on Home too, add its `id` to that area under `AREAS` in `site.js`. An area with an empty list says "Coming soon".

On the Competencies page, light an area's lamp by changing `class="lamp"` to `class="lamp on"` and `class="st"` to `class="st on"`.

## Adding a page

Copy `contact.html` to a new file, e.g. `resume.html`, change its `<title>`, hidden `<h1>`, `<main>` label and contents, then add `{ id: "resume", name: "Resume" },` to `PAGES` in `site.js`. The button appears on every page.

## Changing colors

Change the values at the top of `style.css`, e.g. `--desk` for the background or `--pink` for active title bars.

## If a change doesn't show up

Browsers keep old copies of `style.css`, `site.js` and `app.js` for a while. Press **Ctrl+Shift+R** to reload without them. To make every visitor get the new copy at once, raise the number in `?v=12` (to `?v=13`, and so on) in all the HTML files.

## Publishing on GitHub Pages (free)

1. On GitHub, create a new **public** repository, e.g. `gcsp-portfolio`.
2. On the empty repo page, click **uploading an existing file**. Drag in everything in this folder except your resume (it has your phone number on it), including the `experiences`, `images` and `docs` folders, then click **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, folder to **/ (root)**, and click **Save**.
4. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/gcsp-portfolio/`.

**Later edits:** open a file on GitHub, click the pencil icon, edit, and commit. To add images, open the `images` folder and choose **Add file → Upload files**. Changes go live in about a minute. You can also press `.` on the repo page to open a full editor in the browser.

The site is public, so check before posting unpublished research figures or anything personal.

## Showing it inside Google Sites

You can keep the UMBC Google Site as the address you submit and show this site inside it:

1. On a Google Sites page, choose **Insert → Embed → By URL**.
2. Paste the page's link, e.g. `https://YOUR-USERNAME.github.io/gcsp-portfolio/experiences.html`.
3. Choose **Whole page**, insert it, and drag it full width and tall.

Now edits on GitHub show up on the Google Site automatically, with no more pasting code.

Page links: `index.html`, `experiences.html`, `competencies.html`, `contact.html`, and `experiences/<id>.html` for one experience. Old links such as `#experiences/faem` still work and redirect to the new pages.
