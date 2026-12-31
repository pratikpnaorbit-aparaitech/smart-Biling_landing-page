import './WhyChoose.css';

const cards = [
  { icon:'🎯', title:'Easy to use', desc:'No training needed. Start billing on day one with a clean, clutter-free interface.' },
  { icon:'⚡', title:'Bill in 10 seconds', desc:'Scan or tap items, apply GST, print and share. Faster than any manual process.' },
  { icon:'🧮', title:'Accurate GST', desc:'Auto-apply CGST, SGST, IGST. Zero errors, fully compliant with Indian tax rules.' },
  { icon:'📈', title:'Business insights', desc:'Know your best sellers, peak hours and top customers from your daily dashboard.' },
  { icon:'☁️', title:'Works offline', desc:'Bill without internet. Data syncs automatically when you come back online.' },
  { icon:'🔒', title:'Secure & backed up', desc:'All data encrypted and backed up to the cloud every day. Your records are safe.' },
];

const stats = [
  { num:'50K+', label:'Businesses' },
  { num:'1Cr+', label:'Invoices Generated' },
  { num:'4.9★', label:'Average Rating' },
  { num:'99.9%', label:'Uptime Guaranteed' },
];

export default function WhyChoose() {
  return (
    <section id="about" className="why">
      <div className="container">
        <div className="why__header">
          <div className="label-chip">WHY SMART BILLING</div>
          <h2 className="section-title">Built for India's<br/>growing businesses.</h2>
          <p className="section-sub">From kirana stores to wholesale distributors — here is why 50,000+ shop owners switched and never looked back.</p>
        </div>

        <div className="why__grid">
          {cards.map((c,i) => (
            <div key={i} className="why-card">
              <span className="why-card__icon">{c.icon}</span>
              <div className="why-card__title">{c.title}</div>
              <div className="why-card__desc">{c.desc}</div>
            </div>
          ))}
        </div>

        <div className="why__stats">
          {stats.map((s,i) => (
            <div key={i} className="why-stat">
              <div className="why-stat__num">{s.num}</div>
              <div className="why-stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
