const makeQuestion = (number, variant, text, options, correct, media = null, note = '') => ({
  number, variant, text, options: options.map(label => ({ label })), correct, media, note
});
const missingQuestion = variant => ({
  number: 1, variant, unavailable: true,
  text: 'Вопрос № 1 отсутствует в загруженных материалах.',
  options: [], correct: null,
  note: 'В архиве нет фотографии этого вопроса. Текст и ответы не добавлены, чтобы не придумывать содержание.'
});

const v1 = [
  makeQuestion(2, 1, 'Как называется трёхслойный зародыш?', ['бластула', 'гаструла', 'эмбрион', 'плод', 'морула'], 1),
  makeQuestion(3, 1, 'Укажите тип яйцеклетки под № 1, если точками обозначен желток.', ['резко телолецитальная', 'центролецитальная', 'мезолецитальная', 'изолецитальная', 'алецитальная'], 1, 'q3-egg-diagrams.jpg', 'На рисунке показаны яйцеклетки № 1–3; точки обозначают желток.'),
  makeQuestion(4, 1, 'Укажите механизм ложного роста.', ['процессы анаболизма в организме', 'отложение жира', 'пролиферация клеток', 'биосинтез белка', 'рост клеток'], 1),
  makeQuestion(5, 1, 'Назовите способ регенерации, при котором утраченный орган восстанавливает и размер, и форму.', ['эндоморфоз', 'морфолаксис', 'эпиморфоз', 'компенсаторная гипертрофия', 'метаморфоз'], 2),
  makeQuestion(6, 1, 'Какой буквой обозначена анафаза митоза?', ['a', 'b', 'c', 'd', 'e'], 1, 'q6-cell-stages.jpg', 'На схеме клеточные стадии обозначены буквами a–e.'),
  makeQuestion(7, 1, 'Какой вид роста характерен для человека?', ['изометрический', 'мезометрический', 'аллометрический', 'неопределённый', 'неограниченный'], 2),
  makeQuestion(8, 1, 'Назовите стадию конденсации хроматина.', ['нуклеотид', 'нуклеосома', 'нуклеосомная нить', 'хроматиновая фибрилла', 'элонгация'], 3),
  makeQuestion(9, 1, 'Какие химические связи принимают участие в стабилизации первичной структуры ДНК?', ['ионные', 'водородные', 'пептидные', 'фосфорно-диэфирные', 'сульфидные'], 3),
  makeQuestion(10, 1, 'Какие белки выполняют транспортную функцию?', ['примембранные', 'полупериферальные', 'наружные', 'интегральные', 'поверхностные'], 3),
  makeQuestion(11, 1, 'Как называется взаимодействие неаллельных доминантных генов, приводящее к развитию нового признака?', ['множественный аллелизм', 'эпистаз', 'комплементарность', 'кодоминирование', 'полное доминирование'], 2),
  makeQuestion(12, 1, 'Укажите расщепление по фенотипу для неполного доминирования.', ['3:1', '9:3:3:1', '9:3:4', '2:1', '1:2:1'], 4),
  makeQuestion(13, 1, 'Укажите расщепление по фенотипу для доминантного эпистаза.', ['3:1', '9:3:3:1', '9:3:4', '12:3:1', '1:2:1'], 3),
  makeQuestion(14, 1, 'Приведите пример полигенного наследования признака человека.', ['фенилкетонурия', 'дальтонизм', 'пигментация кожи', 'резус-фактор', 'группа крови'], 2),
  makeQuestion(15, 1, 'Какой закон Г. Менделя показывает независимость наследования признаков?', ['такого закона нет', 'первый', 'второй', 'третий', 'четвёртый'], 3),
  makeQuestion(16, 1, 'Каковы изменения хромосом при синдроме Шерешевского — Тернера?', ['присутствует только Y-хромосома', 'присутствует лишь одна X-хромосома', 'отсутствуют обе X-хромосомы', 'присутствуют две X- и одна Y-хромосомы', 'отсутствуют обе гетеросомы'], 1),
  makeQuestion(17, 1, 'Анализ показал, что кариотип плода 47, XY, 18+. Ваше заключение?', ['синдром Патау', 'синдром «кошачьего крика»', 'синдром Дауна', 'хромосомная аберрация', 'синдром Эдвардса'], 4),
  makeQuestion(18, 1, 'Чем характеризуется голандрический тип наследования?', ['передаётся от матери к дочерям', 'встречается у всех членов родословной', 'передаётся от отца к сыну', 'проявляется преимущественно у лиц женского пола'], 2),
  makeQuestion(19, 1, 'Анализ показал, что кариотип плода 46, XY, t(13+15). Ваше заключение?', ['синдром Патау', 'синдром «кошачьего крика»', 'синдром Дауна', 'хромосомная аберрация', 'синдром Эдвардса'], 0),
  makeQuestion(20, 1, 'Укажите кариотип, соответствующий простому (трисомному) варианту болезни Дауна.', ['46, XX, 21+', '47, XX, 13+', '47, XX, 21+', '46, XX / 47, XX, 21+', '46, XY, t(21+15)'], 2)
];

