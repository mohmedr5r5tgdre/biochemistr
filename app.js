// ===== Mohamed Atef Biochemistry Platform - Main App =====

// ===== State Management =====
let state = {
  coins: parseInt(localStorage.getItem('ma_coins') || '30'),
  currentSection: 'landing',
  currentLecture: null,
  currentQuiz: {
    questions: [],
    currentIndex: 0,
    score: 0,
    answers: [],
    answered: false,
    removedOptions: [],
    usedHint: false,
    usedTranslate: false
  },
  followedTikTok: localStorage.getItem('ma_tiktok_followed') === 'true',
  lectureProgress: JSON.parse(localStorage.getItem('ma_progress') || '{}'),
  isSpeaking: false
};

// ===== Save State =====
function saveState() {
  localStorage.setItem('ma_coins', state.coins);
  localStorage.setItem('ma_progress', JSON.stringify(state.lectureProgress));
}

// ===== Coins System =====
function updateCoinsDisplay() {
  document.querySelectorAll('.coin-count').forEach(el => {
    el.textContent = state.coins;
  });
}

function addCoins(amount, reason) {
  state.coins += amount;
  saveState();
  updateCoinsDisplay();
  showCoinsToast(`+${amount} كوين`, reason, true);
  
  const coinEl = document.querySelector('.nav-coins');
  if (coinEl) {
    coinEl.classList.add('coin-animate');
    setTimeout(() => coinEl.classList.remove('coin-animate'), 600);
  }
}

function spendCoins(amount, reason) {
  if (state.coins < amount) {
    showCoinsToast('رصيد غير كافٍ', `تحتاج ${amount} كوين`, false);
    return false;
  }
  state.coins -= amount;
  saveState();
  updateCoinsDisplay();
  showCoinsToast(`-${amount} كوين`, reason, false);
  return true;
}

