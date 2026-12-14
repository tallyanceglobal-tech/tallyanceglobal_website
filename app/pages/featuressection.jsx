"use client";
import { useEffect, useRef } from 'react'
import '../pages/designfeaturessection.css'

const SERVICES = [
  { icon: '🔄', name: 'Subscription Management', desc: 'Manage the full lifecycle of recurring subscriptions — from signup to cancellation.' },
  { icon: '💳', name: 'Recurring Billing', desc: 'Automate billing on any cycle: weekly, monthly, annual, or fully custom intervals.' },
  { icon: '🌍', name: 'Global Payments', desc: 'Accept payments in 130+ currencies with local processing for higher approval rates.' },
  { icon: '🧾', name: 'Merchant of Record', desc: 'We handle all regulatory, tax, and compliance complexity on your behalf globally.' },
  { icon: '🛡️', name: 'Fraud & Risk Management', desc: 'ML-powered risk scoring blocks bad actors and cuts chargebacks before they happen.' },
  { icon: '🏷️', name: 'Branded Checkout', desc: 'Fully customizable checkout flows embedded directly into your product or site.' },
  { icon: '📊', name: 'Revenue Analytics', desc: 'Crystal-clear dashboards for MRR, ARR, churn, and new activations — always live.' },
  { icon: '📉', name: 'Smart Dunning', desc: 'Recover up to 35% of failed payments with intelligent retry logic and card updater.' },
  { icon: '🔗', name: 'Webhooks & APIs', desc: 'Real-time event payloads for every billing lifecycle event. Build anything on top.' },
  { icon: '🌐', name: 'VAT Management', desc: 'Automatic VAT calculation, collection, and remittance across every jurisdiction.' },
  { icon: '⏸️', name: 'Subscription Pausing', desc: 'Let users pause and auto-resume instead of cancelling — reduce churn passively.' },
  { icon: '🎟️', name: 'Coupon & Promos', desc: 'Time-limited discounts, trial extensions, and referral codes with zero dev work.' },
  { icon: '📦', name: 'SaaS Commerce', desc: 'End-to-end commerce infrastructure built specifically for SaaS go-to-market.' },
  { icon: '🔒', name: 'Tax Compliance', desc: 'All global taxes filed on time, every time. No accountant needed on your side.' },
  { icon: '💡', name: 'Custom Billing Logic', desc: 'Build advanced usage-based, seat-based, or hybrid pricing on top of our engine.' },
  { icon: '📈', name: 'MRR & ARR Tracking', desc: 'Know your numbers: monthly and annual recurring revenue updated in real time.' },
  { icon: '🤝', name: 'Affiliate Network', desc: 'Recruit and pay affiliates automatically with flexible commission structures.' },
  { icon: '🏢', name: 'Enterprise Scale', desc: 'Handles millions of subscribers with 99.9% uptime SLA and dedicated support.' },
  { icon: '📱', name: 'Self-Service Portal', desc: 'Customers manage their own billing, plans, and payment methods without tickets.' },
  { icon: '❄️', name: 'Snowflake Integration', desc: 'Pipe raw billing data directly into Snowflake, Tableau, or any BI tool you use.' },
]

const BAR_HEIGHTS = [30, 55, 42, 65, 48, 72, 58, 80, 62, 90, 70, 84]

const MiniLineChart = () => (
  <div className="mock-chart">
    <div className="mock-chart-header">
      <span className="mock-chart-title">Revenue Growth</span>
      <span className="mock-chart-badge">↑ 28.4% MoM</span>
    </div>
    <div className="mock-line-area">
      <svg className="mock-line-svg" viewBox="0 0 300 56" preserveAspectRatio="none">
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fc6d00" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#fc6d00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="mock-fill-path" d="M0,48 C30,42 55,38 80,30 C110,20 130,25 160,16 C190,8 220,14 250,6 C270,2 285,4 300,2 L300,56 L0,56 Z" />
        <path className="mock-line-path" d="M0,48 C30,42 55,38 80,30 C110,20 130,25 160,16 C190,8 220,14 250,6 C270,2 285,4 300,2" />
      </svg>
    </div>
    <div className="mock-chart-months">
      {['Jan','Feb','Mar','Apr','May','Jun','Jul'].map(m => <span key={m}>{m}</span>)}
    </div>
  </div>
)

const MiniBars = () => (
  <div className="mock-mini-bars">
    {BAR_HEIGHTS.map((h, i) => (
      <div
        key={i}
        className={`mock-bar ${i === BAR_HEIGHTS.length - 1 ? 'hi' : ''}`}
        style={{ height: `${h}%` }}
      />
    ))}
  </div>
)