const v2 = [
  makeQuestion(2, 2, 'Как называется однослойный зародыш?', ['бластула', 'гаструла', 'эмбрион', 'плод', 'морула'], 0),
  makeQuestion(3, 2, 'Укажите тип яйцеклетки под № 2, если точками обозначен желток.', ['резко телолецитальная', 'центролецитальная', 'мезолецитальная', 'изолецитальная', 'алецитальная'], 0, 'q3-egg-diagrams.jpg', 'На рисунке показаны яйцеклетки № 1–3; точки обозначают желток.'),
  makeQuestion(4, 2, 'Укажите способ регенерации, характерный для человека.', ['эндоморфоз', 'морфолаксис', 'эпиморфоз', 'компенсаторная гипертрофия', 'метаморфоз'], 0),
  makeQuestion(5, 2, 'Назовите способ регенерации, при котором утраченный орган восстанавливает только форму.', ['эндоморфоз', 'морфолаксис', 'эпиморфоз', 'компенсаторная гипертрофия', 'метаморфоз'], 1),
  makeQuestion(6, 2, 'Какой буквой обозначена метафаза митоза?', ['a', 'b', 'c', 'd', 'e'], 0, 'q6-cell-stages.jpg', 'На схеме клеточные стадии обозначены буквами a–e.'),
  makeQuestion(7, 2, 'Чему равен хромосомно-хроматидный набор ооцита II порядка?', ['2n2c', 'n2c', '2nc', '2n4c', 'nc'], 1),
  makeQuestion(8, 2, 'Какую функцию выполняет праймаза в ходе репликации ДНК?', ['синтез фрагментов Оказаки', 'сшивание фрагментов Оказаки', 'синтез РНК-затравки', 'расщепление цепи ДНК', 'устранение суперспирализации молекул ДНК'], 2),
  makeQuestion(9, 2, 'Какой фермент осуществляет образование ковалентных химических связей между двумя аминокислотами?', ['лигаза', 'аминоацил-трансфераза', 'пептидил-трансфераза', 'праймаза', 'ДНК-синтетаза'], 2),
  makeQuestion(10, 2, 'Какая структура клетки содержит ДНК, рибосомы и две мембраны, причём внутренняя имеет выросты?', ['ядро', 'пластический комплекс Гольджи', 'цитоплазма', 'хроматин', 'митохондрии'], 4),
  makeQuestion(11, 2, 'Как называется признак, который проявляется в фенотипе как гомозиготных, так и гетерозиготных организмов?', ['сцепленный с полом', 'сцепленный', 'доминантный', 'рецессивный', 'голандрический'], 2),
  makeQuestion(12, 2, 'Укажите расщепление по фенотипу при летальном взаимодействии генов.', ['3:1', '9:3:3:1', '9:3:4', '2:1', '1:2:1'], 3),
  makeQuestion(13, 2, 'Укажите расщепление по фенотипу при комплементарности.', ['9:6:1', '9:3:1', '9:3:4', '12:3:1', '1:2:1'], 0),
  makeQuestion(14, 2, 'Как называются гены, локализованные в одной хромосоме?', ['сцепленные', 'аллельные', 'комплементарные', 'гомологичные', 'рецессивные'], 0),
  makeQuestion(15, 2, 'Какая из предложенных схем будет соответствовать анализирующему скрещиванию?', ['Aa × AA', 'Aa × aa', 'AaBb × AaBb', 'Aa × Aa', 'AA × Aa'], 1),
  makeQuestion(16, 2, 'Укажите кариотип больного при синдроме «кошачьего крика».', ['46, XX, 5p+', '46, XX, 5p−', '47, XY, 5p−', '46, XX', '46, XY, 5p'], 1),
  makeQuestion(17, 2, 'По какому типу наследуется дальтонизм?', ['X-доминантный', 'X-рецессивный', 'Y-сцепленный', 'аутосомно-доминантный', 'аутосомно-рецессивный'], 1),
  makeQuestion(18, 2, 'У больных мужчин все сыновья здоровы, а дочери больны. Определите тип наследования признака.', ['X-доминантный', 'X-рецессивный', 'Y-сцепленный', 'аутосомно-доминантный', 'аутосомно-рецессивный'], 0),
  makeQuestion(19, 2, 'Укажите верный кариотип больного при синдроме Клайнфельтера.', ['47, XXXY', '47, XX', '46, XXY', '45, XO', '47, XXY'], 4),
  makeQuestion(20, 2, 'Анализ показал, что кариотип плода 46, XY, t(21+15). Ваше заключение?', ['синдром Патау', 'синдром «кошачьего крика»', 'синдром Дауна', 'хромосомная аберрация', 'синдром Эдвардса'], 2)
];

