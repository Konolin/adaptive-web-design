# Adaptive Web Design: word websites

**Finishing Hierarchy?** Everything you still have to do is in [NEXT-STEPS.md](NEXT-STEPS.md).

| Place | Content |
|---|---|
| `NEXT-STEPS.md` | Your steps: upload, test, form, defence |
| `sites/<word>/` | The website. This is what gets uploaded |
| `submission/<word>/form/` | The four screenshots for the form |
| `submission/<word>/` | Full-page pictures and Lighthouse results, for checking only |
| `docs/<word>/` | Your answers, interviews, research and the form texts for one word |
| `docs/templates/` | The two files to fill in for a new word |
| `docs/LESSONS.md` | What the corrections on the first site taught us |
| `docs/KNOWLEDGE-BASE.md` | The lectures, with one checklist |
| `docs/COURSE-CONTEXT.md` | The assignment, the form, the gallery and the technical setup |
| `docs/courses/` | The downloaded lecture pages |
| `tools/` | The checking tools |

## Start the next word

**You:**

1. Make a folder `docs/<word>/`. Copy `QUESTIONS.md` and `INTERVIEWS.md` from `docs/templates/` into it and fill them in. Ask your friends early, and ask for permission in the same message.
2. Write to Claude: "Build the site for `docs/<word>/QUESTIONS.md`, following README.md".
3. Claude shows you a list of examples. Mark each one keep, drop or unsure.

**Claude, in this order:**

1. Read `docs/LESSONS.md`, `docs/KNOWLEDGE-BASE.md` and `docs/COURSE-CONTEXT.md`.
2. Look for sites on the same word in the [gallery](https://www.cs.ubbcluj.ro/~sanda/resources/AWD/mq/2026-2027/), to avoid repeating them.
3. Research the word, above all in design history and daily life. Keep only facts whose source was opened. Write them to `docs/<word>/CONTEXT.md`.
4. Write `docs/<word>/OUTLINE.md`: the message in one sentence, 10 to 15 possible examples with one line each, the order of the parts, and what visitors can play with. **Stop and let the user choose.**
5. Build `sites/<word>/` in simple student English, starting from the table below.
6. Run the checks until there are no problems, click through everything interactive, and look at every part with `look.mjs`.
7. Go through the checklists in `docs/KNOWLEDGE-BASE.md`.
8. Write `docs/<word>/SUBMISSION.md`, with the same fields as the Hierarchy one.
9. Replace `NEXT-STEPS.md` with the steps for the new word. First move the old one to its `docs/<word>/` folder and fix its links.

No invented quotes, scores, hours or test devices. Imagined voices must be labelled as imagined.

### What to take from `sites/hierarchy/`

| Take | Change |
|---|---|
| `css/bootstrap.min.css` | Nothing |
| `<head>` of `index.html` | Title, description, `og:` texts, theme colour, and every value in the structured data |
| Skip link, header with menu and light or dark button, footer | The menu labels and the name of the page |
| `site.css`: type and space steps, dark mode, focus, reduced motion, more contrast, forced colours | The colours. Name them by role, for example `--c-main` and `--c-accent`: one main colour and one accent |
| `site.js`: the light or dark button, and the safe storage part | Leave out the rest |
| Bands for main parts, boxes for smaller parts | The look: another font, other shapes |

Leave behind: all Hierarchy drawings, the ten dots, the poster, the quiz questions and the images. The new word needs its own idea.

## Check a site

Needs Node, Java and Edge or Chrome. The first time, run `npm install` in `tools/`.

```
cd tools
node check.mjs hierarchy                  everything
node check.mjs hierarchy valid layout     only some parts: valid, layout, links, lighthouse
```

It checks HTML, CSS and structured data, sideways scrolling and accessibility at 320, 768, 1024 and 1600 px in light and dark, 200% zoom, content without JavaScript, all links, and Lighthouse. It also takes the form screenshots. It cannot replace WAVE, real phones or a person using the keyboard and the interactive parts.

Two helpers:

```
node look.mjs hierarchy design voices     pictures of single parts, by their id
python images.py photo.jpg hierarchy photo 600,1200     AVIF and JPEG files for srcset
```

## Upload

See part 2 of [NEXT-STEPS.md](NEXT-STEPS.md). It works the same way for every word, with another repository name.
