import './Features.css';

const Check = ({ text }) => (
  <div className="check-item">
    <span className="check-icon">✓</span>
    {text}
  </div>
);

/* ── Unsplash image cards ── */
function ImgCard({ src, alt, caption, overlay }) {
  return (
    <div className="feat-img-wrap">
      <img src={src} alt={alt} className="feat-img" loading="lazy" />
      {overlay && <div className="feat-img-overlay">{overlay}</div>}
      {caption && <div className="feat-img-caption">{caption}</div>}
    </div>
  );
}

function PosVisual() {
  return (
    <div className="feat-visual-stack">
      {/* Real photo — cashier / POS counter */}
      <ImgCard
        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&fit=crop"
        alt="Shop owner at POS billing counter"
        caption="At the counter"
        overlay={
          <div className="feat-overlay-pill">
            <span>✓</span> GST Invoice #1043 — ₹208.95
          </div>
        }
      />
      {/* Mini UI card on top */}
      <div className="feat-mini-card">
        <div className="pos-topbar" style={{borderRadius:'8px 8px 0 0'}}>
          <span className="pos-title">New Bill — Ramesh Store</span>
          <span className="pos-total">3 items</span>
        </div>
        <div className="pos-items">
          {[
            { name:'Tata Salt 1kg',    qty:'2 × ₹22',  amt:'₹44'  },
            { name:'Surf Excel 500g',  qty:'1 × ₹115', amt:'₹115' },
            { name:'Parle-G Biscuit',  qty:'4 × ₹10',  amt:'₹40'  },
          ].map((it,i) => (
            <div key={i} className="pos-item">
              <div>
                <div className="pos-item-name">{it.name}</div>
                <div className="pos-item-qty">{it.qty}</div>
              </div>
              <div className="pos-item-amt">{it.amt}</div>
            </div>
          ))}
        </div>
        <div className="pos-footer">
          <div className="pos-gst">GST ₹9.95 · Total <strong>₹208.95</strong></div>
          <button className="pos-share">WhatsApp ✓</button>
        </div>
      </div>
    </div>
  );
}

function ScanVisual() {
  return (
    <div className="feat-visual-stack">
      {/* Real photo — barcode scanning */}
      <ImgCard
        src="https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=600&q=80&fit=crop"
        alt="Barcode scanner scanning product"
        caption="Scan to add stock"
        overlay={
          <div className="feat-overlay-pill">
            <span>📦</span> Tata Salt 1kg · ₹22 · 142 in stock
          </div>
        }
      />
      <div className="feat-mini-badge-row">
        <span className="feat-mini-badge feat-mini-badge--green">USB Scanner ✓</span>
        <span className="feat-mini-badge feat-mini-badge--green">Bluetooth ✓</span>
        <span className="feat-mini-badge feat-mini-badge--green">Phone Camera ✓</span>
      </div>
    </div>
  );
}

function PayVisual() {
  return (
    <div className="feat-visual-stack">
      {/* Real photo — UPI / phone payment */}
      <ImgCard
        src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80&fit=crop"
        alt="Customer paying via UPI on phone"
        caption="Pay via UPI instantly"
        overlay={
          <div className="feat-overlay-pill feat-overlay-pill--wa">
            <span>💬</span> Invoice sent on WhatsApp
          </div>
        }
      />
      <div className="feat-mini-badge-row">
        <span className="feat-mini-badge feat-mini-badge--green">UPI QR ✓</span>
        <span className="feat-mini-badge feat-mini-badge--green">Cash ✓</span>
        <span className="feat-mini-badge feat-mini-badge--green">Card ✓</span>
      </div>
    </div>
  );
}

