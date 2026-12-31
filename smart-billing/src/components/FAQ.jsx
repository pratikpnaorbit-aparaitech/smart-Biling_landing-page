import { useState } from 'react';
import './FAQ.css';

const faqs = [
  { q:'Can I create bills without internet?', a:'Yes. Smart Billing works fully offline. You can create bills, manage inventory and serve customers without an internet connection. All data syncs automatically when you reconnect.' },
  { q:'Does scanning always find the product price?', a:'Yes, once you save a product with its barcode, scanning that barcode fills the price and name automatically every time. You only enter it once.' },
  { q:'How does WhatsApp invoice sharing work?', a:'After creating a bill, tap the WhatsApp button. Smart Billing generates a professional PDF invoice and opens WhatsApp with the customer\'s number pre-filled. Send in one tap — no printing needed.' },
  { q:'Is Smart Billing GST compliant?', a:'Fully. Smart Billing auto-calculates CGST, SGST and IGST based on HSN codes and customer state. All invoices meet the latest GST requirements. You can also export GSTR-1 and GSTR-3B summaries.' },
  { q:'Will my thermal printer work with Smart Billing?', a:'Smart Billing supports 58mm thermal printers over Bluetooth and USB. The Android app connects directly. For web, printing works through a browser print dialog.' },
  { q:'Does reprinting a bill reduce stock again?', a:'No. Reprinting a saved bill never creates a new stock deduction. Stock is updated only when a new bill is confirmed, not on reprint.' },
  { q:'Are plans billed monthly and yearly?', a:'Both. Monthly plans let you pay each month. Yearly plans are billed once and save you 20%. You can switch between billing cycles from your account settings.' },
  { q:'How many users can I add?', a:'The Starter plan supports 1 user. Growth supports up to 3. Business Pro supports unlimited users with separate roles and permissions for staff and managers.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });

  return (
    <section id="faq" className="faq">
      <div className="container">
        <div className="faq__header">
          <div className="label-chip">FAQ</div>
          <h2 className="section-title">Answers before<br/>your first bill.</h2>
          <p className="section-sub">Common questions about billing, GST, inventory and the app.</p>
        </div>

        <div className="faq__list">
          {faqs.map((f,i) => (
            <div key={i} className={`faq-item ${open===i?'open':''}`}>
              <button className="faq-btn" onClick={() => setOpen(open===i?null:i)}>
                <span>{f.q}</span>
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{marginTop:32,display:'flex',alignItems:'center',gap:16,flexWrap:'wrap'}}>
          <span style={{fontSize:15,color:'var(--ink-muted)'}}>Still have a question?</span>
          <button className="btn-green" style={{fontSize:14,padding:'10px 20px'}} onClick={() => go('contact')}>
            Contact support →
          </button>
        </div>
      </div>
    </section>
  );
}
