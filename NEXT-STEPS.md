# Hierarchy: what you still have to do

The website is finished on this PC. These steps are yours, in this order. Tick them as you go.

## 1. Before you upload

- [ ] **Ask both friends for permission.** Send each of them their answers from [INTERVIEWS.md](docs/hierarchy/INTERVIEWS.md), with this message:

  > Hi! My website about the word "hierarchy" is almost ready. These are your answers on the page: ... Is that okay for you? I would call you "a political science student" / "a student who plays a lot of online games".

  If one of them doesn't agree, change the answer with them or remove it, on the page and in the file.
- [ ] **Read the whole page once.** Open `sites/hierarchy/index.html` in a browser. Change every sentence that doesn't sound like you, above all "What it means to me" and the example sentences in "The word family".
- [ ] If you changed something, run the check again: open a terminal in `tools/` and type `node check.mjs hierarchy`. It should end with "No problems found". It also takes new form screenshots.

## 2. Upload to GitHub Pages

- [ ] Sign in to github.com with your **personal** account, not the work one.
- [ ] Create a new **public** repository called `hierarchy`.
- [ ] Click **uploading an existing file**. Drag in everything that is **inside** `sites/hierarchy/`: `index.html` and the folders `css`, `fonts`, `img` and `js`. Don't upload `docs/`, `tools/` or `submission/`.
- [ ] Click **Commit changes**. `index.html` must be at the top level of the repository.
- [ ] Go to **Settings**, then **Pages**. Choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
- [ ] Wait a minute or two and open `https://<your-name>.github.io/hierarchy/`.

To change something later, upload the changed file again in the same way. It replaces the old one.

## 3. Test the live address

So far the page was only tested in Edge on this PC. In the form, list only what you really opened.

- [ ] Edge
- [ ] Firefox
- [ ] Chrome
- [ ] Android phone
- [ ] iPhone

On each one, check that the picture and the font load, the menu links work, nothing scrolls sideways, and you can use the dots, the poster, the blur button, the list, the quiz and the light or dark button.

- [ ] **Keyboard:** go through the page with Tab, Enter and Space, without the mouse. You should always see where you are.
- [ ] **Zoom:** set the browser to 200%. Everything should still be readable.
- [ ] **WAVE:** enter your address at [wave.webaim.org](https://wave.webaim.org/). It should show 0 errors and 0 contrast errors.
- [ ] **HTML:** enter your address at [validator.w3.org/nu](https://validator.w3.org/nu/).
- [ ] **CSS:** enter your address at [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator/).
- [ ] **Structured data:** enter your address at [validator.schema.org](https://validator.schema.org/).
- [ ] **Lighthouse:** in Edge or Chrome, use a private window, press F12 and open Lighthouse. Run it for mobile and write down the four numbers.
- [ ] Click the Merriam-Webster link near the end of the page. The site blocks automatic checks, so only you can test it.

If something fails, copy the message and give it to Claude.

## 4. Fill in the form

All texts are ready in [SUBMISSION.md](docs/hierarchy/SUBMISSION.md), in the same order as the form. Look for **YOU**.

- [ ] Address of the site
- [ ] Work time in hours: your honest estimate
- [ ] Tested browsers and devices: only the ones you ticked above
- [ ] "Accessibility checked": tick it after WAVE and the keyboard test
- [ ] The four Lighthouse numbers from the live site
- [ ] "Your own work", in your own words
- [ ] Copy the other texts. Keep the field about AI tools, because the page itself doesn't mention them
- [ ] Upload the four screenshots from `submission/hierarchy/form/`. Don't resize them
- [ ] Save the form while the site is online
- [ ] Look up your defence date, and check if the form has to be saved before it

## 5. The defence

The site must stay online for the defence and the voting.

- [ ] Open the site on the computer or phone you will use there.
- [ ] Be ready to explain in your own words:
  - **The message:** hierarchy is an order of importance, and it doesn't have to be a pyramid.
  - **The layout:** full-width parts are the main parts, and boxes are the smaller parts inside them.
  - **The five design tools:** size, weight, colour, space and position. Show them with the poster.
  - **45 and 9 connections:** ten people with nine others each is 90, divided by 2 is 45. With teams: one person at the top knows three team leads, and each lead knows two people. That is 3 + 6 = 9.
  - **Responsive and adaptive:** the columns change with the screen size. The page also follows dark mode and reduced motion, and phones get another crop of the painting.
  - **Without JavaScript:** all the content is still there, only the interactive parts are missing.
  - **How you used AI:** say the same as in the form.
- [ ] Open the sources you talk about once. They are linked on the page.

## 6. Optional

- [ ] Save the page of **lecture 5 (typography)** again. Only its pictures were saved, so the site was never checked against it. It also helps the next word.
- [ ] Lecture 8 mentions a mood board, a style tile and a style guide page. The site has none, because you wanted one page. Decide if you want to add them.

## 7. The second word

Follow "Start the next word" in [README.md](README.md). You fill in two short files, choose the examples from a list, and Claude builds the rest.
