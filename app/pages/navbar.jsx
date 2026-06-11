"use client";
import { useState, useEffect, useRef } from 'react';
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from 'next/navigation';
import logo from "../assests/newlogo.png";
import '../pages/navbar.css';

/* ─── DATA ─── */
const SERVICES = [
  { icon: '🔄', label: 'Subscription Management' },
  { icon: '💳', label: 'Recurring Billing' },
  { icon: '🌍', label: 'Global Payments' },
  { icon: '🧾', label: 'Merchant of Record' },
  { icon: '🛡️', label: 'Fraud & Risk' },
  { icon: '🏷️', label: 'Branded Checkout' },
  { icon: '📊', label: 'Revenue Analytics' },
  { icon: '📉', label: 'Smart Dunning' },
  { icon: '🔗', label: 'Webhooks & APIs' },
  { icon: '🌐', label: 'VAT Management' },
  { icon: '⏸️', label: 'Subscription Pausing' },
  { icon: '🎟️', label: 'Coupon & Promos' },
  { icon: '📦', label: 'SaaS Commerce' },
  { icon: '🔒', label: 'Tax Compliance' },
  { icon: '💡', label: 'Custom Billing Logic' },
  { icon: '📈', label: 'MRR & ARR Tracking' },
  { icon: '🤝', label: 'Affiliate Network' },
  { icon: '🏢', label: 'Enterprise Scale' },
  { icon: '📱', label: 'Self-Service Portal' },
  { icon: '❄️', label: 'Snowflake Integration' },
];

/* ─── CHEVRON ICON ─── */
const ChevronDown = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    style={{
      width: 13,
      height: 13,
      transition: 'transform 0.22s',
      transform: open ? 'rotate(180deg)' : 'none',
    }}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/* ─── NAVBAR COMPONENT ─── */
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();

  /* lock scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  /* close dropdown on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* ── scroll to #contact, works on any page ── */
  const scrollToContact = (e) => {
    e.preventDefault();
    setMenuOpen(false);

    const doScroll = () => {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    // If already on home page, just scroll directly
    if (pathname === '/') {
      doScroll();
    } else {
      // Navigate to home with hash; useEffect below handles the scroll
      router.push('/#contact');
    }
  };

  /* After navigating to /#contact from another page, scroll once rendered */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hash === '#contact') {
      const timer = setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Remove hash from URL bar without re-triggering scroll
          window.history.replaceState(null, '', window.location.pathname);
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav className="qb-nav">
        <Link href="/" className="qb-logo">
          <div className="qb-logo-mark">
            <Image
              src={logo}
              alt="Quality Billing Logo"
              width={40}
              height={40}
            />
          </div>
          <span className="qb-logo-text">Quality<span>Billing</span></span>
        </Link>

        <div className="qb-nav-links">
          <Link href="/" className="qb-nav-link">Home</Link>
          <Link href="/aboutqualitybilling" className="qb-nav-link">About Quality Billing</Link>

          {/* Solutions dropdown */}
          <div className="qb-drop-wrap" ref={dropRef}>
            <button
              className={`qb-nav-link${dropOpen ? ' active open' : ''}`}
              onClick={() => setDropOpen((v) => !v)}
            >
              Solutions <ChevronDown open={dropOpen} />
            </button>

            {dropOpen && (
              <div className="qb-dropdown">
                <div className="qb-drop-title">20 Core Billing Capabilities</div>
                {SERVICES.map((s) => (
                  <Link
                    key={s.label}
                    href="/qualitybillingsolutions"
                    className="qb-drop-item"
                    onClick={() => {
                      setDropOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    <div className="qb-drop-icon">{s.icon}</div>
                    <span className="qb-drop-label">{s.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Support → scrolls to #contact section */}
          <a href="#contact" className="qb-nav-link" onClick={scrollToContact}>
            Support
          </a>
        </div>

        <div className="qb-nav-right">
          {/* reserved for future actions */}
        </div>

        {/* Hamburger */}
        <button
          className={`qb-ham${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div className={`qb-mobile${menuOpen ? ' open' : ''}`}>
        <Link href="/"        className="qb-mob-link" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link href="/about"   className="qb-mob-link" onClick={() => setMenuOpen(false)}>About</Link>
        <Link href="/careers" className="qb-mob-link" onClick={() => setMenuOpen(false)}>Careers</Link>

        {/* Support in mobile menu → same scroll behaviour */}
        <a href="#contact" className="qb-mob-link" onClick={scrollToContact}>
          Support
        </a>

        <Link
          href="/qualitybillingsolutions"
          className="qb-mob-link"
          onClick={() => setMenuOpen(false)}
        >
          Solutions
        </Link>
        <div className="qb-mob-btns">
          <Link href="#" className="qb-cta-main">Get Started Free</Link>
          <Link href="#" className="qb-cta-ghost">Request a Demo</Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;