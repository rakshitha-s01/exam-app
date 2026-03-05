// js/quiz.js
// Module-wise quiz loader + runner + result storage + weak-module detection

// state
let QUIZ_DATA = null;
let current = {
  exam: null,
  subject: null,
  module: null,
  questions: [],
  index: 0,
  score: 0
};

async function initQuizPage(){
  try {
    const res = await fetch('data/quizzes.json');
    QUIZ_DATA = await res.json();
  } catch (e) {
    console.error('Failed to load quizzes.json', e);
    document.getElementById('quizArea').style.display = 'block';
    document.getElementById('quizArea').innerHTML = '<p class="small">Could not load quiz data. Make sure data/quizzes.json exists and is valid JSON.</p>';
    return;
  }

  populateExamSelect();
  document.getElementById('examSelect').addEventListener('change', onExamChange);
  document.getElementById('subjectSelect').addEventListener('change', onSubjectChange);
  document.getElementById('startBtn').addEventListener('click', onStartClick);

  renderWeakModules();
}

function populateExamSelect(){
  const exams = Object.keys(QUIZ_DATA || {});
  const sel = document.getElementById('examSelect');
  sel.innerHTML = '<option value="">Select Exam</option>' + exams.map(e => `<option value="${escapeHtml(e)}">${e}</option>`).join('');
  // clear subs/modules
  document.getElementById('subjectSelect').innerHTML = '<option value="">Select exam first</option>';
  document.getElementById('moduleSelect').innerHTML = '<option value="">Select subject first</option>';
}

function onExamChange(e){
  const exam = e.target.value;
  current.exam = exam || null;
  populateSubjectSelect(exam);
}

function populateSubjectSelect(exam){
  const subjSel = document.getElementById('subjectSelect');
  if(!exam || !QUIZ_DATA[exam]){ subjSel.innerHTML = '<option value="">Select exam first</option>'; return; }
  const subjects = Object.keys(QUIZ_DATA[exam]);
  subjSel.innerHTML = '<option value="">Select Subject</option>' + subjects.map(s => `<option value="${escapeHtml(s)}">${s}</option>`).join('');
  document.getElementById('moduleSelect').innerHTML = '<option value="">Select subject first</option>';
}

function onSubjectChange(e){
  const subject = e.target.value;
  current.subject = subject || null;
  populateModuleSelect(current.exam, subject);
}

function populateModuleSelect(exam, subject){
  const modSel = document.getElementById('moduleSelect');
  if(!exam || !subject || !QUIZ_DATA[exam] || !QUIZ_DATA[exam][subject]){
    modSel.innerHTML = '<option value="">Select subject first</option>';
    return;
  }
  const modules = Object.keys(QUIZ_DATA[exam][subject]);
  modSel.innerHTML = '<option value="">Select Module</option>' + modules.map(m => `<option value="${escapeHtml(m)}">${m}</option>`).join('');
}

function onStartClick(){
  const exam = document.getElementById('examSelect').value;
  const subject = document.getElementById('subjectSelect').value;
  const module = document.getElementById('moduleSelect').value;
  if(!exam || !subject || !module){
    alert('Please select exam, subject and module first.');
    return;
  }
  startModuleQuiz(exam, subject, module);
}

function startModuleQuiz(exam, subject, module){
  const questions = QUIZ_DATA[exam][subject][module] || [];
  if(!questions || questions.length === 0){
    alert('No questions found for this module.');
    return;
  }
  current.exam = exam; current.subject = subject; current.module = module;
  current.questions = questions;
  current.index = 0;
  current.score = 0;
  document.getElementById('resultArea').style.display = 'none';
  document.getElementById('quizArea').style.display = 'block';
  renderQuestion();
}

function renderQuestion(){
  const qObj = current.questions[current.index];
  const qaHtml = `
    <div>
      <h3>${escapeHtml(current.module)} — Q ${current.index + 1} / ${current.questions.length}</h3>
      <p>${escapeHtml(qObj.question)}</p>
      <div id="optionsArea">${qObj.options.map((opt, i) => 
        `<button class="btn" style="display:block;margin:6px 0" onclick="selectOption(${i})">${escapeHtml(opt)}</button>`
      ).join('')}</div>
      <div style="margin-top:12px">
        <button class="small" onclick="finishQuizEarly()">Finish Quiz</button>
      </div>
    </div>
  `;
  document.getElementById('quizArea').innerHTML = qaHtml;
  // scroll to quiz area
  window.scrollTo({top: document.getElementById('quizArea').offsetTop - 20, behavior:'smooth'});
}

