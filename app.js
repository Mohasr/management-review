(() => {
  "use strict";

  const CHAPTERS = window.MANAGEMENT_QUIZ || [];
  const STORE_KEY = "management-review-v3";
  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));

  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>';
  const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5Z"/></svg>';

  const ICONS = {
    structure: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2.8" width="6" height="5" rx="1.6"/><rect x="2.5" y="16.2" width="6" height="5" rx="1.6"/><rect x="15.5" y="16.2" width="6" height="5" rx="1.6"/><path d="M12 7.8v4.2M5.5 16.2V12h13v4.2"/></svg>',
    control: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h16"/><path d="m7 15 4-5 3 3 5-7"/><circle cx="19" cy="6" r="1.4"/></svg>'
  };

  const COPY = {
    ar: {
      "page.title": "مراجعة الإدارة — الفصل 11 و 18",
      "meta.description": "مراجعة مبادئ الإدارة: تصميم الهيكل التنظيمي والمراقبة والرقابة. أسئلة True/False ومقالات قصيرة بالـrubric مع شرح إنجليزي ومصري.",
      "brand.sub": "مراجعة الفصول",
      "brand.aria": "الصفحة الرئيسية للمراجعة",
      "lang.label": "EN",
      "lang.title": "غيّر لغة الموقع",
      "progress.title": "عدد الأسئلة اللي جاوبتها في الفصلين",
      "theme.title": "غيّر الثيم",
      "hero.eyebrow": "مبادئ الإدارة · Principles of Management",
      "hero.title": "رتّب الشغل.<br><em>وقِيس</em> النتيجة.",
      "hero.lede": "فصلين في مراجعة واحدة مركّزة. جاوب True / False واكتب إجابات قصيرة بالإنجليزي، قيّم نفسك بالـrubric، وافهم كل إجابة بشرح إنجليزي ومصري.",
      "hero.factTf": "سؤال True / False",
      "hero.factEssay": "مقال قصير",
      "hero.factChapters": "فصول",
      "hero.done": "خلصت",
      "hero.start": "يلا نبدأ",
      "hero.allDone": "خلّصت كل الأسئلة",
      "hero.progress": "جاوبت {done} من {total}",
      "home.kicker": "اختار الفصل",
      "home.title": "تبدأ منين؟",
      "home.overall": "{done} من {total} متجاوب",
      "how.kicker": "إزاي الموقع شغال؟",
      "how.title": "ذاكر، اتأكد، راجع.",
      "how.intro": "وضع التدريب بيوريك الشرح أول ما تجاوب. وضع الامتحان بيخفي التغذية الراجعة لحد ما تخلّص، علشان تختبر نفسك بصدق.",
      "how.step1.title": "جاوب",
      "how.step1.text": "اختار True أو False، أو اكتب إجابة قصيرة بالإنجليزي بكلماتك. كل إجابة بتتحفظ في المتصفح.",
      "how.step2.title": "اتأكد",
      "how.step2.text": "كل سؤال True / False ليه إجابة صح وشرح إنجليزي ومصري تقدر تقراه على طول.",
      "how.step3.title": "راجع",
      "how.step3.text": "المقالات بتتقيّم بنقاط واضحة وإجابة نموذجية وقسم Keywords، والنتيجة بتجمع كل اللي فاتك.",
      "footer.note": "مبني على مادة الفصل 11 والفصل 18 (السلايدات والملخصات المصورة). المقالات بتتقيّم ذاتيًا بالـrubric، مش تصحيح آلي.",
      "chapter.tag": "الفصل {n}",
      "chapter.ctaStart": "ابدأ الفصل",
      "chapter.ctaReview": "راجع الفصل",
      "chapter.ctaContinue": "كمّل",
      "chapter.tfMeta": "{n} سؤال True / False",
      "chapter.essayMeta": "{n} مقال قصير",
      "quiz.back": "كل الفصول",
      "quiz.restart": "ابدأ من جديد",
      "quiz.modeEssay": "مقال قصير",
      "quiz.modeAria": "نوع السؤال",
      "quiz.exam": "وضع الامتحان",
      "quiz.progressAria": "الأسئلة اللي اتجاوبت في القسم",
      "quiz.prev": "السابق →",
      "quiz.next": "التالي ←",
      "quiz.finish": "خلّص الفصل",
      "quiz.keyTf": "دوس 1 للصح أو 2 للغلط",
      "quiz.keyEssay": "الأسهم بتنقلك بين الأسئلة",
      "quiz.counterTf": "عبارة {n} من {total}",
      "quiz.counterEssay": "مقال {n} من {total}",
      "quiz.scoreExam": "{answered} متجاوب",
      "quiz.scoreTf": "{correct} / {total}",
      "quiz.tfCorrectWord": "صح",
      "quiz.scoreEssay": "{done} متقيّم · {earned} / {max} نقطة",
      "quiz.gradeHint": "قيّم نفسك بالـrubric",
      "q.statement": "عبارة {n}",
      "q.essay": "مقال {n}",
      "q.typeEssay": "مقال قصير",
      "tf.correct": "صح.",
      "tf.wrong": "مش للأسف.",
      "tf.saved": "الإجابة محفوظة.",
      "tf.savedBody": "وضع الامتحان بيخفي الشرح لحد ما تخلّص وتفتح النتيجة.",
      "essay.hint": "اكتب إجابتك بالإنجليزي بكلماتك، وبعدين قيّمها بالـrubric.",
      "essay.placeholder": "Write your answer in English here…",
      "essay.words": "{n} كلمة",
      "essay.pointsAvailable": "{max} نقطة متاحة",
      "essay.rubricTitle": "قيّم إجابتك بنفسك",
      "essay.pt": "نقطة",
      "essay.pts": "نقاط",
      "essay.yourScore": "درجتك {score} / {max}",
      "essay.regrade": "أعد التقييم",
      "essay.compare": "قارن إجابتك بالنموذج والكلمات المهمة تحت.",
      "essay.scoreButton": "احسب درجتي",
      "essay.tickHint": "علّم على الأفكار اللي إجابتك غطّتها فعلًا. الدرجات الجزئية مسموحة.",
      "essay.sample": "إجابة نموذجية",
      "essay.sampleNote": "Sample answer · English",
      "essay.sampleNoteShort": "Sample answer",
      "keywords.note": "· أهم الكلمات في الإجابة",
      "results.score": "الدرجة",
      "results.kicker": "الفصل {n} · النتيجة",
      "results.excellent": "ممتاز!",
      "results.progress": "تقدم حلو.",
      "results.start": "بداية كويسة.",
      "results.messagePartial": "الدرجة محسوبة على كل أسئلة الفصل ({total}). لسه {n} سؤال متجاوبش أو متقيّمش، وبيتحسبوا صفر في النسبة.",
      "results.messageFull": "جاوبت كل الأسئلة. راجع أي حاجة حسّيت إنك مش متأكد منها، وبعدين أعد الفصل تثبّت المعلومات.",
      "results.statEssay": "درجات المقال",
      "results.statDone": "متجاوب",
      "results.back": "رجوع للفصول",
      "results.retake": "أعد الفصل",
      "review.kicker": "مراجعة الإجابات",
      "review.title": "إيه اللي محتاج تراجعه؟",
      "review.answered": "{done} من {total} متجاوب",
      "review.tf": "عبارات True / False",
      "review.tfScore": "{correct} / {total} صح",
      "review.essay": "مقالات قصيرة",
      "review.essayScore": "{earned} / {max} نقطة",
      "review.yours": "إجابتك: {answer} · الإجابة الصح: {correct}",
      "review.skipped": "متجاوبش",
      "review.essayScored": "درجتك: {score} / {max} · غطيت {checked} من {total} نقطة في الـrubric",
      "review.essayUnscored": "لسه متقيّمش",
      "dialog.finish": "لسه فيه {n} سؤال متجاوبش في القسم ده. تحب تخلّص برضه؟",
      "dialog.emptyEssay": "اكتب إجابتك الأول، وبعدين احسب درجتك.",
      "dialog.noRubric": "انت معلّمتش على أي نقطة في الـrubric. تحب تسلّم بدرجة صفر؟",
      "dialog.restart": "هتمسح كل إجابات الفصل ده وتبدأ المحاولة من الأول. متأكد؟"
    },
    en: {
      "page.title": "Management Review — Chapters 11 & 18",
      "meta.description": "Principles of Management review: designing organizational structure and monitoring & controlling. True/False questions and short essays with rubrics and clear explanations.",
      "brand.sub": "Chapter review",
      "brand.aria": "Review home page",
      "lang.label": "عربي",
      "lang.title": "Switch site language",
      "progress.title": "Questions answered across both chapters",
      "theme.title": "Toggle theme",
      "hero.eyebrow": "Principles of Management",
      "hero.title": "Organize the work.<br><em>Measure</em> the result.",
      "hero.lede": "Two chapters in one focused review. Answer True / False, write short answers in English, grade yourself with the rubric, and understand every answer with a clear explanation.",
      "hero.factTf": "True / False questions",
      "hero.factEssay": "short essays",
      "hero.factChapters": "chapters",
      "hero.done": "done",
      "hero.start": "Let's start",
      "hero.allDone": "You finished every question",
      "hero.progress": "Answered {done} of {total}",
      "home.kicker": "Pick a chapter",
      "home.title": "Where do you start?",
      "home.overall": "{done} of {total} answered",
      "how.kicker": "How the site works",
      "how.title": "Study, check, review.",
      "how.intro": "Practice mode shows the explanation as soon as you answer. Exam mode hides feedback until you finish, so you can test yourself honestly.",
      "how.step1.title": "Answer",
      "how.step1.text": "Pick True or False, or write a short answer in English in your own words. Every answer is saved in your browser.",
      "how.step2.title": "Check",
      "how.step2.text": "Every True / False question has the correct answer and a clear explanation.",
      "how.step3.title": "Review",
      "how.step3.text": "Essays are graded with clear rubric points, a sample answer, and a Keywords section. Your score pulls it all together.",
      "footer.note": "Built from the Chapter 11 and Chapter 18 material (slides and illustrated summaries). Essays are self-assessed with a rubric, not graded automatically.",
      "chapter.tag": "Chapter {n}",
      "chapter.ctaStart": "Start chapter",
      "chapter.ctaReview": "Review chapter",
      "chapter.ctaContinue": "Continue",
      "chapter.tfMeta": "{n} True / False questions",
      "chapter.essayMeta": "{n} short essays",
      "quiz.back": "All chapters",
      "quiz.restart": "Start over",
      "quiz.modeEssay": "Short essay",
      "quiz.modeAria": "Question type",
      "quiz.exam": "Exam mode",
      "quiz.progressAria": "Questions answered in this section",
      "quiz.prev": "← Previous",
      "quiz.next": "Next →",
      "quiz.finish": "Finish chapter",
      "quiz.keyTf": "Press 1 for True or 2 for False",
      "quiz.keyEssay": "Arrow keys move between questions",
      "quiz.counterTf": "Statement {n} of {total}",
      "quiz.counterEssay": "Essay {n} of {total}",
      "quiz.scoreExam": "{answered} answered",
      "quiz.scoreTf": "{correct} / {total}",
      "quiz.tfCorrectWord": "correct",
      "quiz.scoreEssay": "{done} graded · {earned} / {max} points",
      "quiz.gradeHint": "Grade yourself with the rubric",
      "q.statement": "Statement {n}",
      "q.essay": "Essay {n}",
      "q.typeEssay": "Short essay",
      "tf.correct": "Correct.",
      "tf.wrong": "Not quite.",
      "tf.saved": "Answer saved.",
      "tf.savedBody": "Exam mode hides explanations until you finish and open the results.",
      "essay.hint": "Write your answer in English in your own words, then grade it with the rubric.",
      "essay.placeholder": "Write your answer in English here…",
      "essay.words": "{n} words",
      "essay.pointsAvailable": "{max} points available",
      "essay.rubricTitle": "Grade your own answer",
      "essay.pt": "pt",
      "essay.pts": "pts",
      "essay.yourScore": "Your score {score} / {max}",
      "essay.regrade": "Re-grade",
      "essay.compare": "Compare your answer with the sample and key terms below.",
      "essay.scoreButton": "Calculate my score",
      "essay.tickHint": "Tick the points your answer actually covers. Partial credit is allowed.",
      "essay.sample": "Sample answer",
      "essay.sampleNote": "",
      "essay.sampleNoteShort": "",
      "keywords.note": "· key terms in the answer",
      "results.score": "Score",
      "results.kicker": "Chapter {n} · Results",
      "results.excellent": "Excellent!",
      "results.progress": "Good progress.",
      "results.start": "A solid start.",
      "results.messagePartial": "Your score is calculated over all {total} chapter questions. {n} unanswered or ungraded questions still count as zero.",
      "results.messageFull": "You answered every question. Review anything you felt unsure about, then retake the chapter to lock it in.",
      "results.statEssay": "Essay points",
      "results.statDone": "Answered",
      "results.back": "Back to chapters",
      "results.retake": "Retake chapter",
      "review.kicker": "Answer review",
      "review.title": "What needs another look?",
      "review.answered": "{done} of {total} answered",
      "review.tf": "True / False statements",
      "review.tfScore": "{correct} / {total} correct",
      "review.essay": "Short essays",
      "review.essayScore": "{earned} / {max} points",
      "review.yours": "Your answer: {answer} · Correct answer: {correct}",
      "review.skipped": "Skipped",
      "review.essayScored": "Your score: {score} / {max} · covered {checked} of {total} rubric points",
      "review.essayUnscored": "Not graded yet",
      "dialog.finish": "{n} question(s) in this section are still unanswered. Finish anyway?",
      "dialog.emptyEssay": "Write your answer first, then calculate your score.",
      "dialog.noRubric": "You didn't tick any rubric point. Submit with a zero?",
      "dialog.restart": "This clears every answer in this chapter and starts over. Are you sure?"
    }
  };

  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {};
  } catch (error) {
    stored = {};
  }

  const state = {
    lang: stored.lang === "en" ? "en" : "ar",
    theme: stored.theme === "light" ? "light" : "dark",
    chapterId: null,
    mode: "tf",
    index: 0,
    exam: false,
    finished: false,
    responses: stored.responses && typeof stored.responses === "object" ? stored.responses : {}
  };

  const isArabic = () => state.lang === "ar";
  const chapterTitle = (chapter) => isArabic() ? chapter.titleAr : chapter.titleEn;
  const chapterSubtitle = (chapter) => isArabic() ? chapter.subtitleAr : chapter.subtitleEn;

  function t(key, vars) {
    const table = COPY[state.lang] || COPY.ar;
    let value = table[key];
    if (value === undefined) value = COPY.ar[key] !== undefined ? COPY.ar[key] : key;
    return String(value).replace(/\{(\w+)\}/g, (match, name) => (
      vars && vars[name] !== undefined ? String(vars[name]) : match
    ));
  }

  const getChapter = () => CHAPTERS.find((chapter) => chapter.id === state.chapterId) || null;
  const keyFor = (mode, index) => `${state.chapterId}:${mode}:${index}`;
  const countWords = (text) => {
    const trimmed = String(text || "").trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  };

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        lang: state.lang,
        theme: state.theme,
        responses: state.responses
      }));
    } catch (error) {
      /* Storage may be unavailable; keep working in memory. */
    }
    updateGlobalProgress();
  }

  function chapterStats(chapter) {
    const stats = {
      done: 0,
      total: chapter.tf.length + chapter.essay.length,
      tfTotal: chapter.tf.length,
      tfCorrect: 0,
      tfDone: 0,
      essayDone: 0,
      essayEarned: 0,
      essayMax: 0
    };

    chapter.tf.forEach((question, index) => {
      const response = state.responses[`${chapter.id}:tf:${index}`];
      if (response !== undefined) {
        stats.done += 1;
        stats.tfDone += 1;
        if (response === question.answer) stats.tfCorrect += 1;
      }
    });

    chapter.essay.forEach((question, index) => {
      const max = question.rubric.reduce((sum, item) => sum + item.points, 0);
      stats.essayMax += max;
      const response = state.responses[`${chapter.id}:essay:${index}`];
      if (response && response.scored) {
        stats.done += 1;
        stats.essayDone += 1;
        stats.essayEarned += Math.min(Number(response.score) || 0, max);
      }
    });

    return stats;
  }

  function globalStats() {
    return CHAPTERS.reduce((totals, chapter) => {
      const stats = chapterStats(chapter);
      totals.done += stats.done;
      totals.total += stats.total;
      totals.tf += stats.tfTotal;
      totals.essay += chapter.essay.length;
      return totals;
    }, { done: 0, total: 0, tf: 0, essay: 0 });
  }

  function updateGlobalProgress() {
    const totals = globalStats();
    const pill = $("global-progress");
    if (pill) pill.textContent = `${totals.done} / ${totals.total}`;
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const button = $("theme-button");
    if (button) button.innerHTML = state.theme === "dark" ? SUN : MOON;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#0b0d10" : "#f7f3ec");
  }

  function applyStaticCopy() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = t(element.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      element.title = t(element.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
  }

  function applyLanguage() {
    const arabic = isArabic();
    document.documentElement.lang = arabic ? "ar-EG" : "en";
    document.documentElement.dir = arabic ? "rtl" : "ltr";
    document.title = t("page.title");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));

    const langButton = $("lang-button");
    if (langButton) {
      langButton.textContent = t("lang.label");
      langButton.title = t("lang.title");
      langButton.setAttribute("aria-label", t("lang.title"));
      langButton.setAttribute("dir", arabic ? "ltr" : "rtl");
    }

    applyStaticCopy();

    if (state.chapterId && !$("results-view").classList.contains("hidden")) {
      renderResults();
    } else if (state.chapterId && !$("quiz-view").classList.contains("hidden")) {
      renderQuiz();
    } else {
      renderHome();
    }
  }

  function showView(view) {
    ["home", "quiz", "results"].forEach((name) => {
      $(`${name}-view`).classList.toggle("hidden", name !== view);
    });
  }

  function renderHome() {
    const totals = globalStats();
    const percent = totals.total ? Math.round((totals.done / totals.total) * 100) : 0;

    $("hero-ring").style.setProperty("--p", percent);
    $("hero-percent").textContent = `${percent}%`;
    $("hero-caption").textContent = percent === 0
      ? t("hero.start")
      : percent === 100
        ? t("hero.allDone")
        : t("hero.progress", { done: totals.done, total: totals.total });
    $("overall-progress").textContent = t("home.overall", { done: totals.done, total: totals.total });
    $("fact-tf").textContent = totals.tf;
    $("fact-essay").textContent = totals.essay;
    $("fact-chapters").textContent = CHAPTERS.length;

    const arrow = isArabic() ? "←" : "→";

    $("chapter-list").innerHTML = CHAPTERS.map((chapter) => {
      const stats = chapterStats(chapter);
      const chapterPercent = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
      const cta = stats.done === 0
        ? t("chapter.ctaStart")
        : stats.done === stats.total
          ? t("chapter.ctaReview")
          : t("chapter.ctaContinue");
      return `
        <button class="chapter-card" type="button" data-chapter="${chapter.id}" data-number="${chapter.chapter}" style="--progress:${chapterPercent}%">
          <div class="chapter-top">
            <span class="chapter-tag">${t("chapter.tag", { n: chapter.chapter })}</span>
            <span class="chapter-icon">${ICONS[chapter.icon] || ""}</span>
          </div>
          <h3>${esc(chapterTitle(chapter))}</h3>
          <p class="chapter-sub">${esc(chapterSubtitle(chapter))}</p>
          <div class="chapter-meta">
            <span>${t("chapter.tfMeta", { n: chapter.tf.length })}</span>
            <span>${t("chapter.essayMeta", { n: chapter.essay.length })}</span>
          </div>
          <div class="chapter-progress">
            <div class="bar"><i></i></div>
            <span dir="ltr">${stats.done} / ${stats.total}</span>
          </div>
          <div class="chapter-footer">
            <span>${cta}</span>
            <span class="chapter-arrow" aria-hidden="true">${arrow}</span>
          </div>
        </button>`;
    }).join("");

    updateGlobalProgress();
  }

  function openChapter(id) {
    if (!CHAPTERS.some((chapter) => chapter.id === id)) return;
    state.chapterId = id;
    state.mode = "tf";
    state.index = 0;
    state.exam = false;
    state.finished = false;
    showView("quiz");
    renderQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goHome() {
    state.chapterId = null;
    state.finished = false;
    state.exam = false;
    showView("home");
    renderHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuiz() {
    const chapter = getChapter();
    if (!chapter) return;
    const questions = chapter[state.mode];
    state.index = Math.max(0, Math.min(state.index, questions.length - 1));

    $("quiz-kicker").textContent = t("chapter.tag", { n: chapter.chapter });
    $("quiz-title").textContent = chapterTitle(chapter);

    document.querySelectorAll("[data-mode]").forEach((button) => {
      const active = button.dataset.mode === state.mode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });

    $("exam-switch").classList.toggle("hidden", state.mode === "essay");
    $("exam-mode").checked = state.exam;

    $("question-counter").textContent = state.mode === "tf"
      ? t("quiz.counterTf", { n: state.index + 1, total: questions.length })
      : t("quiz.counterEssay", { n: state.index + 1, total: questions.length });

    if (state.mode === "tf") {
      const answered = chapter.tf.filter((_, index) => state.responses[`${chapter.id}:tf:${index}`] !== undefined).length;
      const correct = chapter.tf.reduce((sum, question, index) => (
        sum + (state.responses[`${chapter.id}:tf:${index}`] === question.answer ? 1 : 0)
      ), 0);
      $("score-counter").innerHTML = state.exam
        ? t("quiz.scoreExam", { answered })
        : `<span dir="ltr">${t("quiz.scoreTf", { correct, total: questions.length })}</span> ${t("quiz.tfCorrectWord")}`;
      $("key-hint").textContent = t("quiz.keyTf");
    } else {
      const stats = chapterStats(chapter);
      $("score-counter").innerHTML = stats.essayDone
        ? `${t("quiz.scoreEssay", {
          done: stats.essayDone,
          earned: stats.essayEarned,
          max: stats.essayMax
        })}`
        : t("quiz.gradeHint");
      $("key-hint").textContent = t("quiz.keyEssay");
    }

    const answeredInMode = state.mode === "tf"
      ? chapter.tf.filter((_, index) => state.responses[`${chapter.id}:tf:${index}`] !== undefined).length
      : chapter.essay.filter((_, index) => {
        const response = state.responses[`${chapter.id}:essay:${index}`];
        return response && response.scored;
      }).length;

    $("progress-fill").style.width = `${Math.round((answeredInMode / questions.length) * 100)}%`;
    $("prev-button").disabled = state.index === 0;
    $("prev-button").textContent = t("quiz.prev");
    $("next-button").textContent = state.index === questions.length - 1
      ? t("quiz.finish")
      : t("quiz.next");

    const card = $("question-card");
    card.innerHTML = state.mode === "tf"
      ? tfQuestionHtml(chapter.tf[state.index], state.index)
      : essayQuestionHtml(chapter.essay[state.index], state.index, chapter);

    card.classList.remove("swap");
    void card.offsetWidth;
    card.classList.add("swap");
  }

  function tfQuestionHtml(question, index) {
    const chapter = getChapter();
    const response = state.responses[`${chapter.id}:tf:${index}`];
    const reveal = response !== undefined && !state.exam;

    const option = (value) => {
      const chosen = response === value;
      let classes = "tf-option";
      if (reveal && value === question.answer) classes += " is-correct";
      else if (reveal && chosen) classes += " is-wrong";
      if (chosen) classes += " is-chosen";
      return `
        <button type="button" class="${classes}" data-value="${value}" ${response !== undefined ? "disabled" : ""} aria-pressed="${chosen}">
          <span class="tf-icon">${value ? CHECK : CROSS}</span>
          <span class="tf-label" dir="ltr">${value ? "True" : "False"}</span>
          <span class="tf-key">${value ? "1" : "2"}</span>
        </button>`;
    };

    let feedback = "";
    if (reveal) {
      const good = response === question.answer;
      feedback = `
        <div class="feedback ${good ? "good" : "bad"}" role="status">
          <span class="feedback-icon">${good ? CHECK : CROSS}</span>
          <div>
            <b>${good ? t("tf.correct") : t("tf.wrong")}</b>
            <p class="feedback-en" dir="ltr" lang="en">${esc(question.explain)}</p>
            ${isArabic() ? `<p class="feedback-ar" dir="rtl" lang="ar-EG">${esc(question.explainAr)}</p>` : ""}
          </div>
        </div>`;
    } else if (response !== undefined) {
      feedback = `
        <div class="feedback saved" role="status">
          <span class="feedback-icon">${LOCK}</span>
          <div>
            <b>${t("tf.saved")}</b>
            <p>${t("tf.savedBody")}</p>
          </div>
        </div>`;
    }

    return `
      <div class="q-meta">
        <span class="q-type">True / False</span>
        <span class="q-index">${t("q.statement", { n: index + 1 })}</span>
      </div>
      <h2 class="q-text" dir="ltr" lang="en">${esc(question.text)}</h2>
      <div class="tf-options">${option(true)}${option(false)}</div>
      ${feedback}`;
  }

  function keywordsHtml(question) {
    if (!Array.isArray(question.keywords) || question.keywords.length === 0) return "";
    return `
      <div class="keywords">
        <h4>Keywords <span>${t("keywords.note")}</span></h4>
        <ul>
          ${question.keywords.map((keyword) => `
            <li><b dir="ltr" lang="en">${esc(keyword.en)}</b>${isArabic() ? `<span>${esc(keyword.ar)}</span>` : ""}</li>`).join("")}
        </ul>
      </div>`;
  }

  function essayQuestionHtml(question, index, chapter) {
    const response = state.responses[`${chapter.id}:essay:${index}`] || {};
    const max = question.rubric.reduce((sum, item) => sum + item.points, 0);
    const checkedItems = Array.isArray(response.checked) ? response.checked : [];

    const rubric = question.rubric.map((item, rubricIndex) => `
      <label class="rubric-row">
        <input type="checkbox" data-rubric="${rubricIndex}" ${checkedItems.includes(rubricIndex) ? "checked" : ""} ${response.scored ? "disabled" : ""}>
        <span class="rubric-text" dir="ltr" lang="en">${esc(item.text)}</span>
        <span class="rubric-points">${item.points} ${item.points === 1 ? t("essay.pt") : t("essay.pts")}</span>
      </label>`).join("");

    const actions = response.scored
      ? `
        <span class="score-badge">${t("essay.yourScore", { score: response.score, max })}</span>
        <button type="button" class="ghost-button" id="reset-essay">${t("essay.regrade")}</button>
        <span class="hint">${t("essay.compare")}</span>`
      : `
        <button type="button" class="primary-button" id="score-essay">${t("essay.scoreButton")}</button>
        <span class="hint">${t("essay.tickHint")}</span>`;

    const sampleNote = t("essay.sampleNote");
    const model = response.scored
      ? `
        <details class="model-answer" open>
          <summary>${t("essay.sample")}${sampleNote ? ` <span>${sampleNote}</span>` : ""}</summary>
          <p dir="ltr" lang="en">${esc(question.model)}</p>
          ${keywordsHtml(question)}
        </details>`
      : "";

    return `
      <div class="q-meta">
        <span class="q-type">${t("q.typeEssay")}</span>
        <span class="q-index">${t("q.essay", { n: index + 1 })}</span>
      </div>
      <h2 class="q-text" dir="ltr" lang="en">${esc(question.text)}</h2>
      <p class="q-hint">${t("essay.hint")}</p>
      <textarea class="essay-space" id="essay-text" dir="ltr" lang="en" placeholder="${t("essay.placeholder")}" ${response.scored ? "disabled" : ""}>${esc(response.text || "")}</textarea>
      <div class="essay-meta">
        <span id="word-count">${t("essay.words", { n: countWords(response.text) })}</span>
        <span>${t("essay.pointsAvailable", { max })}</span>
      </div>
      <h3 class="rubric-title">${t("essay.rubricTitle")}</h3>
      <div class="rubric-list">${rubric}</div>
      <div class="essay-actions">${actions}</div>
      ${model}`;
  }

  function finishChapter() {
    const chapter = getChapter();
    if (!chapter) return;
    const questions = chapter[state.mode];
    const unanswered = questions.filter((_, index) => {
      const response = state.responses[keyFor(state.mode, index)];
      return state.mode === "tf" ? response === undefined : !(response && response.scored);
    }).length;
    if (unanswered && !confirm(t("dialog.finish", { n: unanswered }))) return;

    state.finished = true;
    renderResults();
    showView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderResults() {
    const chapter = getChapter();
    if (!chapter) return;
    const stats = chapterStats(chapter);
    const totalMax = stats.tfTotal + stats.essayMax;
    const totalEarned = stats.tfCorrect + stats.essayEarned;
    const percent = totalMax ? Math.round((totalEarned / totalMax) * 100) : 0;
    const verdict = percent >= 85
      ? t("results.excellent")
      : percent >= 65
        ? t("results.progress")
        : t("results.start");
    const unanswered = stats.total - stats.done;
    const message = unanswered
      ? t("results.messagePartial", { total: stats.total, n: unanswered })
      : t("results.messageFull");

    const tfNeedsReview = chapter.tf.some((question, index) => {
      const response = state.responses[`${chapter.id}:tf:${index}`];
      return response === undefined || response !== question.answer;
    });

    const tfRows = chapter.tf.map((question, index) => {
      const response = state.responses[`${chapter.id}:tf:${index}`];
      const status = response === undefined ? "skipped" : response === question.answer ? "ok" : "bad";
      const mark = response === undefined ? "–" : response === question.answer ? CHECK : CROSS;
      const your = response === undefined ? t("review.skipped") : response ? "True" : "False";
      return `
        <li class="review-row ${status}">
          <span class="review-mark">${mark}</span>
          <div class="review-body">
            <p class="review-q" dir="ltr" lang="en">${esc(question.text)}</p>
            <p class="review-meta">${t("review.yours", {
              answer: `<b>${your}</b>`,
              correct: `<b>${question.answer ? "True" : "False"}</b>`
            })}</p>
            <p class="review-why" dir="ltr" lang="en">${esc(question.explain)}</p>
            ${isArabic() ? `<p class="review-why-ar" dir="rtl" lang="ar-EG">${esc(question.explainAr)}</p>` : ""}
          </div>
        </li>`;
    }).join("");

    const essayRows = chapter.essay.map((question, index) => {
      const response = state.responses[`${chapter.id}:essay:${index}`];
      const maxPoints = question.rubric.reduce((sum, item) => sum + item.points, 0);
      const checkedCount = response && Array.isArray(response.checked) ? response.checked.length : 0;
      const meta = response && response.scored
        ? t("review.essayScored", {
          score: response.score,
          max: maxPoints,
          checked: checkedCount,
          total: question.rubric.length
        })
        : t("review.essayUnscored");
      return `
        <li class="review-row essay">
          <div class="review-body">
            <p class="review-q" dir="ltr" lang="en">${esc(question.text)}</p>
            <p class="review-meta">${meta}</p>
            <details class="model-answer compact">
              <summary>${t("essay.sample")}${t("essay.sampleNoteShort") ? ` <span>${t("essay.sampleNoteShort")}</span>` : ""}</summary>
              <p dir="ltr" lang="en">${esc(question.model)}</p>
              ${keywordsHtml(question)}
            </details>
          </div>
        </li>`;
    }).join("");

    $("results-view").innerHTML = `
      <div class="results-hero">
        <div class="score-ring" style="--p:${percent}">
          <div class="ring-inner"><b>${percent}%</b><small>${t("results.score")}</small></div>
        </div>
        <div class="results-copy">
          <p class="eyebrow"><span></span>${t("results.kicker", { n: chapter.chapter })}</p>
          <h1>${verdict}</h1>
          <p class="lede">${message}</p>
          <div class="result-stats">
            <div class="result-stat"><span>True / False</span><b dir="ltr">${stats.tfCorrect} <small>/ ${stats.tfTotal}</small></b></div>
            <div class="result-stat"><span>${t("results.statEssay")}</span><b dir="ltr">${stats.essayEarned} <small>/ ${stats.essayMax}</small></b></div>
            <div class="result-stat"><span>${t("results.statDone")}</span><b dir="ltr">${stats.done} <small>/ ${stats.total}</small></b></div>
          </div>
          <div class="results-actions">
            <button type="button" class="primary-button" id="results-back">${t("results.back")}</button>
            <button type="button" class="ghost-button" id="retake-button">${t("results.retake")}</button>
          </div>
        </div>
      </div>

      <div class="review">
        <div class="section-heading compact">
          <div>
            <p class="eyebrow"><span></span>${t("review.kicker")}</p>
            <h2>${t("review.title")}</h2>
          </div>
          <span class="progress-total">${t("review.answered", { done: stats.done, total: stats.total })}</span>
        </div>
        <details class="review-block" ${tfNeedsReview ? "open" : ""}>
          <summary>${t("review.tf")} <span>${t("review.tfScore", { correct: stats.tfCorrect, total: stats.tfTotal })}</span></summary>
          <ul class="review-list">${tfRows}</ul>
        </details>
        <details class="review-block">
          <summary>${t("review.essay")} <span>${t("review.essayScore", { earned: stats.essayEarned, max: stats.essayMax })}</span></summary>
          <ul class="review-list">${essayRows}</ul>
        </details>
      </div>`;
  }

  function chooseTf(value) {
    const chapter = getChapter();
    if (!chapter || state.mode !== "tf") return;
    const key = keyFor("tf", state.index);
    if (state.responses[key] !== undefined) return;
    state.responses[key] = value;
    persist();
    renderQuiz();
  }

  function scoreEssay() {
    const chapter = getChapter();
    if (!chapter) return;
    const question = chapter.essay[state.index];
    const key = keyFor("essay", state.index);
    const text = String(state.responses[key]?.text || "").trim();
    if (text.length < 10) {
      alert(t("dialog.emptyEssay"));
      return;
    }
    const checked = Array.from(document.querySelectorAll("[data-rubric]:checked"))
      .map((input) => Number(input.dataset.rubric));
    if (checked.length === 0 && !confirm(t("dialog.noRubric"))) return;
    const score = checked.reduce((sum, index) => sum + question.rubric[index].points, 0);
    state.responses[key] = { text, checked, score, scored: true };
    persist();
    renderQuiz();
  }

  function restartChapter(startMode) {
    const chapter = getChapter();
    if (!chapter) return false;
    if (!confirm(t("dialog.restart"))) return false;
    ["tf", "essay"].forEach((mode) => {
      chapter[mode].forEach((_, index) => {
        delete state.responses[`${chapter.id}:${mode}:${index}`];
      });
    });
    if (startMode) state.mode = startMode;
    state.index = 0;
    state.exam = false;
    state.finished = false;
    persist();
    renderQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (target.closest("#theme-button")) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      persist();
      applyTheme();
      return;
    }

    if (target.closest("#lang-button")) {
      state.lang = state.lang === "ar" ? "en" : "ar";
      persist();
      applyLanguage();
      return;
    }

    const chapterCard = target.closest("[data-chapter]");
    if (chapterCard) {
      openChapter(chapterCard.dataset.chapter);
      return;
    }

    const modeButton = target.closest("[data-mode]");
    if (modeButton) {
      const nextMode = modeButton.dataset.mode;
      if (!state.chapterId || nextMode === state.mode) return;
      state.mode = nextMode;
      state.index = 0;
      state.exam = false;
      state.finished = false;
      renderQuiz();
      return;
    }

    const answerButton = target.closest("[data-value]");
    if (answerButton) {
      chooseTf(answerButton.dataset.value === "true");
      return;
    }

    if (target.closest("#back-button")) { goHome(); return; }

    if (target.closest("#restart-button")) { restartChapter(); return; }

    if (target.closest("#prev-button")) {
      if (state.index > 0) {
        state.index -= 1;
        renderQuiz();
      }
      return;
    }

    if (target.closest("#next-button")) {
      const questions = getChapter()?.[state.mode] || [];
      if (state.index < questions.length - 1) {
        state.index += 1;
        renderQuiz();
      } else {
        finishChapter();
      }
      return;
    }

    if (target.closest("#score-essay")) { scoreEssay(); return; }

    if (target.closest("#reset-essay")) {
      const key = keyFor("essay", state.index);
      const text = state.responses[key]?.text || "";
      state.responses[key] = { text };
      persist();
      renderQuiz();
      return;
    }

    if (target.closest("#results-back")) { goHome(); return; }

    if (target.closest("#retake-button")) {
      if (restartChapter("tf")) {
        showView("quiz");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id !== "essay-text" || !state.chapterId) return;
    const key = keyFor("essay", state.index);
    const previous = state.responses[key] || {};
    state.responses[key] = { ...previous, text: event.target.value };
    persist();
    const counter = $("word-count");
    if (counter) counter.textContent = t("essay.words", { n: countWords(event.target.value) });
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "exam-mode") {
      state.exam = event.target.checked;
      state.finished = false;
      renderQuiz();
    }
  });

  document.addEventListener("keydown", (event) => {
    if ($("quiz-view").classList.contains("hidden")) return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;

    const forward = isArabic() ? "ArrowLeft" : "ArrowRight";
    const back = isArabic() ? "ArrowRight" : "ArrowLeft";

    if (event.key === forward) {
      event.preventDefault();
      const questions = getChapter()?.[state.mode] || [];
      if (state.index < questions.length - 1) {
        state.index += 1;
        renderQuiz();
      } else {
        finishChapter();
      }
      return;
    }

    if (event.key === back) {
      event.preventDefault();
      if (state.index > 0) { state.index -= 1; renderQuiz(); }
      return;
    }

    if (state.mode !== "tf") return;
    const key = event.key.toLowerCase();
    if (key === "1" || key === "t") { event.preventDefault(); chooseTf(true); }
    if (key === "2" || key === "f") { event.preventDefault(); chooseTf(false); }
  });

  applyTheme();
  showView("home");
  applyLanguage();
})();
