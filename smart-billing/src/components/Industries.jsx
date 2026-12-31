import { useState } from 'react';
import './Industries.css';

const Check = ({ text }) => (
  <div className="check-item"><span className="check-icon">✓</span>{text}</div>
);

const industries = [
  {
    icon:'🛒', name:'Kirana & Grocery',
    desc:'Hundreds of packets, regular customers on credit, a queue at the counter — Smart Billing handles it all.',
    checks:['Scan a packet and the saved price fills in','Track every customer\'s dues and credit','Low stock shows before the shelf is empty'],
    vis:[{l:'Today\'s Revenue',v:'₹18,400'},{l:'Bills Today',v:'142'},{l:'Low Stock Items',v:'4 items'},{l:'Pending Dues',v:'₹3,200'}],
  },
  {
    icon:'🏪', name:'Retail Shops',
    desc:'Fast POS billing for clothing, footwear, electronics and all retail formats with style-wise inventory.',
    checks:['Item variants — size, colour, model','Barcode scanning for fast billing','GST invoice with your shop logo'],
    vis:[{l:'Units Sold Today',v:'328'},{l:'Top Product',v:'Blue Jeans'},{l:'Return Bills',v:'2'},{l:'Net Revenue',v:'₹42,100'}],
  },
  {
    icon:'🏬', name:'Supermarkets',
    desc:'Multi-counter, high-volume billing with centralised inventory and staff access control.',
    checks:['Multi-counter support','Staff roles and permissions','Consolidated daily sales report'],
    vis:[{l:'Active Counters',v:'3'},{l:'Total Bills',v:'890'},{l:'Revenue',v:'₹1,24,500'},{l:'GST Collected',v:'₹11,200'}],
  },
  {
    icon:'🍽️', name:'Restaurants & Cafes',
    desc:'Table-wise KOT, quick service billing and daily collection reports for restaurants and cafes.',
    checks:['Table-wise order management','KOT printing to kitchen','Split bill and payment options'],
    vis:[{l:'Tables Active',v:'12'},{l:'Orders Today',v:'186'},{l:'Avg Bill',v:'₹340'},{l:'Revenue',v:'₹63,240'}],
  },
  {
    icon:'🧁', name:'Bakeries',
    desc:'Item-wise pricing, daily production tracking and fast counter billing for bakery businesses.',
    checks:['Daily production and sale tracking','Item-wise revenue reports','Home delivery billing support'],
    vis:[{l:'Items Baked',v:'240 pcs'},{l:'Sold Today',v:'218 pcs'},{l:'Wastage',v:'22 pcs'},{l:'Revenue',v:'₹12,800'}],
  },
  {
    icon:'🏭', name:'Wholesale',
    desc:'Bulk invoicing, party ledger and credit management for wholesale distributors and traders.',
    checks:['Bulk invoice with item-wise GST','Party-wise credit ledger','Outstanding dues and payment tracking'],
    vis:[{l:'Parties Billed',v:'28'},{l:'Total Value',v:'₹8,40,000'},{l:'Credit Issued',v:'₹1,20,000'},{l:'Recovered',v:'₹95,000'}],
  },
  {
    icon:'🏥', name:'Medical Shops',
    desc:'Drug inventory, batch tracking, expiry alerts and prescription billing for pharmacies.',
    checks:['Batch and expiry date tracking','Drug regulatory compliance billing','Prescription records per customer'],
    vis:[{l:'Stock Items',v:'1,840'},{l:'Expiring Soon',v:'12 items'},{l:'Bills Today',v:'94'},{l:'Revenue',v:'₹22,100'}],
  },
];

export default function Industries() {
  const [active, setActive] = useState(0);
  const ind = industries[active];
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });

  return (
    <section className="industries">
      <div className="container">
        <div className="industries__header">
          <div className="label-chip">MADE FOR YOUR SHOP</div>
          <h2 className="section-title">From kirana<br/>to wholesale.</h2>
          <p className="section-sub">Smart Billing adapts to your business type. Pick yours.</p>
        </div>

        <div className="industries__tabs">
          {industries.map((ind,i) => (
            <button key={i} className={`ind-tab ${active===i?'active':''}`} onClick={() => setActive(i)}>
              {ind.icon} {ind.name}
            </button>
          ))}
        </div>

        <div className="industry-panel">
          <div>
            <div style={{fontSize:40,marginBottom:14}}>{ind.icon}</div>
            <div className="ind-panel__title">{ind.name}</div>
            <p className="ind-panel__desc">{ind.desc}</p>
            <div className="ind-checks">
              {ind.checks.map((c,i) => <Check key={i} text={c}/>)}
            </div>
            <button className="btn-green" onClick={() => go('pricing')}>Start free →</button>
            <div style={{marginTop:12,fontSize:12,color:'var(--ink-faint)'}}>Features and limits follow your plan.</div>
          </div>
          <div className="ind-panel__visual">
            <div className="ind-vis-head">Live snapshot</div>
            {ind.vis.map((v,i) => (
              <div key={i} className="ind-vis-row">
                <span>{v.l}</span>
                <span>{v.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
