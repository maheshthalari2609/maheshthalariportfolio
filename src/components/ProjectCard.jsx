import React, { useRef, useState } from 'react';

function Artwork({ type }) {
  return <div className={'project-art ' + type} aria-hidden="true">
    <svg viewBox="0 0 240 120" fill="none" stroke="currentColor" strokeWidth="1.5">
      {type === 'chart' ? <>
        {[30, 50, 70, 90].map(y => <path key={y} d={`M25 ${y} H215`} opacity=".25" />)}
        <path d="M25 91 L57 70 L83 78 L116 44 L144 55 L176 30 L215 19" strokeWidth="3" />
      </> : type === 'target' ? <>
        {[15, 30, 45].map(r => <circle key={r} cx="120" cy="60" r={r} />)}
        <path d="M55 60 H185 M120 5 V115" strokeDasharray="4 4" />
      </> : type === 'frame' ? <>
        {[0, 1, 2].map(n => <rect key={n} x={67+n*9} y={10+n*7} width={106-n*18} height={100-n*14} rx="14" />)}
      </> : <>
        {[0, 30, 60, 90, 120, 150].map(a => <ellipse key={a} cx="120" cy="60" rx="64" ry="22" transform={`rotate(${a} 120 60)`} />)}
      </>}
    </svg>
  </div>;
}

const steps = [['problem', '01', 'Problem'], ['approach', '02', 'Approach'], ['consideration', '03', 'Trade-off to explore'], ['result', '04', 'Result']];

export default function ProjectCard({ project: p }) {
  const dialog = useRef(null);
  const [step, setStep] = useState(0);
  function openStudy() { setStep(0); dialog.current?.showModal(); }
  return <article className="project-card">
    <Artwork type={p.art} />
    <div className="project-body">
      <div className="small-index">{p.category}</div>
      <h3>{p.title}</h3><p>{p.description}</p>
      <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
      {p.study ? <button className="text-button" onClick={openStudy}>Read case study ↗</button>
        : <a className="text-button" href={p.url} target="_blank" rel="noreferrer">View repository ↗</a>}
    </div>
    {p.study && <dialog ref={dialog} className="detail-dialog study-dialog" aria-labelledby={'study-' + p.art}
      onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
      <div className="dialog-inner">
        <button className="close" aria-label="Close case study" onClick={() => dialog.current.close()}>×</button>
        <div className="eyebrow">Project case study</div><h3 id={'study-' + p.art}>{p.title}</h3>
        <p>{p.description}</p>
        <div className="study-steps" aria-label="Case study sections">
          {steps.map(([key, n, label], i) => <button key={key} className={step === i ? 'current' : ''} aria-pressed={step === i} onClick={() => setStep(i)}><span>{n}</span>{label}</button>)}
        </div>
        <div className="study-content" aria-live="polite">
          <div className="small-index">{steps[step][1]} / {steps[step][2]}</div>
          <p>{p.study[steps[step][0]]}</p>
        </div>
        <div className="study-controls">
          <button disabled={step === 0} onClick={() => setStep(step-1)}>← Previous</button>
          <button onClick={() => step === steps.length-1 ? dialog.current.close() : setStep(step+1)}>{step === steps.length-1 ? 'Done' : 'Next →'}</button>
        </div>
        <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
      </div>
    </dialog>}
  </article>;
}
