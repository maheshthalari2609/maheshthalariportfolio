import React, { useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [filter, setFilter] = useState('Featured');
  const filters = ['Featured', 'All', ...new Set(projects.map(p => p.category))];
  const shown = filter === 'Featured' ? projects.filter(p => p.featured)
    : filter === 'All' ? projects : projects.filter(p => p.category === filter);
  return <section id="projects" className="section wrap">
    <div className="eyebrow">03 / Selected work</div>
    <h2>Projects & case studies</h2>
    <p className="section-intro">Explore the problems, approaches and results behind my work.</p>
    <div className="filters" aria-label="Filter projects">
      {filters.map(f => <button key={f} className={f === filter ? 'selected' : ''} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
    </div>
    <div className="project-grid">{shown.map(p => <ProjectCard key={p.title} project={p} />)}</div>
  </section>;
}
