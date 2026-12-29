import React from 'react';

const groups = [
  ['Languages', ['Python', 'SQL', 'Java (basics)', 'JavaScript']],
  ['Web development', ['React.js', 'Django', 'REST APIs', 'HTML & CSS', 'Bootstrap', 'JWT']],
  ['AI & data', ['Machine learning', 'OpenCV', 'YOLOv8', 'Deep learning', 'Statistics']],
  ['Core & tools', ['Data structures', 'Algorithms', 'OOP', 'Operating systems', 'Git', 'GitHub']]
];

export default function Skills() {
  return <section id="skills" className="section wrap">
    <div className="eyebrow">02 / Toolkit</div><h2>Skills & technologies</h2>
    <div className="skill-grid">{groups.map(([title, items], i) => <article className="panel" key={title}>
      <div className="small-index">0{i + 1}</div><h3>{title}</h3>
      <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>
    </article>)}</div>
  </section>;
}
