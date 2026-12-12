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
```

To preview it, double-click `index.html` and it opens in your browser.

## Editing text

Open the page you want to change in any editor (VS Code, Kate, or GitHub's web editor). Each window is a `<section class="win">`.

Change the words between the tags and leave the tags alone:

```html
<p>This is a paragraph. Edit these words.</p>
```

Yellow placeholders look like `<mark class="todo">[...]</mark>`. Replace the whole `<mark>...</mark>` with your text, then search the folder for `class="todo"` to confirm none are left.

To rename a window, edit its title, e.g. `<h2 id="t-about">about_me.txt</h2>`.

## Adding images

1. Put the file in `images/`. Use lowercase names with no spaces, e.g. `suas-launch-2026.jpg`.
2. Point an `<img>` at it: `<img src="images/suas-launch-2026.jpg" alt="Describe what's in the photo">`.

Files inside `experiences/` are one folder down, so their image paths start with `../`: `<img src="../images/suas-launch-2026.jpg" ...>`.

**Your headshot:** save it as `images/headshot.jpg` and it appears on the Home page automatically.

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
- A missing or misspelled file shows an "IMAGE NOT FOUND" box, which makes typos easy to spot.

## Adding an experience

1. Copy `experiences/faem.html` to a new file in the same folder, e.g. `experiences/suas.html`.
2. In the copy, change the `<title>`, the description, the window title (`faem_research.txt`), the text, and the images.
3. In `site.js`, add a block to `EXPERIENCES`. The `id` must match the file name:

```js
{
  id: "suas",
  file: "suas_competition",
  title: "SUAS Competition",
  competency: "Interdisciplinarity",
},
```

It then appears in every experience list automatically.

On the Competencies page, light an area's lamp by changing `class="lamp"` to `class="lamp on"` and `class="st"` to `class="st on"`.

## Adding a page

Copy `contact.html` to a new file, e.g. `resume.html`, change its `<title>`, hidden `<h1>`, `<main>` label and contents, then add `{ id: "resume", name: "Resume" },` to `PAGES` in `site.js`. The button appears on every page.

## Changing colors

Change the values at the top of `style.css`, e.g. `--desk` for the background or `--pink` for active title bars.

## Publishing on GitHub Pages (free)

1. On GitHub, create a new **public** repository, e.g. `gcsp-portfolio`.
2. On the empty repo page, click **uploading an existing file**. Drag in everything in this folder, including the `experiences` and `images` folders, then click **Commit changes**.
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
