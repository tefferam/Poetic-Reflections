# Poetic Reflections

Source files for poeticreflections.ca: poetry, essays and reflections.

## What's in here

| File / folder      | What it is                                             |
|--------------------|--------------------------------------------------------|
| `index.html`       | The main page: hero, selected poems, essays, art, contact |
| `blog/index.html`  | The "All poems" page                                   |
| `style.css`        | All colors, fonts and layout (one file for every page) |
| `poems.js`         | Indents wrapped poem lines on phones (no need to edit) |
| `images/`          | Put artwork images here                                |

## Common edits

**Add a poem:** in `blog/index.html` (and `index.html` if you want it featured),
copy a whole `<article class="poem">...</article>` block and change the title,
lines and "Of..." tag. Type line breaks normally; they display exactly as typed.

**Add an essay:** in `index.html`, fill in the `[brackets]` in the Essays section,
or copy a `<li>...</li>` block to add another.

**Show artwork:** upload images to `images/`, then follow the note in the
Art section of `index.html` to switch on the gallery.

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
