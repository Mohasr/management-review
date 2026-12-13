# Management Review

A focused study site for two Principles of Management chapters:

- **Chapter 11 — Designing Organizational Structure**
- **Chapter 18 — Monitoring and Controlling**

The interface can be switched between **Egyptian Arabic** and **English** from the language button in the top bar. The choice is saved in the browser, and the page flips between RTL and LTR with matching fonts. The questions, essay prompts, rubrics, sample answers, and keywords stay in **English**.

- **Arabic mode** shows every true/false explanation twice: English first, then Egyptian Arabic. Keywords include Arabic glosses.
- **English mode** uses an all-English interface and shows the English explanation only.

## Question bank

- **64 true/false statements** (32 per chapter), each with a correct answer and a bilingual explanation
- **20 short-essay prompts** (10 per chapter), each with:
  - a point-by-point English rubric
  - an English sample answer
  - a **Keywords** section with the most important English terms and their Arabic meaning
- Coverage follows the Chapter 11 and Chapter 18 lecture slides and the four illustrated summary sheets in `source-images/`:
  - organizing, structure, design, and the six design elements
  - work specialization and the productivity curve
  - the five types of departmentalization
  - chain of command, authority, responsibility, and unity of command
  - span of control and its influencing factors
  - centralization, decentralization, and empowerment
  - formalization, mechanistic vs. organic structures
  - traditional and contemporary organizational designs
  - control, its purpose and importance
  - the three steps of the control process
  - measuring, comparing, acceptable ranges, and variation direction
  - managerial action: do nothing, immediate/basic correction, revising standards
  - performance and organizational performance
  - feedforward, concurrent, and feedback control

## Study features

- **Practice mode** reveals the answer and both explanations immediately.
- **Exam mode** hides feedback until the chapter is finished.
- **Guided self-assessment** for essays: tick the rubric points your answer actually covers, get partial credit, then compare with the sample answer and keywords.
- Results screen with a score ring, true/false review, essay review, sample answers, and keywords.
- **Language switch** (Arabic/English), RTL/LTR layout, and language-specific typography, saved in the browser.
- Dark and light themes saved in the browser.
- Progress and language saved under the `management-review-v3` localStorage key.
- Keyboard shortcuts: `1`/`T` for true, `2`/`F` for false, arrow keys to navigate.

The score is calculated over **all** questions in the chapter. Unanswered statements and unscored essays count as zero, and the results message says so.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and translatable interface copy |
| `styles.css` | Design, RTL/LTR layout, themes, responsive rules |
| `app.js` | Quiz flow, bilingual UI copy, scoring, review, theme, and storage |
| `questions.js` | The 84-question bilingual explanation bank |

Open `index.html` directly, or serve the folder with any static server.

## Publishing

This folder is the GitHub Pages build. Pages is configured to publish the `main` branch root directly, so every push automatically rebuilds the site. When the source files in the parent folder change, copy `index.html`, `styles.css`, `app.js`, `questions.js`, and `README.md` here, then commit and push.

## Note

The questions were written from the lecture materials in this folder. They are study prompts, not an official publisher question bank.
