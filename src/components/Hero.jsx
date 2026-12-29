import React from 'react';

export default function Hero() {
  return <section id="home" className="hero wrap">
    <div className="hero-copy">
      <div className="eyebrow"><span className="status-dot" /> Software developer</div>
      <h1>Mahesh<br />Thalari<span className="accent">.</span></h1>
      <p className="lead">I build thoughtful software at the intersection of web development, data and computer vision.</p>
      <div className="actions">
        <a className="button primary" href="#projects">Explore my work <span>↗</span></a>
        <a className="button secondary" href="/resume.pdf" download>Download résumé <span>↓</span></a>
      </div>
    </div>
    <div className="hero-art" aria-hidden="true">
      <div className="art-grid" />
      <svg viewBox="0 0 360 360" className="orbit-art">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          {Array.from({length: 12}, (_, i) => <ellipse key={i} cx="180" cy="180" rx="140" ry="48" transform={`rotate(${i * 15} 180 180)`} />)}
          <circle cx="180" cy="180" r="146" strokeDasharray="2 7" />
        </g>
        <circle cx="180" cy="180" r="7" fill="#ffbd79" />
      </svg>
      <div className="art-caption"><span>MT / 01</span><span>PORTFOLIO</span></div>
    </div>
  </section>;
}
