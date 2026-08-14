// ===== QUIZ DATA =====
const quizData = [
  // ---- TRUE/FALSE QUESTIONS (1-10) ----
  {
    type: 'tf',
    question: '1. Me considero una persona tímida que no le gusta que le den sus galletas en el sexo.',
    answer: 'F',
  },
  {
    type: 'tf',
    question: '2. Prefiero conocer a la persona a profundidad antes de entregarle mi cuerpo.',
    answer: 'F',
  },
  {
    type: 'tf',
    question: '3. He tenido una atracción por alguien del sexo opuesto.',
    answer: 'V',
  },
  {
    type: 'tf',
    question: '4. Me fijo más en los sentimientos de la persona que en los centímetros.',
    answer: 'F',
  },
  {
    type: 'tf',
    question: '5. Me gusta más el sexo con pasión y sin dolor que de manera brutal.',
    answer: 'F',
  },
  {
    type: 'tf',
    question: '6. Prefiero besar que mamar guevo.',
    answer: 'F',
  },
  {
    type: 'tf',
    question: '7. Llevo al límite a los "heteros" hasta sacarle fotos.',
    answer: 'V',
  },
  {
    type: 'tf',
    question: '8. Hay una persona con la que, si se diera la oportunidad, probablemente no diría que sí.',
    answer: 'V',
  },
  {
    type: 'tf',
    question: '9. He estado con más de 2 personas en un día.',
    answer: 'V',
  },
  {
    type: 'tf',
    question: '10. He tenido un encuentro sexual y romántico en lugares públicos.',
    answer: 'V',
  },

  // ---- MULTIPLE CHOICE QUESTIONS (11-20) ----
  {
    type: 'mc',
    question: '¿Qué tipo de mensaje podría hacerme sonreír inmediatamente?',
    options: [
      '"Te extraño"',
      '"Quiero verte"',
      '"Tengo algo que decirte…"',
      '"¿Estás solo?"',
    ],
    answer: 3, // D - index 3
  },
  {
    type: 'mc',
    question: '¿De qué color soy?',
    options: ['Negro', 'Prieto', 'Canela', 'Blanco'],
    answer: 1, // B
  },
  {
    type: 'mc',
    question: '¿Con cuántos hombres he estado?',
    options: ['4', '15', '25', '+30'],
    answer: 0, // A
  },
  {
    type: 'mc',
    question: '¿Qué soy?',
    options: [
      'Una pelllsonaaa',
      'Gay',
      'Precioso',
      'Todas las anteriores',
    ],
    answer: 3, // D
  },
  {
    type: 'mc',
    question: '¿Mis primeras veces fueron con…?',
    options: ['Un amiguito', 'Un primo', 'Un novio', 'Con un aguacate'],
    answer: 1, // B
  },
  {
    type: 'mc',
    question: '¿A uno de estos les diría que sí a todo…?',
    options: ['El zancudo', 'Pedrito', 'Laiter', 'Falta gente…'],
    answer: 3, // D
  },
  {
    type: 'mc',
    question: '¿El orden correcto para Bury es…?',
    options: [
      'Conocer, salir, ser novios, coger',
      'Coger, salir, conocer, ser novios',
      'Salir, conocer, coger, ser novios',
      'Conocer, coger, salir, ser novios',
    ],
    answer: 0, // A
  },
  {
    type: 'mc',
    question: 'Si alguien me acusa de algo que claramente hice, ¿qué hago?',
    options: [
      'Lo niego',
      'Me río y lo acepto',
      'Cambio de tema',
      'Le respondo y refuto hasta que cambie de opinión',
    ],
    answer: 3, // D
  },
  {
    type: 'mc',
    question: '¿Mi comida favorita es…?',
    options: [
      'Hombres ajenos',
      'Moro de granos',
      'Habichuelas con dulce y pan',
      'Pica pollo',
    ],
    answer: 3, // D
  },
  {
    type: 'mc',
    question: '¿Actualmente vivo con…?',
    options: [
      'Mi esposo',
      'Un muchacho ahí',
      'Con mi roomie',
      'Con mi novio',
    ],
    answer: 2, // C
  },
];

// ===== STATE =====
let currentQuestion = 0;
let userAnswers = new Array(quizData.length).fill(null);

