import React, { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');
  async function copyEmail() {
    try { await navigator.clipboard.writeText('maheshthalari2609@gmail.com'); setStatus('Email copied'); }
    catch { setStatus('Copy unavailable. Use the email link.'); }
  }
  return <section id="contact" className="section wrap">
    <div className="contact-box">
      <div className="eyebrow">05 / Get in touch</div><h2>Let's connect<span className="accent">.</span></h2>
      <p>Have a software development opportunity or a project in mind? I'd love to hear from you.</p>
      <div className="actions">
        <a className="button primary" href="mailto:maheshthalari2609@gmail.com">Email me ↗</a>
        <button className="button secondary" onClick={copyEmail}>Copy email</button>
        <a className="button secondary" href="https://linkedin.com/in/mahesh-thalari-9205m" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a className="button secondary" href="https://github.com/maheshthalari2609" target="_blank" rel="noreferrer">GitHub ↗</a>
      </div><div className="status" role="status">{status}</div>
    </div>
  </section>;
}