const v3 = [
  makeQuestion(2, 3, 'В ходе гаструляции происходит обращение бластодермы. Укажите тип гаструляции.', ['инволюция', 'эпиболия', 'инвагинация', 'деляминация', 'иммиграция'], 1),
  makeQuestion(3, 3, 'Укажите тип яйцеклетки под № 3, если точками обозначен желток.', ['резко телолецитальная', 'центролецитальная', 'мезолецитальная', 'изолецитальная', 'алецитальная'], 2, 'q3-egg-diagrams.jpg', 'На рисунке показаны яйцеклетки № 1–3; точки обозначают желток.'),
  makeQuestion(4, 3, 'Какой вид роста характерен для человека?', ['изометрический', 'мезометрический', 'аллометрический', 'неопределённый', 'неограниченный'], 2),
  makeQuestion(5, 3, 'Назовите способ регенерации, при котором утраченный орган восстанавливает только размер.', ['эндоморфоз', 'морфолаксис', 'эпиморфоз', 'компенсаторная гипертрофия', 'метаморфоз'], 0),
  makeQuestion(6, 3, 'Какой буквой обозначена интерфаза?', ['a', 'b', 'c', 'd', 'e'], 2, 'q6-cell-stages.jpg', 'На схеме клеточные стадии обозначены буквами a–e.'),
  makeQuestion(7, 3, 'Какая стадия мейоза является самой продолжительной?', ['анафаза I', 'профаза I', 'метафаза I', 'метафаза II', 'телофаза II'], 1),
  makeQuestion(8, 3, 'Какую функцию выполняет лигаза в ходе репликации ДНК?', ['синтез фрагментов Оказаки', 'сшивание фрагментов Оказаки', 'синтез РНК-затравки', 'расщепление цепи ДНК', 'устранение суперспирализации молекул ДНК'], 1),
  makeQuestion(9, 3, 'Какие химические связи принимают участие в стабилизации вторичной структуры ДНК?', ['ионные', 'водородные', 'пептидные', 'фосфорно-диэфирные', 'сульфидные'], 1),
  makeQuestion(10, 3, 'Какая структура клетки состоит из двух субъединиц?', ['ядро', 'пластический комплекс Гольджи', 'рибосома', 'хроматин', 'митохондрии'], 2),
  makeQuestion(11, 3, 'Как называется взаимодействие аллельных доминантных генов, приводящее к развитию нового признака?', ['множественный аллелизм', 'эпистаз', 'комплементарность', 'кодоминирование', 'полное доминирование'], 3),
  makeQuestion(12, 3, 'Укажите расщепление по фенотипу при полном доминировании для дигетерозигот.', ['3:1', '9:3:3:1', '9:3:4', '2:1', '1:2:1'], 1),
  makeQuestion(13, 3, 'Укажите расщепление по фенотипу при полимерии.', ['15:1', '9:3:3:1', '9:3:4', '12:3:1', '1:2:1'], 0),
  makeQuestion(14, 3, 'В чём измеряется расстояние между генами при сцепленном наследовании?', ['в сантиметрах', 'в нанометрах', 'в морганидах', 'в метрах', 'в ньютонах'], 2),
  makeQuestion(15, 3, 'Какой закон Г. Менделя называется законом расщепления?', ['такого закона нет', 'первый', 'второй', 'третий', 'четвёртый'], 2),
  makeQuestion(16, 3, 'Каковы изменения хромосом при синдроме Трипло-X?', ['присутствует только Y-хромосома', 'присутствует лишь одна X-хромосома', 'отсутствуют обе X-хромосомы', 'присутствуют обе X-хромосомы и одна дополнительная X-хромосома', 'отсутствуют обе гетеросомы'], 3),
  makeQuestion(17, 3, 'По какому типу наследуется фенилкетонурия?', ['X-доминантный', 'X-рецессивный', 'Y-сцепленный', 'аутосомно-доминантный', 'аутосомно-рецессивный'], 4),
  makeQuestion(18, 3, 'У здоровой женщины сын и отец больны, а дочери здоровы. Определите тип наследования признака.', ['X-доминантный', 'X-рецессивный', 'Y-сцепленный', 'аутосомно-доминантный', 'аутосомно-рецессивный'], 1),
  makeQuestion(19, 3, 'Анализ показал, что кариотип плода 47, XY, 18+. Ваше заключение?', ['синдром Патау', 'синдром «кошачьего крика»', 'синдром Дауна', 'хромосомная аберрация', 'синдром Эдвардса'], 4),
  makeQuestion(20, 3, 'Укажите верный кариотип больного при синдроме Шерешевского — Тернера.', ['46, X0', '47, XXX', '46, XX', '45, X0', '45, XX'], 3)
];

