// js/videos.js (updated with exam filter + add)
async function loadVideos(){
  const res = await fetch('data/videos.json');
  const videos = await res.json();
  const local = JSON.parse(localStorage.getItem('videosLocal') || '[]');
  window._videos = videos.concat(local);
  renderVideos(window._videos);
}

function renderVideos(videos){
  const list = document.getElementById('videosList');
  if(!videos || videos.length===0){ list.innerHTML = '<p class="small">No videos available.</p>'; return; }
  list.innerHTML = videos.map(v=>`
    <div class="card">
      <h4>${v.title}</h4>
      <p class="small">${v.exam} • ${v.subject}</p>
      <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;">
        <iframe src="${v.source}" style="position:absolute;left:0;top:0;width:100%;height:100%;" frameborder="0" allowfullscreen></iframe>
      </div>
    </div>`).join('');
}

function applyVideoFilters(){
  const q = document.getElementById('videoSearch').value.trim().toLowerCase();
  const exam = document.getElementById('videoExamFilter').value;
  let filtered = window._videos || [];
  if(exam !== 'ALL') filtered = filtered.filter(v => v.exam === exam);
  if(q) filtered = filtered.filter(v => (v.title + ' ' + v.subject).toLowerCase().includes(q));
  renderVideos(filtered);
}

document.getElementById('videoSearch').addEventListener('input', applyVideoFilters);
document.getElementById('videoExamFilter').addEventListener('change', applyVideoFilters);
document.getElementById('addVideoBtn').addEventListener('click', showAddVideoForm);

function showAddVideoForm(){
  document.getElementById('videoForm').style.display='block';
  window.scrollTo(0, document.body.scrollHeight);
}
function hideVideoForm(){
  document.getElementById('videoForm').style.display='none';
}
function saveVideoFromForm(){
  const exam = document.getElementById('vfExam').value.trim();
  const subject = document.getElementById('vfSubject').value.trim();
  const title = document.getElementById('vfTitle').value.trim();
  const source = document.getElementById('vfSource').value.trim();
  if(!exam || !title || !source){ alert('Exam, title and source required'); return; }
  const local = JSON.parse(localStorage.getItem('videosLocal') || '[]');
  const newId = Date.now();
  const item = { id:newId, exam, subject, title, source };
  local.push(item);
  localStorage.setItem('videosLocal', JSON.stringify(local));
  window._videos = (window._videos || []).concat(item);
  applyVideoFilters();
  hideVideoForm();
}

loadVideos();
