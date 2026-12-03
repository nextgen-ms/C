# NextGen Academy — C Programming Mastery
Static site: HTML + CSS + vanilla JS. Open `index.html` (use a local server, e.g. `python -m http.server`).

## Structure
- `index.html` landing page · `learn.html` learning dashboard
- `css/style.css` · `js/{config,footer,app,learn,hl}.js` · `data/{curriculum,lessons}.js`
- `assets/` instructor photo and logo

## Edit social links
All in `js/config.js`. Telegram is set. Replace `ADD_WHATSAPP_LINK`, `ADD_FACEBOOK_PAGE_LINK`, `ADD_NEXTGEN_ACADEMY_PAGE_LINK` with real URLs (WhatsApp: `https://wa.me/<number>`). Links not yet filled show a message instead of opening a wrong page.

## Student gate & dashboard
Lessons, quizzes and dashboard require the student to enter name, age, goal and level first (stored locally, no server). Pages: `learn.html`, `quizzes.html` (3 levels, 4 levels, 29 mixed questions; 6 lessons have deep-dive extras in data/lessons_extra.js (mech, inter, adv, walk, real, ex, quiz)), `dashboard.html`.

## Progress
Saved in `localStorage` (key `nextgen-c-progress-v1`): demo only, not a secure account, not synced. Replace the `P` load/save functions in `js/learn.js` with API calls when adding auth.

## Adding lessons
Append an object to `data/lessons.js` (fields: id, stage 0-11, title, min, intro, obj, body, code, mistakes, best, quiz, summary, next). Use `@@0@@` in `body` to insert `code[0]`.

## Not built yet
62 lessons exist, covering all 12 stages; lessons for the rest, exercises beyond quizzes, charts/achievements/streaks, lesson search, Monaco/CodeMirror, GSAP/AOS.