const variants = { '1': v1, '2': v2, '3': v3 };
const allQuestions = ['1', '2', '3'].flatMap(v => [missingQuestion(Number(v)), ...variants[v]]);

const state = {
  mode: 'training',
  variant: '1',
  questions: [],
  answers: {},
  current: 0,
  submitted: false
};

const $ = selector => document.querySelector(selector);
const landing = $('#landing');
const quizView = $('#quizView');
const resultView = $('#resultView');
const modeRadios = [...document.querySelectorAll('input[name="mode"]')];
const variantSelect = $('#variantSelect');
const startButton = $('#startButton');
const backButton = $('#backButton');
const prevButton = $('#prevButton');
const nextButton = $('#nextButton');
const finishButton = $('#finishButton');
const restartButton = $('#restartButton');
const homeButton = $('#homeButton');
const reviewList = $('#reviewList');

const modeName = mode => mode === 'training' ? 'Тренировка' : 'Экзамен';
const variantName = v => v === 'all' ? 'Все варианты' : `Вариант ${v}`;

function getQuizQuestions() {
  if (state.variant === 'all') return allQuestions;
  const v = Number(state.variant);
  return [missingQuestion(v), ...variants[state.variant]];
}

function startQuiz() {
  state.mode = modeRadios.find(r => r.checked)?.value || 'training';
  state.variant = variantSelect.value;
  state.questions = getQuizQuestions();
  state.answers = {};
  state.current = 0;
  state.submitted = false;
  landing.hidden = true;
  resultView.hidden = true;
  quizView.hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderQuestion() {
  const q = state.questions[state.current];
  const total = state.questions.length;
  const answer = state.answers[state.current];
  const actualCount = state.questions.filter(item => !item.unavailable).length;
  $('#modePill').textContent = modeName(state.mode);
  $('#variantPill').textContent = variantName(state.variant);
  $('#questionCounter').textContent = `Позиция ${state.current + 1} из ${total}`;
  $('#questionMeta').textContent = q.unavailable ? `Вариант ${q.variant} · вопрос 1 · нет в архиве` : `Вариант ${q.variant} · вопрос ${q.number}`;
  $('#progressBar').style.width = `${((state.current + 1) / total) * 100}%`;
  $('#progressText').textContent = `${state.current + 1} / ${total} позиций · ${actualCount} доступных вопросов`;
  $('#questionText').textContent = q.text;
  const media = $('#questionMedia');
  if (q.media) {
    media.hidden = false;
    media.innerHTML = `<img src="assets/${q.media}" alt="Иллюстрация к вопросу ${q.number}">`;
    if (q.note) media.insertAdjacentHTML('beforeend', `<p>${escapeHtml(q.note)}</p>`);
  } else {
    media.hidden = true;
    media.innerHTML = '';
  }
  const optionsArea = $('#optionsArea');
  const feedback = $('#feedback');
  feedback.hidden = true;
  feedback.textContent = '';

  if (q.unavailable) {
    optionsArea.innerHTML = `<div class="missing-card"><span class="missing-icon">!</span><div><strong>Материал отсутствует</strong><p>${escapeHtml(q.note)}</p></div></div>`;
    feedback.hidden = false;
    feedback.className = 'feedback neutral';
    feedback.textContent = 'Эта позиция не оценивается и будет пропущена.';
  } else {
    optionsArea.innerHTML = '';
    q.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option-button';
      button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span><span class="option-label">${escapeHtml(option.label)}</span>`;
      const chosen = answer === index;
      if (state.mode === 'exam' && chosen) button.classList.add('selected');
      if (state.mode === 'training' && answer !== undefined) {
        button.disabled = true;
        if (index === q.correct) button.classList.add('correct');
        if (chosen && chosen !== q.correct) button.classList.add('incorrect');
      }
      if (state.mode === 'exam' && state.submitted) {
        button.disabled = true;
        if (index === q.correct) button.classList.add('correct');
        if (chosen && chosen !== q.correct) button.classList.add('incorrect');
      }
      button.addEventListener('click', () => chooseAnswer(index));
      optionsArea.appendChild(button);
    });
    if (state.mode === 'training' && answer !== undefined) {
      showTrainingFeedback(q, answer);
    }
  }

  const hasPrev = state.current > 0;
  prevButton.disabled = !hasPrev;
  if (state.mode === 'training') {
    nextButton.hidden = false;
    nextButton.disabled = !q.unavailable && answer === undefined;
    finishButton.hidden = state.current !== total - 1;
    finishButton.textContent = 'Завершить тренировку';
  } else {
    nextButton.hidden = state.current === total - 1;
    nextButton.disabled = false;
    finishButton.hidden = false;
    finishButton.textContent = state.current === total - 1 ? 'Завершить экзамен' : 'Сдать экзамен';
  }
  $('#examHint').hidden = state.mode !== 'exam';
}

function chooseAnswer(index) {
  const q = state.questions[state.current];
  if (q.unavailable || state.submitted) return;
  if (state.mode === 'training' && state.answers[state.current] !== undefined) return;
  state.answers[state.current] = index;
  renderQuestion();
}

function showTrainingFeedback(q, chosen) {
  const feedback = $('#feedback');
  const isCorrect = chosen === q.correct;
  feedback.hidden = false;
  feedback.className = `feedback ${isCorrect ? 'success' : 'error'}`;
  feedback.innerHTML = `<strong>${isCorrect ? 'Верно!' : 'Неверно.'}</strong> Правильный ответ: <strong>${escapeHtml(q.options[q.correct].label)}</strong>.`;
}

function goNext() {
  if (state.current < state.questions.length - 1) {
    state.current++;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (state.mode === 'training') {
    showResults();
  }
}
function goPrev() {
  if (state.current > 0) {
    state.current--;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function finishQuiz() {
  if (state.mode === 'exam') {
    const unanswered = state.questions.reduce((count, q, i) => count + (!q.unavailable && state.answers[i] === undefined ? 1 : 0), 0);
    if (unanswered > 0) {
      const confirmFinish = window.confirm(`Осталось без ответа: ${unanswered}. Завершить экзамен?`);
      if (!confirmFinish) return;
    }
  }
  state.submitted = true;
  showResults();
}

function showResults() {
  quizView.hidden = true;
  resultView.hidden = false;
  const actual = state.questions.filter(q => !q.unavailable);
  const correct = actual.reduce((count, q, i) => {
    const globalIndex = state.questions.indexOf(q);
    return count + (state.answers[globalIndex] === q.correct ? 1 : 0);
  }, 0);
  const answered = actual.reduce((count, q, i) => count + (state.answers[state.questions.indexOf(q)] !== undefined ? 1 : 0), 0);
  const missed = actual.length - answered;
  const percent = actual.length ? Math.round((correct / actual.length) * 100) : 0;
  $('#resultTitle').textContent = state.mode === 'exam' ? 'Экзамен завершён' : 'Тренировка завершена';
  $('#resultSubtitle').textContent = `${variantName(state.variant)} · ${actual.length} вопросов с ключами ответов`;
  $('#resultScore').textContent = `${correct} / ${actual.length}`;
  $('#resultPercent').textContent = `${percent}%`;
  $('#correctCount').textContent = correct;
  $('#wrongCount').textContent = answered - correct;
  $('#unansweredCount').textContent = missed;
  $('#missingCount').textContent = state.questions.filter(q => q.unavailable).length;
  $('#resultNote').textContent = state.questions.some(q => q.unavailable)
    ? `В исходном архиве отсутствуют ${state.questions.filter(q => q.unavailable).length} позиции: вопрос № 1 в каждом выбранном варианте. Они пропущены и не входят в оценку.`
    : 'Все вопросы этого варианта были доступны.';
  reviewList.innerHTML = '';
  state.questions.forEach((q, i) => {
    if (q.unavailable) {
      const item = document.createElement('article');
      item.className = 'review-item unavailable-review';
      item.innerHTML = `<div class="review-head"><span class="review-number">${i + 1}</span><strong>Вариант ${q.variant} · вопрос 1</strong><span class="review-status">нет в архиве</span></div><p>${escapeHtml(q.note)}</p>`;
      reviewList.appendChild(item);
      return;
    }
    const chosen = state.answers[i];
    const isCorrect = chosen === q.correct;
    const item = document.createElement('article');
    item.className = 'review-item';
    const status = chosen === undefined ? 'Без ответа' : (isCorrect ? 'Верно' : 'Неверно');
    item.innerHTML = `
      <div class="review-head"><span class="review-number">${i + 1}</span><strong>Вариант ${q.variant} · вопрос ${q.number}</strong><span class="review-status ${chosen === undefined ? 'unanswered' : (isCorrect ? 'right' : 'wrong')}">${status}</span></div>
      <p class="review-question">${escapeHtml(q.text)}</p>
      ${q.media ? `<img class="review-image" src="assets/${q.media}" alt="Иллюстрация к вопросу ${q.number}">` : ''}
      <p class="review-answer"><span>Ваш ответ:</span> ${chosen === undefined ? 'не выбран' : escapeHtml(q.options[chosen].label)}</p>
      <p class="review-answer correct-answer"><span>Правильный ответ:</span> ${escapeHtml(q.options[q.correct].label)}</p>`;
    reviewList.appendChild(item);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnHome() {
  quizView.hidden = true;
  resultView.hidden = true;
  landing.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

startButton.addEventListener('click', startQuiz);
prevButton.addEventListener('click', goPrev);
nextButton.addEventListener('click', goNext);
finishButton.addEventListener('click', finishQuiz);
restartButton.addEventListener('click', startQuiz);
homeButton.addEventListener('click', returnHome);
backButton.addEventListener('click', returnHome);

// Keep the initial mode and data notice aligned with the selected test.
variantSelect.addEventListener('change', () => {
  const chosen = variantSelect.value;
  $('#availableNotice').textContent = chosen === 'all'
    ? '60 позиций по структуре исходного материала: 57 вопросов доступны, три вопроса № 1 отсутствуют.'
    : '20 позиций: 19 вопросов доступны, вопрос № 1 отсутствует в архиве.';
});
