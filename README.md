# GCSP E-Portfolio

A Solaris CDE-style portfolio site with four pages (Home, Experiences, Competencies, Contact). It's plain HTML and CSS with no build step, so any static host can serve it.

```
index.html   all page text (this is the file you edit most)
style.css    colors, fonts, layout
app.js       navigation, image viewer (no need to edit)
images/      your photos
```

To preview it, double-click `index.html` and it opens in your browser.

## Editing text

Open `index.html` in any editor (VS Code, Kate, or GitHub's web editor). Each page is a `<main class="workspace">` block, and each window is a `<section class="win">`.

Change the words between the tags and leave the tags alone:

```html
<p>This is a paragraph. Edit these words.</p>
```

Yellow placeholders look like `<mark class="todo">[...]</mark>`. Replace the whole `<mark>...</mark>` with your text, then search the file for `todo` to confirm none are left.

To rename a window, edit its title, e.g. `<h2 id="t-about">about_me.txt</h2>`.

## Adding images

1. Put the file in `images/`. Use lowercase names with no spaces, e.g. `suas-launch-2026.jpg`.
2. Point an `<img>` at it: `<img src="images/suas-launch-2026.jpg" alt="Describe what's in the photo">`.

**Your headshot:** save it as `images/headshot.jpg` and it appears on the Home page automatically.

**A gallery** (clicking any image opens it full size with Prev/Next). Paste this inside any window and add one `<figure>` per photo:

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

In `index.html`, find `<article class="entry" id="faem" data-file="faem_research">`. Copy everything from there to its closing `</article>` and paste the copy right after it. Then:

- change `id` to something short and unique, e.g. `id="suas"`
- change `data-file` to the name shown in the file list, e.g. `data-file="suas_competition"`
- replace the text and images

It appears in the `experiences/` list automatically. To link straight to it, use `#experiences/suas`.

On the Competencies page, light an area's lamp by changing `class="lamp"` to `class="lamp on"` and `class="st"` to `class="st on"`.

## Changing colors

Change the values at the top of `style.css`, e.g. `--desk` for the background or `--pink` for active title bars.

## Publishing on GitHub Pages (free)

1. On GitHub, create a new **public** repository, e.g. `gcsp-portfolio`.
2. On the empty repo page, click **uploading an existing file**. Drag in `index.html`, `style.css`, `app.js`, `README.md` and the `images` folder, then click **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, folder to **/ (root)**, and click **Save**.
4. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/gcsp-portfolio/`.

**Later edits:** open a file on GitHub, click the pencil icon, edit, and commit. To add images, open the `images` folder and choose **Add file → Upload files**. Changes go live in about a minute. You can also press `.` on the repo page to open a full editor in the browser.

The site is public, so check before posting unpublished research figures or anything personal.

## Showing it inside Google Sites

You can keep the UMBC Google Site as the address you submit and show this site inside it:

1. On a Google Sites page, choose **Insert → Embed → By URL**.
2. Paste the page's link, e.g. `https://YOUR-USERNAME.github.io/gcsp-portfolio/#experiences`.
3. Choose **Whole page**, insert it, and drag it full width and tall.

Now edits on GitHub show up on the Google Site automatically, with no more pasting code.

Page links: `#home`, `#experiences`, `#competencies`, `#contact`, and `#experiences/<id>` for one experience.
