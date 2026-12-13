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

  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {};
  } catch (error) {
    stored = {};
  }

  const state = {
    theme: stored.theme === "light" ? "light" : "dark",
    chapterId: null,
    mode: "tf",
    index: 0,
    exam: false,
    finished: false,
    responses: stored.responses && typeof stored.responses === "object" ? stored.responses : {}
  };

  const getChapter = () => CHAPTERS.find((chapter) => chapter.id === state.chapterId) || null;
  const keyFor = (mode, index) => `${state.chapterId}:${mode}:${index}`;
  const countWords = (text) => {
    const trimmed = String(text || "").trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  };

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ theme: state.theme, responses: state.responses }));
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
      ? "يلا نبدأ"
      : percent === 100
        ? "خلّصت كل الأسئلة"
        : `جاوبت ${totals.done} من ${totals.total}`;
    $("overall-progress").textContent = `${totals.done} من ${totals.total} متجاوب`;
    $("fact-tf").textContent = totals.tf;
    $("fact-essay").textContent = totals.essay;
    $("fact-chapters").textContent = CHAPTERS.length;

    $("chapter-list").innerHTML = CHAPTERS.map((chapter) => {
      const stats = chapterStats(chapter);
      const chapterPercent = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
      const cta = stats.done === 0
        ? "ابدأ الفصل"
        : stats.done === stats.total
          ? "راجع الفصل"
          : "كمّل";
      return `
        <button class="chapter-card" type="button" data-chapter="${chapter.id}" data-number="${chapter.chapter}" style="--progress:${chapterPercent}%">
          <div class="chapter-top">
            <span class="chapter-tag">الفصل ${chapter.chapter}</span>
            <span class="chapter-icon">${ICONS[chapter.icon] || ""}</span>
          </div>
          <h3>${esc(chapter.titleAr)}</h3>
          <p class="chapter-sub">${esc(chapter.subtitleAr)}</p>
          <div class="chapter-meta">
            <span>${chapter.tf.length} سؤال True / False</span>
            <span>${chapter.essay.length} مقال قصير</span>
          </div>
          <div class="chapter-progress">
            <div class="bar"><i></i></div>
            <span dir="ltr">${stats.done} / ${stats.total}</span>
          </div>
          <div class="chapter-footer">
            <span>${cta}</span>
            <span class="chapter-arrow" aria-hidden="true">←</span>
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

    $("quiz-kicker").textContent = `الفصل ${chapter.chapter}`;
    $("quiz-title").textContent = chapter.titleAr;

    document.querySelectorAll("[data-mode]").forEach((button) => {
      const active = button.dataset.mode === state.mode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });

    $("exam-switch").classList.toggle("hidden", state.mode === "essay");
    $("exam-mode").checked = state.exam;

    $("question-counter").textContent = state.mode === "tf"
      ? `عبارة ${state.index + 1} من ${questions.length}`
      : `مقال ${state.index + 1} من ${questions.length}`;

    if (state.mode === "tf") {
      const answered = chapter.tf.filter((_, index) => state.responses[`${chapter.id}:tf:${index}`] !== undefined).length;
      const correct = chapter.tf.reduce((sum, question, index) => (
        sum + (state.responses[`${chapter.id}:tf:${index}`] === question.answer ? 1 : 0)
      ), 0);
      $("score-counter").innerHTML = state.exam
        ? `${answered} متجاوب`
        : `<span dir="ltr">${correct} / ${questions.length}</span> صح`;
      $("key-hint").textContent = "دوس 1 للصح أو 2 للغلط";
    } else {
      const stats = chapterStats(chapter);
      $("score-counter").innerHTML = stats.essayDone
        ? `${stats.essayDone} متقيّم · <span dir="ltr">${stats.essayEarned} / ${stats.essayMax}</span> نقطة`
        : "قيّم نفسك بالـrubric";
      $("key-hint").textContent = "الأسهم بتنقلك بين الأسئلة";
    }

    const answeredInMode = state.mode === "tf"
      ? chapter.tf.filter((_, index) => state.responses[`${chapter.id}:tf:${index}`] !== undefined).length
      : chapter.essay.filter((_, index) => state.responses[`${chapter.id}:essay:${index}`] && state.responses[`${chapter.id}:essay:${index}`].scored).length;

    $("progress-fill").style.width = `${Math.round((answeredInMode / questions.length) * 100)}%`;
    $("prev-button").disabled = state.index === 0;
    $("next-button").textContent = state.index === questions.length - 1 ? "خلّص الفصل" : "التالي ←";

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
            <b>${good ? "صح." : "مش للأسف."}</b>
            <p class="feedback-en" dir="ltr" lang="en">${esc(question.explain)}</p>
            <p class="feedback-ar" dir="rtl" lang="ar-EG">${esc(question.explainAr)}</p>
          </div>
        </div>`;
    } else if (response !== undefined) {
      feedback = `
        <div class="feedback saved" role="status">
          <span class="feedback-icon">${LOCK}</span>
          <div>
            <b>الإجابة محفوظة.</b>
            <p>وضع الامتحان بيخفي الشرح لحد ما تخلّص وتفتح النتيجة.</p>
          </div>
        </div>`;
    }

    return `
      <div class="q-meta">
        <span class="q-type">True / False</span>
        <span class="q-index">عبارة ${index + 1}</span>
      </div>
      <h2 class="q-text" dir="ltr" lang="en">${esc(question.text)}</h2>
      <div class="tf-options">${option(true)}${option(false)}</div>
      ${feedback}`;
  }

  function keywordsHtml(question) {
    if (!Array.isArray(question.keywords) || question.keywords.length === 0) return "";
    return `
      <div class="keywords">
        <h4>Keywords <span>· أهم الكلمات في الإجابة</span></h4>
        <ul>
          ${question.keywords.map((keyword) => `
            <li><b dir="ltr" lang="en">${esc(keyword.en)}</b><span>${esc(keyword.ar)}</span></li>`).join("")}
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
        <span class="rubric-points">${item.points} ${item.points === 1 ? "نقطة" : "نقاط"}</span>
      </label>`).join("");

    const actions = response.scored
      ? `
        <span class="score-badge">درجتك ${response.score} / ${max}</span>
        <button type="button" class="ghost-button" id="reset-essay">أعد التقييم</button>
        <span class="hint">قارن إجابتك بالنموذج والكلمات المهمة تحت.</span>`
      : `
        <button type="button" class="primary-button" id="score-essay">احسب درجتي</button>
        <span class="hint">علّم على الأفكار اللي إجابتك غطّتها فعلًا. الدرجات الجزئية مسموحة.</span>`;

    const model = response.scored
      ? `
        <details class="model-answer" open>
          <summary>إجابة نموذجية <span>Sample answer · English</span></summary>
          <p dir="ltr" lang="en">${esc(question.model)}</p>
          ${keywordsHtml(question)}
        </details>`
      : "";

    return `
      <div class="q-meta">
        <span class="q-type">Short essay</span>
        <span class="q-index">مقال ${index + 1}</span>
      </div>
      <h2 class="q-text" dir="ltr" lang="en">${esc(question.text)}</h2>
      <p class="q-hint">اكتب إجابتك بالإنجليزي بكلماتك، وبعدين قيّمها بالـrubric.</p>
      <textarea class="essay-space" id="essay-text" dir="ltr" lang="en" placeholder="Write your answer in English here…" ${response.scored ? "disabled" : ""}>${esc(response.text || "")}</textarea>
      <div class="essay-meta">
        <span id="word-count">${countWords(response.text)} كلمة</span>
        <span>${max} نقطة متاحة</span>
      </div>
      <h3 class="rubric-title">قيّم إجابتك بنفسك</h3>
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
    if (unanswered && !confirm(`لسه فيه ${unanswered} سؤال متجاوبش في القسم ده. تحب تخلّص برضه؟`)) return;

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
    const verdict = percent >= 85 ? "ممتاز!" : percent >= 65 ? "تقدم حلو." : "بداية كويسة.";
    const unanswered = stats.total - stats.done;
    const message = unanswered
      ? `الدرجة محسوبة على كل أسئلة الفصل (${stats.total}). لسه ${unanswered} سؤال متجاوبش أو متقيّمش، وبيتحسبوا صفر في النسبة.`
      : "جاوبت كل الأسئلة. راجع أي حاجة حسّيت إنك مش متأكد منها، وبعدين أعد الفصل تثبّت المعلومات.";

    const tfNeedsReview = chapter.tf.some((question, index) => {
      const response = state.responses[`${chapter.id}:tf:${index}`];
      return response === undefined || response !== question.answer;
    });

    const tfRows = chapter.tf.map((question, index) => {
      const response = state.responses[`${chapter.id}:tf:${index}`];
      const status = response === undefined ? "skipped" : response === question.answer ? "ok" : "bad";
      const mark = response === undefined ? "–" : response === question.answer ? CHECK : CROSS;
      const your = response === undefined ? "متجاوبش" : response ? "True" : "False";
      return `
        <li class="review-row ${status}">
          <span class="review-mark">${mark}</span>
          <div class="review-body">
            <p class="review-q" dir="ltr" lang="en">${esc(question.text)}</p>
            <p class="review-meta">إجابتك: <b>${your}</b> · الإجابة الصح: <b>${question.answer ? "True" : "False"}</b></p>
            <p class="review-why" dir="ltr" lang="en">${esc(question.explain)}</p>
            <p class="review-why-ar" dir="rtl" lang="ar-EG">${esc(question.explainAr)}</p>
          </div>
        </li>`;
    }).join("");

    const essayRows = chapter.essay.map((question, index) => {
      const response = state.responses[`${chapter.id}:essay:${index}`];
      const maxPoints = question.rubric.reduce((sum, item) => sum + item.points, 0);
      const checkedCount = response && Array.isArray(response.checked) ? response.checked.length : 0;
      const meta = response && response.scored
        ? `درجتك: <b>${response.score} / ${maxPoints}</b> · غطيت ${checkedCount} من ${question.rubric.length} نقطة في الـrubric`
        : "لسه متقيّمش";
      return `
        <li class="review-row essay">
          <div class="review-body">
            <p class="review-q" dir="ltr" lang="en">${esc(question.text)}</p>
            <p class="review-meta">${meta}</p>
            <details class="model-answer compact">
              <summary>إجابة نموذجية <span>Sample answer</span></summary>
              <p dir="ltr" lang="en">${esc(question.model)}</p>
              ${keywordsHtml(question)}
            </details>
          </div>
        </li>`;
    }).join("");

    $("results-view").innerHTML = `
      <div class="results-hero">
        <div class="score-ring" style="--p:${percent}">
          <div class="ring-inner"><b>${percent}%</b><small>الدرجة</small></div>
        </div>
        <div class="results-copy">
          <p class="eyebrow"><span></span>الفصل ${chapter.chapter} · النتيجة</p>
          <h1>${verdict}</h1>
          <p class="lede">${message}</p>
          <div class="result-stats">
            <div class="result-stat"><span>True / False</span><b dir="ltr">${stats.tfCorrect} <small>/ ${stats.tfTotal}</small></b></div>
            <div class="result-stat"><span>درجات المقال</span><b dir="ltr">${stats.essayEarned} <small>/ ${stats.essayMax}</small></b></div>
            <div class="result-stat"><span>متجاوب</span><b dir="ltr">${stats.done} <small>/ ${stats.total}</small></b></div>
          </div>
          <div class="results-actions">
            <button type="button" class="primary-button" id="results-back">رجوع للفصول</button>
            <button type="button" class="ghost-button" id="retake-button">أعد الفصل</button>
          </div>
        </div>
      </div>

      <div class="review">
        <div class="section-heading compact">
          <div>
            <p class="eyebrow"><span></span>مراجعة الإجابات</p>
            <h2>إيه اللي محتاج تراجعه؟</h2>
          </div>
          <span class="progress-total">${stats.done} من ${stats.total} متجاوب</span>
        </div>
        <details class="review-block" ${tfNeedsReview ? "open" : ""}>
          <summary>عبارات True / False <span>${stats.tfCorrect} / ${stats.tfTotal} صح</span></summary>
          <ul class="review-list">${tfRows}</ul>
        </details>
        <details class="review-block">
          <summary>مقالات قصيرة <span>${stats.essayEarned} / ${stats.essayMax} نقطة</span></summary>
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
      alert("اكتب إجابتك الأول، وبعدين احسب درجتك.");
      return;
    }
    const checked = Array.from(document.querySelectorAll("[data-rubric]:checked"))
      .map((input) => Number(input.dataset.rubric));
    if (checked.length === 0 && !confirm("انت معلّمتش على أي نقطة في الـrubric. تحب تسلّم بدرجة صفر؟")) return;
    const score = checked.reduce((sum, index) => sum + question.rubric[index].points, 0);
    state.responses[key] = { text, checked, score, scored: true };
    persist();
    renderQuiz();
  }

  function restartChapter(startMode) {
    const chapter = getChapter();
    if (!chapter) return false;
    if (!confirm("هتمسح كل إجابات الفصل ده وتبدأ المحاولة من الأول. متأكد؟")) return false;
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
    if (counter) counter.textContent = `${countWords(event.target.value)} كلمة`;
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

    if (event.key === "ArrowLeft") {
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

    if (event.key === "ArrowRight") {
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
  renderHome();
})();
