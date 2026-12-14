"use client";
import { useEffect } from 'react';
import '../pages/designlandingpage.css';
import Navbar from '../pages/navbar';
import Link from 'next/link'
import Image from "next/image";
import mark from '../assests/tallyance-mark.png'
import {
  RefreshCw,
  Globe,
  ShieldCheck,
  FileText,
  Repeat,
  TrendingUp,
  Check,
  ArrowRight,
} from 'lucide-react';

/* ─── CAPABILITY CHIPS AROUND THE ORBIT ─── */
const ORBIT_CHIPS = [
  { icon: RefreshCw,   label: 'Recurring Billing',   pos: 'tg-chip-1' },
  { icon: Globe,       label: 'Global Payments',     pos: 'tg-chip-2' },
  { icon: ShieldCheck, label: 'Tax Compliance',      pos: 'tg-chip-3' },
  { icon: FileText,    label: 'Smart Invoicing',     pos: 'tg-chip-4' },
  { icon: Repeat,      label: 'Dunning & Retries',   pos: 'tg-chip-5' },
  { icon: TrendingUp,  label: 'Revenue Insights',    pos: 'tg-chip-6' },
];

const HIGHLIGHTS = ['Built for modern SaaS', 'Global by default', 'Compliance built in'];

/* ─── ORBIT VISUAL ─── */
const BillingOrbit = () => (
  <div className="tg-orbit" aria-hidden="true">
    {/* rings */}
    <div className="tg-ring tg-ring-outer" />
    <div className="tg-ring tg-ring-mid" />
    <div className="tg-ring tg-ring-inner" />

    {/* tilted orange swoosh — echoes the logo */}
    <svg className="tg-swoosh" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="tgSwoosh" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fc6d00" stopOpacity="0" />
          <stop offset="45%" stopColor="#fc6d00" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ff9a4d" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="200" rx="188" ry="92" fill="none" stroke="url(#tgSwoosh)" strokeWidth="3" />
    </svg>

    {/* travelling dots */}
    <div className="tg-spin tg-spin-a"><span className="tg-spin-dot" /></div>
    <div className="tg-spin tg-spin-b"><span className="tg-spin-dot tg-spin-dot-blue" /></div>

    {/* core */}
    <div className="tg-core">
      <div className="tg-core-glow" />
      <div className="tg-core-badge">
        <Image src={mark} alt="" width={68} height={68} priority />
      </div>
    </div>

    {/* chips */}
    {ORBIT_CHIPS.map(({ icon: Icon, label, pos }) => (
      <div key={label} className={`tg-chip ${pos}`}>
        <span className="tg-chip-icon"><Icon size={15} strokeWidth={2.2} /></span>
        <span className="tg-chip-label">{label}</span>
      </div>
    ))}
  </div>
);

/* ─── LANDING PAGE COMPONENT ─── */
const LandingPage = () => {

  /* force dark mode permanently */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return (
    <div>
      {/* ── NAVBAR (separate component) ── */}
      <Navbar />

      {/* ── HERO ── */}
      <section className="tg-hero">
        <div className="tg-hero-bg" aria-hidden="true">
          <div className="tg-hero-grid" />
          <div className="tg-hero-glow tg-hero-glow-1" />
          <div className="tg-hero-glow tg-hero-glow-2" />
        </div>

        <div className="tg-hero-inner">
          <div className="tg-hero-copy">
            <div className="tg-eyebrow">
              <span className="tg-eyebrow-dot" />
              Global Subscription Billing Platform
            </div>

            <h1 className="tg-h1">
              Billing that scales
              <span className="tg-h1-accent"> with you.</span>
            </h1>

            <p className="tg-sub">
              Handle subscriptions, global payments, tax compliance, and fraud protection
              — all from one unified billing platform built for modern SaaS.
            </p>

            <div className="tg-cta-row">
              <Link href="/contactsalestallyanceglobal" className="tg-btn-primary">
                Start for Free <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
              <Link href="/contactsalestallyanceglobal" className="tg-btn-ghost">
                Request a Demo
              </Link>
            </div>

            <ul className="tg-highlights">
              {HIGHLIGHTS.map((h) => (
                <li key={h}>
                  <span className="tg-tick"><Check size={11} strokeWidth={3} /></span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="tg-hero-visual">
            <BillingOrbit />
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
