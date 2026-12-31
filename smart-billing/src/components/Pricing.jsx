import { useState } from 'react';
import './Pricing.css';

const plans = [
  {
    name: 'Free Trial',
    badge: 'FREE TRIAL',
    desc: 'Try Smart Billing before choosing a paid plan.',
    price: { m: 0, y: 0 },
    period: '/ 7 days',
    cta: 'Start free trial',
    features: [
      { text:'Counter billing', on:true },
      { text:'GST billing', on:true },
      { text:'Sales reports', on:true },
      { text:'Stock management', on:true },
      { text:'UPI payments', on:true },
      { text:'WhatsApp sharing', on:false },
      { text:'Barcode scanning', on:false },
      { text:'Customer management', on:false },
    ],
  },
  {
    name: 'Starter',
    badge: null,
    desc: 'Everyday counter receipts, GST and stock for small shops.',
    price: { m: 499, y: 399 },
    period: '/month',
    origM: null,
    cta: 'Choose Starter',
    features: [
      { text:'Counter billing', on:true },
      { text:'GST billing', on:true },
      { text:'Sales reports', on:true },
      { text:'Stock management', on:true },
      { text:'UPI payments', on:true },
      { text:'WhatsApp sharing', on:true },
      { text:'Barcode scanning', on:true },
      { text:'Customer management', on:false },
    ],
  },
  {
    name: 'Growth',
    badge: 'MOST POPULAR',
    popular: true,
    desc: 'Counter billing with premium invoice styles, reports and analytics.',
    price: { m: 999, y: 799 },
    period: '/month',
    cta: 'Choose Growth',
    features: [
      { text:'Counter billing', on:true },
      { text:'GST billing', on:true },
      { text:'Sales reports', on:true },
      { text:'Stock management', on:true },
      { text:'UPI payments', on:true },
      { text:'WhatsApp sharing', on:true },
      { text:'Barcode scanning', on:true },
      { text:'Customer management', on:true },
    ],
  },
  {
    name: 'Business Pro',
    badge: null,
    desc: 'Advanced reports, multi-counter and priority support for large businesses.',
    price: { m: 1999, y: 1599 },
    period: '/month',
    cta: 'Choose Pro',
    features: [
      { text:'Counter billing', on:true },
      { text:'GST billing', on:true },
      { text:'Advanced reports', on:true },
      { text:'Unlimited stock', on:true },
      { text:'UPI payments', on:true },
      { text:'WhatsApp sharing', on:true },
      { text:'Barcode scanning', on:true },
      { text:'Dedicated support', on:true },
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="pricing__header">
          <div className="label-chip">PRICING</div>
          <h2 className="section-title">Simple plans.<br/>Monthly or yearly.</h2>
          <p className="section-sub">Start with a 7-day free trial. No credit card required.</p>

          <div className="pricing__toggle">
            <span className={!yearly?'on':''}>Monthly</span>
            <button className={`toggle-track ${yearly?'on':''}`} onClick={() => setYearly(!yearly)}>
              <span className="toggle-knob"/>
            </button>
            <span className={yearly?'on':''}>
              Yearly
              <span className="save-chip">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="pricing__grid">
          {plans.map((p,i) => (
            <div key={i} className={`plan-card ${p.popular?'popular':''}`}>
              {p.badge && <div className="plan-badge">{p.badge}</div>}
              <div className="plan-name">{p.name}</div>
              <div className="plan-desc">{p.desc}</div>

              <div className="plan-price">
                {yearly && p.price.m > 0 && (
                  <div className="price-orig">₹{p.price.m}/month</div>
                )}
                <div className="price-row">
                  <span className="price-sym">₹</span>
                  <span className="price-num">{yearly ? p.price.y : p.price.m}</span>
                  <span className="price-per">{p.period}</span>
                </div>
                {yearly && p.price.m > 0 && (
                  <div className="price-save">Save ₹{(p.price.m - p.price.y) * 12}/year</div>
                )}
              </div>

              <hr className="plan-divider"/>

              <ul className="plan-features">
                {p.features.map((f,j) => (
                  <li key={j} className={!f.on?'off':''}>
                    {f.on
                      ? <span className="feat-check">✓</span>
                      : <span className="feat-cross">—</span>
                    }
                    {f.text}
                  </li>
                ))}
              </ul>

              <button className="plan-cta" onClick={() => go('contact')}>{p.cta}</button>
            </div>
          ))}
        </div>

        <p className="pricing__note">
          🔒 All plans include SSL security and automatic backups. &nbsp;
          <a href="#" onClick={e=>{e.preventDefault();go('faq');}}>See full feature comparison →</a>
        </p>
      </div>
    </section>
  );
}
