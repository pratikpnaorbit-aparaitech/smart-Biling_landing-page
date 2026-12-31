import { useState } from 'react';
import './Contact.css';

const PHONE   = '9110406075';
const EMAIL   = 'info@ai.aparaitech.org';
const ADDRESS = 'Hinjewadi, Pune, Maharashtra, India';
const WA_NUM  = '919110406075'; // WhatsApp format

export default function Contact() {
  const [form, setForm] = useState({ name:'', phone:'', email:'', business:'', message:'' });
  const [done, setDone] = useState(false);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();

    /* ── Send via WhatsApp ── */
    const waText = encodeURIComponent(
      `*New Enquiry — Smart Billing*\n\n` +
      `👤 Name: ${form.name}\n` +
      `📞 Phone: ${form.phone}\n` +
      `📧 Email: ${form.email}\n` +
      `🏪 Business: ${form.business || 'Not specified'}\n\n` +
      `💬 Message:\n${form.message || '(no message)'}`
    );
    window.open(`https://wa.me/${WA_NUM}?text=${waText}`, '_blank');

    /* ── Also open email client ── */
    const mailSubject = encodeURIComponent('Smart Billing Enquiry');
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nBusiness: ${form.business}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${mailSubject}&body=${mailBody}`;

    setDone(true);
    setTimeout(() => {
      setDone(false);
      setForm({ name:'', phone:'', email:'', business:'', message:'' });
    }, 5000);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__inner">

          {/* Left */}
          <div className="contact__left">
            <div className="label-chip">CONTACT US</div>
            <h2 className="section-title">Get in touch<br/>with our team.</h2>
            <p>Have questions about Smart Billing? Want a free demo for your shop? Our team is ready to help you get started today.</p>

            <div className="contact-items">
              <a className="contact-item contact-item--link"
                href={`https://wa.me/${WA_NUM}`} target="_blank" rel="noreferrer">
                <span className="ci-icon">📱</span>
                <div>
                  <div className="ci-label">Phone / WhatsApp</div>
                  <div className="ci-val">+91 {PHONE}</div>
                  <div className="ci-action">Tap to chat on WhatsApp →</div>
                </div>
              </a>

              <a className="contact-item contact-item--link"
                href={`mailto:${EMAIL}`}>
                <span className="ci-icon">📧</span>
                <div>
                  <div className="ci-label">Email</div>
                  <div className="ci-val">{EMAIL}</div>
                  <div className="ci-action">Send us an email →</div>
                </div>
              </a>

              <div className="contact-item">
                <span className="ci-icon">🕐</span>
                <div>
                  <div className="ci-label">Support Hours</div>
                  <div className="ci-val">Mon–Sat, 9 AM – 7 PM IST</div>
                </div>
              </div>

              <div className="contact-item">
                <span className="ci-icon">📍</span>
                <div>
                  <div className="ci-label">Address</div>
                  <div className="ci-val">{ADDRESS}</div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp CTA */}
            <a
              href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent('Hi! I want to know more about Smart Billing.')}`}
              target="_blank" rel="noreferrer"
              className="wa-quick-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.374 0 0 5.373 0 12c0 2.057.527 4.051 1.534 5.818L0 24l6.374-1.513A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.6a9.573 9.573 0 01-4.9-1.345l-.351-.208-3.642.864.879-3.549-.228-.364A9.583 9.583 0 012.4 12c0-5.293 4.307-9.6 9.6-9.6 5.294 0 9.6 4.307 9.6 9.6 0 5.294-4.306 9.6-9.6 9.6z" fillRule="evenodd"/>
              </svg>
              Chat with us on WhatsApp
            </a>
          </div>

          {/* Right — Form */}
          <div className="contact__form">
            {done ? (
              <div className="form-success">
                <div className="fs-icon">✅</div>
                <h4>Message Sent!</h4>
                <p>Your enquiry has been sent via WhatsApp and email. Our team will contact you within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="form-title">Send us an enquiry</div>
                <div className="form-sub">Fill the form — we'll reply via WhatsApp within a few hours.</div>
                <form onSubmit={submit}>
                  <div className="cf-row">
                    <div className="cf-group">
                      <label>Full Name *</label>
                      <input name="name" placeholder="Ramesh Kumar" value={form.name} onChange={change} required />
                    </div>
                    <div className="cf-group">
                      <label>Phone Number *</label>
                      <input name="phone" placeholder="+91 91104 06075" value={form.phone} onChange={change} required />
                    </div>
                  </div>
                  <div className="cf-group">
                    <label>Email Address *</label>
                    <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={change} required />
                  </div>
                  <div className="cf-group">
                    <label>Business Type</label>
                    <select name="business" value={form.business} onChange={change}>
                      <option value="">Select your business type</option>
                      <option>Kirana / Grocery Store</option>
                      <option>Retail Shop</option>
                      <option>Supermarket</option>
                      <option>Restaurant / Cafe</option>
                      <option>Bakery</option>
                      <option>Wholesale Business</option>
                      <option>Medical Shop</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="cf-group">
                    <label>Message</label>
                    <textarea name="message" placeholder="Tell us about your shop and what you need..." value={form.message} onChange={change} />
                  </div>
                  <button type="submit" className="cf-submit">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 2.057.527 4.051 1.534 5.818L0 24l6.374-1.513A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.6a9.573 9.573 0 01-4.9-1.345l-.351-.208-3.642.864.879-3.549-.228-.364A9.583 9.583 0 012.4 12c0-5.293 4.307-9.6 9.6-9.6 5.294 0 9.6 4.307 9.6 9.6 0 5.294-4.306 9.6-9.6 9.6z" fillRule="evenodd"/>
                    </svg>
                    Send via WhatsApp &amp; Email
                  </button>
                </form>
              </>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
