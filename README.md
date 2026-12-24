# Poetic Reflections

Source files for poeticreflections.ca: poetry, reflections and art.

## What's in here

| File               | What it is                                                  |
|--------------------|-------------------------------------------------------------|
| `index.html`       | Home page: intro and links to the three sections            |
| `poems.html`       | All poems                                                   |
| `reflections.html` | All reflections                                             |
| `art.html`         | The art quote and gallery                                   |
| `style.css`        | All colors, fonts and layout (one file for every page)      |
| `poems.js`         | Indents wrapped poem lines on phones (no need to edit)      |
| `gallery.js`       | Art page slideshow and click-to-enlarge viewer (no need to edit) |
| `about.html`       | About me page, with the contact form at the bottom          |
| `book.html`        | Get the book page (cover is `images/book-cover.jpg`)        |
| `theme.js`         | The sun/moon button for light and dark mode (no need to edit) |
| `favicon.ico`, `icon-*.png`, `apple-touch-icon.png` | Your tree logo as the icon in browser tabs and on phone home screens |
| `share-image.png`  | The picture shown when the site's link is shared (messages, social media) |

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

**Change colors or fonts:** edit the variables at the top of `style.css`. The first
block is dark mode (the default); the `[data-theme="light"]` block below it is light mode.
If a change doesn't show up, your browser may be using a saved copy: in every page's
`<head>`, bump the number in `style.css?v=7` (e.g. to `?v=7`) so browsers fetch the new file.

## Book link

When the book can be bought, open `book.html`, find the line "Will be available to
purchase soon", and replace it with a button, e.g.
`<a class="btn solid" href="PASTE-THE-LINK-HERE">Buy the book</a>`.

## Contact form

A static site can't send email by itself, so the form posts to FormSubmit (free, no account):
messages go to the email address in the form's `action` in `about.html`.

- The very first message triggers a confirmation email from FormSubmit. Click
  "Activate form" in it once; after that, every message arrives in your inbox.
- To change the address, edit `https://formsubmit.co/your@email.com` in `about.html`.
- To hide the address, use the random string FormSubmit emails you after activation
  in place of the email (e.g. `https://formsubmit.co/abc123...`).

The hidden "Leave this empty" field catches spam bots.

## Publishing

Every time you commit a change to this repo, Porkbun's GitHub Connect
redeploys the live site automatically.
