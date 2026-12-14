'use client'
import { useEffect, useRef } from "react";
import "../tallyanceglobalsolutions/designsolutionsage.css";
import NewNavbar from '../pages/newnavbar'
import Footer from '../pages/footersection'

const services = [
  {
    id: 1,
    icon: "🔄",
    title: "Subscription Management",
    description:
      "Manage the full lifecycle of customer subscriptions — from plan creation and upgrades to downgrades and cancellations — with complete audit trails and instant notifications.",
    tag: "Core",
    size: "large",
    color: "#fff4ea",
  },
  {
    id: 2,
    icon: "💳",
    title: "Recurring Billing",
    description:
      "Automate billing cycles with flexible intervals — daily, weekly, monthly, or custom. Handles prorations, mid-cycle changes, and retries without manual intervention.",
    tag: "Payments",
    size: "medium",
    color: "#eef3fb",
  },
  {
    id: 3,
    icon: "🌍",
    title: "Global Payments",
    description:
      "Accept payments in 150+ currencies across 50+ countries. Localized payment methods, real-time FX conversion, and cross-border compliance built in.",
    tag: "Global",
    size: "medium",
    color: "#eef3fb",
  },
  {
    id: 4,
    icon: "🧾",
    title: "Merchant of Record",
    description:
      "We become the Merchant of Record so you don't have to manage tax liabilities, refunds, or chargebacks globally. Sell worldwide without the legal overhead.",
    tag: "Compliance",
    size: "large",
    color: "#fff8f0",
  },
  {
    id: 5,
    icon: "🛡️",
    title: "Fraud & Risk",
    description:
      "Real-time fraud scoring and adaptive rules engine. Block suspicious transactions automatically while keeping your conversion rates high.",
    tag: "Security",
    size: "small",
    color: "#fff0f0",
  },
  {
    id: 6,
    icon: "🏷️",
    title: "Branded Checkout",
    description:
      "Fully customizable checkout pages that match your brand — fonts, colors, logos. Embed directly in your product or use our hosted flow.",
    tag: "UX",
    size: "small",
    color: "#f0f9ff",
  },
  {
    id: 7,
    icon: "📊",
    title: "Revenue Analytics",
    description:
      "Unified dashboard with real-time revenue metrics, cohort analysis, churn forecasting, and exportable reports for stakeholders.",
    tag: "Analytics",
    size: "large",
    color: "#eef3fb",
  },
  {
    id: 8,
    icon: "📉",
    title: "Smart Dunning",
    description:
      "Intelligent payment recovery that sequences retries, sends personalized reminder emails, and escalates gracefully — recovering up to 40% of failed payments.",
    tag: "Recovery",
    size: "medium",
    color: "#fff5ec",
  },
  {
    id: 9,
    icon: "🔗",
    title: "Webhooks & APIs",
    description:
      "Event-driven webhooks for every billing action. RESTful APIs with SDKs for Node, Python, Ruby, Go, and PHP. Full OpenAPI spec included.",
    tag: "Developer",
    size: "medium",
    color: "#fafaf0",
  },
  {
    id: 10,
    icon: "🌐",
    title: "VAT Management",
    description:
      "Automatic VAT calculation, EU OSS compliance, and digital goods tax rules handled across 80+ jurisdictions. Audit-ready reports generated on demand.",
    tag: "Tax",
    size: "small",
    color: "#fff4ea",
  },
  {
    id: 11,
    icon: "⏸️",
    title: "Subscription Pausing",
    description:
      "Let customers pause instead of cancel. Configure pause durations, proration rules, and automatic resume — reducing churn without losing the relationship.",
    tag: "Retention",
    size: "small",
    color: "#fff3e8",
  },
  {
    id: 12,
    icon: "🎟️",
    title: "Coupon & Promos",
    description:
      "Create percentage or fixed discounts, trial extensions, and referral rewards. Set usage limits, expiry dates, and eligibility rules with ease.",
    tag: "Growth",
    size: "medium",
    color: "#eef3fb",
  },
  {
    id: 13,
    icon: "📦",
    title: "SaaS Commerce",
    description:
      "Built for software businesses — plan tiers, seat-based billing, usage metering, and feature gating all configurable from one unified control panel.",
    tag: "SaaS",
    size: "large",
    color: "#eef3fb",
  },
  {
    id: 14,
    icon: "🔒",
    title: "Tax Compliance",
    description:
      "Stay compliant with sales tax, GST, and VAT across US states and international markets. Nexus tracking and automated filings keep you audit-proof.",
    tag: "Compliance",
    size: "medium",
    color: "#fff8f0",
  },
  {
    id: 15,
    icon: "💡",
    title: "Custom Billing Logic",
    description:
      "Define bespoke billing rules with our no-code logic builder or programmable hooks. Handle any edge case your pricing model demands.",
    tag: "Flexible",
    size: "small",
    color: "#f0f9ff",
  },
  {
    id: 16,
    icon: "📈",
    title: "MRR & ARR Tracking",
    description:
      "Track Monthly and Annual Recurring Revenue with real-time dashboards. Segment by plan, region, or cohort to identify growth levers.",
    tag: "Metrics",
    size: "small",
    color: "#eef3fb",
  },
  {
    id: 17,
    icon: "🤝",
    title: "Affiliate Network",
    description:
      "Build and manage your own affiliate program. Track referrals, automate commission payouts, and give partners a real-time dashboard.",
    tag: "Partnerships",
    size: "medium",
    color: "#fff5ec",
  },
  {
    id: 18,
    icon: "🏢",
    title: "Enterprise Scale",
    description:
      "99.99% uptime SLA, dedicated infrastructure, custom contracts, and a named account team. Built to handle millions of transactions without breaking a sweat.",
    tag: "Enterprise",
    size: "large",
    color: "#fafaf0",
  },
  {
    id: 19,
    icon: "📱",
    title: "Self-Service Portal",
    description:
      "Give customers a branded portal to manage their own subscriptions, update payment methods, download invoices, and view billing history — no support tickets needed.",
    tag: "Customer",
    size: "medium",
    color: "#fff0f0",
  },
  {
    id: 20,
    icon: "❄️",
    title: "Snowflake Integration",
    description:
      "Sync your billing data directly into Snowflake for advanced analytics, data warehousing, and cross-platform business intelligence at scale.",
    tag: "Data",
    size: "small",
    color: "#fff4ea",
  },
];

