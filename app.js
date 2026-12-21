(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const names = {1:'簡單・觀念對焦',2:'中等・現場判斷',3:'困難・綜合實戰'};
  const key = 'photography-exam-mistakes-v1';
  const tutorialQuestions = typeof TUTORIAL_QUESTIONS === 'undefined' ? [] : TUTORIAL_QUESTIONS;
  const allQuestions = [...QUESTIONS, ...tutorialQuestions];
  const knownIds = new Set(allQuestions.map(q => q.id));
  let mistakes = new Set(), storageAvailable = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) mistakes = new Set(saved.filter(id => knownIds.has(id)));
  } catch (_) { storageAvailable = false; }
  let state = null, lastSetup = null;
  function save() {
    try { localStorage.setItem(key, JSON.stringify([...mistakes])); }
    catch (_) { storageAvailable = false; }
    if (!storageAvailable) $('storage-note').textContent = '瀏覽器目前無法保存錯題；本次開啟期間仍可重練。';
  }
  function shuffle(list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  function selectedLevel() { return Number(document.querySelector('[name="level"]:checked').value); }
  function pool() {
    return QUESTIONS.filter(q => q.level === selectedLevel() && ($('topic').value === 'all' || q.topic === $('topic').value));
  }
  function updateHome() {
    const count = pool().length;
    const requested = $('length').value === 'all' ? count : Number($('length').value);
    $('availability').textContent = count ? `本輪 ${Math.min(count, requested)} 題` : '此難度沒有這個主題，請重新選擇。';
    $('start').disabled = count === 0;
    $('mistake-count').textContent = mistakes.size ? `${mistakes.size} 題待複習` : '目前沒有錯題';
    $('practice-mistakes').disabled = mistakes.size === 0;
    $('bank-count').textContent = `${QUESTIONS.length} 道練習題`;
    if (!storageAvailable) $('storage-note').textContent = '瀏覽器目前無法保存錯題；本次開啟期間仍可重練。';
  }
  function screen(name, focusId) {
    ['home','play','result'].forEach(id => { $(id).hidden = id !== name; });
    window.scrollTo(0,0);
    if (focusId) $(focusId).focus({preventScroll:true});
  }
  function startRound(items, label, mode = 'practice') {
    if (!items.length) return;
    const questions = mode === 'tutorial' ? [...items] : shuffle(items);
    state = {questions, index:0, answered:false, results:[], score:0, combo:0, bestCombo:0, mode};
    $('mode-label').textContent = label;
    screen('play');
    renderQuestion();
  }
  function startTutorial() {
    startRound(tutorialQuestions, '零基礎教學', 'tutorial');
  }
  function startFromSetup() {
    const items = pool();
    const count = $('length').value === 'all' ? items.length : Number($('length').value);
    lastSetup = {level:selectedLevel(), topic:$('topic').value, length:$('length').value};
    startRound(shuffle(items).slice(0,count), names[selectedLevel()]);
  }
  function renderQuestion() {
    const q = state.questions[state.index];
    state.answered = false;
    $('monitor').dataset.verdict = 'pending';
    $('progress').max = state.questions.length;
    $('progress').value = state.index;
    $('progress-text').textContent = `第 ${state.index + 1}／${state.questions.length} 題`;
    $('question-topic').textContent = `${q.topic}　／　${names[q.level].split('・')[0]}`;
    $('question-title').textContent = q.q;
    const hint = $('question-hint');
    if (hint) {
      hint.textContent = q.hint ? `提示：${q.hint}` : '';
      hint.hidden = !q.hint;
    }
    $('score').textContent = `${state.score} 分`;
    $('combo').textContent = state.combo ? `連對 ${state.combo} 題` : '';
    $('feedback').hidden = true;
    $('next').hidden = true;
    $('options').replaceChildren();
    const order = shuffle(q.options.map((text, original) => ({text, original})));
    order.forEach((item,i) => {
      const button = document.createElement('button');
      button.className = 'option';
      button.dataset.original = String(item.original);
      const number = document.createElement('span');
      number.className = 'option-number'; number.textContent = String(i+1); number.setAttribute('aria-hidden','true');
      const text = document.createElement('span'); text.textContent = item.text;
      button.append(number,text);
      button.addEventListener('click', () => answer(q,item.original));
      $('options').append(button);
    });
    $('question-title').focus({preventScroll:true});
  }
  function sourcePages(pages) {
    const citation = document.createElement('p');
    citation.textContent = `出處：《攝影原理與實務》總複習，第 ${pages.join('、')} 頁`;
    return citation;
  }
  function answer(q, chosen) {
    if (state.answered) return;
    state.answered = true;
    const correct = chosen === q.answer;
    $('monitor').dataset.verdict = correct ? 'correct' : 'wrong';
    if (correct) {
      state.score += q.level * 10; state.combo++;
      state.bestCombo = Math.max(state.combo,state.bestCombo);
      mistakes.delete(q.id);
    } else { state.combo = 0; mistakes.add(q.id); }
    save();
    state.results.push({q,chosen,correct});
    [...$('options').children].forEach(button => {
      button.disabled = true;
      const index = Number(button.dataset.original);
      if (index === q.answer || (!correct && index === chosen)) {
        const isAnswer = index === q.answer;
        button.classList.add(isAnswer ? 'correct' : 'wrong');
        const tag = document.createElement('span'); tag.className = 'option-tag';
        tag.textContent = isAnswer ? '✓ 正解' : '✕ 你的答案'; button.append(tag);
      }
    });
    $('feedback-title').textContent = correct ? '答對了' : '答錯了';
    $('explanation').textContent = q.explain;
    $('reference').replaceChildren(sourcePages(q.pages));
    $('feedback').hidden = false;
    $('next').hidden = false;
    $('next').textContent = state.index === state.questions.length - 1 ? '查看本輪結果' : '下一題';
    $('score').textContent = `${state.score} 分`;
    $('progress').value = state.index + 1;
    $('combo').textContent = correct ? `連對 ${state.combo} 題` : '';
    $('feedback-title').tabIndex = -1;
    $('feedback-title').focus({preventScroll:true});
    $('feedback-title').scrollIntoView?.({block:'nearest'});
  }
  function showResult() {
    const correct = state.results.filter(r=>r.correct).length;
    $('result-correct').textContent = `${correct}／${state.results.length}`;
    $('result-rate').textContent = `${Math.round(correct/state.results.length*100)}%`;
    $('result-combo').textContent = `${state.bestCombo} 題`;
    $('result-score').textContent = `${state.score}`;
    $('result-copy').textContent = correct === state.results.length ? '全數答對' : `${state.results.length - correct} 題已加入錯題暗房`;
    $('retry').disabled = correct === state.results.length;
    const replayLabels = {tutorial: '再做一次教學', retry: '這組題目再練一輪', practice: '同條件再練一輪'};
    $('again').textContent = replayLabels[state.mode];
    $('review').replaceChildren();
    [...state.results.filter(r=>!r.correct),...state.results.filter(r=>r.correct)].forEach(r => {
      const detail = document.createElement('details'); detail.className = `review-item${r.correct?'':' missed'}`;
      const summary = document.createElement('summary');
      const badge = document.createElement('span'); badge.className = 'review-status'; badge.textContent = r.correct ? '✓ 答對' : '✕ 待複習';
      summary.append(badge,document.createTextNode(r.q.q)); detail.append(summary);
      [`你的答案：${r.q.options[r.chosen]}`,`正確答案：${r.q.options[r.q.answer]}`,r.q.explain].forEach(text=>{const p=document.createElement('p');p.textContent=text;detail.append(p);});
      detail.append(sourcePages(r.q.pages));
      $('review').append(detail);
    });
    screen('result','result-title');
  }
  $('next').addEventListener('click',()=>{
    if (!state || !state.answered) return;
    state.index++;
    if (state.index < state.questions.length) { window.scrollTo(0,0); renderQuestion(); }
    else showResult();
  });
  function goHome() { state = null; updateHome(); screen('home','home-title'); }
  function revealStudyTarget(id) {
    const target = $(id);
    if (!target || !$('home').contains(target)) return;
    if ($('home').hidden) goHome();
    if (target.tagName === 'DETAILS') target.open = true;
  }
  document.querySelectorAll('[data-study-target]').forEach(link => {
    link.addEventListener('click', () => revealStudyTarget(link.dataset.studyTarget));
  });
  window.addEventListener('hashchange', () => revealStudyTarget(location.hash.slice(1)));
  revealStudyTarget(location.hash.slice(1));
  const olafFrame = $('olaf-official-animation');
  const olafStill = document.querySelector('.cover-art');
  const olafToggle = $('olaf-animation-toggle');
  function showOlafAnimation(playing) {
    olafFrame.hidden = !playing;
    olafStill.hidden = playing;
    if (playing) olafFrame.src = olafFrame.dataset.src;
    else olafFrame.removeAttribute('src');
    olafToggle.textContent = playing ? '關閉動圖' : '播放動圖';
  }
  olafToggle.hidden = false;
  olafToggle.addEventListener('click', () => showOlafAnimation(olafFrame.hidden));
  $('brand-home').addEventListener('click',event=>{event.preventDefault();goHome();});
  $('exit').addEventListener('click',goHome);
  $('go-home').addEventListener('click',goHome);
  const tutorialButton = $('start-tutorial');
  if (tutorialButton) {
    tutorialButton.disabled = !tutorialQuestions.length;
    tutorialButton.addEventListener('click',startTutorial);
  }
  $('start').addEventListener('click',startFromSetup);
  $('practice-mistakes').addEventListener('click',()=>startRound(allQuestions.filter(q=>mistakes.has(q.id)),'錯題重練','retry'));
  $('retry').addEventListener('click',()=>{const items=state.results.filter(r=>!r.correct).map(r=>r.q);startRound(items,'本輪錯題重練','retry');});
  $('again').addEventListener('click',()=>{
    if (state.mode === 'tutorial') { startTutorial(); return; }
    if (state.mode === 'retry') { startRound(state.questions,'錯題重練','retry'); return; }
    if (lastSetup) {
      document.querySelector(`[name="level"][value="${lastSetup.level}"]`).checked = true;
      $('topic').value=lastSetup.topic; $('length').value=lastSetup.length;
    }
    startFromSetup();
  });
  [...new Set(QUESTIONS.map(q=>q.topic))].forEach(topic=>{
    const option=document.createElement('option'); option.value=topic;option.textContent=topic;$('topic').append(option);
  });
  document.querySelectorAll('[name="level"],#topic,#length').forEach(el=>el.addEventListener('change',updateHome));
  document.addEventListener('keydown',event=>{
    if (!state || $('play').hidden || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key==='Enter' && state.answered && (!event.target || event.target === $('feedback-title'))) { event.preventDefault(); $('next').click(); }
    else if (/^[1-4]$/.test(event.key) && !state.answered) { event.preventDefault(); $('options').children[Number(event.key)-1]?.click(); }
  });
  updateHome();
})();