function InvVisual() {
  return (
    <div className="feat-visual-stack">
      {/* Real photo — shop shelves / inventory */}
      <ImgCard
        src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&q=80&fit=crop"
        alt="Shop inventory shelves"
        caption="Real-time inventory"
        overlay={
          <div className="feat-overlay-pill feat-overlay-pill--warn">
            <span>⚠️</span> Surf Excel — only 4 units left
          </div>
        }
      />
      <div className="feat-card" style={{marginTop:0}}>
        <table className="inv-table">
          <thead>
            <tr><th>Product</th><th>Stock</th><th>Status</th></tr>
          </thead>
          <tbody>
            {[
              { name:'Tata Salt 1kg',    stock:'142',  cls:'stock-ok',  label:'In Stock'    },
              { name:'Surf Excel 500g',  stock:'4',    cls:'stock-low', label:'Low Stock'   },
              { name:'Parle-G 100g',     stock:'0',    cls:'stock-out', label:'Out of Stock'},
            ].map((r,i) => (
              <tr key={i}>
                <td>{r.name}</td>
                <td>{r.stock} units</td>
                <td><span className={`stock-pill ${r.cls}`}>{r.label}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReportVisual() {
  const bars = [55,70,45,85,60,90,75];
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  return (
    <div className="feat-visual-stack">
      {/* Real photo — business analytics on laptop */}
      <ImgCard
        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80&fit=crop"
        alt="Business analytics dashboard on laptop"
        caption="Business insights"
        overlay={
          <div className="feat-overlay-pill feat-overlay-pill--blue">
            <span>📈</span> Revenue up 23% this month
          </div>
        }
      />
      <div className="feat-card" style={{marginTop:0}}>
        <div style={{fontSize:12,fontWeight:700,color:'var(--ink-faint)',textTransform:'uppercase',letterSpacing:'0.8px',marginBottom:12}}>Weekly Sales</div>
        <div className="report-bars">
          {bars.map((h,i) => (
            <div key={i} className="report-col">
              <div className="report-bar" style={{height:`${h}%`}}/>
              <span>{days[i]}</span>
            </div>
          ))}
        </div>
        <div className="report-row"><span>This week</span><strong>₹1,24,500</strong></div>
        <div className="report-row"><span>GST collected</span><strong>₹11,204</strong></div>
      </div>
    </div>
  );
}

export default function Features() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="features__header">
          <div className="label-chip">WHAT IT DOES</div>
          <h2 className="section-title">Everything your shop needs<br/>to bill, in one app.</h2>
          <p className="section-sub">Billing, stock, GST and reports. On your phone and computer, even offline.</p>
        </div>

        {/* Row 1 — POS Billing + WhatsApp */}
        <div className="feature-row">
          <div className="feature-text">
            <div className="label-chip">AT THE COUNTER</div>
            <h3>Smart POS Billing &<br/>GST Invoicing</h3>
            <p>Create fully compliant GST invoices in under 10 seconds. Scan barcodes, tap items or type — bill your customers fast and move the queue.</p>
            <div className="feature-checks">
              <Check text="Auto CGST, SGST and IGST calculation" />
              <Check text="Barcode scan to add items instantly" />
              <Check text="Print 58mm thermal receipt or PDF" />
              <Check text="Share invoice on WhatsApp in one tap" />
            </div>
            <button className="btn-ghost" onClick={() => go('pricing')}>Start billing today →</button>
          </div>
          <div className="feature-visual"><PosVisual /></div>
        </div>

        {/* Row 2 — Barcode Scanning */}
        <div className="feature-row feature-row--reverse">
          <div className="feature-text">
            <div className="label-chip">SCAN TO BILL</div>
            <h3>Barcode Scanning<br/>that just works</h3>
            <p>Scan any barcode with a USB scanner, Bluetooth scanner or your phone camera. The saved price fills in automatically — no typing needed.</p>
            <div className="feature-checks">
              <Check text="Works with USB and Bluetooth scanners" />
              <Check text="Phone camera scanning included" />
              <Check text="Save barcodes once, reuse forever" />
              <Check text="Bulk barcode import via Excel" />
            </div>
            <button className="btn-ghost" onClick={() => go('pricing')}>Try barcode billing →</button>
          </div>
          <div className="feature-visual"><ScanVisual /></div>
        </div>

        {/* Row 3 — UPI / Payment */}
        <div className="feature-row">
          <div className="feature-text">
            <div className="label-chip">GET PAID INSTANTLY</div>
            <h3>UPI Payments &<br/>WhatsApp Invoices</h3>
            <p>Accept cash, UPI, GPay, PhonePe and card — all tracked automatically. Send the invoice to the customer on WhatsApp the moment the bill is done.</p>
            <div className="feature-checks">
              <Check text="UPI QR code printed on every bill" />
              <Check text="WhatsApp invoice sharing in one tap" />
              <Check text="Payment status tracked per invoice" />
              <Check text="Customer-wise payment history" />
            </div>
            <button className="btn-ghost" onClick={() => go('pricing')}>See payment features →</button>
          </div>
          <div className="feature-visual"><PayVisual /></div>
        </div>

        {/* Row 4 — Inventory */}
        <div className="feature-row feature-row--reverse">
          <div className="feature-text">
            <div className="label-chip">ON THE SHELF</div>
            <h3>Inventory Management<br/>that stays right</h3>
            <p>Every sale updates your stock automatically. Get low-stock alerts before the shelf is empty. Never lose a sale because you ran out.</p>
            <div className="feature-checks">
              <Check text="Real-time stock update on every bill" />
              <Check text="Low stock alerts before you run out" />
              <Check text="Bulk import products via Excel" />
              <Check text="HSN code and GST rate per product" />
            </div>
            <button className="btn-ghost" onClick={() => go('pricing')}>Manage your stock →</button>
          </div>
          <div className="feature-visual"><InvVisual /></div>
        </div>

        {/* Row 5 — Reports */}
        <div className="feature-row">
          <div className="feature-text">
            <div className="label-chip">IN THE BOOKS</div>
            <h3>Sales Reports &<br/>Business Insights</h3>
            <p>See your best-selling products, track daily revenue, monitor customer dues and download GST-ready reports — all from one dashboard.</p>
            <div className="feature-checks">
              <Check text="Daily, weekly and monthly sales reports" />
              <Check text="GSTR-1 and GSTR-3B summary export" />
              <Check text="Customer-wise purchase history" />
              <Check text="Expense tracking and profit analysis" />
            </div>
            <button className="btn-ghost" onClick={() => go('pricing')}>See your reports →</button>
          </div>
          <div className="feature-visual"><ReportVisual /></div>
        </div>

      </div>
    </section>
  );
}
