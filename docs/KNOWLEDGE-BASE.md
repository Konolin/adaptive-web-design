# Adaptive Web Design: knowledge base

What the lectures ask for, organised for building. Works for any word. Grading, the submission form and colleagues' projects are in [COURSE-CONTEXT.md](COURSE-CONTEXT.md).

## Coverage

| Lecture | Status |
|---|---|
| 1 Introduction | Complete |
| 2 Content first | Complete |
| 3 Standards and accessibility | Complete |
| 4 HTML, CSS and layout | Complete |
| 5 Typography | **Text missing.** Only the pictures were saved |
| 6 Colour | Complete |
| 7 Images and media | Complete |
| 8 Visual design and design systems | Complete |

The slides are at `https://www.cs.ubbcluj.ro/~sanda/teaching/subject/AWD/<number>/` (login needed). Lectures 3, 4, 6, 7 and 8 each end with a slide called "For your word page". Lecture 2 has "Your word, in this order". These are the closest thing to official requirements.

Text marked *Our stack* is my advice for Bootstrap, not lecture content.

---

## 1. Master checklist

### From the assignment (the most important list)

- [ ] What the word means to you, to other people, and formally: definitions and origin
- [ ] A specific context, then wider, unlikely, even impossible ones
- [ ] Derived forms of the word
- [ ] Something to try, break or rearrange
- [ ] Words, images, symbols, colours and shapes. Video if it helps
- [ ] Basic SEO: title, description, headings
- [ ] Structured data (JSON-LD, schema.org `WebPage` with `about` as a `DefinedTerm`)

### From lecture 2: your word, in this order

- [ ] Why: the message, in one sentence
- [ ] What: a list of the content (text, images, video)
- [ ] Structure: group and label it
- [ ] Sketch the small-screen version, then code

### From lecture 3: standards and accessibility

- [ ] Valid HTML and CSS
- [ ] Headings in order, landmarks, `lang`
- [ ] `alt` text, labels, links that make sense alone
- [ ] Contrast checked, keyboard tested, zoom 200%

### From lecture 4: layout

- [ ] One column first; add layout only where it helps
- [ ] `max-width` on text; relative units
- [ ] Images: `max-width: 100%; height: auto`
- [ ] One Grid or Flexbox for cards or a gallery
- [ ] Tested at 320 px and 200%, with the keyboard

### From lecture 6: colour

- [ ] A dominant colour, one accent, tinted neutrals
- [ ] Palette as custom properties, **named by role** (`--brand`, not `--blue`)
- [ ] Every text pair at least 4.5 : 1, controls at least 3 : 1
- [ ] Not by colour alone: an icon or text with every state
- [ ] Dark mode, if it costs only a few lines

### From lecture 7: images and media

- [ ] Every image has `alt`, `width` and `height`
- [ ] The main image uses `srcset` and `sizes`; `<picture>` if the crop must change
- [ ] WebP or AVIF with a JPEG fallback; SVG for icons
- [ ] Images below the fold load lazily; the first-screen image does not
- [ ] No text inside images
- [ ] Captions for any video

### From lecture 8: visual design

- [ ] Three adjectives, written down
- [ ] A mood board: 8-10 images, sources noted
- [ ] A style tile, then the tokens in `:root`
- [ ] A style guide page, with every component state
- [ ] C.R.A.P. check and squint test done

### From lecture 5: typography

- [ ] Unknown until the slide text is added

---

## 2. Process: the order of work

