import './ImageStrip.css';

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop',
    alt: 'Shop owner billing at counter',
    label: 'At the counter',
  },
  {
    src: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=500&q=80&fit=crop',
    alt: 'Barcode scanning a product',
    label: 'Scan to bill',
  },
  {
    src: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&q=80&fit=crop',
    alt: 'UPI payment on smartphone',
    label: 'Pay via UPI',
  },
  {
    src: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=500&q=80&fit=crop',
    alt: 'Shop inventory shelves',
    label: 'Stock always right',
  },
  {
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80&fit=crop',
    alt: 'Business analytics on laptop',
    label: 'Smart reports',
  },
  {
    src: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=500&q=80&fit=crop',
    alt: 'Grocery store kirana shop',
    label: 'Kirana stores',
  },
];

export default function ImageStrip() {
  return (
    <section className="img-strip">
      <div className="container">
        <div className="img-strip__header">
          <div className="label-chip">REAL SHOPS. REAL RESULTS.</div>
          <h2 className="section-title">Built for every<br/>Indian shop owner.</h2>
          <p className="section-sub">
            From kirana stores in Pune to wholesale dealers in Chennai — Smart Billing works everywhere.
          </p>
        </div>

        <div className="img-strip__grid">
          {photos.map((p, i) => (
            <div key={i} className="img-strip__item">
              <div className="img-strip__img-wrap">
                <img src={p.src} alt={p.alt} loading="lazy" />
                <div className="img-strip__label">{p.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats row under photos */}
        <div className="img-strip__stats">
          {[
            { num: '50,000+', label: 'Active shop owners' },
            { num: '1 Crore+', label: 'Invoices generated' },
            { num: '₹500 Cr+', label: 'Transactions processed' },
            { num: '4.9 / 5', label: 'Average app rating' },
          ].map((s, i) => (
            <div key={i} className="img-strip__stat">
              <div className="img-strip__stat-num">{s.num}</div>
              <div className="img-strip__stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
