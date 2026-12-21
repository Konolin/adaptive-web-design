# Lessons from the first site

What the corrections on the Hierarchy site taught us. Read this before planning the next word. Where it differs from an older note, this file wins.

## 1. The corrections, as rules

| What was said | Rule for next time |
|---|---|
| "a bit too simple, add some simple functionality" | Plan two or three small things to play with from the start. At least one must teach the word or a course topic |
| "looks, feels and sounds like an expert wrote the page. it should be student level writing" | Write in simple, direct sentences from the first draft. See part 2 |
| "i dont really like that the history is such a focus" | The history of the word is short and comes last. The assignment does ask for meanings, origin and **derived forms**, so make a "word family" with one example sentence each |
| "more design history and stuff like that" | The main part links the word to **design**. Look for it in art, print, typography, signs, products and the web |
| "more hierarchies" | Many short examples are better than a few long ones |
| "not really nice or interesting" (1855 organisation chart, ordering game with hens) | Every example must be interesting without background knowledge. A puzzle that cannot be solved is not fun |
| "find something more useful like a companies structure" (two watchmakers) | Use real, known names and situations, not a thought experiment from a paper |
| "not that accessible to normal people" (Maslow) | Choose things everybody knows: food, games, sports, companies, roads |
| "remove this section" (AI help, Bootstrap, font, cookies) | The footer only has name, course, university and year. AI use goes into the form, not on the page |
| Friends' answers and "What it means to me" were made shorter | Short quotes, and at most two sentences about the personal meaning |

**Kept without complaint:** one page, flat strong colours, full-width bands with boxes inside, short boxes with a drawing on top, the poster with five tools, the quiz, the own list, dark mode, the Egyptian painting, the food pyramid, Google without managers.

## 2. How the text should sound

- Short sentences and common words. Contractions are fine: "didn't", "it's".
- Say the thing directly. No clever one-liners, no metaphors, no sentences that only sound deep.
- One idea per paragraph, at most three or four sentences.
- Headings say what the part is about.
- Explain or drop every name that a friend outside the course would not know.
- Keep the facts exact, also in simple words. If sources disagree, leave the detail out.

| Not like this | Like this |
|---|---|
| In its defence | Why hierarchy is still useful |
| HTML has its own nobility. | In HTML, h1 is the most important heading and h6 is the least important. |
| They let a thing survive an interruption. | They also help you to not lose all your work when something goes wrong. |

## 3. Choosing examples

Every example must pass all four:

1. A friend who does not study design knows the thing, or gets it from the picture alone.
2. It surprises a little.
3. It can be told in two to four sentences.
4. A source was opened and supports it.

One real picture that explains itself is worth more than a drawing. The painting of Nebamun shows "bigger means more important" before you read anything.

## 4. Agree on the outline before building

The first site was built first and then changed in many rounds. Cheaper:

1. After the research, write a list of 10 to 15 possible examples in `docs/<word>/OUTLINE.md`, one line each, plus the order of the parts and the things to play with.
2. The user marks each one: keep, drop or unsure.
3. Only then build.

## 5. A page plan that worked

1. Opening: the message in one sentence, and something to play with
2. The word in design history: one large picture, then six short boxes
3. Something to try that uses a course topic
4. The word on a website
5. Three large examples from daily life, then three small ones
6. Why it matters: one real story and one comparison
7. Your turn: a quiz or something of your own
8. What it means to me, and what friends said
9. The word itself: meanings, origin, other languages, word family
10. Footer: name and course

Reuse the order, not the look. The next word needs its own idea. Watch the length: this page is about 20,000 px high on a 320 px phone. Drop a part before adding another.

## 6. Interviews

- Interviews are part of the assignment. Two friends and three questions are enough. The template is `docs/templates/INTERVIEWS.md`.
- Ask for permission in the same message. Last time that question stayed open.
- Keep the original answers in the file. On the page, use exact words or a shortened version the friend agrees with. Do not change what someone said.
- Replace names of other people in the answers, for example with "[a friend]".

## 7. Working together

- The user also edits the HTML by hand. Read the current file before every change, keep those edits, and check for broken tags afterwards.
- Keep the menu short: at 320 px it must fit on one line under the title, because the gallery shows the top of the page.
- After every change to the page, also update: the structured data, the quiz, `SUBMISSION.md`, the sources in `CONTEXT.md` and the form screenshots.
- When a part is removed, remove its CSS, script, images and notes in the same round. Last time they piled up and needed a clean-up at the end.
- After changing something people can click, click through it once. The automatic checks do not play the quiz or use the poster.
- Before removing an image, check that the page still has one with `srcset` and `picture`. The form text relies on it.
- Look at the changed part at 320, 1024 and 1280 px, not only at the test results. Long words in narrow boxes are not reported as errors.
- Answers may be short. Ask few questions, give a recommendation, and go on.
