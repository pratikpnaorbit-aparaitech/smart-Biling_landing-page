import './Hero.css';

const tickers = [
  'Smart POS Billing','GST Invoicing','Barcode Scanning','Inventory Management',
  'WhatsApp Invoice','Expense Tracking','Sales Reports','Customer Management',
  'Offline Billing','UPI Payments','Multi-Store Support','Cloud Backup',
];

export default function Hero() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
  const double = [...tickers, ...tickers];

  return (
    <section id="home" className="hero">
      {/* Ticker */}
      <div className="hero__ticker-wrap">
        <div className="hero__ticker-track">
          {double.map((t,i) => (
            <span key={i} className="ticker-item">
              {t}<span className="ticker-dot"/>
            </span>
          ))}
        </div>
      </div>

      <div className="container hero__content">
        {/* Left */}
        <div className="hero__left">
          <div className="hero__eyebrow">
            <div className="eyebrow-pill">
              <span className="live-dot"/>
              Trusted by 50,000+ businesses
            </div>
          </div>

          <h1 className="hero__title">
            Simplify Your<br/>
            Business with<br/>
            <span className="green">Smart Billing.</span>
          </h1>

          <p className="hero__desc">
            Create GST invoices in seconds, manage inventory, track expenses
            and grow your business — all from one platform built for Indian shops.
          </p>

          <div className="hero__actions">
            <button className="btn-green btn-green-lg" onClick={() => go('pricing')}>
              Start free trial
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="btn-outline btn-outline-sm" onClick={() => go('features')}>
              Explore features
            </button>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <strong>₹0</strong> to start · 7-day trial
            </div>
            <span className="meta-sep">·</span>
            <div className="hero__meta-item">
              <strong>No</strong> credit card needed
            </div>
            <span className="meta-sep">·</span>
            <div className="hero__meta-item">
              Works <strong>offline</strong> too
            </div>
          </div>
        </div>

        {/* Right — App mockup */}
        <div className="hero__right">
          <div className="hero__mockup">
            {/* Floating card top-left */}
            <div className="float-card float-card--1">
              <div className="fc-label">Today's Revenue</div>
              <div className="fc-val">₹24,500</div>
              <div className="fc-sub">↑ 18% from yesterday</div>
            </div>

            {/* Main screen */}
            <div className="app-screen">
              <div className="app-screen__topbar">
                <span className="app-topbar-logo">⚡ Smart Billing</span>
                <span className="app-topbar-date">31 Dec 2026</span>
              </div>

              <div className="app-screen__stats">
                {[
                  { label:'Total Sales', val:'₹1,24,500', badge:'+23%' },
                  { label:'Invoices Today', val:'342', badge:'+12%' },
                  { label:'Customers', val:'1,280', badge:'+8%' },
                  { label:'Pending Dues', val:'₹8,400', badge:'3 bills' },
                ].map((s,i) => (
                  <div key={i} className="app-stat">
                    <div className="app-stat__label">{s.label}</div>
                    <div className="app-stat__val">{s.val}</div>
                    <div className="app-stat__badge">↑ {s.badge}</div>
                  </div>
                ))}
              </div>

              <div className="app-screen__bills">
                <div className="bills-head">Recent Invoices</div>
                {[
                  { name:'Ramesh Kirana', sub:'INV #1043 · GST', amt:'₹4,200', paid:true, color:'#16a34a' },
                  { name:'Priya Traders', sub:'INV #1044 · GST', amt:'₹8,750', paid:false, color:'#f59e0b' },
                  { name:'Suresh Mart',   sub:'INV #1045 · GST', amt:'₹2,100', paid:true, color:'#06b6d4' },
                ].map((b,i) => (
                  <div key={i} className="bill-row">
                    <div className="bill-av" style={{background:b.color}}>{b.name[0]}</div>
                    <div className="bill-info">
                      <div className="bill-name">{b.name}</div>
                      <div className="bill-sub">{b.sub}</div>
                    </div>
                    <div style={{textAlign:'right'}}>
                      <div className="bill-amt">{b.amt}</div>
                      {b.paid ? <span className="badge-paid">Paid</span> : <span className="badge-pend">Pending</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating card bottom-right */}
            <div className="float-card float-card--2">
              <div className="fc-label">Invoice sent via</div>
              <div className="fc-wa">WhatsApp ✓</div>
              <div className="fc-sub" style={{marginTop:6}}>Delivered instantly</div>
            </div>
          </div>
        </div>
      </div>

      <hr className="section-divider"/>
    </section>
  );
}
