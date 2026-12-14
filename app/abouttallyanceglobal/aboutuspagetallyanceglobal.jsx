'use client'
import { useEffect, useRef } from 'react'
import '../abouttallyanceglobal/designaboutuspage.css'
import Footer from '../pages/footersection'
import NewNavbar from '../pages/newnavbar'

/* ── Scroll-reveal hook ── */
const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/* ── SVG Illustrations ── */

const IllustrationBilling = () => (
  <svg viewBox="0 0 340 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 340 }}>
    <rect x="20" y="20" width="300" height="140" rx="12" fill="#f8f9fb" stroke="#e5e7eb" strokeWidth="1"/>
    <rect x="36" y="36" width="180" height="10" rx="4" fill="#e5e7eb"/>
    <rect x="36" y="54" width="120" height="8" rx="3" fill="#eef3fb"/>
    <rect x="36" y="70" width="140" height="8" rx="3" fill="#e5e7eb"/>
    <rect x="36" y="86" width="100" height="8" rx="3" fill="#eef3fb"/>
    <rect x="240" y="36" width="64" height="28" rx="7" fill="#002a6e" opacity="0.9"/>
    <rect x="248" y="44" width="48" height="4" rx="2" fill="white" opacity="0.7"/>
    <rect x="248" y="52" width="32" height="4" rx="2" fill="white" opacity="0.5"/>
    <rect x="36" y="112" width="268" height="1" fill="#e5e7eb"/>
    <rect x="36" y="124" width="60" height="7" rx="3" fill="#dcfce7"/>
    <rect x="104" y="124" width="60" height="7" rx="3" fill="#e0f2fe"/>
    <rect x="172" y="124" width="60" height="7" rx="3" fill="#fef9c3"/>
    <circle cx="264" cy="128" r="6" fill="#002a6e" opacity="0.15"/>
    <circle cx="282" cy="128" r="6" fill="#002a6e" opacity="0.3"/>
    <circle cx="300" cy="128" r="6" fill="#002a6e" opacity="0.6"/>
  </svg>
)

const IllustrationGlobe = () => (
  <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 300 }}>
    <circle cx="150" cy="100" r="70" stroke="#e5e7eb" strokeWidth="1.5" fill="#f8f9fb"/>
    <ellipse cx="150" cy="100" rx="30" ry="70" stroke="#e5e7eb" strokeWidth="1" fill="none"/>
    <line x1="80" y1="100" x2="220" y2="100" stroke="#e5e7eb" strokeWidth="1"/>
    <line x1="84" y1="74" x2="216" y2="74" stroke="#e5e7eb" strokeWidth="0.8"/>
    <line x1="84" y1="126" x2="216" y2="126" stroke="#e5e7eb" strokeWidth="0.8"/>
    <circle cx="112" cy="86" r="5" fill="#002a6e" opacity="0.7"/>
    <circle cx="170" cy="110" r="5" fill="#002a6e" opacity="0.7"/>
    <circle cx="148" cy="68" r="5" fill="#002a6e" opacity="0.7"/>
    <circle cx="190" cy="92" r="5" fill="#002a6e" opacity="0.5"/>
    <circle cx="130" cy="130" r="5" fill="#002a6e" opacity="0.5"/>
    <line x1="112" y1="86" x2="170" y2="110" stroke="#002a6e" strokeWidth="1" opacity="0.3" strokeDasharray="3 2"/>
    <line x1="148" y1="68" x2="190" y2="92" stroke="#002a6e" strokeWidth="1" opacity="0.3" strokeDasharray="3 2"/>
    <line x1="170" y1="110" x2="130" y2="130" stroke="#002a6e" strokeWidth="1" opacity="0.3" strokeDasharray="3 2"/>
  </svg>
)

