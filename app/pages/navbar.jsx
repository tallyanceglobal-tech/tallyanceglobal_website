"use client";
import { useState, useEffect, useRef } from 'react';
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from 'next/navigation';
import logo from "../assests/newlogo.png";
import '../pages/navbar.css';
import {
  RefreshCw,
  CreditCard,
  Globe,
  Receipt,
  ShieldCheck,
  ShoppingCart,
  BarChart3,
  TrendingDown,
  Link as LinkIcon,
  Landmark,
  PauseCircle,
  TicketPercent,
  Lock,
  Lightbulb,
  TrendingUp,
  Zap,
  Wallet,
  FileText,
  Repeat,
  Building2,
  MonitorSmartphone,
  Boxes,
  Handshake,
  FileSignature,
  CalendarDays,
  Calculator,
  Scale,
  Send,
  Search,
  Network
} from "lucide-react";

const SERVICES = [
  { icon: RefreshCw, label: 'Subscription Management' },
  { icon: CreditCard, label: 'Recurring Billing' },
  { icon: Globe, label: 'Global Payments' },
  { icon: Receipt, label: 'Merchant of Record' },
  { icon: ShieldCheck, label: 'Fraud & Risk Management' },
  { icon: ShoppingCart, label: 'Branded Checkout' },
  { icon: BarChart3, label: 'Revenue Analytics' },
  { icon: TrendingDown, label: 'Smart Dunning & Recovery' },
  { icon: LinkIcon, label: 'Billing APIs & Webhooks' },
  { icon: Landmark, label: 'Tax & VAT Management' },
  { icon: PauseCircle, label: 'Subscription Lifecycle Management' },
  { icon: TicketPercent, label: 'Coupons & Promotions' },
  { icon: Lock, label: 'Tax Compliance' },
  { icon: Lightbulb, label: 'Custom Billing Automation' },
  { icon: TrendingUp, label: 'MRR & ARR Tracking' },
  { icon: Zap, label: 'Usage-Based Billing' },
  { icon: Wallet, label: 'Invoice & Payment Management' },
  { icon: FileText, label: 'Revenue Recognition' },
  { icon: Repeat, label: 'Billing Automation' },
  { icon: CreditCard, label: 'Payment Gateway Integrations' },
  { icon: Globe, label: 'Multi-Currency Billing' },
  { icon: MonitorSmartphone, label: 'Self-Service Customer Portal' },
  { icon: Building2, label: 'Enterprise Billing Solutions' },
  { icon: Boxes, label: 'SaaS Monetization Platform' },
  { icon: Handshake, label: 'Partner & Affiliate Management' },
  { icon: FileSignature, label: 'Contract & Quote Management' },
  { icon: RefreshCw, label: 'Subscription Amendments' },
  { icon: CalendarDays, label: 'Billing Schedules' },
  { icon: Calculator, label: 'Proration Management' },
  { icon: Scale, label: 'Revenue Compliance' },
  { icon: Send, label: 'Accounts Receivable Automation' },
  { icon: Search, label: 'Audit & Financial Reporting' },
  { icon: Network, label: 'Multi-Entity Management' },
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
          {/* <div className="qb-logo-mark">
            <Image
              src={logo}
              alt="Quality Billing Logo"
              width={40}
              height={40}
            />
          </div> */}
          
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
                   <div className="qb-drop-icon">
  <s.icon size={18} strokeWidth={2} />
</div>
                    <span className="qb-drop-label">{s.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
           <Link href="/qualitybillingsolutions" className="qb-nav-link">
  Services
</Link>

          
          <Link href="/contactsalesqualitybilling" className="qb-nav-link">
  Support
</Link>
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
        <Link href="/contactsalesqualitybilling" className="qb-mob-link" onClick={scrollToContact}>
          Support
        </Link>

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