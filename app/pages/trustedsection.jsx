'use client'
import { useEffect, useRef } from 'react'
import '../pages/designtrustedsection.css'

const BAR_HEIGHTS = [30, 45, 38, 60, 50, 72, 55, 80, 65, 90, 75, 88]

const MiniBars = () => (
  <div className="ts-mini-bars">
    {BAR_HEIGHTS.map((h, i) => (
      <div
        key={i}
        className={`ts-mini-bar ${i >= BAR_HEIGHTS.length - 3 ? 'hi' : ''}`}
        style={{ height: `${h}%` }}
      />
    ))}
  </div>
)

const CheckItem = ({ text }) => (
  <div className="ts-check-item">
    <div className="ts-check-icon">✓</div>
    <span>{text}</span>
  </div>
)

const TrustedSection = () => {
  const cellRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )
    cellRefs.current.forEach((el) => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const ref = (i) => (el) => { cellRefs.current[i] = el }

  return (
    <section className="ts-section" id="why-us">

      {/* ── HEADER ── */}
      <div className="ts-header">
        <div className="ts-header-left">
          <div className="ts-eyebrow">
            <span className="ts-eyebrow-dot" />
            Why Choose Us
          </div>
          <h2 className="ts-title">
            Why trust <em>Quality Billing</em><br />
            with your business?
          </h2>
        </div>
        <div className="ts-header-right">
          <p className="ts-header-desc">
            Quality Billing delivers the automation, flexibility, and global compliance infrastructure
            that modern businesses need — whether you're billing 100 customers or 10 million.
            Built to grow with you, not just work for you today.
          </p>
        </div>
      </div>

      {/* ── BENTO GRID ── */}
      <div className="ts-bento">

        {/* Row 1 */}

        {/* Cell 1 — Flexible Pricing */}
        <div className="ts-cell" ref={ref(0)}>
          <div className="ts-cell-icon">🎛️</div>
          <div className="ts-cell-title">Flexible pricing &amp; packaging</div>
          <div className="ts-cell-desc">
            Design, deploy, and iterate on any pricing model — flat rate, per-seat,
            usage-based, tiered, or hybrid — without touching your codebase.
          </div>
          <div className="ts-cell-tag teal">
            <span className="ts-cell-tag-dot" /> No-code config
          </div>
        </div>

        {/* Cell 2 — Subscription & Hybrid Billing */}
        <div className="ts-cell" ref={ref(1)}>
          <div className="ts-cell-icon">🔄</div>
          <div className="ts-cell-title">Subscription, milestone &amp; hybrid billing</div>
          <div className="ts-cell-desc">
            Handle any recurring model out of the box — monthly, annual, metered,
            project-based, or custom intervals. One engine handles it all.
          </div>
          <div className="ts-checklist">
            <CheckItem text="Auto-renew with smart retries" />
            <CheckItem text="Proration on plan changes" />
            <CheckItem text="Grandfathered plan support" />
          </div>
        </div>

        {/* Cell 3 — Recovery stat */}
        <div className="ts-cell" ref={ref(2)}>
          <div className="ts-cell-icon">📉</div>
          <div className="ts-cell-title">Smart dunning &amp; revenue recovery</div>
          <div className="ts-cell-stat">35%</div>
          <div className="ts-cell-stat-sub">average failed payment recovery rate</div>
          <div className="ts-cell-desc" style={{ marginTop: 8 }}>
            Intelligent retry sequencing, card updater, and localized email reminders
            work together to silently recover revenue you'd otherwise lose.
          </div>
        </div>

        {/* Row 2 */}

        {/* Cell 4 — Tax & E-Invoicing */}
        <div className="ts-cell" ref={ref(3)}>
          <div className="ts-cell-icon">🧾</div>
          <div className="ts-cell-title">E-invoicing &amp; global tax compliance</div>
          <div className="ts-cell-desc">
            We calculate, collect, and remit VAT, GST, and sales tax across 200+
            jurisdictions. You never file a tax return for digital sales again.
          </div>
          <div className="ts-cell-tag green">
            <span className="ts-cell-tag-dot" /> 200+ jurisdictions
          </div>
        </div>

        {/* Cell 5 — Global Payments */}
        <div className="ts-cell" ref={ref(4)}>
          <div className="ts-cell-icon">🌍</div>
          <div className="ts-cell-title">Global payments orchestration</div>
          <div className="ts-cell-desc">
            Process payments locally in 130+ currencies, route intelligently across
            40+ payment gateway connectors to maximize approval rates worldwide.
          </div>
          <MiniBars />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
            {['Jan','Mar','May','Jul','Sep','Nov'].map(m => (
              <span key={m} style={{ fontSize: '0.52rem', color: '#d1d5db' }}>{m}</span>
            ))}
          </div>
        </div>

        {/* Cell 6 — API First */}
        <div className="ts-cell" ref={ref(5)}>
          <div className="ts-cell-icon">🔗</div>
          <div className="ts-cell-title">API-first &amp; built to scale</div>
          <div className="ts-cell-desc">
            Every feature accessible via REST API or GraphQL. Real-time webhooks keep
            your CRM, ERP, and data warehouse in perfect sync without polling.
          </div>
          <div className="ts-checklist">
            <CheckItem text="REST API + GraphQL support" />
            <CheckItem text="Real-time event webhooks" />
            <CheckItem text="99.9% uptime infrastructure" />
          </div>
        </div>

        {/* Row 3 */}

        {/* Cell 7 — Merchant of Record */}
        <div className="ts-cell" ref={ref(6)}>
          <div className="ts-cell-icon">🏛️</div>
          <div className="ts-cell-title">Merchant of record — we own the liability</div>
          <div className="ts-cell-desc">
            Quality Billing acts as the legal seller of record in every market.
            We handle regulatory audits, payment disputes, and compliance
            obligations — so your legal team doesn't have to.
          </div>
          <div className="ts-cell-tag amber">
            <span className="ts-cell-tag-dot" /> Zero compliance overhead
          </div>
        </div>

        {/* Cell 8 — Fraud Protection */}
        <div className="ts-cell" ref={ref(7)}>
          <div className="ts-cell-icon">🛡️</div>
          <div className="ts-cell-title">Enterprise-grade fraud protection</div>
          <div className="ts-cell-stat" style={{ fontSize: '1.7rem' }}>99.1%</div>
          <div className="ts-cell-stat-sub">fraud block rate across all transactions</div>
          <div className="ts-cell-desc" style={{ marginTop: 8 }}>
            ML-powered risk scoring, 3D Secure support, and chargeback dispute
            management built directly into every checkout and billing event.
          </div>
        </div>

        {/* Cell 9 — CTA */}
        <div className="ts-cell ts-cell-cta" ref={ref(8)}>
          <div className="ts-cta-label">Ready to switch?</div>
          <div className="ts-cta-text">
            See Quality Billing<br />in action
          </div>
          <button className="ts-cta-btn">
            Tour the platform <span className="ts-cta-arrow">→</span>
          </button>
        </div>

      </div>
    </section>
  )
}

export default TrustedSection;