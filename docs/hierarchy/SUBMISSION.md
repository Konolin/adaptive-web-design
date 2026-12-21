# Hierarchy: submission form

Every field, in form order. `*` = required. **YOU** marks what only you can fill in. The steps before and after the form are in [NEXT-STEPS.md](../../NEXT-STEPS.md).

## Basics

| Field | Value |
|---|---|
| Word | Hierarchy |
| Project title * | Hierarchy is not a pyramid |
| Address (URL) * | **YOU**, after uploading: `https://<your-name>.github.io/hierarchy/` |
| Other address | leave empty |

## Technical

| Field | Value |
|---|---|
| Work time (hours) * | **YOU** |
| Pages * | 1 |
| Tested browsers and devices * | **YOU**, after opening it on each one. You listed Edge, Firefox, Chrome, Android phone and iPhone. So far only Edge on Windows was tested, automatically |

| Checkbox | State |
|---|---|
| Responsive | Yes. No sideways scrolling at 320, 768, 1024 and 1600 px, or at 200% zoom |
| Adaptive | Yes. Follows dark mode (with a button to change it), reduced motion, more contrast and forced colours; phones get another crop of the Egyptian painting |
| Progressively enhanced | Yes. All content is there without JavaScript; the script only adds the interactive parts |
| HTML valid | Yes, W3C checker (offline version), no errors. Run it once on the live address |
| CSS valid | Yes, W3C CSS validator, no errors, Bootstrap included |
| Accessibility checked | **Not yet.** Automatic checks (axe) found nothing and the keyboard was tried in Edge, but the form names WAVE. **YOU**: run [WAVE](https://wave.webaim.org/) on the live address, then tick |

| Lighthouse | Local result, 21 December 2026 | Live result |
|---|---|---|
| Performance | 99 mobile, 100 desktop | **YOU** |
| Accessibility | 100 | **YOU** |
| Best practices | 100 | **YOU** |
| SEO | 100 | **YOU** |

Run Lighthouse on the live address (Edge or Chrome, F12, Lighthouse) and enter those numbers.

## Tools

**CSS layout libraries:** Bootstrap 5.3 grid, plus CSS Grid and Flexbox

**Frameworks:** Bootstrap 5.3 (CSS only). No JavaScript framework

**Fonts:** Archivo, a variable font, hosted with the site

**AI tools used, and for what:** Claude Code: research on the word and its sources, the concept, texts, SVG diagrams, HTML, CSS and JavaScript, and automatic testing

**Responsive features:**

> Bootstrap grid that goes from one column to two, three and four. Fluid type and spacing with clamp(). A picture element with another crop of the Egyptian painting on phones, srcset and sizes, AVIF with JPEG fallback, lazy loading and reserved space. SVG diagrams that scale. Follows dark mode, reduced motion, more contrast and forced colours.

**Your own work:** **YOU**, in your own words. True so far: you chose the word's main idea (an order of importance), the angle, the visual direction (clean, strong flat colours, no gradients, clear difference between main parts and components), the technology and the hosting. You also interviewed two friends, edited texts by hand, and decided which examples stayed, went or were replaced. Add what you test.

**Other details:**

> The main parts of the page use the full width, and the smaller parts are in boxes, so you can see the hierarchy in the layout too. Interactive parts: ten dots that change shape, a poster you can fix with five design tools (size, weight, colour, space and position), a squint test that blurs the page, a list where visitors build their own order of importance, a five-question quiz, and a light or dark switch. The list and the switch are remembered in the visitor's browser. Two friends answered three questions about the word. The last part shows the word family, from hierarchy to nonhierarchical, and the word in other languages. Structured data (schema.org) tells search engines what the page is about. No cookies and no tracking.

## Remarkable findings

> Designers used hierarchy long before websites. In ancient Egypt the most important person was drawn the biggest, and medieval books already had different levels of headings. Also, many hierarchies are not really pyramids. The US food pyramid came back upside down in 2026, journalists use an upside-down pyramid too, and the "alpha" wolf is usually just a parent. But in Arabic, one word for hierarchy, haramiyya, comes from haram, which means pyramid.

## Screenshots *

In `submission/hierarchy/form/`: `smartphone-320.png`, `tablet-768.png`, `netbook-1024.png`, `desktop-1600.png`. Already at the exact sizes. Do not resize them.

## Open points

- Lecture 8 lists a mood board, a style tile and a style guide page. The site has none of them, because you asked for one page.
- Checked against the checklists of lectures 2, 3, 4 and 6 on 21 December 2026. Two points are open: the colours in `site.css` have colour names (`--c-blue`) where lecture 6 asks for role names, and the page uses four strong colours where it asks for one main colour and one accent.
- Checked against the assignment page "What to do with the word" on 21 December 2026. Everything is covered except video.
- Lecture 5 (typography) could not be checked, because its text is missing.
