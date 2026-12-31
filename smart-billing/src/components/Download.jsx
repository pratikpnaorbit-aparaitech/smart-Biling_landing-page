import './Download.css';

const perms = [
  { icon:'🖨️', label:'Bluetooth Printer', desc:'Connect 58mm Bluetooth or USB printers.' },
  { icon:'📷', label:'Camera',            desc:'Scan barcodes and product photos.' },
  { icon:'👤', label:'Contacts',          desc:'Add customers from your phone book.' },
  { icon:'🎙️', label:'Microphone',        desc:'Voice entry to add stock and bills.' },
  { icon:'🔔', label:'Notifications',     desc:'Get sale alerts and stock reminders.' },
  { icon:'📍', label:'Location',          desc:'Only when a page asks for it.' },
];

export default function Download() {
  return (
    <section id="download" className="download">
      <div className="container">
        <div className="download__inner">
          {/* Left */}
          <div className="download__left">
            <div className="label-chip">DOWNLOAD THE APP</div>
            <h2 className="download__title">
              Smart Billing<br/>on your phone.
            </h2>
            <p className="download__desc">
              Billing, stock, customer dues and printing in one app.
              Works on Android, iPhone and your computer browser — even offline.
              Your phone asks for each permission only when you use that feature.
            </p>

            {/* Store buttons */}
            <div className="download__stores">
              {/* Google Play */}
              <a href="#" className="store-btn primary">
                <span className="store-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M3 3.5L13.5 12 3 20.5V3.5z" fill="#34d399"/>
                    <path d="M3 3.5l10.5 8.5-3.5 3.5L3 3.5z" fill="#86efac"/>
                    <path d="M3 20.5l7-7.5 3.5 3.5L3 20.5z" fill="#6ee7b7"/>
                    <path d="M13.5 12L21 7l-7.5 5z" fill="#a7f3d0"/>
                    <path d="M13.5 12L21 17l-7.5-5z" fill="#6ee7b7"/>
                  </svg>
                </span>
                <div className="store-text">
                  <small>Get it on</small>
                  <strong>Google Play</strong>
                </div>
              </a>

              {/* App Store */}
              <a href="#" className="store-btn primary">
                <span className="store-icon" style={{fontSize:26}}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                </span>
                <div className="store-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </div>
              </a>

              {/* APK */}
              <a href="#" className="store-btn">
                <span className="store-icon">📲</span>
                <div className="store-text">
                  <small>Direct download</small>
                  <strong>Download APK</strong>
                </div>
              </a>
            </div>

            <div className="download__apk">
              <span>Android 8+ · v2.4.1</span>
              <span>·</span>
              <a href="#" className="apk-link">Release notes →</a>
            </div>

            {/* Permissions */}
            <div className="download__perms">
              <div className="perms-title">App Permissions</div>
              <div className="perms-grid">
                {perms.map((p,i) => (
                  <div key={i} className="perm-item">
                    <span className="perm-icon">{p.icon}</span>
                    <div className="perm-text">
                      <strong>{p.label}</strong>
                      <span>{p.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Phone mockup + real photo */}
          <div className="download__right">
            <div style={{position:'relative'}}>
              <div className="version-badge">🤖 Android 8+ · v2.4.1</div>

              {/* Real photo behind phone */}
              <div className="download__photo-bg">
                <img
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=480&q=80&fit=crop"
                  alt="Person using billing app on smartphone"
                  loading="lazy"
                />
                <div className="download__photo-overlay"/>
              </div>

              <div className="phone-mockup">
                <div className="phone-notch"/>
                <div className="phone-screen">
                  <div className="phone-header">
                    <div className="phone-header-brand">⚡ Smart Billing</div>
                    <div className="phone-header-sub">My Shop · Today's summary</div>
                  </div>
                  <div className="phone-body">
                    <div className="phone-metric">
                      <div>
                        <div className="pm-label">Today's Revenue</div>
                        <div className="pm-val">₹18,400</div>
                      </div>
                      <span className="pm-badge">↑ 22%</span>
                    </div>
                    <div className="phone-metric">
                      <div>
                        <div className="pm-label">Bills Created</div>
                        <div className="pm-val">142</div>
                      </div>
                      <span className="pm-badge">↑ 10%</span>
                    </div>
                    <div style={{fontSize:11,fontWeight:700,color:'var(--ink-faint)',textTransform:'uppercase',letterSpacing:'0.6px',marginTop:4}}>
                      Recent Bills
                    </div>
                    {[
                      {n:'Ramesh Store',a:'₹440'},
                      {n:'Priya Cloth House',a:'₹2,100'},
                      {n:'Suresh Traders',a:'₹880'},
                    ].map((b,i)=>(
                      <div key={i} className="phone-bill-row">
                        <div className="pb-av">{b.n[0]}</div>
                        <div className="pb-name">{b.n}</div>
                        <div className="pb-amt">{b.a}</div>
                      </div>
                    ))}
                    <button className="phone-cta">+ New Bill</button>
                  </div>
                </div>
              </div>

              <div className="platform-badge">🌐 Also on Web & PC</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
