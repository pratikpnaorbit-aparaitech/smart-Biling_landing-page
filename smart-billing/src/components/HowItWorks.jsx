import './HowItWorks.css';

const steps = [
  { num:'01', icon:'📝', title:'Register your business', desc:'Enter your shop name, GST number, address and UPI ID. Five quick steps — takes under 2 minutes.' },
  { num:'02', icon:'📦', title:'Add your products', desc:'Import via Excel, scan barcodes or type products. Set prices, GST rates and opening stock quantities.' },
  { num:'03', icon:'🚀', title:'Start billing', desc:'Create invoices, share on WhatsApp, print receipts and watch your business grow with smart reports.' },
];

export default function HowItWorks() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
  return (
    <section className="how">
      <div className="container">
        <div className="how__header">
          <div className="label-chip">GET STARTED</div>
          <h2 className="section-title">Set up today. Bill today.</h2>
          <p className="section-sub">No technical knowledge needed. If you can use WhatsApp, you can use Smart Billing.</p>
        </div>

        <div className="how__steps">
          {steps.map((s,i) => (
            <div key={i} className="how-step">
              <div className="how-step__num">{s.num}</div>
              <span className="how-step__icon">{s.icon}</span>
              <div className="how-step__title">{s.title}</div>
              <p className="how-step__desc">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="how__cta">
          <div>
            <h3>Your next bill. A better beginning.</h3>
            <p>Your business. Your records. Your counter.</p>
          </div>
          <button className="btn-white" onClick={() => go('pricing')}>
            Start free trial →
          </button>
        </div>
      </div>
    </section>
  );
}
