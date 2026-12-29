import React, { useEffect, useState } from 'react';

const links = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-20% 0px -55% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <header className="header">
    <nav className="wrap nav" aria-label="Main navigation">
      <a className="logo" href="#home" onClick={() => setOpen(false)}>MT<span>.</span></a>
      <button className="menu" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <div id="navigation" className={'navlinks ' + (open ? 'open' : '')}>
        {links.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
    </nav>
  </header>;
}
