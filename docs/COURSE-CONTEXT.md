# Adaptive Web Design: course context

Reusable for any word. Word-specific material lives in its own folder (for example `docs/hierarchy/`).

Collected on 21 December 2026. Labels used below:

- **Confirmed**: read directly in the linked source or in the submission form screenshots.
- **Inferred**: deduced from colleagues' projects. Not a stated requirement.
- **Unknown**: not available to us yet.

## 1. The task

- **Confirmed.** Each student builds a website around one word and submits it through a form. The site must be online when the form is saved, at the defence and during voting (submission form).
- **Confirmed.** The course is about "creating accessible websites that adapt to various devices and screen sizes", with weight on content: both structure and message ([course page](https://www.cs.ubbcluj.ro/~sanda/teaching/subject/AWD/)).
- **Confirmed.** The project defence counts for 80% of the grade and research homework for 20% ([2026-2027 syllabus, section 9](https://www.cs.ubbcluj.ro/files/curricula/2026/syllabus/BD_sem3_MME8120_ro_sanda_2026_10432.pdf), in Romanian).
- **Confirmed.** Several students can have the same word: Shadow has three projects this year.
- **Confirmed** (lecture 1). The research part starts with an assignment in the [AWD app](https://www.cs.ubbcluj.ro/~sanda/resources/AWD/) (UBB login). It counts 15% if done during the lecture, 10% in the same week, 5% in the next week and 0% later. New tasks appear in the same app, so look there early.
- **Unknown.** What later homework consists of.

### The assignment page

**Confirmed.** Text of the page "What to do with the word" in the AWD app (screenshot from the user, 21 December 2026). This is the clearest list of requirements we have.

> **Your word.** Find out what it means: to you, to other people, and formally (definitions, origin). Keep your notes: they start the story you will tell.
>
> **Explore it**
> - In a specific context, then in wider, unlikely, even impossible ones
> - Through its derived forms (e.g., process → processing, processable, in process)
> - Ask people what it means to them
> - Play: try, break, rearrange
> - Share and discuss what you find
> - Express it in words, images, video, symbols, colours and shapes
>
> **The result: a website that**
> - presents your findings clearly (information architecture, content strategy)
> - is accessible and responsive (colour, typography, layout, metadata)
> - can be found (basic SEO, structured data)

## 2. Lectures

What we have from the lectures is in [KNOWLEDGE-BASE.md](KNOWLEDGE-BASE.md): lectures 1-4 and 6-8 in full. **Of lecture 5 (typography) only the pictures are there.** The pages need a `@stud.ubbcluj.ro` login.

The "For your word page" checklists at the end of the lectures are the best requirements we have. Section 5 below only shows what colleagues did.

What the syllabus lists as topics (**confirmed**):

| Part | Topics |
|---|---|
| Lectures 1-3 | Web standards |
| Lectures 4-9 | Development process, planning, interface design, site design, page design, typography, graphics, multimedia, tracking and maintenance |
| Lectures 10-14 | Speed optimisation, search engine optimisation, web analytics |
| Labs | Steve Krug usability test demo, card sorting, layout and grid with a wireframe, brainstorming on a concept, hosting on the faculty server, project defence |

Main books: Gustafson, *Adaptive Web Design* (progressive enhancement); Krug, *Don't Make Me Think*; Marcotte, *Responsive Web Design*; Lynch and Horton, [*Web Style Guide*](https://www.webstyleguide.com/).

## 3. Submission form

**Confirmed** from the screenshots. `*` marks a required field.

| Section | Fields |
|---|---|
| Basics | Word, Project title*, Address (URL)*, Other address |
| Technical | Work time in hours*, Pages*, Tested browsers and devices* |
| Checkboxes | Responsive, Adaptive, Progressively enhanced, HTML valid, CSS valid, Accessibility checked (WAVE, keyboard, contrast) |
| Lighthouse (0-100) | Performance, Accessibility, Best practices, SEO |
| Tools | CSS layout libraries, Frameworks, Fonts, AI tools used and for what |
| Text | Responsive features, Your own work, Other details |
| Remarkable findings | What you found out about your word that is out of the ordinary (optional, shown in the gallery) |
| Screenshots* | Four images, see below |

| Screenshot | Exact width | Minimum height |
|---|---|---|
| Smartphone | 320 px | 844 px |
| Tablet | 768 px | 815 px |
| Netbook | 1024 px | 812 px |
| Desktop | 1600 px | 810 px |

Screenshot rules: PNG or JPEG, up to 6 MB. The width must be exact, or 2× or 3× of it on high-density screens. Never resize or stretch. Extra height is cut from the bottom, so **the top of the page is what the gallery shows**.

The form has fields for a framework and a CSS library, which suggests they are accepted (**inferred**).

## 4. Dates

- **Confirmed.** Defences so far this year: 9, 16 and 23 November, 7 and 14 December 2026 ([gallery](https://www.cs.ubbcluj.ro/~sanda/resources/AWD/mq/2026-2027/)).
- **Confirmed.** Since 2019-2020, the listed sessions were in January, plus one in February 2020 (galleries of earlier years).

## 5. What colleagues built

Source: the [2026-2027 gallery](https://www.cs.ubbcluj.ro/~sanda/resources/AWD/mq/2026-2027/) and its [hours and pages table](https://www.cs.ubbcluj.ro/~sanda/resources/AWD/mq/2026-2027/?estim). 18 projects on 21 December 2026.

**Size and hosting (confirmed)**

- Pages: 1 page (10 projects), 2 pages (5), 3 pages (2), 5 pages (1).
- Reported hours: 4 to 50, median 13.
- Hosting: GitHub Pages 6, Netlify 4, faculty server `scs.ubbcluj.ro` 4, Vercel 2, Cloudflare Workers 1, own domain 1.
- Frameworks: one project lists Astro with TypeScript. Nobody lists Angular or Bootstrap; most write "none".
- Lighthouse: mostly 95-100. The weak spots are Best practices (60, 70 and 73 in three projects) and SEO (0 and 61 in two).

**Content that keeps coming back.** Items 1 to 6 are now confirmed by the assignment page in section 1; the rest is inferred.

1. Meaning, dictionary senses and etymology
2. Word family and derived forms
3. The word in wider, unlikely or "impossible" contexts
4. What other people said (short interviews)
5. What the word means to the author
6. Something to play with that demonstrates the word
7. The word on the web or on a screen
8. Sources, and an "about this site" part

One colleague names the origin of items 4 and 5: "Research from Seminar 1: five minutes of unfiltered notes, then short interviews with two people".

**Technique that keeps coming back (inferred expectations)**

- Mobile first, fluid type with `clamp()`, relative units, lines of at most 65 characters
- CSS Grid and Flexbox, container queries, breakpoints placed where the content breaks
- `picture`, `srcset` and `sizes`, modern image formats, lazy loading
- Respect for user settings: dark mode, reduced motion, more contrast, forced colours
- Skip link, visible focus, keyboard use, 200% zoom, no sideways scrolling at 320 px
- Content readable without JavaScript
- A style guide page with "three words" for the look, colour tokens with contrast ratios, type scale and component states

**Good examples to look at**

| Project | Why |
|---|---|
| [Rhythm](https://www.scs.ubbcluj.ro/~mgsi0174/) | Five pages; accent colour follows the time of day; clear [style guide](https://www.scs.ubbcluj.ro/~mgsi0174/styleguide.html) |
| [Shadow](https://www.scs.ubbcluj.ro/~sbis3562/) | Surprising sourced facts; an interactive CSS lab |
| [Perspective](https://perspective-awd.netlify.app/) | The form of the page expresses the word: one page, two views |
| [Light](https://webdesign-rho-orpin.vercel.app) | A guided walk; the only framework project |

## 6. Technical setup

**Decided:** plain HTML, CSS and Bootstrap 5.3, a small script without libraries, hosted on GitHub Pages. No Angular: a single static page does not need it.

What we learned while building the first site:

- The full `bootstrap.min.css` passes the W3C CSS validator with 0 errors. Keep it in the site folder rather than on a CDN.
- Load our own `site.css` after it, and hand our tokens to Bootstrap's `--bs-*` variables.
- Name colour tokens by role (`--c-main`, `--c-accent`), as lecture 6 asks. The first site used colour names.
- Follow the dark setting with `prefers-color-scheme`. Bootstrap's own dark mode needs a script.
- Structured data: one JSON-LD block in the `<head>`, type `WebPage`, with `about` as a `DefinedTerm`. Copy it from the first site and change every value.
- Hide script-only controls with `hidden` in the HTML and show them from the script. Then the page is complete without JavaScript.
- For line drawings, WebP came out larger than JPEG. AVIF with a JPEG fallback was best.
- On this PC, `curl` reaches the internet and Node's `fetch` does not.

**Git:** the global identity on this PC is the BMW partner one. We do not use git here. Uploading happens by hand, from a personal account.

## 7. Working rules

- No invented quotes, interviews, test devices, hours or scores.
- Every fact on the site has a source we have opened.
- AI use is stated in the form, in the field made for it. The page itself does not mention it.
- Take ideas from colleagues' structure, never their text, artwork or concept.
- How to write, choose examples and work together: [LESSONS.md](LESSONS.md).

## 8. Starting the next project

See [README.md](../README.md).