function showCoinsToast(coinsText, message, isAdd) {
  const toast = document.getElementById('coins-toast');
  if (!toast) return;
  
  toast.innerHTML = `
    <span class="toast-icon">${isAdd ? '✨' : '💸'}</span>
    <div>
      <div class="toast-coins">${coinsText}</div>
      <div class="toast-text">${message}</div>
    </div>
  `;
  
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== Navigation =====
function showSection(sectionName, data = {}) {
  // Hide all sections
  document.querySelectorAll('.section-view').forEach(s => s.classList.remove('active'));
  
  // Show/hide landing vs main app
  const landing = document.getElementById('landing-page');
  const mainApp = document.getElementById('main-app');
  const mainNav = document.getElementById('main-nav');
  
  if (sectionName === 'landing') {
    landing.style.display = 'flex';
    mainApp.style.display = 'none';
    mainNav.style.display = 'none';
  } else {
    landing.style.display = 'none';
    mainApp.style.display = 'block';
    mainNav.style.display = 'block';
    
    const section = document.getElementById(`section-${sectionName}`);
    if (section) {
      section.classList.add('active');
      section.classList.add('fade-slide-in');
      setTimeout(() => section.classList.remove('fade-slide-in'), 500);
    }
  }
  
  state.currentSection = sectionName;
  
  // Render section content
  switch(sectionName) {
    case 'main-menu': renderMainMenu(); break;
    case 'review-select': renderReviewSelect(); break;
    case 'review': renderReview(data.lectureId); break;
    case 'quiz-select': renderQuizSelect(); break;
    case 'quiz': startQuiz(data.lectureId, data.questions); break;
    case 'mega-quiz': startMegaQuiz(); break;
    case 'explanations': renderExplanations(); break;
    case 'similar': renderSimilar(); break;
    case 'essays': renderEssays(); break;
    case 'glossary': renderGlossary(); break;
  }
  
  window.scrollTo(0, 0);
}

// ===== Main Menu =====
function renderMainMenu() {
  const container = document.getElementById('section-main-menu');
  container.innerHTML = `
    <div class="container" style="max-width:1100px;margin:0 auto;padding:32px 16px;">
      <div class="menu-header">
        <div style="font-size:3rem;margin-bottom:12px;">🧬</div>
        <h2>أهلاً بك في منصة الكيمياء الحيوية</h2>
        <p>اختر القسم الذي تريد الدراسة منه</p>
      </div>
      
      <!-- TikTok Banner -->
      ${!state.followedTikTok ? `
        <div class="tiktok-banner" onclick="handleTikTokFollow()">
          <div class="tiktok-banner-content">
            <h3>🎵 تابع Mohamed Atef على TikTok</h3>
            <p>تابع الصفحة واحصل على مكافأة فورية</p>
          </div>
          <div class="tiktok-reward">
            <span>🪙 +50 كوين</span>
            <span style="font-size:0.8rem;color:var(--text-secondary)">اضغط هنا</span>
          </div>
        </div>
      ` : `
        <div class="tiktok-banner" style="cursor:default;opacity:0.7;">
          <div class="tiktok-banner-content">
            <h3>✅ شكراً على متابعتك!</h3>
            <p>@mohmed..atef - نتمنى لك التوفيق</p>
          </div>
          <a href="https://www.tiktok.com/@mohmed..atef?_r=1&_t=ZS-9513Bp3OPUG" target="_blank" class="btn btn-secondary" style="font-size:0.85rem;" onclick="event.stopPropagation()">زيارة الصفحة</a>
        </div>
      `}
      
      <div class="menu-grid">
        <div class="menu-card" style="--card-color:#6C63FF;" onclick="showSection('review-select')">
          <span class="menu-card-icon">📚</span>
          <h3>المراجعة السريعة</h3>
          <p>ملخص شامل لكل محاضرة مع المصطلحات الطبية المهمة</p>
          <span class="card-badge">5 محاضرات</span>
        </div>
        
        <div class="menu-card" style="--card-color:#FF6B6B;" onclick="showSection('quiz-select')">
          <span class="menu-card-icon">🎯</span>
          <h3>كويز المحاضرات</h3>
          <p>أسئلة اختيار متعدد من كل محاضرة مع نظام الكوين والمساعدات</p>
          <span class="card-badge">كويز تفاعلي</span>
        </div>
        
        <div class="menu-card" style="--card-color:#4ECDC4;" onclick="showSection('mega-quiz')">
          <span class="menu-card-icon">🏆</span>
          <h3>الكويز المجمع</h3>
          <p>20 سؤال مختار من جميع المحاضرات - التحدي الأقوى!</p>
          <span class="card-badge">20 سؤال</span>
        </div>
        
        <div class="menu-card" style="--card-color:#FFA500;" onclick="showSection('explanations')">
          <span class="menu-card-icon">🔍</span>
          <h3>شرح أهم الأسئلة</h3>
          <p>شرح تفصيلي لـ 25 سؤال صعب من كل المحاضرات</p>
          <span class="card-badge">25 سؤال مشروح</span>
        </div>
        
        <div class="menu-card" style="--card-color:#E91E63;" onclick="showSection('similar')">
          <span class="menu-card-icon">🔄</span>
          <h3>ركز على الأسئلة المتشابهة</h3>
          <p>مقارنات بين المصطلحات والمفاهيم المتشابهة لتجنب الخلط</p>
          <span class="card-badge">8 مجموعات</span>
        </div>
        
        <div class="menu-card" style="--card-color:#9C27B0;" onclick="showSection('essays')">
          <span class="menu-card-icon">✍️</span>
          <h3>الأسئلة المقالية المتوقعة</h3>
          <p>أسئلة مقالية مع إجابات نموذجية كاملة للمراجعة قبل الامتحان</p>
          <span class="card-badge">8 أسئلة مقالية</span>
        </div>
        
        <div class="menu-card" style="--card-color:#009688;" onclick="showSection('glossary')">
          <span class="menu-card-icon">🔊</span>
          <h3>قاموس المصطلحات + نطق</h3>
          <p>جميع المصطلحات الطبية مع اضغط لسماع النطق الصحيح</p>
          <span class="card-badge">50+ مصطلح</span>
        </div>
        
        <div class="menu-card" style="--card-color:#FFD700;cursor:default;" onclick="handleTikTokFollow()" id="coins-card">
          <span class="menu-card-icon">🪙</span>
          <h3>رصيد الكوين</h3>
          <p>رصيدك الحالي: <strong style="color:var(--gold);font-size:1.2em;">${state.coins}</strong> كوين</p>
          <p style="margin-top:8px;">المساعدات: حذف إجابة (-5)، ترجمة (-10)، تلميح (-5)</p>
          ${!state.followedTikTok ? '<span class="card-badge">تابع TikTok = +50 كوين</span>' : '<span class="card-badge" style="background:rgba(76,175,80,0.2);color:#4CAF50;">متابع ✓</span>'}
        </div>
      </div>
    </div>
  `;
}

// ===== TikTok Follow =====
function handleTikTokFollow() {
  window.open('https://www.tiktok.com/@mohmed..atef?_r=1&_t=ZS-9513Bp3OPUG', '_blank');
  
  if (!state.followedTikTok) {
    state.followedTikTok = true;
    localStorage.setItem('ma_tiktok_followed', 'true');
    setTimeout(() => {
      addCoins(50, 'مكافأة متابعة TikTok! 🎵');
      renderMainMenu();
    }, 1500);
  }
}

// ===== Review Select =====
function renderReviewSelect() {
  const container = document.getElementById('section-review-select');
  
  const lecturesHTML = Object.values(LECTURES_DATA).map(lecture => {
    const progress = state.lectureProgress[lecture.id] || 0;
    return `
      <div class="lecture-card" onclick="showSection('review', {lectureId:'${lecture.id}'})" style="border-color:rgba(${hexToRgb(lecture.color)},0.3);">
        <div class="lecture-card-header">
          <div class="lecture-icon" style="background:rgba(${hexToRgb(lecture.color)},0.15);">
            ${lecture.icon}
          </div>
          <div>
            <h3>${lecture.title}</h3>
          </div>
        </div>
        <p>${lecture.summary[0].content.substring(0, 80)}...</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span style="background:rgba(${hexToRgb(lecture.color)},0.15);color:${lecture.color};padding:3px 10px;border-radius:20px;font-size:0.75rem;font-weight:700;">${lecture.summary.length} نقطة</span>
          <span style="background:rgba(255,255,255,0.08);color:var(--text-secondary);padding:3px 10px;border-radius:20px;font-size:0.75rem;">${lecture.keyTerms.length} مصطلح</span>
        </div>
        <div class="lecture-progress" style="margin-top:12px;">
          <div class="lecture-progress-bar" style="width:${progress}%;background:${lecture.color};"></div>
        </div>
      </div>
    `;
  }).join('');
  
  container.innerHTML = `
    <div class="container" style="max-width:1000px;margin:0 auto;padding:32px 16px;">
      <div class="section-header">
        <button class="back-btn" onclick="showSection('main-menu')">→ الرئيسية</button>
        <div>
          <div class="section-title">📚 المراجعة السريعة</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);margin-top:2px;">اختر المحاضرة للمراجعة</div>
        </div>
      </div>
      <div class="lecture-grid">${lecturesHTML}</div>
    </div>
  `;
}

// ===== Review =====
function renderReview(lectureId) {
  const lecture = LECTURES_DATA[lectureId];
  if (!lecture) return;
  
  const container = document.getElementById('section-review');
  
  const summaryHTML = lecture.summary.map((item, i) => `
    <div class="summary-card" style="animation-delay:${i*0.05}s;">
      <h4>${item.title}</h4>
      <p>${item.content}</p>
    </div>
  `).join('');
  
  const termsHTML = lecture.keyTerms.map(term => `
    <div class="term-card" onclick="speakTerm('${term.term}')">
      <div class="term-name">
        <span class="speak-icon" title="انقر للاستماع">🔊</span>
        ${term.term}
      </div>
      <div class="term-meaning">${term.meaning}</div>
    </div>
  `).join('');
  
  container.innerHTML = `
    <div class="container" style="max-width:900px;margin:0 auto;padding:32px 16px;">
      <div class="section-header">
        <button class="back-btn" onclick="showSection('review-select')">→ المحاضرات</button>
        <div>
          <div class="section-title">${lecture.icon} ${lecture.title}</div>
          <div style="font-size:0.82rem;color:var(--text-secondary);">${lecture.titleEn}</div>
        </div>
      </div>
      
      <div style="margin-bottom:32px;">
        <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:20px;display:flex;align-items:center;gap:8px;">
          <span style="color:${lecture.color}">●</span> أهم النقاط للمراجعة
        </h3>
        ${summaryHTML}
      </div>
      
      <div style="margin-bottom:32px;">
        <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
          <span style="color:${lecture.color}">●</span> المصطلحات الطبية المهمة 
          <span style="font-size:0.8rem;color:var(--text-secondary);font-weight:400;">(اضغط للاستماع)</span>
        </h3>
        <div class="terms-grid">${termsHTML}</div>
      </div>
      
      <div class="action-buttons">
        <button class="btn btn-primary" onclick="showSection('quiz', {lectureId:'${lectureId}'})">
          🎯 ابدأ كويز هذه المحاضرة
        </button>
        <button class="btn btn-secondary" onclick="showSection('review-select')">
          ← محاضرة أخرى
        </button>
      </div>
    </div>
  `;
}

// ===== Quiz Select =====
function renderQuizSelect() {
  const container = document.getElementById('section-quiz-select');
  
  const lecturesHTML = Object.values(LECTURES_DATA).map(lecture => {
    const progress = state.lectureProgress[lecture.id] || 0;
    return `
      <div class="lecture-card" onclick="showSection('quiz', {lectureId:'${lecture.id}'})" style="border-color:rgba(${hexToRgb(lecture.color)},0.3);">
        <div class="lecture-card-header">
          <div class="lecture-icon" style="background:rgba(${hexToRgb(lecture.color)},0.15);">${lecture.icon}</div>
          <div>
            <h3>${lecture.title}</h3>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <span style="background:rgba(${hexToRgb(lecture.color)},0.15);color:${lecture.color};padding:3px 10px;border-radius:20px;font-size:0.75rem;font-weight:700;">${lecture.questions.length} سؤال</span>
          ${progress > 0 ? `<span style="background:rgba(76,175,80,0.15);color:#4CAF50;padding:3px 10px;border-radius:20px;font-size:0.75rem;font-weight:700;">✓ أكملت ${progress}%</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
  
  container.innerHTML = `
    <div class="container" style="max-width:1000px;margin:0 auto;padding:32px 16px;">
      <div class="section-header">
        <button class="back-btn" onclick="showSection('main-menu')">→ الرئيسية</button>
        <div>
          <div class="section-title">🎯 كويز المحاضرات</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);">اختر المحاضرة لبدء الكويز</div>
        </div>
      </div>
      
      <div class="tiktok-banner" style="margin-bottom:24px;" onclick="handleTikTokFollow()">
        <div class="tiktok-banner-content">
          <h3>🪙 رصيدك الحالي: ${state.coins} كوين</h3>
          <p>استخدم الكوين للمساعدات أثناء الكويز</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span style="background:rgba(244,67,54,0.15);color:#EF5350;padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:700;">🗑️ حذف: 5 كوين</span>
          <span style="background:rgba(78,205,196,0.15);color:var(--accent);padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:700;">🌐 ترجمة: 10 كوين</span>
          <span style="background:rgba(255,152,0,0.15);color:var(--warning);padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:700;">💡 تلميح: 5 كوين</span>
        </div>
      </div>
      
      <div class="lecture-grid">${lecturesHTML}</div>
    </div>
  `;
}

// ===== Quiz =====
function startQuiz(lectureId, customQuestions) {
  const lecture = LECTURES_DATA[lectureId];
  if (!lecture && !customQuestions) return;
  
  const questions = customQuestions || lecture.questions;
  
  state.currentQuiz = {
    lectureId: lectureId,
    lectureName: lecture ? lecture.title : 'الكويز المجمع',
    lectureColor: lecture ? lecture.color : '#6C63FF',
    questions: [...questions],
    currentIndex: 0,
    score: 0,
    answers: [],
    answered: false,
    removedOptions: [],
    usedHint: false,
    usedTranslate: false
  };
  
  renderQuestion();
}

function startMegaQuiz() {
  state.currentQuiz = {
    lectureId: 'mega',
    lectureName: 'الكويز المجمع',
    lectureColor: '#4ECDC4',
    questions: [...MEGA_QUIZ_QUESTIONS],
    currentIndex: 0,
    score: 0,
    answers: [],
    answered: false,
    removedOptions: [],
    usedHint: false,
    usedTranslate: false
  };
  
  const container = document.getElementById('section-mega-quiz');
  container.innerHTML = `<div id="quiz-render-area"></div>`;
  
  renderQuestion('mega');
}

function renderQuestion(context) {
  const quiz = state.currentQuiz;
  const sectionId = context === 'mega' ? 'section-mega-quiz' : 'section-quiz';
  const q = quiz.questions[quiz.currentIndex];
  
  if (!q) {
    showQuizResults(sectionId);
    return;
  }
  
  const totalQ = quiz.questions.length;
  const progress = ((quiz.currentIndex) / totalQ * 100).toFixed(0);
  const letters = ['A', 'B', 'C', 'D'];
  
  const optionsHTML = q.options.map((opt, i) => {
    const isRemoved = quiz.removedOptions.includes(i);
    if (isRemoved) return '';
    return `
      <button class="option-btn" id="opt-${i}" onclick="selectAnswer(${i})" ${quiz.answered ? 'disabled' : ''}>
        <span class="option-letter">${letters[i]}</span>
        ${opt}
      </button>
    `;
  }).join('');
  
  const container = document.getElementById(sectionId);
  container.innerHTML = `
    <div class="container" style="max-width:800px;margin:0 auto;padding:32px 16px;">
      <div class="section-header">
        <button class="back-btn" onclick="confirmExitQuiz()">→ خروج</button>
        <div>
          <div class="section-title">${quiz.lectureName}</div>
        </div>
      </div>
      
      <div class="quiz-header-bar">
        <div class="quiz-progress-info">
          <span class="quiz-counter">سؤال ${quiz.currentIndex + 1} من ${totalQ}</span>
          <div class="quiz-progress-wrap">
            <div class="quiz-progress-fill" style="width:${progress}%"></div>
          </div>
        </div>
        <div class="quiz-coins-display">
          🪙 <span id="quiz-coins">${state.coins}</span> كوين
        </div>
        <div style="display:flex;gap:8px;">
          <span style="background:rgba(76,175,80,0.15);color:#4CAF50;padding:5px 12px;border-radius:20px;font-size:0.82rem;font-weight:700;">✓ ${quiz.score}</span>
          <span style="background:rgba(244,67,54,0.1);color:#EF5350;padding:5px 12px;border-radius:20px;font-size:0.82rem;font-weight:700;">✗ ${quiz.currentIndex - quiz.score - (quiz.answered && !quiz.answers[quiz.currentIndex]?.isCorrect ? 0 : 0)}</span>
        </div>
      </div>
      
      <!-- Lifelines -->
      <div class="lifelines-section">
        <div class="lifelines-title">🎮 المساعدات</div>
        <div class="lifelines-grid">
          <button class="lifeline-btn remove-answer" id="btn-remove" onclick="useRemoveAnswer()" ${quiz.answered || quiz.removedOptions.length >= 2 ? 'disabled' : ''}>
            🗑️ حذف إجابة
            <span class="lifeline-cost">-5 🪙</span>
          </button>
          <button class="lifeline-btn translate-btn" id="btn-translate" onclick="useTranslate()" ${quiz.usedTranslate || quiz.answered ? 'disabled' : ''}>
            🌐 ترجمة
            <span class="lifeline-cost">-10 🪙</span>
          </button>
          <button class="lifeline-btn hint-btn" id="btn-hint" onclick="useHint()" ${quiz.usedHint || quiz.answered ? 'disabled' : ''}>
            💡 تلميح
            <span class="lifeline-cost">-5 🪙</span>
          </button>
        </div>
      </div>
      
      <div class="question-card" id="question-card">
        <div class="question-text-en" id="q-en">${q.question}</div>
        ${quiz.usedTranslate ? `<div class="question-text-ar" id="q-ar">${q.questionAr}</div>` : `<div class="question-text-ar" id="q-ar" style="display:none;">${q.questionAr}</div>`}
        <div class="options-grid" id="options-container">
          ${optionsHTML}
        </div>
        <div id="explanation-area"></div>
      </div>
      
      ${quiz.usedHint && !quiz.answered ? `
        <div class="explanation-box" id="hint-box">
          <p>💡 <strong>تلميح:</strong> ${q.explanation.substring(0, 80)}...</p>
        </div>
      ` : ''}
      
      <div style="display:flex;justify-content:flex-end;" id="next-btn-area">
        ${quiz.answered ? `
          <button class="btn btn-primary" onclick="nextQuestion()">
            ${quiz.currentIndex + 1 < totalQ ? 'السؤال التالي ←' : '🏆 عرض النتيجة'}
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

function selectAnswer(selectedIndex) {
  const quiz = state.currentQuiz;
  if (quiz.answered) return;
  
  const q = quiz.questions[quiz.currentIndex];
  const isCorrect = selectedIndex === q.correct;
  
  quiz.answered = true;
  quiz.answers.push({
    question: q.question,
    questionAr: q.questionAr,
    selected: selectedIndex,
    correct: q.correct,
    isCorrect: isCorrect,
    options: q.options
  });
  
  if (isCorrect) {
    quiz.score++;
    addCoins(2, 'إجابة صحيحة! ✓');
  }
  
  // Update progress
  state.lectureProgress[quiz.lectureId] = Math.round(((quiz.currentIndex + 1) / quiz.questions.length) * 100);
  saveState();
  
  // Visual feedback
  const selectedBtn = document.getElementById(`opt-${selectedIndex}`);
  if (selectedBtn) {
    selectedBtn.classList.add(isCorrect ? 'correct' : 'wrong');
  }
  
  const correctBtn = document.getElementById(`opt-${q.correct}`);
  if (correctBtn && !isCorrect) {
    correctBtn.classList.add('reveal-correct');
  }
  
  // Disable all options
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
  });
  
  // Show explanation
  const explanationArea = document.getElementById('explanation-area');
  if (explanationArea) {
    explanationArea.innerHTML = `
      <div class="explanation-box" style="border-color:${isCorrect ? 'rgba(76,175,80,0.4)' : 'rgba(244,67,54,0.3)'};background:${isCorrect ? 'rgba(76,175,80,0.08)' : 'rgba(244,67,54,0.05)'};">
        <p><strong>${isCorrect ? '✅ ممتاز!' : '❌ خطأ'}</strong> ${q.explanation}</p>
      </div>
    `;
  }
  
  // Show next button
  const nextArea = document.getElementById('next-btn-area');
  const totalQ = quiz.questions.length;
  if (nextArea) {
    nextArea.innerHTML = `
      <button class="btn btn-primary" onclick="nextQuestion()">
        ${quiz.currentIndex + 1 < totalQ ? 'السؤال التالي ←' : '🏆 عرض النتيجة'}
      </button>
    `;
  }
  
  // Disable lifelines
  ['btn-remove', 'btn-translate', 'btn-hint'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.disabled = true;
  });
}

function nextQuestion() {
  const quiz = state.currentQuiz;
  quiz.currentIndex++;
  quiz.answered = false;
  quiz.removedOptions = [];
  quiz.usedHint = false;
  quiz.usedTranslate = false;
  
  if (quiz.currentIndex >= quiz.questions.length) {
    const sectionId = quiz.lectureId === 'mega' ? 'section-mega-quiz' : 'section-quiz';
    showQuizResults(sectionId);
  } else {
    const context = quiz.lectureId === 'mega' ? 'mega' : null;
    renderQuestion(context);
  }
}

function showQuizResults(sectionId) {
  const quiz = state.currentQuiz;
  const total = quiz.questions.length;
  const score = quiz.score;
  const percentage = Math.round((score / total) * 100);
  
  let grade, emoji, starCount;
  if (percentage >= 90) { grade = 'excellent'; emoji = '🏆'; starCount = 3; }
  else if (percentage >= 70) { grade = 'good'; emoji = '🌟'; starCount = 2; }
  else if (percentage >= 50) { grade = 'good'; emoji = '😊'; starCount = 1; }
  else { grade = 'fail'; emoji = '📚'; starCount = 0; }
  
  const starsHTML = '⭐'.repeat(starCount) + '☆'.repeat(3 - starCount);
  
  // Bonus coins for good performance
  let bonusCoins = 0;
  if (percentage >= 90) bonusCoins = 20;
  else if (percentage >= 70) bonusCoins = 10;
  else if (percentage >= 50) bonusCoins = 5;
  
  if (bonusCoins > 0) {
    setTimeout(() => addCoins(bonusCoins, `مكافأة أداء ${percentage}%! 🎉`), 500);
  }
  
  const answersHTML = quiz.answers.map((ans, i) => {
    const q = quiz.questions[i];
    return `
      <div class="answer-item ${ans.isCorrect ? 'correct-answer' : 'wrong-answer'}">
        <div class="q-text">${i+1}. ${ans.question}</div>
        <div class="a-text">
          ${ans.isCorrect 
            ? `<span class="correct-ans">✅ إجابتك: ${q ? q.options[ans.selected] : ''}</span>` 
            : `<span class="your-ans">❌ إجابتك: ${q ? q.options[ans.selected] : ''}</span> | <span class="correct-ans">✅ الصحيح: ${q ? q.options[ans.correct] : ''}</span>`
          }
        </div>
      </div>
    `;
  }).join('');
  
  const container = document.getElementById(sectionId);
  container.innerHTML = `
    <div class="container" style="max-width:800px;margin:0 auto;padding:32px 16px;">
      <div class="quiz-result-card">
        <div class="result-emoji">${emoji}</div>
        <div class="stars-row">${starsHTML}</div>
        <div class="result-score ${grade}">${percentage}%</div>
        <div style="color:var(--text-secondary);margin-bottom:20px;">${quiz.lectureName}</div>
        
        <div class="result-details">
          <div class="result-stat">
            <span class="stat-value stat-correct">${score}</span>
            <span class="stat-label">إجابة صحيحة</span>
          </div>
          <div class="result-stat">
            <span class="stat-value stat-wrong">${total - score}</span>
            <span class="stat-label">إجابة خاطئة</span>
          </div>
          <div class="result-stat">
            <span class="stat-value" style="color:var(--coin-color);">${state.coins} 🪙</span>
            <span class="stat-label">رصيد الكوين</span>
          </div>
        </div>
        
        ${bonusCoins > 0 ? `<div style="background:rgba(255,215,0,0.1);border:1px solid rgba(255,215,0,0.3);border-radius:50px;padding:10px 20px;display:inline-block;margin-bottom:20px;font-weight:700;color:var(--coin-color);">🎉 مكافأة: +${bonusCoins} كوين</div>` : ''}
        
        <div class="action-buttons">
          ${quiz.lectureId !== 'mega' ? `<button class="btn btn-primary" onclick="showSection('quiz', {lectureId:'${quiz.lectureId}'})">🔄 إعادة الكويز</button>` : ''}
          <button class="btn btn-success" onclick="showSection('main-menu')">🏠 الرئيسية</button>
          ${quiz.lectureId !== 'mega' ? `<button class="btn btn-secondary" onclick="showSection('quiz-select')">📋 كويز آخر</button>` : ''}
        </div>
        
        <div class="answers-review">
          <h4>📋 مراجعة إجاباتك</h4>
          ${answersHTML}
        </div>
      </div>
    </div>
  `;
}

function confirmExitQuiz() {
  if (confirm('هل تريد الخروج من الكويز؟ ستضيع إجاباتك.')) {
    showSection('main-menu');
  }
}

// ===== Lifelines =====
function useRemoveAnswer() {
  const quiz = state.currentQuiz;
  if (quiz.answered || quiz.removedOptions.length >= 2) return;
  
  if (!spendCoins(5, 'حذف إجابة خاطئة')) return;
  
  const q = quiz.questions[quiz.currentIndex];
  const wrongOptions = [0,1,2,3].filter(i => i !== q.correct && !quiz.removedOptions.includes(i));
  
  if (wrongOptions.length > 0) {
    const randomWrong = wrongOptions[Math.floor(Math.random() * wrongOptions.length)];
    quiz.removedOptions.push(randomWrong);
    
    const btn = document.getElementById(`opt-${randomWrong}`);
    if (btn) {
      btn.style.opacity = '0.3';
      btn.disabled = true;
      btn.style.textDecoration = 'line-through';
    }
    
    document.getElementById('quiz-coins').textContent = state.coins;
    
    if (quiz.removedOptions.length >= 2) {
      document.getElementById('btn-remove').disabled = true;
    }
  }
}

function useTranslate() {
  const quiz = state.currentQuiz;
  if (quiz.usedTranslate || quiz.answered) return;
  
  if (!spendCoins(10, 'ترجمة السؤال')) return;
  
  quiz.usedTranslate = true;
  
  const arEl = document.getElementById('q-ar');
  if (arEl) {
    arEl.style.display = 'block';
    arEl.style.animation = 'fadeIn 0.4s ease';
  }
  
  document.getElementById('btn-translate').disabled = true;
  document.getElementById('quiz-coins').textContent = state.coins;
}

function useHint() {
  const quiz = state.currentQuiz;
  if (quiz.usedHint || quiz.answered) return;
  
  if (!spendCoins(5, 'تلميح على الإجابة')) return;
  
  quiz.usedHint = true;
  const q = quiz.questions[quiz.currentIndex];
  
  const questionCard = document.getElementById('question-card');
  if (questionCard) {
    const hintDiv = document.createElement('div');
    hintDiv.className = 'explanation-box';
    hintDiv.style.borderColor = 'rgba(255,152,0,0.4)';
    hintDiv.style.background = 'rgba(255,152,0,0.08)';
    hintDiv.innerHTML = `<p>💡 <strong>تلميح:</strong> ${q.explanation.substring(0, 80)}...</p>`;
    questionCard.appendChild(hintDiv);
  }
  
  document.getElementById('btn-hint').disabled = true;
  document.getElementById('quiz-coins').textContent = state.coins;
}

// ===== Explanations =====
function renderExplanations() {
  const container = document.getElementById('section-explanations');
  
  const groupsHTML = DETAILED_EXPLANATIONS.map(group => {
    const questionsHTML = group.questions.map((q, i) => `
      <div class="detail-card">
        <div class="detail-card-header" onclick="toggleDetailCard(this)">
          <div>
            <div style="font-size:0.75rem;color:var(--accent);margin-bottom:4px;">السؤال ${i+1}</div>
            <h4>${q.question}</h4>
            <div style="font-size:0.8rem;color:var(--text-secondary);font-style:italic;margin-top:2px;">${q.shortQ}</div>
          </div>
          <span class="chevron">▼</span>
        </div>
        <div class="detail-card-body">
          <div class="detail-answer-box">
            <p>✅ الإجابة المختصرة: ${q.answer}</p>
          </div>
          <div class="detail-text">${q.detail}</div>
        </div>
      </div>
    `).join('');
    
    return `
      <div class="lecture-group">
        <div class="lecture-group-header" style="background:rgba(108,99,255,0.1);border:1px solid rgba(108,99,255,0.2);">
          <span style="font-size:1.3rem;">📖</span>
          ${group.lectureName}
        </div>
        ${questionsHTML}
      </div>
    `;
  }).join('');
  
  container.innerHTML = `
    <div class="container" style="max-width:900px;margin:0 auto;padding:32px 16px;">
      <div class="section-header">
        <button class="back-btn" onclick="showSection('main-menu')">→ الرئيسية</button>
        <div>
          <div class="section-title">🔍 شرح أهم الأسئلة</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);">اضغط على أي سؤال لعرض الشرح التفصيلي</div>
        </div>
      </div>
      <div class="explanation-section">${groupsHTML}</div>
    </div>
  `;
}

function toggleDetailCard(header) {
  const body = header.nextElementSibling;
  const chevron = header.querySelector('.chevron');
  
  body.classList.toggle('open');
  chevron.classList.toggle('open');
}

// ===== Similar Questions =====
function renderSimilar() {
  const container = document.getElementById('section-similar');
  
  const groupsHTML = SIMILAR_QUESTIONS.map((group, gi) => {
    const itemsHTML = group.items.map(item => `
      <div class="similar-item">
        <div class="item-term">${item.term}</div>
        <div class="item-detail">${item.detail}</div>
        <div class="item-tip">💡 ${item.tip}</div>
      </div>
    `).join('');
    
    return `
      <div class="similar-group" style="border-color:rgba(${hexToRgb(group.color)},0.2);">
        <div class="similar-group-header">
          <h3 style="color:${group.color};">
            <span>${group.icon}</span>
            ${group.group}
          </h3>
          <p>${group.description}</p>
        </div>
        <div class="similar-items">${itemsHTML}</div>
      </div>
    `;
  }).join('');
  
  container.innerHTML = `
    <div class="container" style="max-width:950px;margin:0 auto;padding:32px 16px;">
      <div class="section-header">
        <button class="back-btn" onclick="showSection('main-menu')">→ الرئيسية</button>
        <div>
          <div class="section-title">🔄 الأسئلة المتشابهة - ركز!</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);">مقارنات مهمة لتجنب الخلط في الامتحان</div>
        </div>
      </div>
      <div class="similar-section">${groupsHTML}</div>
    </div>
  `;
}

// ===== Essays =====
function renderEssays() {
  const container = document.getElementById('section-essays');
  
  const essaysHTML = ESSAY_QUESTIONS.map((essay, i) => `
    <div class="essay-card">
      <div class="essay-card-header" onclick="toggleEssayCard(this)">
        <div style="flex:1;">
          <div class="essay-category">${essay.category}</div>
          <h4>Q${i+1}: ${essay.question}</h4>
          <div class="q-ar">${essay.questionAr}</div>
        </div>
        <span class="chevron">▼</span>
      </div>
      <div class="essay-card-body">
        <div class="essay-answer">
          <h5>📝 الإجابة النموذجية:</h5>
          <div class="essay-answer-text">${essay.answer}</div>
          <div class="keywords-row">
            ${essay.keywords.map(kw => `<span class="keyword-tag">${kw}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = `
    <div class="container" style="max-width:900px;margin:0 auto;padding:32px 16px;">
      <div class="section-header">
        <button class="back-btn" onclick="showSection('main-menu')">→ الرئيسية</button>
        <div>
          <div class="section-title">✍️ الأسئلة المقالية المتوقعة</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);">اضغط لعرض الإجابة النموذجية</div>
        </div>
      </div>
      <div class="essay-section">${essaysHTML}</div>
    </div>
  `;
}

function toggleEssayCard(header) {
  const body = header.nextElementSibling;
  const chevron = header.querySelector('.chevron');
  body.classList.toggle('open');
  chevron.classList.toggle('open');
}

// ===== Glossary =====
function renderGlossary() {
  const container = document.getElementById('section-glossary');
  
  // Collect all terms from all lectures
  const allTerms = {};
  Object.values(LECTURES_DATA).forEach(lecture => {
    lecture.keyTerms.forEach(term => {
      allTerms[term.term] = { term: term.term, meaning: term.meaning, lecture: lecture.title, color: lecture.color };
    });
  });
  
  const termsHTML = Object.values(allTerms).map(item => `
    <div class="term-card" onclick="speakTerm('${item.term}')" style="cursor:pointer;">
      <div class="term-name" style="color:${item.color}">
        <span class="speak-icon" id="speak-${item.term.replace(/[^a-zA-Z]/g, '')}">🔊</span>
        ${item.term}
      </div>
      <div class="term-meaning">${item.meaning}</div>
      <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:4px;opacity:0.7;">${item.lecture}</div>
    </div>
  `).join('');
  
  const audioTermsHTML = MEDICAL_TERMS_AUDIO.map(term => `
    <div class="term-card" onclick="speakTerm('${term}')" style="cursor:pointer;padding:10px 14px;">
      <div class="term-name" style="font-size:0.85rem;">
        🔊 ${term}
      </div>
    </div>
  `).join('');
  
  container.innerHTML = `
    <div class="container" style="max-width:1000px;margin:0 auto;padding:32px 16px;">
      <div class="section-header">
        <button class="back-btn" onclick="showSection('main-menu')">→ الرئيسية</button>
        <div>
          <div class="section-title">🔊 قاموس المصطلحات الطبية</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);">اضغط على أي مصطلح للاستماع لنطقه</div>
        </div>
      </div>
      
      <div style="background:rgba(78,205,196,0.1);border:1px solid rgba(78,205,196,0.3);border-radius:var(--radius);padding:16px 20px;margin-bottom:28px;font-size:0.9rem;line-height:1.7;">
        💡 <strong>كيف يعمل؟</strong> اضغط على أي مصطلح وسيقوم المتصفح بنطقه باللغة الإنجليزية تلقائياً. هذا يساعدك على معرفة النطق الصحيح للمصطلحات الطبية.
      </div>
      
      <h3 style="font-size:1rem;font-weight:800;margin-bottom:16px;">المصطلحات الرئيسية</h3>
      <div class="terms-grid" style="margin-bottom:40px;">${termsHTML}</div>
      
      <h3 style="font-size:1rem;font-weight:800;margin-bottom:16px;">جميع المصطلحات الطبية</h3>
      <div class="terms-grid">${audioTermsHTML}</div>
    </div>
  `;
}

// ===== Text to Speech =====
function speakTerm(text) {
  if (!window.speechSynthesis) {
    alert('متصفحك لا يدعم ميزة النطق. جرب Chrome أو Edge.');
    return;
  }
  
  // Cancel any ongoing speech
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.85;
  utterance.pitch = 1;
  
  utterance.onstart = () => {
    state.isSpeaking = true;
  };
  
  utterance.onend = () => {
    state.isSpeaking = false;
  };
  
  window.speechSynthesis.speak(utterance);
}

// ===== Helper: Hex to RGB =====
function hexToRgb(hex) {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c+c).join('');
  const r = parseInt(hex.substring(0,2), 16);
  const g = parseInt(hex.substring(2,4), 16);
  const b = parseInt(hex.substring(4,6), 16);
  return `${r},${g},${b}`;
}

// ===== Init =====
function init() {
  updateCoinsDisplay();
  
  // Check if coming back to app
  const savedSection = localStorage.getItem('ma_last_section');
  if (savedSection && savedSection !== 'landing') {
    // Show landing first
  }
  
  showSection('landing');
}

// Start
document.addEventListener('DOMContentLoaded', init);