Lecture 8 places the look **last, on purpose**: "Stay away from visual design until everything else is planned" ([Web Style Guide](https://www.webstyleguide.com/wsg3/1-process/9-general-advice.html)).

| Step | Output | Covered in |
|---|---|---|
| 1. Content | The word page text | Lectures 2, 5-7 |
| 2. Structure | What goes where, by card sorting | Seminar 2 |
| 3. Layout | Paper wireframes | Seminar 3 |
| 4. Look | Three words, mood board, style tile, tokens | Lecture 8 |

- Go from cheap to final: sketch, wireframe, mood board, style tile, mock-up, prototype. Decide big things while change is cheap. A finished look too early stops the discussion.
- A lecture 2 diagram shows a loop, "starting mobile first": user research, content strategy, then sketch, wireframe, visual design, prototype, test, and around again.
- Another lecture 2 diagram is an iceberg. Responsive design is only the visible tip. Below it are feature detection, performance, content strategy, conditional loading, touch, platform optimisation and ergonomics.

**Lecture 1, the idea.** One page, many visitors: a phone on a slow network, a big monitor in a dark room, a screen reader user, someone who gets motion sick, a reader who only knows Romanian. Ask for each: what should change, and what must not?

| Kind | Adapts to | Example |
|---|---|---|
| Responsive | Viewport | Fluid grid |
| Adaptive | Device, network, preferences | Dark mode, `srcset` |
| Personalised | The user | Recommendations |

**Lecture 1, principles.** Progressive enhancement. Content first, then layout. Fluid instead of fixed. Structure, presentation and behaviour kept apart. If one layer fails, the page still works. Respect the user's settings and do not guess the device.

**Lecture 2, content first.** The most important thing in a page is the content: message plus functionality. Ask why, then what, then how. Use real content, never "lorem ipsum". The teacher shows blurred pages: layout, colour and contrast survive the blur, the message does not.

---

## 3. Finding the look

**Three words.** How should a visitor feel? Pick three adjectives, for example calm, precise, playful, warm, serious, surprising. Every later choice must fit all three.

**Mood board.**
1. Write the three words at the top.
2. Collect 20-30 images fast, not only from websites.
3. Cut to 8-10. Remove whatever fails one of the words.
4. Name what they share: colours, shapes, light, type.

It is a direction, not a design. Note the source of each image.

**Style tile.** Fonts, colours, buttons, links and texture, with no layout and no real page ([Style Tiles](https://alistapart.com/article/style-tiles-and-how-they-work/)).

**Test it.** Ask someone to guess your three words from two fonts and three colours.

---

## 4. Principles

**C.R.A.P.** (Robin Williams, *The Non-Designer's Design Book*)

| Principle | Rule |
|---|---|
| Contrast | If two things differ, make them very different |
| Repetition | Repeat colours, fonts and shapes, so pages belong together |
| Alignment | Every element lines up with something on the page |
| Proximity | What belongs together stands together |

**Visual hierarchy**
- Decide what is read first, second, third.
- Tools: size, weight, colour, space, position.
- One thing first: "if everything is bold, nothing is".
- Squint test: blur your eyes. What stays visible?

**Colour** (lecture 6)
- Colour identifies, organises and sets a mood. It must never be the only carrier of information. About 1 in 12 men of Northern European descent see colours differently.
- Plan: one dominant colour, neutrals, one accent used sparingly, and states with an icon. Fewer colours are more consistent.
- Most of a page is neutral. Contrast and hierarchy come from the neutrals, not from the brand colour. Give them a hint of the main hue.
- Build a scale from one hue by changing lightness. The example uses 95, 88, 78, 66, 53, 40, 29, 20 and 12.
- Harmonies: complementary (+180°), analogous (±30°), triadic (+120°, +240°), split-complementary (+150°, +210°).
- HSL is quick and familiar. OKLCH gives even steps and predictable contrast. All current browsers know both.
- Contrast: 4.5 : 1 for text, 3 : 1 for large text (24 px, or 18.7 px bold) and for borders, icons and focus. Measure it. Light grey and amber on white fail.
- Strong colours of equal brightness side by side are hard to look at, for example red on blue.
- Dark mode is not an inversion: dark grey instead of black, lighter and softer accents, and every pair measured again. `color-scheme: light dark` with `light-dark()` is the short way.
- Meanings differ between cultures: white for mourning in traditional China, red for luck there and for danger in the West. "Blue kills appetite" is mostly a myth.
- Test in greyscale and with the colour vision emulation in DevTools.

**Typography** (lecture 5, from its pictures only)
- Families: serif (old style, transitional, modern, slab), sans serif (grotesque, humanist, geometric), script, and others such as blackletter or typewriter.
- Roles: display fonts for headlines, text fonts for long reading, or one "workhorse" family with many weights and widths. Fonts with thin strokes fade at text size.
- The mood must fit the content. The same words look very different in Bodoni, Comic Neue, Oswald or Rye.
- Check that I, l, 1 and O, 0 look different, and that Romanian ă â î ș ț exist.
- Free fonts named: EB Garamond, Libre Baskerville, Libre Caslon, Bodoni Moda, Jost, Arimo, Roboto, Inter, Atkinson Hyperlegible, Source Serif 4, Abril Fatface.
- Good for design history: Gutenberg about 1455, Jenson 1470, Garamond 1530s, Baskerville 1757, Bodoni 1790s, Futura 1927, Times New Roman 1932, Helvetica 1957, Verdana and Georgia 1996.

---

## 5. A small design system

"Decide once, use everywhere." The expected size is **one CSS file and one page**.

**Tokens** hold colours, fonts, sizes and spacing. Use a scale, not random numbers. The lecture uses × 1.25 per step.

```css
:root {
  --c-text: #3a2a20;   --c-brand: #7a3b1d;
  --f-head: "Fraunces", Georgia, serif;
  --step-2: 1.563rem;  --space-2: 1rem;
}
h2 { color: var(--c-brand); font-size: var(--step-2); }
```

**Build small to large**: atoms (label, input, button), molecule (search form), organism (header), template (layout), page (real content). Test a part once, reuse it everywhere ([Atomic Design](https://atomicdesign.bradfrost.com/chapter-2/)).

**States.** Design them all:

| Component | States |
|---|---|
| Button | default, `:hover`, `:focus-visible`, `:active`, `:disabled` |
| Form field | empty, focus, error, valid |

Focus must be visible ([WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)). Errors need words, not only red ([WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)).

**The style guide page** shows:
- colours with their names
- headings `h1` to `h4`, text, links, lists
- buttons and fields in all states
- a card and the header

Check it in light and dark, at 320 px and at 1600 px.

*Our stack:* define our own tokens and feed them into Bootstrap's `--bs-*` variables, so there is one source of truth.

---

## 6. Images

### Rules

- `alt`, `width` and `height` always. The size attributes reserve space, so the page does not jump.
- CSS: `max-width: 100%; height: auto`.
- Content goes in `<img>` with `alt`. Decoration goes in CSS backgrounds.
- `loading="lazy"` below the fold only. For the main image use `fetchpriority="high"`.
- Find the lowest quality that still looks right. In the lecture's test, JPEG 60 looked like JPEG 90 at about half the size.
- A phone that gets the desktop file downloaded 14 times too much in the lecture's example.

### Which format

| Content | Format |
|---|---|
| Photo | AVIF or WebP, with JPEG as fallback |
| Icon, logo, diagram | SVG |
| Screenshot, flat colours, transparency | PNG or lossless WebP |
| Animation | Video, not GIF (a 1.8 MB GIF became 0.48 MB) |
| Never | BMP, ICO, or text inside an image |

### Same picture, several sizes

The browser chooses. `w` is the file's real width. In `sizes`, the first true condition wins.

```html
<img src="swing-400.jpg"
     srcset="swing-200.jpg 200w, swing-400.jpg 400w, swing-800.jpg 800w"
     sizes="(max-width: 600px) 100vw, 50vw"
     width="800" height="600" alt="A kettlebell swing">
```

### Another crop or another format

The first matching `source` is used. `img` comes last, is the fallback and carries the `alt`. Use `media` only for a different crop.

```html
<picture>
  <source media="(width < 800px)" srcset="hiker-portrait.jpg">
  <source media="(width >= 800px)" srcset="hiker-wide.jpg">
  <img src="hiker-wide.jpg" alt="A hiker on a hill">
</picture>

<picture>
  <source srcset="photo.avif" type="image/avif">
  <source srcset="photo.webp" type="image/webp">
  <img src="photo.jpg" width="800" height="600" alt="…">
</picture>
```

### Fit a box

`object-fit: cover` crops to fill, `contain` fits inside. Use it with `aspect-ratio`, for example `16 / 9`.

### Alt text

| Image | Alt |
|---|---|
| Informative | What it conveys |
| Decorative | `alt=""` |
| Link or button | The destination or action |

No "image of". Do not repeat the caption. The right text depends on the page: a page about Esperanto should mention that a postcard's caption is in Esperanto.

### Icons

```html
<button type="button" aria-label="Search">
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
       fill="none" stroke="currentColor" stroke-width="2">…</svg>
</button>
```

- `currentColor` makes the icon take the text colour.
- An icon next to a word gets `aria-hidden="true"`. An icon alone needs a name on its control.
- Icons are not universal. ✓ can mark a wrong answer in Japan. Pair an icon with a word.

---

## 7. Video and audio

Only relevant if the site has any.

- Use `controls`, a `poster`, `width` and `height`, and `preload="metadata"` or `"none"`.
- Captions are required for recorded video with sound (WCAG 1.2.2, level A). Include the speaker and meaningful sounds. Also provide a transcript or audio description (1.2.3). Check automatic captions.
- Autoplay: only silent decoration, with `autoplay muted loop playsinline`. Movement over 5 seconds needs a pause control (WCAG 2.2.2). Respect `prefers-reduced-motion`.
- A YouTube embed loads about 1 MB before play. Better: show a picture with ▶ and load the player on click, or host a small file yourself.

```html
<video controls preload="none" poster="mic-poster.jpg" width="1280" height="720">
  <source src="mic.mp4" type="video/mp4">
  <track kind="captions" src="mic-en.vtt" srclang="en" default>
</video>
```

---

## 8. What CSS does now

Do not use images for these: rounded corners (`border-radius`), shadows (`box-shadow`), gradients (`linear-gradient()`), headings in a special font (real text with web fonts), icon sprites (inline SVG), sliced table layouts (Grid and Flexbox).

---

## 9. Numbers to meet

| Measure | Target | Source |
|---|---|---|
| CLS, layout shift | 0.1 or less | Lecture 7 |
| LCP, largest element shown | 2.5 s or less | Lecture 7 |
| Text contrast | 4.5 : 1, large text 3 : 1 (WCAG 1.4.3) | Lectures 3 and 6 |
| Contrast of controls, icons, focus | 3 : 1 (WCAG 1.4.11) | Lecture 6 |
| Line length | About 65 characters | Lecture 4 |
| Zoom | 200%, nothing lost, no sideways scrolling | Lectures 3 and 4 |
| Lighthouse | Green is 90-100 | Lecture 3 |
| Moving content | Pause control if over 5 s | Lecture 7 |
| Widths to check | 320, 768, 1024, 1600 px | Submission form; lecture 8 names 320 and 1600 |

WCAG criteria named in the lectures: 1.1.1 non-text content, 1.2.2 and 1.2.3 captions and alternatives, 1.4.1 use of colour, 1.4.5 images of text, 2.2.2 pause, stop, hide, 2.4.7 focus visible, 3.3.1 error identification.

---

## 10. Self-tests from the lectures

- DevTools, Network, filter Img: which image is the heaviest?
- Resize the window and reload: does a different file load? Check `$0.currentSrc` in the console.
- Find any image without `alt`.
- Squint at the page: is the first thing you see the most important one?
- Can someone guess your three words?
- Put the mouse away: can you reach everything with Tab, and do you always see where you are?
- Emulate colour blindness and greyscale in DevTools: does the information survive?
- Listen to the page with a screen reader (NVDA on Windows, TalkBack on Android, VoiceOver on Apple devices).

---

## 11. HTML and CSS rules from lectures 3 and 4

- The right element first: `header`, `nav`, `main`, `section`, `article`, `footer`, `button` for actions, `a` for going somewhere, `label` for every field. ARIA only where HTML has no way.
- A skip link, a visible focus, `lang`, one `h1`, no heading level skipped.
- A script goes in the head with `defer`.
- Mobile first: the base is the small screen, and `min-width` queries add to it. A breakpoint goes where the content breaks. Use `em` for it, so it follows the reader's font size.
- Flexbox for one direction (menus, button rows), Grid for two (page areas, cards). `repeat(auto-fit, minmax(15rem, 1fr))` needs no media query.
- `clamp()` for sizes that flow, `aspect-ratio` to reserve space, container queries for a component that sits in narrow and wide places.
- Few links: keep them visible. Many links: a real `button` with `aria-expanded`, closed with Esc.
- Valid is not the same as good. Automatic tools find only some of the problems.
- WCAG 2.2 level AA is the target. WCAG 3 is a draft, so do not cite it.