const IllustrationProcess = () => (
  <svg viewBox="0 0 340 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 340 }}>
    {[0,1,2,3].map(i => (
      <g key={i}>
        <circle cx={42 + i * 86} cy="80" r="28" fill="#eef3fb" stroke="#e5e7eb" strokeWidth="1.5"/>
        <text x={42 + i * 86} y="85" textAnchor="middle" fontSize="13" fontWeight="700" fill="#002a6e">{i + 1}</text>
        {i < 3 && <line x1={70 + i * 86} y1="80" x2={114 + i * 86} y2="80" stroke="#e5e7eb" strokeWidth="1.5" strokeDasharray="4 3"/>}
      </g>
    ))}
  </svg>
)

const TallyanceGlobalAboutPage = () => {
  useReveal()

  const values = [
    { icon: '🎯', title: 'Precision First', desc: 'Every billing cycle, every tax line, every retry — executed with zero tolerance for error.' },
    { icon: '🌍', title: 'Global by Default', desc: 'Built from day one to handle the complexity of selling across every timezone and jurisdiction.' },
    { icon: '🤝', title: 'Merchant Partner', desc: "We don't just process payments — we take on legal and financial responsibility as your MoR." },
    { icon: '⚡', title: 'Developer Obsessed', desc: 'Every feature ships with a clean API, real-time webhooks, and documentation that actually helps.' },
    { icon: '🔒', title: 'Trust Through Transparency', desc: 'No hidden fees. No lock-in. Every metric — uptime, recovery rate, approval rate — is always visible.' },
    { icon: '📈', title: 'Revenue Intelligence', desc: 'MRR, ARR, churn, proration — every number you need to grow, surfaced in real time.' },
  ]

  const team = [
    { initials: 'RK', name: 'Rahul Kumar', role: 'CEO & Co-Founder', tag: 'Payments', bg: '#eef3fb', color: '#002a6e' },
    { initials: 'PS', name: 'Priya Sharma', role: 'CTO', tag: 'Engineering', bg: '#eff6ff', color: '#2563eb' },
    { initials: 'AM', name: 'Arjun Mehta', role: 'Head of Product', tag: 'Product', bg: '#fef9c3', color: '#ca8a04' },
    { initials: 'NK', name: 'Neha Kapoor', role: 'Head of Growth', tag: 'GTM', bg: '#eef3fb', color: '#2d62c4' },
  ]

  const steps = [
    { num: '01', title: 'Integrate Once', desc: 'Connect via our REST API or use the drop-in Store Builder Library — takes less than a day.' },
    { num: '02', title: 'Configure Billing', desc: 'Set up plans, pricing tiers, trial logic, and proration rules from the dashboard — no code.' },
    { num: '03', title: 'Go Live Globally', desc: 'Activate local payment methods, tax collection, and fraud protection across 200+ countries.' },
    { num: '04', title: 'Grow with Data', desc: 'Track MRR, ARR, and churn in real time. Export to Snowflake, Tableau, or any BI tool.' },
  ]

  return (
    <div className="ab-page" style={{ fontFamily: "'Inter', sans-serif" }}>
<NewNavbar/>
      {/* ── HERO ── */}
      <section className="ab-hero">
        <div className="ab-hero-grid" />
        <div className="ab-hero-inner">
          <div className="reveal">
            <div className="ab-hero-eyebrow">
              <span className="ab-hero-eyebrow-dot" />
              About Tallyance Global
            </div>
            <h1 className="ab-hero-title">
              We built the billing<br />
              layer the <em>internet needed.</em>
            </h1>
            <p className="ab-hero-desc">
              Tallyance Global is a global subscription billing and payments platform designed for
              SaaS teams who want to sell everywhere without building the infrastructure themselves.
            </p>
            <div className="ab-hero-cta-row">
              <a href="#mission" className="ab-btn ab-btn-primary">Our Mission →</a>
              {/* <a href="#team" className="ab-btn ab-btn-ghost">Meet the team</a> */}
            </div>
          </div>

          <div className="reveal reveal-delay-1">
            <div className="ab-hero-card">
              <div className="ab-hero-card-title">Platform at a glance</div>
              <div className="ab-metric-grid">
                {/* <div className="ab-metric">
                  <div className="ab-metric-val">200+</div>
                  <div className="ab-metric-label">Countries supported</div>
                </div> */}
                <div className="ab-metric">
                  <div className="ab-metric-val">99.9%</div>
                  <div className="ab-metric-label">Uptime SLA</div>
                </div>
                <div className="ab-metric">
                  <div className="ab-metric-val">35%</div>
                  <div className="ab-metric-label">Avg. dunning recovery</div>
                </div>
                <div className="ab-metric">
                  <div className="ab-metric-val">40+</div>
                  <div className="ab-metric-label">Payment gateways</div>
                </div>
              </div>
              <div className="ab-hero-card-tag-row">
                {['Subscription Mgmt','VAT Handling','Smart Dunning','Fraud Protection','MoR','Webhooks'].map(t => (
                  <span className="ab-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section className="ab-section">
        <div className="ab-inner">
          <div className="ab-story-grid">
            <div className="ab-story-text reveal">
              <div className="ab-section-label">Our Story</div>
              <h2 className="ab-section-title">Started with a billing headache.<br /><em>Built a platform.</em></h2>
              <p>
                Tallyance Global was born out of frustration. Our founders spent years building SaaS products
                and watched the same story repeat: <strong>billing was always the last thing you wanted to work on</strong>,
                yet it was always the thing that broke at the worst possible time.
              </p>
              <p>
                Subscription renewals failing silently. Tax filings becoming a compliance nightmare as teams expanded globally.
                Payment methods expiring with no recovery logic. We decided to fix it — properly, once, for everyone.
              </p>
              <p>
                Today, Tallyance Global acts as the full billing infrastructure layer for modern software companies.
                We process payments, file taxes, fight chargebacks, and keep revenue flowing — so product teams
                can focus on what they actually do best.
              </p>
            </div>
            <div className="ab-story-visual reveal reveal-delay-1">
              <div className="ab-visual-badge">
                <span className="ab-visual-badge-dot" />
                Platform live · All systems operational
              </div>
              <div className="ab-stat-row">
                <div className="ab-stat-mini">
                  <div className="ab-stat-mini-val">MUlti Company Management</div>
                  <div className="ab-stat-mini-lbl">Revenue processed</div>
                </div>
                <div className="ab-stat-mini">
                  <div className="ab-stat-mini-val">12K+</div>
                  <div className="ab-stat-mini-lbl">Active subscribers</div>
                </div>
                <div className="ab-stat-mini">
                  <div className="ab-stat-mini-val">130+</div>
                  <div className="ab-stat-mini-lbl">Currencies</div>
                </div>
              </div>
              <IllustrationBilling />
              <div className="ab-visual-year">TG</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="ab-section ab-section-alt" id="mission">
        <div className="ab-inner">
          <div className="reveal">
            <div className="ab-section-label">Mission & Vision</div>
            <h2 className="ab-section-title">Why we exist.<br /><em>Where we're going.</em></h2>
            <p className="ab-section-desc">
              Every decision at Tallyance Global traces back to two anchoring ideas:
              what we're here to do today, and the future we're building toward.
            </p>
          </div>

          <div className="ab-mv-grid">
            <div className="ab-mv-card mission reveal reveal-delay-1">
              <div className="ab-mv-icon">🎯</div>
              <div className="ab-mv-label">Our Mission</div>
              <div className="ab-mv-title">Make enterprise-grade billing infrastructure accessible to every software business — not just the largest ones.</div>
              <div className="ab-mv-text">
                We believe that world-class billing — with local payment processing, automated tax compliance,
                and intelligent dunning — should not require a 10-person platform engineering team or a
                $500K enterprise contract. We build it so any SaaS team, at any stage, can access it on day one.
              </div>
            </div>
            <div className="ab-mv-card vision reveal reveal-delay-2">
              <div className="ab-mv-icon">🔭</div>
              <div className="ab-mv-label">Our Vision</div>
              <div className="ab-mv-title">Become the global standard for how software companies monetize — everywhere, at any scale.</div>
              <div className="ab-mv-text">
                A world where a two-person startup in Hyderabad can sell subscriptions in 50 countries with
                perfect tax compliance on day one. A world where billing never slows a product team down.
                Tallyance Global exists to make that reality — not the exception — for every builder on earth.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW WE WORK ── */}
      <section className="ab-section">
        <div className="ab-inner">
          <div className="reveal" style={{ marginBottom: 0 }}>
            <div className="ab-section-label">How It Works</div>
            <h2 className="ab-section-title">From integration to <em>global revenue</em> in 4 steps.</h2>
          </div>
          <div className="ab-steps">
            {steps.map((s, i) => (
              <div className={`ab-step reveal reveal-delay-${i % 3 + 1}`} key={s.num}>
                <div className="ab-step-num">{s.num}</div>
                <div className="ab-step-title">{s.title}</div>
                <div className="ab-step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
          
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="ab-section ab-section-alt">
        <div className="ab-inner">
          <div className="reveal">
            <div className="ab-section-label">Our Values</div>
            <h2 className="ab-section-title">What we stand for — <em>every single day.</em></h2>
            <p className="ab-section-desc">
              These aren't wall decorations. They're the lens we use when making every product,
              hiring, and pricing decision.
            </p>
          </div>
          <div className="ab-values-grid">
            {values.map((v, i) => (
              <div className={`ab-value-card reveal reveal-delay-${(i % 3) + 1}`} key={v.title}>
                <div className="ab-value-icon">{v.icon}</div>
                <div className="ab-value-title">{v.title}</div>
                <div className="ab-value-text">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GLOBAL REACH ── */}
      <section className="ab-section">
        <div className="ab-inner">
          <div className="ab-story-grid reverse">
            <div className="ab-story-text reveal">
              <div className="ab-section-label">Global Infrastructure</div>
              <h2 className="ab-section-title">Built to work <em>everywhere you sell.</em></h2>
              <p>
                Tallyance Global processes payments in <strong>130+ currencies</strong>, routes transactions
                through local payment rails for maximum approval rates, and automatically collects
                and remits VAT, GST, and sales tax in every jurisdiction where digital goods are taxed.
              </p>
              <p>
                As your Merchant of Record, we take on the regulatory complexity of global selling —
                including audit responses, chargebacks, and compliance filings — so you never have to.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                {['130+ Currencies','40+ Payment Gateways','200+ Tax Jurisdictions','PCI-DSS Compliant','SOC 2 Type II'].map(t => (
                  <span className="ab-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="ab-story-visual reveal reveal-delay-1" style={{ minHeight: 280, alignItems: 'center', justifyContent: 'center' }}>
              <IllustrationGlobe />
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      {/* <section className="ab-section ab-section-alt" id="team">
        <div className="ab-inner">
          <div className="reveal">
            <div className="ab-section-label">The Team</div>
            <h2 className="ab-section-title">Built by people who've <em>felt the pain.</em></h2>
            <p className="ab-section-desc">
              Former engineers, product managers, and operators from high-growth SaaS companies
              who built billing systems the hard way — and decided to make it easy for everyone else.
            </p>
          </div>
          <div className="ab-team-grid">
            {team.map((t, i) => (
              <div className={`ab-team-card reveal reveal-delay-${(i % 4) + 1}`} key={t.name}>
                <div className="ab-team-avatar" style={{ background: t.bg, color: t.color }}>{t.initials}</div>
                <div className="ab-team-name">{t.name}</div>
                <div className="ab-team-role">{t.role}</div>
                <div className="ab-team-tag">{t.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ── CLOSING QUOTE ── */}
      <section className="ab-section">
        <div className="ab-inner">
          <div className="ab-quote reveal">
            <div className="ab-quote-text">
              "The best billing infrastructure is the one your team <em>never has to think about</em>.
              Tallyance Global exists so you can focus entirely on building great products."
            </div>
            <div className="ab-quote-author">— Rahul Kumar, CEO, Tallyance Global</div>
          </div>
        </div>
      </section>
      <Footer/>

    </div>
  )
}

export default TallyanceGlobalAboutPage;