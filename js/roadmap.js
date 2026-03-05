function showRoadmap(stream) {
  
  const data = {
    engineering: `
      <div class="card">
        <h2>🎓 Courses After Engineering Entrance</h2>
        <ul>
          <li>B.E / B.Tech (CSE, ECE, MECH, CIVIL, AI/ML, IT, EEE)</li>
          <li>B.Arch</li>
          <li>BCA + MCA Integrated</li>
          <li>B.Tech in Biotechnology</li>
        </ul>
      </div>

      <div class="card">
        <h2>🧭 4-Year Engineering Roadmap</h2>
        <ul>
          <li><b>Year 1:</b> Basics → Math, Physics, Programming</li>
          <li><b>Year 2:</b> Core subjects + Mini projects</li>
          <li><b>Year 3:</b> Internships + Skills + Hackathons</li>
          <li><b>Year 4:</b> Placements + Final-year project</li>
        </ul>
      </div>

      <div class="card">
        <h2>💼 Career Opportunities</h2>
        <ul>
          <li>Software Engineer, Data Analyst, AI Engineer</li>
          <li>Civil Engineer, Project Manager</li>
          <li>Electronics Engineer</li>
        </ul>
      </div>

      <div class="card">
        <h2>💰 Salary Range (Freshers)</h2>
        <ul>
          <li>IT Companies: ₹4 LPA – ₹12 LPA</li>
          <li>Core Engineering: ₹3 LPA – ₹8 LPA</li>
        </ul>
      </div>
    `,

    medicine: `
      <div class="card">
        <h2>🎓 Courses After Medical Entrance</h2>
        <ul>
          <li>MBBS</li>
          <li>BDS</li>
          <li>Ayurveda, Homeopathy, Unani</li>
          <li>BPT (Physiotherapy)</li>
        </ul>
      </div>

      <div class="card">
        <h2>🧭 Medical Roadmap (5.5 years)</h2>
        <ul>
          <li><b>Year 1–2:</b> Anatomy, Biochem, Physiology</li>
          <li><b>Year 3–4:</b> Surgery, ENT, Ophthalmology</li>
          <li><b>Year 5:</b> Internship</li>
        </ul>
      </div>

      <div class="card">
        <h2>💼 Career Options</h2>
        <ul>
          <li>Doctor (Govt/Private)</li>
          <li>Surgeon</li>
          <li>Medical Research</li>
        </ul>
      </div>
    `,

    allied: `
      <div class="card">
        <h2>🎓 Allied Health Courses</h2>
        <ul>
          <li>B.Sc Nursing</li>
          <li>BMLT (Lab Technology)</li>
          <li>Radiology</li>
          <li>Optometry</li>
        </ul>
      </div>
    `,

    others: `
      <div class="card">
        <h2>💼 Non-Engineering / Non-Medical Careers</h2>
        <ul>
          <li>BBA / BCom</li>
          <li>Law</li>
          <li>Hotel Management</li>
          <li>Design (Fashion, UI/UX)</li>
        </ul>
      </div>
    `
  };

  document.getElementById("roadmap-output").innerHTML = data[stream];
}