function selectOption(optionIndex){
  const qObj = current.questions[current.index];
  const chosen = qObj.options[optionIndex];
  if(chosen === qObj.answer) current.score++;
  current.index++;
  if(current.index >= current.questions.length){
    finishQuiz();
  } else {
    renderQuestion();
  }
}

function finishQuizEarly(){
  if(!confirm('Finish quiz early and submit current score?')) return;
  finishQuiz();
}

function finishQuiz(){
  // store result
  const total = current.questions.length;
  const score = current.score;
  const result = {
    exam: current.exam,
    subject: current.subject,
    module: current.module,
    score,
    total,
    percentage: Math.round((score/total) * 100),
    date: new Date().toISOString()
  };
  saveResult(result);

  // show result
  const html = `
    <h3>Quiz Completed</h3>
    <p class="small">Exam: ${escapeHtml(result.exam)} • Subject: ${escapeHtml(result.subject)} • Module: ${escapeHtml(result.module)}</p>
    <p><strong>Score: ${result.score} / ${result.total} (${result.percentage}%)</strong></p>
    <div style="display:flex;gap:8px;margin-top:8px">
      <button class="btn" onclick="retakeModule()">Retake Module</button>
      <button class="small" onclick="backToSelection()">Back to Modules</button>
    </div>
  `;
  document.getElementById('quizArea').style.display = 'none';
  const ra = document.getElementById('resultArea');
  ra.style.display = 'block';
  ra.innerHTML = html;
  renderWeakModules();
}

function saveResult(result){
  const key = 'quizResults';
  const arr = JSON.parse(localStorage.getItem(key) || '[]');
  arr.push(result);
  localStorage.setItem(key, JSON.stringify(arr));
}

// retake: simply start same module fresh
function retakeModule(){ startModuleQuiz(current.exam, current.subject, current.module); }

function backToSelection(){
  document.getElementById('resultArea').style.display = 'none';
  document.getElementById('quizArea').style.display = 'none';
}

// ------------------ Weak module detection ------------------
// compute average % per module across all attempts and show modules with avg < 60%
// displays top weak modules first
function renderWeakModules(){
  const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
  if(!results || results.length === 0){
    document.getElementById('weakList').innerText = 'No attempts yet — take some quizzes to see weak modules.';
    return;
  }
  // aggregate by exam|subject|module key
  const map = {}; // key -> {sumPercent, count, exam, subject, module}
  results.forEach(r=>{
    const key = `${r.exam}||${r.subject}||${r.module}`;
    if(!map[key]) map[key] = {sum:0,count:0, exam:r.exam, subject:r.subject, module:r.module};
    map[key].sum += r.percentage;
    map[key].count += 1;
  });
  const arr = Object.values(map).map(x => ({
    exam: x.exam, subject: x.subject, module: x.module,
    avg: Math.round(x.sum / x.count),
    attempts: x.count
  }));
  // weak modules: avg < 60 (threshold can be changed)
  const threshold = 60;
  const weak = arr.filter(a=> a.avg < threshold).sort((a,b)=> a.avg - b.avg);
  if(weak.length === 0){
    document.getElementById('weakList').innerText = 'Great! No weak modules detected (average >= ' + threshold + '%).';
    return;
  }
  // render list
  const html = weak.map(w => `<div style="margin-bottom:8px">
    <strong>${escapeHtml(w.exam)} → ${escapeHtml(w.subject)} → ${escapeHtml(w.module)}</strong>
    <div class="small">Average: ${w.avg}% • Attempts: ${w.attempts}</div>
  </div>`).join('');
  document.getElementById('weakList').innerHTML = html;
}

// ------------------ Utilities ------------------
function escapeHtml(s){
  if(typeof s !== 'string') return s;
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

window.addEventListener('load', initQuizPage);
