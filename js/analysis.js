// js/analysis.js
function loadResults(){
  const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
  if(results.length === 0){
    document.getElementById('analysisSummary').innerHTML = '<p class="small">No quiz attempts yet. Take a quiz to see analytics.</p>';
    return;
  }
  // Example: plot latest 10 attempts
  const labels = results.map(r=> new Date(r.date).toLocaleString());
  const scores = results.map(r=> Math.round((r.score/r.total)*100));
  renderChart(labels, scores);
  const avg = Math.round(scores.reduce((a,b)=>a+b,0) / scores.length);
  document.getElementById('analysisSummary').innerHTML = `<p class="small">Attempts: ${results.length} • Average Score: ${avg}%</p>`;
}

function renderChart(labels, data){
  const ctx = document.getElementById('scoreChart').getContext('2d');
  new Chart(ctx, {
    type:'line',
    data:{
      labels,
      datasets:[{
        label:'Score (%)',
        data,
        fill:false,
        tension:0.2,
        borderWidth:2
      }]
    },
    options:{
      scales:{y:{min:0,max:100}}
    }
  });
}

loadResults();
