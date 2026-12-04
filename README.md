# Poetic Reflections

Source files for poeticreflections.ca: poetry, reflections and art.

## What's in here

| File               | What it is                                                  |
|--------------------|-------------------------------------------------------------|
| `index.html`       | Home page: intro, links to the three sections, contact form |
| `poems.html`       | All poems                                                   |
| `reflections.html` | All reflections                                             |
| `art.html`         | The art quote and gallery                                   |
| `style.css`        | All colors, fonts and layout (one file for every page)      |
| `poems.js`         | Indents wrapped poem lines on phones (no need to edit)      |
| `gallery.js`       | Art page slideshow and click-to-enlarge viewer (no need to edit) |

## Common edits

**Add a poem:** in `poems.html`, copy a whole `<article class="poem">...</article>`
block, give it a new `id`, and change the title, lines and "Of..." tag. Type line
breaks normally; they display exactly as typed. Then add a line for it in the
contents list at the top of the page.

**Add a reflection:** in `reflections.html`, fill in the `[brackets]`, or copy an
`<article>` block (and a matching `<li>` in the list at the top) to add another.

**Add artwork:**
1. On GitHub, click **Add file → Create new file**, type `images/notes.md`,
   write anything in the box, and commit. This creates the `images` folder.
2. Open the `images` folder, click **Add file → Upload files**, and upload your pictures.
3. In `art.html`, copy a `<figure>...</figure>` block in the gallery and change the
   file name and label. The slideshow and viewer pick it up automatically.

Tip: keep image file names lowercase with no spaces (e.g. `blue-study.jpg`).

**Change colors or fonts:** edit the variables at the top of `style.css`.

## Contact form

A static site can't send email by itself, so the form posts to Formspree (free tier):

1. Sign up at formspree.io and create a new form.
2. Copy the form's ID (the code at the end of a link like `https://formspree.io/f/abcdwxyz`).
3. In `index.html`, replace `YOUR_FORM_ID` with that code.

Messages then arrive in your email. The hidden "Leave this empty" field catches spam bots.

## Publishing

Every time you commit a change to this repo, Porkbun's GitHub Connect
redeploys the live site automatically.
