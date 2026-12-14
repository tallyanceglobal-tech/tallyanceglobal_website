'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const NUMBERS = [
  { value: 97, suffix: '%', label: 'Payment approval rate' },
  { value: 200, suffix: '+', label: 'Countries & jurisdictions' },
  { value: 35, suffix: '%', label: 'Avg. dunning recovery' },
  { value: 99.9, suffix: '%', label: 'Platform uptime SLA' },
]

const INTEGRATIONS = [
  'Salesforce', 'HubSpot', 'Snowflake', 'Tableau',
  'Stripe', 'Razorpay', 'PayU', 'Cashfree',
  'Slack', 'Zapier', 'QuickBooks', 'Xero',
  'AWS', 'Google Cloud', 'NetSuite', 'SAP',
]

function useCounter(target, duration, start) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(parseFloat((eased * target).toFixed(target % 1 !== 0 ? 1 : 0)))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return val
}

const CounterItem = ({ value, suffix, label, visible, delay }) => {
  const v = useCounter(value, 1800, visible)
  return (
    <div style={{
      textAlign: 'center',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(20px)',
      transition: `opacity 0.6s ${delay}s cubic-bezier(.22,1,.36,1), transform 0.6s ${delay}s cubic-bezier(.22,1,.36,1)`,
    }}>
      <div style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 900, letterSpacing: '-0.05em', color: '#0a1a3a', lineHeight: 1, fontFamily: 'Inter,sans-serif' }}>
        {v}{suffix}
      </div>
      <div style={{ fontSize: '0.78rem', color: '#9ca3af', marginTop: 6, fontWeight: 500, fontFamily: 'Inter,sans-serif' }}>{label}</div>
    </div>
  )
}