const FeatureSection = () => {
  const cardRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    cardRefs.current.forEach((el) => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const addRef = (i) => (el) => { cardRefs.current[i] = el }

  return (
    <section className="fs-section" id="features">

      {/* ── HEADER ── */}
      <div className="fs-header">
        <div className="fs-eyebrow">
          <span className="fs-eyebrow-line" />
          What We Offer
        </div>
        <h2 className="fs-title">
          Explore the features of<br />
          <em>Tallyance Global</em>
        </h2>
        <p className="fs-subtitle">
          From subscription management to global tax compliance,
          every tool you need to run billing at scale — in one platform.
        </p>
      </div>

      {/* ── BENTO GRID ── */}
      <div className="fs-bento">

        {/* ── CARD A — Subscription Dashboard (wide left) ── */}
        <div className="fs-card fs-card-a" ref={addRef(0)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[0].icon}</div>
            <div className="fs-card-label">Core</div>
            <div className="fs-card-title">{SERVICES[0].name}</div>
            <div className="fs-card-desc">{SERVICES[0].desc}</div>
          </div>
          <div className="mock-dash">
            <div className="mock-dash-bar">
              <div className="mock-dash-bar-dots">
                <div className="mock-dot r" /><div className="mock-dot y" /><div className="mock-dot g" />
              </div>
              <span className="mock-dash-label">TG · LIVE</span>
            </div>
            <div className="mock-dash-body">
              <div className="mock-metric-row">
                <div className="mock-metric">
                  <div className="mock-metric-label">Active Subs</div>
                  <div className="mock-metric-val accent">12,840</div>
                </div>
                <div className="mock-metric">
                  <div className="mock-metric-label">MRR</div>
                  <div className="mock-metric-val">$84.2K</div>
                </div>
                <div className="mock-metric">
                  <div className="mock-metric-label">Churn</div>
                  <div className="mock-metric-val green">1.2%</div>
                </div>
              </div>
              <MiniBars />
            </div>
          </div>
        </div>

        {/* ── CARD B — Revenue Analytics (wide right) ── */}
        <div className="fs-card fs-card-b" ref={addRef(1)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[6].icon}</div>
            <div className="fs-card-label">Analytics</div>
            <div className="fs-card-title">{SERVICES[6].name}</div>
            <div className="fs-card-desc">{SERVICES[6].desc}</div>
          </div>
          <MiniLineChart />
        </div>

        {/* ── CARD C — Recurring Billing ── */}
        <div className="fs-card fs-card-c" ref={addRef(2)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[1].icon}</div>
            <div className="fs-card-label">Billing</div>
            <div className="fs-card-title">{SERVICES[1].name}</div>
            <div className="fs-card-desc">{SERVICES[1].desc}</div>
            <div className="mock-tag-cloud">
              {['Weekly', 'Monthly', 'Annual', 'Custom'].map(t => (
                <span className="mock-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── CARD D — Smart Dunning — big number ── */}
        <div className="fs-card fs-card-d" ref={addRef(3)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[7].icon}</div>
            <div className="fs-card-label">Recovery</div>
            <div className="fs-card-title">{SERVICES[7].name}</div>
            <div className="mock-big-num"><em>35</em>%</div>
            <div className="mock-big-sub">avg. failed payment recovery</div>
            <div className="fs-card-desc" style={{ marginTop: 6 }}>{SERVICES[7].desc}</div>
          </div>
        </div>

        {/* ── CARD E — Fraud & Risk ── */}
        <div className="fs-card fs-card-e" ref={addRef(4)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[4].icon}</div>
            <div className="fs-card-label">Security</div>
            <div className="fs-card-title">{SERVICES[4].name}</div>
            <div className="fs-card-desc">{SERVICES[4].desc}</div>
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="mock-status-pill green"><span className="mock-pulse-dot" /> Fraud Blocked: 99.1%</div>
              <div className="mock-status-pill blue"><span className="mock-pulse-dot" /> Risk Score: Low</div>
              <div className="mock-status-pill orange"><span className="mock-pulse-dot" /> Chargeback Win: 73%</div>
            </div>
          </div>
        </div>

        {/* ── CARD F — Billing Workflow (wide) ── */}
        <div className="fs-card fs-card-f" ref={addRef(5)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[12].icon}</div>
            <div className="fs-card-label">Commerce</div>
            <div className="fs-card-title">{SERVICES[12].name}</div>
            <div className="fs-card-desc">{SERVICES[12].desc}</div>
          </div>
          <div className="mock-flow">
            {[
              { label: '① Signup', cls: 'done' },
              { label: '→', cls: 'arrow' },
              { label: '② Trial Start', cls: 'done' },
              { label: '→', cls: 'arrow' },
              { label: '③ First Charge', cls: 'active' },
              { label: '→', cls: 'arrow' },
              { label: '④ Auto-Renew', cls: '' },
              { label: '→', cls: 'arrow' },
              { label: '⑤ Upgrade', cls: '' },
              { label: '→', cls: 'arrow' },
              { label: '⑥ Invoice Sent', cls: '' },
            ].map((s, i) =>
              s.cls === 'arrow'
                ? <span key={i} className="mock-flow-arrow">{s.label}</span>
                : <div key={i} className={`mock-flow-step ${s.cls}`}>{s.label}</div>
            )}
          </div>
        </div>

        {/* ── CARD G — Recent Transactions (medium) ── */}
        <div className="fs-card fs-card-g" ref={addRef(6)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[2].icon}</div>
            <div className="fs-card-label">Payments</div>
            <div className="fs-card-title">{SERVICES[2].name}</div>
            <div className="fs-card-desc">{SERVICES[2].desc}</div>
          </div>
          <div className="mock-txn-list">
            {[
              { initials: 'NK', color: '#fc6d00', bg: '#fff4ea', name: 'NucleoStack', sub: 'Annual Pro', amt: '+$1,200', neg: false },
              { initials: 'KS', color: '#22c55e', bg: '#f0fdf4', name: 'Kira SaaS', sub: 'Monthly Team', amt: '+$349', neg: false },
              { initials: 'VX', color: '#f87171', bg: '#fff1f2', name: 'Vortex.io', sub: 'Payment failed', amt: '-$89', neg: true },
              { initials: 'GL', color: '#fb923c', bg: '#fff7ed', name: 'GridBase', sub: 'Starter Plan', amt: '+$49', neg: false },
            ].map((t) => (
              <div className="mock-txn" key={t.name}>
                <div className="mock-txn-left">
                  <div className="mock-txn-avatar" style={{ background: t.bg, color: t.color }}>{t.initials}</div>
                  <div>
                    <div className="mock-txn-name">{t.name}</div>
                    <div className="mock-txn-sub">{t.sub}</div>
                  </div>
                </div>
                <div className={`mock-txn-amt ${t.neg ? 'neg' : ''}`}>{t.amt}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CARD H — VAT Management (small) ── */}
        <div className="fs-card fs-card-h" ref={addRef(7)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[9].icon}</div>
            <div className="fs-card-label">Tax</div>
            <div className="fs-card-title">{SERVICES[9].name}</div>
            <div className="fs-card-desc">{SERVICES[9].desc}</div>
            <div className="mock-big-num" style={{ fontSize: '1.8rem' }}><em>200</em>+</div>
            <div className="mock-big-sub">jurisdictions covered</div>
          </div>
        </div>

        {/* ── CARD I — Webhooks & APIs (small) ── */}
        <div className="fs-card fs-card-i" ref={addRef(8)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[8].icon}</div>
            <div className="fs-card-label">Developer</div>
            <div className="fs-card-title">{SERVICES[8].name}</div>
            <div className="fs-card-desc">{SERVICES[8].desc}</div>
            <div className="mock-tag-cloud">
              {['REST API', 'GraphQL', 'Webhooks', 'SDK'].map(t => (
                <span className="mock-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── CARD J — Subscription Pausing (small) ── */}
        <div className="fs-card fs-card-j" ref={addRef(9)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[10].icon}</div>
            <div className="fs-card-label">Retention</div>
            <div className="fs-card-title">{SERVICES[10].name}</div>
            <div className="fs-card-desc">{SERVICES[10].desc}</div>
            <div style={{ marginTop: 8 }}>
              <div className="mock-status-pill blue"><span className="mock-pulse-dot" /> 3,210 paused · auto-resume</div>
            </div>
          </div>
        </div>

        {/* ── CARD K — Self-Service Portal (small) ── */}
        <div className="fs-card fs-card-k" ref={addRef(10)}>
          <div className="fs-card-body">
            <div className="fs-card-icon">{SERVICES[18].icon}</div>
            <div className="fs-card-label">Customer</div>
            <div className="fs-card-title">{SERVICES[18].name}</div>
            <div className="fs-card-desc">{SERVICES[18].desc}</div>
            <div className="mock-tag-cloud">
              {['Upgrade', 'Pause', 'Update Card', 'History'].map(t => (
                <span className="mock-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default FeatureSection;