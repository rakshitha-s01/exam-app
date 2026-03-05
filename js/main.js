// js/main.js
function createNav(activePage){
  const html = `
  <header>
    <div class="logo">Entrance Prep</div>
    <nav>
      <a href="index.html" ${activePage==='home'?'class="active"':''}>Home</a>
      <a href="notes.html" ${activePage==='notes'?'class="active"':''}>Notes</a>
      <a href="videos.html" ${activePage==='videos'?'class="active"':''}>Videos</a>
      <a href="quiz.html" ${activePage==='quiz'?'class="active"':''}>Quiz</a>
      <a href="roadmap.html" ${activePage==='roadmap'?'class="active"':''}>Roadmap</a>
      <a href="analysis.html" ${activePage==='analysis'?'class="active"':''}>Self-analysis</a>
    </nav>
  </header>`;
  document.body.insertAdjacentHTML('afterbegin', html);
}