const SocialProofSection = () => {
  const ref1 = useRef(null)
  const ref2 = useRef(null)
  const ref3 = useRef(null)
  const ref4 = useRef(null)
  const [v1, setV1] = useState(false)
  const [v2, setV2] = useState(false)
  const [v3, setV3] = useState(false)
  const [v4, setV4] = useState(false)

  useEffect(() => {
    const make = (ref, setter) => {
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setter(true) }, { threshold: 0.15 })
      if (ref.current) obs.observe(ref.current)
      return obs
    }
    const o1 = make(ref1, setV1)
    const o2 = make(ref2, setV2)
    const o3 = make(ref3, setV3)
    const o4 = make(ref4, setV4)
    return () => { o1.disconnect(); o2.disconnect(); o3.disconnect(); o4.disconnect() }
  }, [])

  return (
    <div style={{ fontFamily: 'Inter,sans-serif', background: '#fff', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        .sp-ticker { display:flex; gap:0; animation:spScroll 28s linear infinite; white-space:nowrap; }
        @keyframes spScroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .sp-ticker-wrap:hover .sp-ticker { animation-play-state:paused; }
        .sp-line-h { transition:width 1.2s cubic-bezier(.22,1,.36,1); }
        .sp-step:hover .sp-step-num { background:#001a45 !important; color:#fff !important; }
        @media(max-width:768px){
          .sp-numbers-grid { grid-template-columns:1fr 1fr !important; gap:32px !important; }
          .sp-compare-grid { grid-template-columns:1fr !important; }
          .sp-process-grid { grid-template-columns:1fr 1fr !important; gap:24px !important; }
          .sp-cta-inner { padding:44px 24px !important; }
          .sp-cta-title { font-size:clamp(1.8rem,6vw,2.2rem) !important; }
        }
        @media(max-width:480px){
          .sp-numbers-grid { grid-template-columns:1fr !important; }
          .sp-process-grid { grid-template-columns:1fr !important; }
        }
      `}</style>

      {/* ── SECTION 1: NUMBERS ── */}
      <section ref={ref1} style={{ padding: '88px 0', borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            opacity: v1 ? 1 : 0, transform: v1 ? 'translateY(0)' : 'translateY(18px)',
            transition: 'opacity 0.55s cubic-bezier(.22,1,.36,1), transform 0.55s cubic-bezier(.22,1,.36,1)',
            textAlign: 'center', marginBottom: 60,
          }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
              <span style={{ width: 14, height: 2, background: '#002a6e', borderRadius: 2, display: 'inline-block' }} />
              <span style={{ fontSize: '0.67rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#002a6e' }}>By the numbers</span>
              <span style={{ width: 14, height: 2, background: '#002a6e', borderRadius: 2, display: 'inline-block' }} />
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.04em', color: '#0a1a3a', lineHeight: 1.1, margin: 0 }}>
              Infrastructure built to perform<br />at any scale.
            </h2>
          </div>
          <div className="sp-numbers-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
            {NUMBERS.map((n, i) => (
              <div key={n.label} style={{ borderRight: i < 3 ? '1px solid #e5e7eb' : 'none', padding: '0 32px' }}>
                <CounterItem value={n.value} suffix={n.suffix} label={n.label} visible={v1} delay={i * 0.1} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: HOW WE'RE DIFFERENT (no cards, rule-based layout) ── */}
      <section ref={ref2} style={{ padding: '88px 0', borderBottom: '1px solid #e5e7eb', background: '#f8f9fb' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            opacity: v2 ? 1 : 0, transform: v2 ? 'translateY(0)' : 'translateY(18px)',
            transition: 'opacity 0.55s, transform 0.55s cubic-bezier(.22,1,.36,1)',
            marginBottom: 56,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14 }}>
              <span style={{ width: 14, height: 2, background: '#002a6e', borderRadius: 2 }} />
              <span style={{ fontSize: '0.67rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#002a6e' }}>Why us</span>
            </div>
            <div className="sp-compare-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 80px', alignItems: 'start' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, letterSpacing: '-0.04em', color: '#0a1a3a', lineHeight: 1.1, margin: 0 }}>
                Everything you need.<br />Nothing you don't.
              </h2>
              <p style={{ fontSize: '0.9rem', color: '#6b7280', lineHeight: 1.72, margin: 0, paddingTop: 6 }}>
                Most billing tools either give you a basic payment processor or a bloated enterprise suite you'll spend months configuring. Tallyance Global is purpose-built for the middle: complete billing infrastructure, ready in hours, not quarters.
              </p>
            </div>
          </div>

          {[
            {
              label: 'vs. Basic Payment Processors',
              them: 'Process cards, nothing else. No subscriptions, no tax, no dunning, no invoicing. You build everything else.',
              us: 'Full subscription lifecycle, global tax remittance, smart dunning, branded checkout — one platform, one integration.',
              pct: 92,
            },
            {
              label: 'vs. Legacy Billing Suites',
              them: '6–12 month implementation timelines, six-figure contracts, 80% of features you never use.',
              us: 'Production-ready in days. Usage-based pricing. Every feature exposed via clean API from day one.',
              pct: 78,
            },
            {
              label: 'vs. Building In-House',
              them: 'Years of engineering time. Ongoing tax compliance, PCI DSS, fraud, dunning — each a full-time problem.',
              us: 'Act as your Merchant of Record. We own the liability. Your team builds product, not payment infrastructure.',
              pct: 96,
            },
          ].map((row, i) => (
            <div key={row.label} style={{
              borderTop: '1px solid #e5e7eb', paddingTop: 28, marginBottom: 28,
              opacity: v2 ? 1 : 0, transform: v2 ? 'translateY(0)' : 'translateY(16px)',
              transition: `opacity 0.55s ${0.1 + i * 0.1}s cubic-bezier(.22,1,.36,1), transform 0.55s ${0.1 + i * 0.1}s`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#9ca3af' }}>{row.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.7rem', color: '#9ca3af' }}>Tallyance advantage</span>
                  <div style={{ width: 120, height: 4, background: '#e5e7eb', borderRadius: 2, overflow: 'hidden' }}>
                    <div className="sp-line-h" style={{ height: '100%', background: '#002a6e', borderRadius: 2, width: v2 ? `${row.pct}%` : '0%', transitionDelay: `${0.3 + i * 0.15}s` }} />
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#002a6e', minWidth: 32 }}>{row.pct}%</span>
                </div>
              </div>
              <div className="sp-compare-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 32px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fef2f2', border: '1px solid rgba(239,68,68,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </div>
                  <p style={{ fontSize: '0.83rem', color: '#6b7280', lineHeight: 1.65, margin: 0 }}>{row.them}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#f0fdf4', border: '1px solid rgba(22,163,74,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <p style={{ fontSize: '0.83rem', color: '#0a1a3a', lineHeight: 1.65, margin: 0, fontWeight: 500 }}>{row.us}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 3: INTEGRATIONS TICKER + PROCESS ── */}
      <section ref={ref3} style={{ padding: '88px 0', borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', marginBottom: 52 }}>
          <div style={{
            opacity: v3 ? 1 : 0, transform: v3 ? 'translateY(0)' : 'translateY(18px)',
            transition: 'opacity 0.55s, transform 0.55s cubic-bezier(.22,1,.36,1)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14 }}>
              <span style={{ width: 14, height: 2, background: '#002a6e', borderRadius: 2 }} />
              <span style={{ fontSize: '0.67rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#002a6e' }}>Integrations</span>
            </div>
            <div className="sp-compare-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 80px', alignItems: 'end' }}>
              <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.04em', color: '#0a1a3a', lineHeight: 1.1, margin: 0 }}>
                Plugs into the stack<br />you already use.
              </h2>
              <p style={{ fontSize: '0.87rem', color: '#6b7280', lineHeight: 1.7, margin: 0 }}>
                Pre-built connectors, real-time webhooks, and a REST API that speaks the language of every CRM, ERP, data warehouse, and analytics tool your team relies on.
              </p>
            </div>
          </div>
        </div>

        <div className="sp-ticker-wrap" style={{ overflow: 'hidden', padding: '20px 0', borderTop: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb', background: '#f8f9fb', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, background: 'linear-gradient(to right, #f8f9fb, transparent)', zIndex: 1 }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, background: 'linear-gradient(to left, #f8f9fb, transparent)', zIndex: 1 }} />
          <div className="sp-ticker" style={{ display: 'flex', gap: 0 }}>
            {[...INTEGRATIONS, ...INTEGRATIONS].map((name, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '0 32px', borderRight: '1px solid #e5e7eb', whiteSpace: 'nowrap' }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#d1d5db', flexShrink: 0 }} />
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#6b7280', letterSpacing: '-0.01em' }}>{name}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: 1100, margin: '52px auto 0', padding: '0 24px' }}>
          <div className="sp-process-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
            {[
              { num: '01', title: 'Connect once', desc: 'REST API or drop-in SDK. Under a day to first transaction.' },
              { num: '02', title: 'Configure freely', desc: 'Plans, trials, proration, usage tiers — from the dashboard, no code.' },
              { num: '03', title: 'Launch globally', desc: '200+ countries, local rails, tax collection — all live immediately.' },
              { num: '04', title: 'Scale infinitely', desc: 'Millions of subscribers, 99.9% uptime, dedicated support.' },
            ].map((s, i) => (
              <div className="sp-step" key={s.num} style={{
                padding: '32px 28px',
                borderRight: i < 3 ? '1px solid #e5e7eb' : 'none',
                opacity: v3 ? 1 : 0, transform: v3 ? 'translateY(0)' : 'translateY(16px)',
                transition: `opacity 0.55s ${0.15 + i * 0.1}s cubic-bezier(.22,1,.36,1), transform 0.55s ${0.15 + i * 0.1}s`,
              }}>
                <div className="sp-step-num" style={{
                  width: 38, height: 38, borderRadius: '50%',
                  border: '1px solid #e5e7eb', background: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.72rem', fontWeight: 700, color: '#002a6e',
                  marginBottom: 18, transition: 'background 0.18s, color 0.18s',
                  letterSpacing: '0.02em',
                }}>{s.num}</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0a1a3a', letterSpacing: '-0.02em', marginBottom: 8 }}>{s.title}</div>
                <div style={{ fontSize: '0.8rem', color: '#6b7280', lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: FINAL CTA ── */}
      <section ref={ref4} style={{ padding: '88px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="sp-cta-inner" style={{
            background: '#001a45',
            borderRadius: 22,
            padding: '72px 80px',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '0 48px',
            alignItems: 'center',
            opacity: v4 ? 1 : 0,
            transform: v4 ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1)',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fc6d00', display: 'inline-block', animation: 'sp-p 2s infinite' }} />
                <span style={{ fontSize: '0.67rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(252,109,0,0.7)' }}>Ready when you are</span>
              </div>
              <h2 className="sp-cta-title" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1.1, marginBottom: 16 }}>
                Your billing should be<br />the last thing you worry about.
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: 520, margin: 0 }}>
                Join the teams that handed us their billing infrastructure and never looked back. We handle the subscriptions, the taxes, the retries, the compliance — you handle the roadmap.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'stretch', minWidth: 200 }}>
              
              <Link href="/contactsalestallyanceglobal" style={{
                padding: '12px 28px',
                background: 'transparent',
                color: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 100, fontSize: '0.87rem', fontWeight: 500,
                cursor: 'pointer', textDecoration: 'none', textAlign: 'center',
                fontFamily: 'Inter,sans-serif', transition: 'border-color 0.15s, color 0.15s',
                display: 'block',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.color = '#fff' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
              >Talk to sales</Link>
              <div style={{ textAlign: 'center', paddingTop: 4 }}>
                 
              </div>
            </div>
          </div>
        </div>
        <style>{`@keyframes sp-p{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
      </section>
    </div>
  )
}

export default SocialProofSection;