import React from 'react';

export default function Experience() {
  return <section id="experience" className="section wrap">
    <div className="eyebrow">04 / Background</div><h2>Experience & education</h2>
    <div className="timeline">
      <article><div className="date">Dec 2025 – Feb 2026</div><div><h3>Software Engineering Intern</h3><div className="sub">CodTech Solutions Private Limited · Hyderabad</div>
        <p>Built a responsive full-stack task management app with CRUD operations, filtering, sorting and drag-and-drop ordering. Designed REST APIs, debugged frontend and backend issues, and deployed the application.</p>
      </div></article>
      <article><div className="date">May 2026</div><div><h3>B.Tech in Computer Science & Engineering</h3><div className="sub">Vignan Institute of Technology and Science</div><p>CGPA 8.09 / 10</p></div></article>
    </div>
    <details className="certs"><summary>Certifications & earlier education</summary>
      <p>Java Programming (Elite, NPTEL / Cisco) · Programming Essentials in Python (Cisco) · DBMS – Fundamentals to Masters (Scaler) · Data Structures in C (Great Learning)</p>
      <p>Sri Gayatri Junior College · Intermediate MPC · 2022 · CGPA 8.94 / 10<br />Krishnaveni Talent School · SSC · 2020 · CGPA 10 / 10</p>
    </details>
  </section>;
}
