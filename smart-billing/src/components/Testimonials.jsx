import './Testimonials.css';

const reviews = [
  { name:'Ramesh Kumar', role:'Ramesh Kirana Store, Bengaluru', av:'RK', color:'#16a34a',
    quote:'Smart Billing changed my shop completely. Earlier I wrote bills by hand. Now GST invoices are done in seconds and I WhatsApp them directly. My customers love it.' },
  { name:'Priya Sharma', role:'Priya Boutique, Mumbai', av:'PS', color:'#0891b2',
    quote:'Managing inventory was my biggest problem. Now every sale updates stock automatically. I know what is running low before the shelf is empty. Brilliant.' },
  { name:'Suresh Patel', role:'Patel Supermarket, Ahmedabad', av:'SP', color:'#7c3aed',
    quote:'We do 500+ bills a day. Smart Billing never slows down. Barcode scanning is fast and GST reports save us hours every month during filing.' },
  { name:'Anita Mehra', role:'Anita Bakery, Pune', av:'AM', color:'#b45309',
    quote:'So simple. I added my products in 15 minutes and started billing the same day. WhatsApp invoice delivery means zero printing cost.' },
  { name:'Vijay Traders', role:'Wholesale Distributor, Chennai', av:'VT', color:'#0f766e',
    quote:'The party ledger and credit tracking features are outstanding for wholesale. We know exactly who owes us money and send them reminders in one click.' },
  { name:'Deepak Nair', role:'Deepak Electronics, Kochi', av:'DN', color:'#be123c',
    quote:'After using Smart Billing for 3 months, my profits are up 15%. The expense tracking showed exactly where I was losing money. Truly smart software.' },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials__header">
          <div className="label-chip">FROM THE COUNTER</div>
          <h2 className="section-title">Real counters.<br/>Real stories.</h2>
          <p className="section-sub">Words from shop owners who use Smart Billing every day.</p>
        </div>

        <div className="testi-cards">
          {reviews.map((r,i) => (
            <div key={i} className="testi-card">
              <div className="testi-stars">⭐⭐⭐⭐⭐</div>
              <p className="testi-quote">"{r.quote}"</p>
              <div className="testi-author">
                <div className="testi-av" style={{background:r.color}}>{r.av}</div>
                <div>
                  <div className="testi-name">{r.name}</div>
                  <div className="testi-role">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Send your story */}
        <div className="testi-notice" style={{marginTop:24,marginBottom:0}}>
          <div className="tn-left">
            <strong>Using Smart Billing at your counter? Tell us how it goes.</strong>
            <p>Send two lines on WhatsApp. We will show it here with your permission. Only real stories from real shopkeepers will appear.</p>
            <button className="testi-wa-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.374 0 0 5.373 0 12c0 2.057.527 4.051 1.534 5.818L0 24l6.374-1.513A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.6a9.573 9.573 0 01-4.9-1.345l-.351-.208-3.642.864.879-3.549-.228-.364A9.583 9.583 0 012.4 12c0-5.293 4.307-9.6 9.6-9.6 5.294 0 9.6 4.307 9.6 9.6 0 5.294-4.306 9.6-9.6 9.6z" fillRule="evenodd"/>
              </svg>
              Send on WhatsApp
            </button>
          </div>
          <div className="tn-right">
            {[
              { icon:'🏪', t:'Kirana stores', n:'18,400+ reviews' },
              { icon:'🍽️', t:'Restaurants & Cafes', n:'9,200+ reviews' },
              { icon:'🏭', t:'Wholesale Businesses', n:'4,800+ reviews' },
            ].map((it,i) => (
              <div key={i} style={{
                display:'flex', alignItems:'center', gap:12, padding:'14px 16px',
                background:'var(--bg)', border:'1px solid var(--border)', borderRadius:'var(--radius)',
              }}>
                <span style={{fontSize:24}}>{it.icon}</span>
                <div>
                  <div style={{fontSize:14,fontWeight:700,color:'var(--ink)'}}>{it.t}</div>
                  <div style={{fontSize:12,color:'var(--ink-faint)'}}>{it.n}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
