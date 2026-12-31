import { useState, useEffect } from 'react';
import './Navbar.css';

const Logo = () => (
  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
    <div className="logo-mark">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
        <rect x="9" y="3" width="6" height="4" rx="1" stroke="white" strokeWidth="2.2"/>
        <path d="M9 12h6M9 16h4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    </div>
    <div className="logo-text-wrap">
      <span className="logo-smart">SMART</span>
      <span className="logo-billing"> BILLING</span>
      <span className="logo-tm">TM</span>
    </div>
  </div>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const ids = ['home','features','about','pricing','download','contact'];
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 80) { setActive(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = id => { document.getElementById(id)?.scrollIntoView({ behavior:'smooth' }); setMenuOpen(false); };

  const links = [
    { id:'home', label:'Home' }, { id:'features', label:'Features' },
    { id:'about', label:'About' }, { id:'pricing', label:'Pricing' },
    { id:'download', label:'Download' }, { id:'contact', label:'Contact' },
  ];

  return (
    <nav className="navbar" style={scrolled ? { boxShadow:'0 1px 12px rgba(0,0,0,0.07)' } : {}}>
      <div className="navbar__inner container">
        <div className="navbar__logo" onClick={() => go('home')}><Logo /></div>
        <ul className="navbar__links">
          {links.map(l => (
            <li key={l.id}>
              <button className={`nav-link ${active===l.id?'active':''}`} onClick={() => go(l.id)}>{l.label}</button>
            </li>
          ))}
        </ul>
        <div className="navbar__right">
          <button className="nav-signin" onClick={() => go('contact')}>Sign in</button>
          <button className="btn-green" style={{fontSize:14,padding:'9px 18px'}} onClick={() => go('pricing')}>
            Start free →
          </button>
        </div>
        <button className={`navbar__hamburger ${menuOpen?'open':''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span/><span/><span/>
        </button>
      </div>
      <div className={`navbar__mobile ${menuOpen?'open':''}`}>
        {links.map(l => (
          <button key={l.id} className="navbar__mobile-link" onClick={() => go(l.id)}>{l.label}</button>
        ))}
        <button className="btn-green" onClick={() => go('pricing')}>Start free →</button>
      </div>
    </nav>
  );
}
