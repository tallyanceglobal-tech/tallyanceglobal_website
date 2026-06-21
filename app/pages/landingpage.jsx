"use client";
import { useEffect } from 'react';
import '../pages/designlandingpage.css';
import Navbar from '../pages/navbar';
import Link from 'next/link'
import Image from "next/image";
import logo from '../assests/logo.jpeg'

/* ─── BACKGROUND DOTS ─── */
const STAT_DOTS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 11) % 97}%`,
  top: `${(i * 53 + 17) % 94}%`,
  animationDelay: `${(i * 0.7) % 4}s`,
  animationDuration: `${3 + (i % 3)}s`,
}));

const DECO_CARDS = [
  { width: 44, height: 44, top: '18%', right: '8%',  animationDelay: '0s',    animationDuration: '7s'  },
  { width: 32, height: 32, top: '55%', right: '3%',  animationDelay: '-2s',   animationDuration: '9s'  },
  { width: 52, height: 20, top: '72%', right: '15%', animationDelay: '-1s',   animationDuration: '8s'  },
  { width: 28, height: 28, top: '35%', left:  '2%',  animationDelay: '-3s',   animationDuration: '11s' },
  { width: 36, height: 36, top: '80%', left:  '5%',  animationDelay: '-1.5s', animationDuration: '10s' },
];

/* ─── INLINE BILLING DASHBOARD (SVG) ─── */
const DashboardPreview = () => (
  <svg
    viewBox="0 0 700 420"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', height: '100%', display: 'block' }}
  >
    <rect width="700" height="420" rx="16" fill="#141720" opacity="0.95" />
    <rect x="0" y="0" width="700" height="44" rx="16" fill="#0f1117" />
    <rect x="0" y="28" width="700" height="16" fill="#0f1117" />
    <circle cx="20" cy="22" r="5" fill="#4ecdc4" opacity="0.85" />
    <circle cx="36" cy="22" r="5" fill="#f0e68c" opacity="0.65" />
    <circle cx="52" cy="22" r="5" fill="#ff6b6b" opacity="0.65" />
    <text x="76" y="27" fill="#4ecdc4" fontSize="10.5" fontWeight="700" fontFamily="Inter,sans-serif" letterSpacing="1.2">QB BILLING DASHBOARD</text>
    <text x="558" y="27" fill="#4a5068" fontSize="9.5" fontFamily="Inter,sans-serif">June 2026</text>

    {[
      { x: 16,  label: 'MRR',           val: '$284,320', change: '+12.4%', up: true  },
      { x: 188, label: 'Active Subs',   val: '14,820',   change: '+8.1%',  up: true  },
      { x: 360, label: 'Churn Rate',    val: '2.3%',     change: '-0.4%',  up: false },
      { x: 532, label: 'Recovery Rate', val: '38.2%',    change: '+5.7%',  up: true  },
    ].map(({ x, label, val, change, up }) => (
      <g key={label}>
        <rect x={x} y="56" width="158" height="68" rx="10" fill="#1a1d28" />
        <text x={x + 12} y="76"  fill="#8b92a9" fontSize="9.5"  fontFamily="Inter,sans-serif" fontWeight="500">{label}</text>
        <text x={x + 12} y="96"  fill="#ffffff" fontSize="17"   fontFamily="Inter,sans-serif" fontWeight="700">{val}</text>
        <rect x={x + 12} y="108" width="44" height="9" rx="4" fill={up ? 'rgba(78,205,196,0.18)' : 'rgba(255,107,107,0.18)'} />
        <text x={x + 14} y="116" fill={up ? '#4ecdc4' : '#ff6b6b'} fontSize="8" fontFamily="Inter,sans-serif" fontWeight="600">{change}</text>
      </g>
    ))}

    <rect x="16" y="138" width="440" height="160" rx="10" fill="#1a1d28" />
    <text x="28" y="158" fill="#8b92a9" fontSize="9.5" fontFamily="Inter,sans-serif" fontWeight="600">REVENUE TREND</text>
    {[[40,120],[82,95],[124,130],[166,110],[208,140],[250,108],[292,155],[334,145],[376,165]].map(([bx, h], i) => (
      <rect key={i} x={bx} y={285 - h} width="35" height={h} rx="4" fill="#4ecdc4" opacity={0.16 + i * 0.075} />
    ))}
    <polyline points="57,240 99,215 141,205 183,220 225,195 267,218 309,178 351,185 393,165" fill="none" stroke="#4ecdc4" strokeWidth="2" strokeLinejoin="round" />
    {[57,99,141,183,225,267,309,351,393].map((px, i) => {
      const py = [240,215,205,220,195,218,178,185,165][i];
      return <circle key={i} cx={px} cy={py} r="3" fill="#4ecdc4" />;
    })}
    {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep'].map((m, i) => (
      <text key={m} x={40 + i * 42} y={305} fill="#4a5068" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">{m}</text>
    ))}

    <rect x="468" y="138" width="216" height="160" rx="10" fill="#1a1d28" />
    <text x="480" y="158" fill="#8b92a9" fontSize="9.5" fontFamily="Inter,sans-serif" fontWeight="600">TOP PLANS</text>
    {[
      { name: 'Pro Annual',      pct: 72, color: '#4ecdc4' },
      { name: 'Starter Monthly', pct: 48, color: '#a78bfa' },
      { name: 'Enterprise',      pct: 34, color: '#f59e0b' },
      { name: 'Freemium',        pct: 19, color: '#60a5fa' },
    ].map(({ name, pct, color }, i) => (
      <g key={name}>
        <text x="480" y={175 + i * 28} fill="#ffffff" fontSize="8.5" fontFamily="Inter,sans-serif">{name}</text>
        <rect x="480" y={179 + i * 28} width="170" height="6" rx="3" fill="#0f1117" />
        <rect x="480" y={179 + i * 28} width={pct * 1.7} height="6" rx="3" fill={color} opacity="0.88" />
        <text x="658" y={186 + i * 28} fill={color} fontSize="8" fontFamily="Inter,sans-serif" textAnchor="end">{pct}%</text>
      </g>
    ))}

    <rect x="16" y="308" width="440" height="100" rx="10" fill="#1a1d28" />
    <text x="28" y="326" fill="#8b92a9" fontSize="9.5" fontFamily="Inter,sans-serif" fontWeight="600">RECENT TRANSACTIONS</text>
    {[
      { who: 'Acme Corp',   plan: 'Enterprise',  amt: '+$4,200', st: 'Paid',    c: '#4ecdc4' },
      { who: 'NucleoStack', plan: 'Pro Annual',  amt: '+$980',   st: 'Paid',    c: '#4ecdc4' },
      { who: 'GridBase',    plan: 'Starter',     amt: '+$49',    st: 'Failed',  c: '#ff6b6b' },
      { who: 'Kira SaaS',   plan: 'Pro Monthly', amt: '+$199',   st: 'Pending', c: '#f59e0b' },
    ].map(({ who, plan, amt, st, c }, i) => (
      <g key={who}>
        <text x="28"  y={343 + i * 17} fill="#ffffff" fontSize="8.5" fontFamily="Inter,sans-serif">{who}</text>
        <text x="155" y={343 + i * 17} fill="#4a5068" fontSize="8"   fontFamily="Inter,sans-serif">{plan}</text>
        <text x="340" y={343 + i * 17} fill="#4ecdc4" fontSize="8.5" fontFamily="Inter,sans-serif">{amt}</text>
        <text x="400" y={343 + i * 17} fill={c}       fontSize="8"   fontFamily="Inter,sans-serif">{st}</text>
      </g>
    ))}

    <rect x="468" y="308" width="216" height="100" rx="10" fill="#1a1d28" />
    <text x="480" y="326" fill="#8b92a9" fontSize="9.5" fontFamily="Inter,sans-serif" fontWeight="600">PAYMENT HEALTH</text>
    <circle cx="548" cy="368" r="26" fill="none" stroke="#4ecdc4" strokeWidth="9" strokeDasharray="100 64"  strokeDashoffset="25" />
    <circle cx="548" cy="368" r="26" fill="none" stroke="#a78bfa" strokeWidth="9" strokeDasharray="32 132"  strokeDashoffset="-75" />
    <circle cx="548" cy="368" r="26" fill="none" stroke="#ff6b6b" strokeWidth="9" strokeDasharray="18 146"  strokeDashoffset="-107" />
    <text x="548" y="371" fill="#ffffff" fontSize="9"   fontFamily="Inter,sans-serif" textAnchor="middle" fontWeight="700">96.2%</text>
    <text x="548" y="380" fill="#8b92a9" fontSize="7"   fontFamily="Inter,sans-serif" textAnchor="middle">success</text>
    <text x="590" y="353" fill="#4ecdc4" fontSize="8" fontFamily="Inter,sans-serif">● Paid</text>
    <text x="590" y="367" fill="#a78bfa" fontSize="8" fontFamily="Inter,sans-serif">● Retry</text>
    <text x="590" y="381" fill="#ff6b6b" fontSize="8" fontFamily="Inter,sans-serif">● Failed</text>
  </svg>
);

/* ─── LANDING PAGE COMPONENT ─── */
const LandingPage = () => {

  /* force dark mode permanently */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return (
    <div>
      {/* ── ANIMATED BACKGROUND ── */}
      <div className="qb-bg-canvas">
        <div className="qb-grid-lines" />
        <div className="qb-orb qb-orb-1" />
        <div className="qb-orb qb-orb-2" />
        <div className="qb-orb qb-orb-3" />

        <div className="qb-particles">
          {STAT_DOTS.map((style, i) => (
            <div key={i} className="qb-dot" style={style} />
          ))}
        </div>

        {DECO_CARDS.map((s, i) => (
          <div key={i} className="qb-floating-card" style={s} />
        ))}
      </div>

      {/* ── NAVBAR (separate component) ── */}
      <Navbar />

      {/* ── HERO ── */}
      <section className="qb-hero">


        <div className="qb-hero-left">

          {/* ── LOGO + NAME ── */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '22px',
            }}
          >
            <Image
              src="/logo.jpeg"
              alt="Quality Billing Logo"
              width={40}
              height={40}
              style={{ borderRadius: '8px', flexShrink: 0 }}
            />
            <span
              style={{
                fontSize: '1.15rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#ffffff',
              }}
            >
              Quality Billing
            </span>
          </div>

          <div className="qb-badge">
            <span className="qb-badge-dot" />
            Global Subscription Billing Platform
          </div>

          <h1 className="qb-h1">
            Billing That
            <span className="qb-h1-accent">Scales With You</span>
            <span className="qb-h1-small">From first customer to IPO.</span>
          </h1>

          <p className="qb-sub">
            Handle subscriptions, global payments, tax compliance, and fraud protection
            — all from one unified billing platform built for modern SaaS.
          </p>

          <div className="qb-cta-row">
            <Link href="/contactsalesqualitybilling" className="qb-cta-main">Start for Free</Link>
            <Link href="/contactsalesqualitybilling" className="qb-cta-ghost">Request a Demo →</Link>
          </div>

          {/* <div className="qb-trusted">
            <span className="qb-trusted-lbl">Trusted by</span>
            {['NucleoStack', 'Kira SaaS', 'Vortex.io', 'Orbix Labs', 'GridBase'].map((n) => (
              <span className="qb-chip" key={n}>{n}</span>
            ))}
          </div> */}
        </div>

        <div className="qb-hero-right">
          <div className="qb-dash-wrap">
            <DashboardPreview />
            <div className="qb-dash-overlay" />
          </div>

          <div className="qb-float-label" style={{ top: -14, right: 40 }}>
            ↑ MRR +12.4% this month
          </div>
          <div className="qb-float-label qb-float-label-2" style={{ bottom: 28, left: -10 }}>
            ✓ Dunning recovered $4,200
          </div>
          <div className="qb-float-label qb-float-label-3" style={{ top: '40%', right: -12 }}>
            🔒 96.2% payment success
          </div>
        </div>

      </section>
    </div>
  );
};

export default LandingPage;