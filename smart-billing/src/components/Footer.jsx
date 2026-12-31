import './Footer.css';

const Logo = () => (
  <div className="footer__logo">
    <div className="footer-logo-mark">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
        <rect x="9" y="3" width="6" height="4" rx="1" stroke="white" strokeWidth="2.2"/>
        <path d="M9 12h6M9 16h4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    </div>
    <span>
      <span className="footer-logo-smart">SMART</span>
      <span className="footer-logo-billing"> BILLING</span>
    </span>
  </div>
);

export default function Footer() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const year = new Date().getFullYear();

  const socials = [
    { label:'X',  icon:'𝕏', href:'#' },
    { label:'in', icon:'in', href:'#' },
    { label:'fb', icon:'f', href:'#' },
    { label:'ig', icon:'ig', href:'#' },
    { label:'yt', icon:'▶', href:'#' },
  ];

  const quickLinks = ['Home','Features','About','Pricing','Download','Contact'];
  const featureLinks = [
    'Smart POS Billing','GST Invoicing','Inventory Management',
    'Customer Management','Expense Tracking','Sales Reports',
    'Barcode Scanning','WhatsApp Sharing',
  ];

  return (
    <footer className="footer">
      <div className="container">

        {/* CTA strip */}
        <div className="footer__cta-strip">
          <div>
            <h3>Your next bill.<br/>A better beginning.</h3>
            <p>Your business. Your records. Your counter.</p>
          </div>
          <div className="footer__cta-actions">
            <button className="btn-green-footer" onClick={() => go('pricing')}>
              Start free trial →
            </button>
            <button className="btn-outline-footer" onClick={() => go('download')}>
              Download app
            </button>
          </div>
        </div>

        {/* Main grid */}
        <div className="footer__main">

          {/* Brand */}
          <div>
            <Logo />
            <p className="footer__tagline">Smart Billing. Smarter Business.</p>
            <p className="footer__brand-desc">
              India's most trusted billing software for small and medium businesses.
              GST invoicing, inventory and analytics — all in one platform, even offline.
            </p>
            <div className="footer__social">
              {socials.map((s,i) => (
                <a key={i} href={s.href} className="soc-btn" title={s.label} aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="footer__col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map(l => (
                <li key={l}>
                  <button onClick={() => go(l.toLowerCase().replace(' ',''))}>
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="footer__col">
            <h4>Features</h4>
            <ul>
              {featureLinks.map(f => (
                <li key={f}><button onClick={() => go('features')}>{f}</button></li>
              ))}
            </ul>
          </div>

          {/* Contact + app */}
          <div className="footer__col">
            <h4>Contact</h4>
            <div className="footer__contact-items">
              <div className="fci">
                <span>📞</span>
                <div>
                  <p><a href="https://wa.me/919110406075" style={{color:'inherit',textDecoration:'none'}}>+91 9110406075</a></p>
                  <small>WhatsApp available</small>
                </div>
              </div>
              <div className="fci">
                <span>📧</span>
                <div>
                  <p><a href="mailto:info@ai.aparaitech.org" style={{color:'inherit',textDecoration:'none'}}>info@ai.aparaitech.org</a></p>
                  <small>24 hr response</small>
                </div>
              </div>
              <div className="fci">
                <span>📍</span>
                <div>
                  <p>Hinjewadi, Pune</p>
                  <small>Maharashtra, India</small>
                </div>
              </div>
            </div>

            <div className="footer__stores">
              <a href="#" className="footer-store-btn">
                <span className="fsb-icon">🤖</span>
                <div className="fsb-text">
                  <small>Get it on</small>
                  <strong>Google Play</strong>
                </div>
              </a>
              <a href="#" className="footer-store-btn">
                <span className="fsb-icon">🍎</span>
                <div className="fsb-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </div>
              </a>
              <a href="#" className="footer-store-btn">
                <span className="fsb-icon">📲</span>
                <div className="fsb-text">
                  <small>Direct</small>
                  <strong>Download APK</strong>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p>
            © {year} Smart Billing. All rights reserved. Made with ❤️ in India.
            &nbsp;·&nbsp;
            <a href="https://www.aparaitech.org/" target="_blank" rel="noreferrer" className="footer__company-link">
              Powered by Aparaitech
            </a>
          </p>
          <div className="footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Refund Policy</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