const stats = [
  { value: "150+", label: "Currencies Supported" },
  { value: "40%", label: "Failed Payment Recovery" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "50+", label: "Countries Covered" },
];

export default function TallyanceGlobalSolutionsPage() {
  const topRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const btn = document.getElementById("scrollTopBtn");
      if (btn) {
        btn.style.opacity = window.scrollY > 400 ? "1" : "0";
        btn.style.pointerEvents = window.scrollY > 400 ? "auto" : "none";
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="qbs-root" ref={topRef}>
    <NewNavbar/>
      {/* HEADER */}
      <header className="qbs-header">
        

        <div className="qbs-hero">
        <br/> <br/> <br/> 
          {/* <div className="qbs-hero-badge">20 Core Billing Capabilities</div> */}
          <h1 className="qbs-hero-title">
            Billing infrastructure <br />
            <span className="qbs-hero-accent">built to scale</span>
          </h1>
          <p className="qbs-hero-sub">
            From subscriptions to global tax compliance — every billing workflow your business needs, unified in one elegant platform.
          </p>
          <div className="qbs-hero-actions">
            <a href="#services" className="qbs-btn-primary">Explore Solutions</a>
            {/* <a href="#cta" className="qbs-btn-ghost">Talk to Sales →</a> */}
          </div>

          {/* Stat strip */}
          
        </div>
      </header>

      {/* BENTO GRID */}
      <section className="qbs-section" id="services">
        <div className="qbs-section-label">All Solutions</div>
        <h2 className="qbs-section-title">Everything billing, nothing extra</h2>
        <p className="qbs-section-sub">
          A comprehensive suite of tools designed for modern software businesses.
        </p>

        <div className="qbs-bento">
          {services.map((svc) => (
            <div
              key={svc.id}
              className={`qbs-card qbs-card--${svc.size}`}
              style={{ "--card-bg": svc.color }}
            >
              <div className="qbs-card-inner">
                <div className="qbs-card-top">
                  <span className="qbs-card-icon">{svc.icon}</span>
                  <span className="qbs-card-tag">{svc.tag}</span>
                </div>
                <div className="qbs-card-visual">
                  <ServiceVisual id={svc.id} icon={svc.icon} />
                </div>
                <h3 className="qbs-card-title">{svc.title}</h3>
                <p className="qbs-card-desc">{svc.description}</p>
                <div className="qbs-card-footer">
                  <span className="qbs-card-link">Learn more →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* METRICS SECTION */}
      <section className="qbs-metrics-section" id="metrics">
        <div className="qbs-metrics-inner">
          <div className="qbs-metrics-text">
            <div className="qbs-section-label">Why choose us</div>
            <h2 className="qbs-section-title">Numbers that matter</h2>
            <p className="qbs-section-sub">
              Our infrastructure is battle-tested by thousands of SaaS companies globally.
            </p>
            <ul className="qbs-checklist">
              <li>✓ No per-transaction fees above $50k MRR</li>
              <li>✓ Migrate from Stripe or Chargebee in under 48 hours</li>
              <li>✓ Dedicated onboarding engineer included</li>
              <li>✓ SOC 2 Type II & PCI DSS Level 1 certified</li>
            </ul>
            <a href="#cta" className="qbs-btn-primary" style={{ marginTop: "2rem", display: "inline-block" }}>
              Start Free Trial
            </a>
          </div>
          <div className="qbs-metrics-cards">
            {stats.map((s) => (
              <div className="qbs-metric-card" key={s.label}>
                <div className="qbs-metric-value">{s.value}</div>
                <div className="qbs-metric-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="qbs-cta-section" id="cta">
        <div className="qbs-cta-inner">
          <div className="qbs-cta-badge">Get Started Today</div>
          <h2 className="qbs-cta-title">Ready to modernize your billing?</h2>
          <p className="qbs-cta-sub">
            Join 5,000+ companies who trust Tallyance Global to power their revenue.
          </p>
          <div className="qbs-cta-actions">
            <button className="qbs-btn-primary qbs-btn-lg">Start Free — No Card Needed</button>
            <button className="qbs-btn-ghost">Schedule a Demo</button>
          </div>
        </div>
      </section>
      <Footer/>

      

      {/* Scroll to top */}
      <button id="scrollTopBtn" className="qbs-scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
        ↑
      </button>
    </div>
  );
}

/* Inline SVG illustrations per card */
function ServiceVisual({ id, icon }) {
  const visuals = {
    1: ( // Subscription Management - cycle arrows
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="20" width="30" height="20" rx="4" fill="#ffd8b5" />
        <rect x="50" y="20" width="30" height="20" rx="4" fill="#ffc08a" />
        <rect x="80" y="20" width="30" height="20" rx="4" fill="#ff9a4d" opacity="0.6" />
        <path d="M40 30 L50 30" stroke="#ff9a4d" strokeWidth="2" markerEnd="url(#arr)" />
        <path d="M80 30 L90 30" stroke="#ff9a4d" strokeWidth="2" />
        <path d="M100 45 Q100 55 60 55 Q20 55 20 45" stroke="#ffc08a" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
        <polygon points="20,42 17,47 23,47" fill="#ffc08a" />
      </svg>
    ),
    2: ( // Recurring Billing - calendar
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="10" width="80" height="45" rx="6" fill="#fff1e5" />
        <rect x="20" y="10" width="80" height="16" rx="6" fill="#a9bfe8" />
        <rect x="20" y="20" width="80" height="6" fill="#a9bfe8" />
        {[0,1,2,3,4].map(i => (
          <rect key={i} x={28 + i*16} y="35" width="10" height="10" rx="2" fill={i === 2 ? "#1f4f9c" : "#d4e0f4"} />
        ))}
        <text x="31" y="43" fontSize="6" fill={`#fff`}>15</text>
      </svg>
    ),
    3: ( // Global Payments - globe
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="30" r="22" fill="#dce6f7" />
        <ellipse cx="60" cy="30" rx="10" ry="22" fill="none" stroke="#8fb0e6" strokeWidth="1.5" />
        <line x1="38" y1="30" x2="82" y2="30" stroke="#8fb0e6" strokeWidth="1.5" />
        <line x1="40" y1="20" x2="80" y2="20" stroke="#8fb0e6" strokeWidth="1" />
        <line x1="40" y1="40" x2="80" y2="40" stroke="#8fb0e6" strokeWidth="1" />
        <circle cx="60" cy="30" r="22" fill="none" stroke="#4a78c8" strokeWidth="1.5" />
        <circle cx="85" cy="15" r="7" fill="#1f4f9c" />
        <text x="82" y="18" fontSize="7" fill="#fff">$</text>
      </svg>
    ),
    4: ( // Merchant of Record - shield doc
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M60 8 L85 18 L85 38 Q85 52 60 58 Q35 52 35 38 L35 18 Z" fill="#fef3c7" stroke="#fcd34d" strokeWidth="1.5" />
        <rect x="48" y="25" width="24" height="18" rx="2" fill="#fff" stroke="#fcd34d" strokeWidth="1" />
        <line x1="52" y1="31" x2="68" y2="31" stroke="#fcd34d" strokeWidth="1.5" />
        <line x1="52" y1="35" x2="68" y2="35" stroke="#fcd34d" strokeWidth="1.5" />
        <line x1="52" y1="39" x2="60" y2="39" stroke="#fcd34d" strokeWidth="1.5" />
        <path d="M54 20 L60 14 L66 20" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
      </svg>
    ),
    5: ( // Fraud & Risk
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" y="20" width="70" height="25" rx="4" fill="#fee2e2" />
        <rect x="25" y="20" width="15" height="25" rx="4" fill="#fca5a5" />
        <rect x="40" y="20" width="20" height="25" fill="#f87171" opacity="0.4" />
        <rect x="60" y="20" width="35" height="25" rx="4" fill="#dce6f7" />
        <text x="28" y="36" fontSize="8" fill="#ef4444">✗</text>
        <text x="91" y="36" fontSize="8" fill="#1f4f9c">✓</text>
        <circle cx="60" cy="13" r="5" fill="#ef4444" />
        <text x="57.5" y="16" fontSize="7" fill="#fff">!</text>
      </svg>
    ),
    6: ( // Branded Checkout
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="8" width="80" height="48" rx="8" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1" />
        <rect x="28" y="16" width="64" height="12" rx="3" fill="#fff" />
        <rect x="28" y="32" width="40" height="10" rx="3" fill="#fff" />
        <rect x="72" y="32" width="20" height="10" rx="3" fill="#fff" />
        <rect x="28" y="46" width="64" height="4" rx="2" fill="#0ea5e9" opacity="0.7" />
        <text x="46" y="51" fontSize="5" fill="#fff">Pay Securely</text>
        <circle cx="36" cy="22" r="4" fill="#7dd3fc" />
      </svg>
    ),
    7: ( // Revenue Analytics - bar chart
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {[12,22,16,30,24,38,28].map((h, i) => (
          <rect key={i} x={16 + i*14} y={50-h} width="10" height={h} rx="3"
            fill={i === 5 ? "#1f4f9c" : "#d4e0f4"} />
        ))}
        <line x1="14" y1="50" x2="110" y2="50" stroke="#6f93d8" strokeWidth="1" />
        <path d="M16 38 Q30 30 44 34 Q58 38 72 20 Q86 12 100 18" stroke="#1f4f9c" strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
      </svg>
    ),
    8: ( // Smart Dunning
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {[0,1,2].map(i => (
          <g key={i}>
            <rect x={20 + i*32} y={15 + i*5} width="28" height="18" rx="4" fill={["#dce6f7","#fef3c7","#fee2e2"][i]} />
            <text x={26 + i*32} y={27 + i*5} fontSize="7" fill={["#1f4f9c","#d97706","#dc2626"][i]}>
              {["Sent","Retry","Warn"][i]}
            </text>
          </g>
        ))}
        <path d="M48 24 L52 24" stroke="#94a3b8" strokeWidth="1.5" />
        <path d="M80 29 L84 29" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="38" y="54" fontSize="7" fill="#64748b">Recovery rate: 40%</text>
      </svg>
    ),
    9: ( // Webhooks & APIs
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="15" width="35" height="30" rx="4" fill="#fafaf0" stroke="#d4d4aa" strokeWidth="1" />
        <rect x="75" y="15" width="35" height="30" rx="4" fill="#fafaf0" stroke="#d4d4aa" strokeWidth="1" />
        <text x="14" y="28" fontSize="6" fill="#737373" fontFamily="monospace">POST /events</text>
        <text x="14" y="37" fontSize="6" fill="#a3a3a3" fontFamily="monospace">{"{ id: 'ev_1' }"}</text>
        <path d="M45 30 L75 30" stroke="#a3a3a3" strokeDasharray="3 2" strokeWidth="1.5" />
        <polygon points="73,27 78,30 73,33" fill="#a3a3a3" />
      </svg>
    ),
    10: ( // VAT Management
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="30" r="22" fill="#e0f2fe" />
        <text x="44" y="34" fontSize="11" fill="#0284c7" fontWeight="bold">VAT</text>
        <path d="M38 10 Q60 5 82 10" stroke="#7dd3fc" strokeWidth="1.5" fill="none" />
        <path d="M38 50 Q60 55 82 50" stroke="#7dd3fc" strokeWidth="1.5" fill="none" />
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={30 + i*15} cy={i%2===0 ? 10 : 50} r="3" fill="#0ea5e9" />
        ))}
      </svg>
    ),
    11: ( // Subscription Pausing
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="30" r="22" fill="#fff3e8" />
        <rect x="50" y="18" width="8" height="24" rx="3" fill="#ffc28f" />
        <rect x="62" y="18" width="8" height="24" rx="3" fill="#ffc28f" />
        <circle cx="60" cy="30" r="22" stroke="#ff8a33" strokeWidth="1.5" fill="none" />
      </svg>
    ),
    12: ( // Coupon & Promos
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 20 L85 20 L85 45 L15 45 Z" fill="#dce6f7" stroke="#8fb0e6" strokeWidth="1" />
        <circle cx="85" cy="32" r="7" fill="#eef3fb" stroke="#8fb0e6" strokeWidth="1" />
        <line x1="15" y1="32" x2="78" y2="32" stroke="#8fb0e6" strokeDasharray="4 2" strokeWidth="1" />
        <text x="25" y="30" fontSize="8" fill="#1f4f9c" fontWeight="bold">20% OFF</text>
        <text x="25" y="42" fontSize="6" fill="#8fb0e6">USE: SAVE20</text>
        <rect x="88" y="18" width="20" height="10" rx="3" fill="#1f4f9c" />
        <text x="91" y="26" fontSize="6" fill="#fff">Apply</text>
      </svg>
    ),
    13: ( // SaaS Commerce
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {[["Starter","$29",3],["Pro","$79",6],["Enterprise","$299",10]].map(([plan,price,h],i) => (
          <g key={i}>
            <rect x={12 + i*36} y={50-h*3} width="30" height={h*3} rx="3"
              fill={["#fff1e5","#a9bfe8","#1f4f9c"][i]} opacity={0.8} />
            <text x={14 + i*36} y={46} fontSize="5" fill={i===2?"#fff":"#002a6e"}>{plan}</text>
          </g>
        ))}
        <line x1="10" y1="50" x2="110" y2="50" stroke="#6f93d8" strokeWidth="1" />
      </svg>
    ),
    14: ( // Tax Compliance
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="30" y="10" width="60" height="42" rx="5" fill="#fff8f0" stroke="#fcd34d" strokeWidth="1" />
        <text x="38" y="25" fontSize="8" fill="#92400e" fontWeight="bold">Tax Report</text>
        <line x1="38" y1="30" x2="82" y2="30" stroke="#fcd34d" strokeWidth="1" />
        {["Sales Tax","VAT","GST"].map((t,i) => (
          <g key={i}>
            <text x="38" y={39 + i*6} fontSize="6" fill="#78716c">{t}</text>
            <text x="72" y={39 + i*6} fontSize="6" fill="#1f4f9c">✓</text>
          </g>
        ))}
      </svg>
    ),
    15: ( // Custom Billing Logic
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="12" width="90" height="38" rx="5" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="1" />
        <text x="20" y="26" fontSize="7" fill="#0369a1" fontFamily="monospace">if seats {">"} 10:</text>
        <text x="24" y="34" fontSize="7" fill="#0369a1" fontFamily="monospace">  rate = 0.85</text>
        <text x="20" y="42" fontSize="7" fill="#0369a1" fontFamily="monospace">else: rate = 1.0</text>
        <circle cx="98" cy="18" r="5" fill="#0ea5e9" />
        <text x="95.5" y="21" fontSize="7" fill="#fff">⚡</text>
      </svg>
    ),
    16: ( // MRR & ARR Tracking
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 50 Q35 40 55 30 Q75 20 105 10" stroke="#ff9a4d" strokeWidth="2.5" fill="none" />
        <path d="M15 50 Q35 40 55 30 Q75 20 105 10 L105 55 L15 55 Z" fill="#ffd8b5" opacity="0.3" />
        {[15,40,65,90].map((x,i) => (
          <circle key={i} cx={x} cy={50-i*10} r="3.5" fill="#fc6d00" />
        ))}
        <text x="70" y="15" fontSize="7" fill="#fc6d00" fontWeight="bold">ARR ↑32%</text>
      </svg>
    ),
    17: ( // Affiliate Network
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="30" r="8" fill="#dce6f7" stroke="#8fb0e6" strokeWidth="1.5" />
        {[[20,15],[100,15],[20,48],[100,48]].map(([x,y],i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="6" fill="#eef3fb" stroke="#8fb0e6" strokeWidth="1" />
            <line x1={x > 60 ? x-6 : x+6} y1={y} x2={y < 30 ? 55 : 55} y2={30} stroke="#b9cdee" strokeWidth="1" />
          </g>
        ))}
        <text x="56" y="33" fontSize="7" fill="#1f4f9c">HQ</text>
      </svg>
    ),
    18: ( // Enterprise Scale
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="15" width="80" height="35" rx="5" fill="#fafafa" stroke="#d4d4d4" strokeWidth="1" />
        {[0,1,2].map(i => (
          <rect key={i} x={28 + i*25} y="25" width="18" height="18" rx="3"
            fill={["#fef9c3","#dcfce7","#dbeafe"][i]} />
        ))}
        <text x="28" y="52" fontSize="6" fill="#a3a3a3">99.99% uptime · 10M+ txns/day</text>
        <circle cx="95" cy="20" r="5" fill="#22c55e" />
        <text x="92.5" y="23" fontSize="7" fill="#fff">●</text>
      </svg>
    ),
    19: ( // Self-Service Portal
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="8" width="90" height="48" rx="7" fill="#fff0f0" stroke="#fca5a5" strokeWidth="1" />
        <rect x="15" y="8" width="90" height="14" rx="7" fill="#fca5a5" />
        <rect x="15" y="16" width="90" height="6" fill="#fca5a5" />
        <circle cx="35" cy="15" r="3" fill="#fff" />
        <text x="44" y="18" fontSize="6" fill="#fff">My Billing Portal</text>
        <rect x="23" y="28" width="35" height="8" rx="2" fill="#fff" stroke="#fca5a5" strokeWidth="0.5" />
        <rect x="62" y="28" width="35" height="8" rx="2" fill="#fff" stroke="#fca5a5" strokeWidth="0.5" />
        <rect x="23" y="40" width="74" height="10" rx="3" fill="#ef4444" opacity="0.7" />
        <text x="43" y="48" fontSize="6" fill="#fff">Download Invoice</text>
      </svg>
    ),
    20: ( // Snowflake Integration
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="60" y1="10" x2="60" y2="52" stroke="#bae6fd" strokeWidth="2" />
        <line x1="35" y1="20" x2="85" y2="42" stroke="#bae6fd" strokeWidth="2" />
        <line x1="85" y1="20" x2="35" y2="42" stroke="#bae6fd" strokeWidth="2" />
        {[[60,10],[60,52],[35,20],[85,42],[85,20],[35,42]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="#0ea5e9" />
        ))}
        <circle cx="60" cy="30" r="6" fill="#38bdf8" />
        <text x="57" y="33" fontSize="7" fill="#fff">❄</text>
      </svg>
    ),
  };
  return visuals[id] || <div className="qbs-card-visual-placeholder">{icon}</div>;
}