// ===== DOM ELEMENTS =====
const welcomeScreen = document.getElementById('welcomeScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const questionCard = document.getElementById('questionCard');
const questionBadge = document.getElementById('questionBadge');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const questionCounter = document.getElementById('questionCounter');
const progressPercent = document.getElementById('progressPercent');
const progressFill = document.getElementById('progressFill');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const btnSubmit = document.getElementById('btnSubmit');

// ===== SCREEN MANAGEMENT =====
function showScreen(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== START QUIZ =====
function startQuiz() {
  currentQuestion = 0;
  userAnswers = new Array(quizData.length).fill(null);
  showScreen(quizScreen);
  renderQuestion();
}

// ===== RENDER QUESTION =====
function renderQuestion() {
  const q = quizData[currentQuestion];
  const total = quizData.length;

  // Update progress
  questionCounter.textContent = `Pregunta ${currentQuestion + 1} de ${total}`;
  const percent = Math.round(((currentQuestion) / total) * 100);
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;

  // Badge
  questionBadge.textContent = q.type === 'tf' ? '✅ Verdadero o Falso' : '🔠 Selección Múltiple';

  // Question text
  questionText.textContent = q.question;

  // Options
  optionsContainer.innerHTML = '';

  if (q.type === 'tf') {
    optionsContainer.className = 'options-container tf-options';
    const labels = ['Verdadero', 'Falso'];
    const values = ['V', 'F'];
    const emojis = ['✅', '❌'];

    labels.forEach((label, i) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      if (userAnswers[currentQuestion] === values[i]) {
        btn.classList.add('selected');
      }
      btn.innerHTML = `
        <span class="option-letter">${emojis[i]}</span>
        <span class="option-text">${label}</span>
      `;
      btn.addEventListener('click', () => selectAnswer(values[i]));
      optionsContainer.appendChild(btn);
    });
  } else {
    optionsContainer.className = 'options-container';
    const letters = ['A', 'B', 'C', 'D'];

    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      if (userAnswers[currentQuestion] === i) {
        btn.classList.add('selected');
      }
      btn.innerHTML = `
        <span class="option-letter">${letters[i]}</span>
        <span class="option-text">${opt}</span>
      `;
      btn.addEventListener('click', () => selectAnswer(i));
      optionsContainer.appendChild(btn);
    });
  }

  // Navigation buttons
  btnPrev.disabled = currentQuestion === 0;

  if (currentQuestion === total - 1) {
    btnNext.style.display = 'none';
    btnSubmit.style.display = 'inline-flex';
  } else {
    btnNext.style.display = 'inline-flex';
    btnSubmit.style.display = 'none';
  }

  // Animate card entrance
  questionCard.style.animation = 'none';
  questionCard.offsetHeight; // trigger reflow
  questionCard.style.animation = 'fadeIn 0.4s ease-out';
}

// ===== SELECT ANSWER =====
function selectAnswer(value) {
  userAnswers[currentQuestion] = value;

  // Update button states
  const buttons = optionsContainer.querySelectorAll('.option-btn');
  buttons.forEach((btn, i) => {
    btn.classList.remove('selected');
    const q = quizData[currentQuestion];
    if (q.type === 'tf') {
      const values = ['V', 'F'];
      if (values[i] === value) btn.classList.add('selected');
    } else {
      if (i === value) btn.classList.add('selected');
    }
  });
}

// ===== NAVIGATION =====
function nextQuestion() {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    renderQuestion();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

// ===== SUBMIT QUIZ =====
function submitQuiz() {
  let correct = 0;
  const total = quizData.length;

  quizData.forEach((q, i) => {
    if (q.type === 'tf') {
      if (userAnswers[i] === q.answer) correct++;
    } else {
      if (userAnswers[i] === q.answer) correct++;
    }
  });

  const percentage = Math.round((correct / total) * 100);

  showScreen(resultsScreen);
  renderResults(correct, total, percentage);

  // Trigger confetti for good scores
  if (percentage >= 50) {
    launchConfetti();
  }
}

// ===== RENDER RESULTS =====
function renderResults(correct, total, percentage) {
  const resultsEmoji = document.getElementById('resultsEmoji');
  const resultsTitle = document.getElementById('resultsTitle');
  const resultsSubtitle = document.getElementById('resultsSubtitle');
  const scoreNumber = document.getElementById('scoreNumber');
  const scoreDetail = document.getElementById('scoreDetail');
  const scoreFill = document.getElementById('scoreFill');
  const reviewList = document.getElementById('reviewList');

  // Determine tier
  let emoji, title, subtitle;
  if (percentage === 100) {
    emoji = '👑';
    title = '¡Eres el/la BFF de Yonardis!';
    subtitle = 'Lo sabes TODO. Yonardis no tiene secretos contigo. 💅✨';
  } else if (percentage >= 80) {
    emoji = '🔥';
    title = '¡Casi perfecto!';
    subtitle = 'Conoces a Yonardis bastante bien. Nivel: círculo íntimo. 💜';
  } else if (percentage >= 60) {
    emoji = '😏';
    title = '¡Nada mal!';
    subtitle = 'Sabes lo suficiente pero te faltan algunos detalles picantes... 👀';
  } else if (percentage >= 40) {
    emoji = '🤔';
    title = 'Regular…';
    subtitle = 'Necesitas pasar más tiempo con Yonardis para conocerlo mejor. 📱';
  } else if (percentage >= 20) {
    emoji = '😬';
    title = '¿De verdad lo conoces?';
    subtitle = 'Yonardis es un misterio para ti todavía… 🫣';
  } else {
    emoji = '💀';
    title = '¿Quién eres tú?';
    subtitle = 'Yonardis ni te conoce y tú tampoco a él. ¡Empieza de cero! 😭';
  }

  resultsEmoji.textContent = emoji;
  resultsTitle.textContent = title;
  resultsSubtitle.textContent = subtitle;
  scoreDetail.textContent = `Acertaste ${correct} de ${total} preguntas`;

  // Animate score number
  animateNumber(scoreNumber, 0, percentage, 2000);

  // Animate score circle (needs SVG gradient)
  addScoreGradient();
  setTimeout(() => {
    const circumference = 2 * Math.PI * 85; // ~534
    const offset = circumference - (circumference * percentage) / 100;
    scoreFill.style.strokeDashoffset = offset;
  }, 100);

  // Review list
  reviewList.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  quizData.forEach((q, i) => {
    const isCorrect =
      q.type === 'tf'
        ? userAnswers[i] === q.answer
        : userAnswers[i] === q.answer;

    const userAns =
      userAnswers[i] === null
        ? 'Sin responder'
        : q.type === 'tf'
          ? userAnswers[i] === 'V'
            ? 'Verdadero'
            : 'Falso'
          : `${letters[userAnswers[i]]}. ${q.options[userAnswers[i]]}`;

    const correctAns =
      q.type === 'tf'
        ? q.answer === 'V'
          ? 'Verdadero'
          : 'Falso'
        : `${letters[q.answer]}. ${q.options[q.answer]}`;

    const item = document.createElement('div');
    item.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;
    item.innerHTML = `
      <div class="review-question">${isCorrect ? '✅' : '❌'} ${q.question}</div>
      <div class="review-answer">
        Tu respuesta: <span class="your-answer">${userAns}</span>
        ${!isCorrect ? `<br>Correcta: <span class="correct-answer">${correctAns}</span>` : ''}
      </div>
    `;
    reviewList.appendChild(item);
  });
}

// ===== HELPERS =====
function animateNumber(el, from, to, duration) {
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(from + (to - from) * eased);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function addScoreGradient() {
  const svg = document.querySelector('.score-circle');
  if (!svg) return;

  // Remove existing gradient
  const existing = svg.querySelector('#scoreGradient');
  if (existing) existing.remove();

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  gradient.setAttribute('id', 'scoreGradient');
  gradient.setAttribute('x1', '0%');
  gradient.setAttribute('y1', '0%');
  gradient.setAttribute('x2', '100%');
  gradient.setAttribute('y2', '100%');

  const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop1.setAttribute('offset', '0%');
  stop1.setAttribute('stop-color', '#a855f7');

  const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop2.setAttribute('offset', '50%');
  stop2.setAttribute('stop-color', '#ec4899');

  const stop3 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop3.setAttribute('offset', '100%');
  stop3.setAttribute('stop-color', '#f59e0b');

  gradient.append(stop1, stop2, stop3);
  defs.appendChild(gradient);
  svg.insertBefore(defs, svg.firstChild);
}

// ===== RETRY =====
function retryQuiz() {
  currentQuestion = 0;
  userAnswers = new Array(quizData.length).fill(null);
  showScreen(welcomeScreen);
}

// ===== SHARE =====
function shareResult() {
  let correct = 0;
  quizData.forEach((q, i) => {
    if (q.type === 'tf') {
      if (userAnswers[i] === q.answer) correct++;
    } else {
      if (userAnswers[i] === q.answer) correct++;
    }
  });
  const percentage = Math.round((correct / quizData.length) * 100);

  const text = `🎂 Obtuve ${percentage}% en el Quiz "Cosas de Yonardis" 🎉\n¡${correct} de ${quizData.length} preguntas correctas!\n¿Cuánto lo conoces tú? 👀`;

  if (navigator.share) {
    navigator.share({
      title: 'Cosas de Yonardis - Quiz de Cumpleaños',
      text: text,
      url: window.location.href,
    }).catch(() => {
      copyToClipboard(text);
    });
  } else {
    copyToClipboard(text);
  }
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text + '\n' + window.location.href).then(() => {
    showToast('¡Resultado copiado! 📋');
  }).catch(() => {
    showToast('No se pudo copiar 😢');
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
  if (!quizScreen.classList.contains('active')) return;

  const q = quizData[currentQuestion];

  if (e.key === 'ArrowRight' || e.key === 'Enter') {
    if (currentQuestion < quizData.length - 1) nextQuestion();
    else submitQuiz();
  } else if (e.key === 'ArrowLeft') {
    prevQuestion();
  } else if (q.type === 'tf') {
    if (e.key === 'v' || e.key === 'V' || e.key === '1') selectAnswer('V');
    if (e.key === 'f' || e.key === 'F' || e.key === '2') selectAnswer('F');
  } else {
    if (e.key === '1' || e.key === 'a' || e.key === 'A') selectAnswer(0);
    if (e.key === '2' || e.key === 'b' || e.key === 'B') selectAnswer(1);
    if (e.key === '3' || e.key === 'c' || e.key === 'C') selectAnswer(2);
    if (e.key === '4' || e.key === 'd' || e.key === 'D') selectAnswer(3);
  }
});
