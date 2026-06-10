'use client'
import Link from 'next/link'

const Footer = () => {
  const year = new Date().getFullYear()

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/#features' },
    { label: 'About', href: '/#about' },
    { label: 'Why Trust Us', href: '/#why-us' },
    { label: 'Support', href: '/#support' },
    { label: 'Contact Us', href: '/#contact' },
  ]

  const socials = [
    {
      label: 'LinkedIn',
      href: '#',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
    },
    {
      label: 'Twitter',
      href: '#',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: '#',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
        </svg>
      ),
    },
    {
      label: 'GitHub',
      href: '#',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
        </svg>
      ),
    },
  ]

  return (
    <footer
      style={{
        background: '#ffffff',
        borderTop: '1px solid #e5e7eb',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* ── MAIN FOOTER ── */}
      <div
        style={{
          maxWidth: '1160px',
          margin: '0 auto',
          padding: '52px 24px 40px',
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr 1fr',
          gap: '40px 48px',
        }}
        className="footer-grid"
      >

        {/* Brand col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <div
              style={{
                width: 30, height: 30, borderRadius: 7,
                background: 'linear-gradient(135deg, #1a5c4e, #2a9d8a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 900, fontSize: 12, color: '#fff', letterSpacing: '-0.3px',
                fontFamily: "'Inter', sans-serif",
              }}
            >QB</div>
            <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0d0f1a', letterSpacing: '-0.02em' }}>
              Quality<span style={{ color: '#1a5c4e' }}>Billing</span>
            </span>
          </div>

          <p style={{ fontSize: '0.82rem', color: '#6b7280', lineHeight: 1.65, maxWidth: 300 }}>
            Global subscription billing &amp; payment infrastructure for modern SaaS.
            Payments, tax, compliance — handled.
          </p>

          {/* Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
            <a
              href="tel:8688349726"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontSize: '0.8rem', color: '#4b5563', textDecoration: 'none',
                transition: 'color 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#1a5c4e'}
              onMouseLeave={e => e.currentTarget.style.color = '#4b5563'}
            >
              <span style={{
                width: 28, height: 28, borderRadius: 7,
                background: '#f0f9f5', border: '1px solid rgba(26,92,78,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13,
              }}>📞</span>
              +91 86883 49726
            </a>
            <a
              href="mailto:qqualitybilling@gmail.com"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontSize: '0.8rem', color: '#4b5563', textDecoration: 'none',
                transition: 'color 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#1a5c4e'}
              onMouseLeave={e => e.currentTarget.style.color = '#4b5563'}
            >
              <span style={{
                width: 28, height: 28, borderRadius: 7,
                background: '#f0f9f5', border: '1px solid rgba(26,92,78,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13,
              }}>✉️</span>
              qqualitybilling@gmail.com
            </a>
          </div>

          {/* Socials */}
          <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: '#f9fafb', border: '1px solid #e5e7eb',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#6b7280', textDecoration: 'none',
                  transition: 'background 0.15s, color 0.15s, border-color 0.15s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#f0f9f5'
                  e.currentTarget.style.color = '#1a5c4e'
                  e.currentTarget.style.borderColor = 'rgba(26,92,78,0.2)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = '#f9fafb'
                  e.currentTarget.style.color = '#6b7280'
                  e.currentTarget.style.borderColor = '#e5e7eb'
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation col */}
        <div>
          <div style={{
            fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: '#1a5c4e', marginBottom: 16,
          }}>
            Navigation
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  fontSize: '0.83rem', color: '#6b7280', textDecoration: 'none',
                  transition: 'color 0.15s',
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#0d0f1a'}
                onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Legal col */}
        <div>
          <div style={{
            fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: '#1a5c4e', marginBottom: 16,
          }}>
            Legal
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Privacy Policy', href: '/privacypolicy' },
              { label: 'Terms & Conditions', href: '/termsandconditions' },
              { label: 'Cookie Policy', href: '#' },
              { label: 'Data Processing', href: '#' },
            ].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                style={{
                  fontSize: '0.83rem', color: '#6b7280', textDecoration: 'none',
                  transition: 'color 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#0d0f1a'}
                onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* ── BOTTOM BAR ── */}
      <div
        style={{
          maxWidth: '1160px',
          margin: '0 auto',
          padding: '16px 24px',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
          © {year} Quality Billing. All rights reserved.
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <Link
            href="/privacypolicy"
            style={{ fontSize: '0.75rem', color: '#9ca3af', textDecoration: 'none', transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#4b5563'}
            onMouseLeave={e => e.currentTarget.style.color = '#9ca3af'}
          >
            Privacy Policy
          </Link>
          <Link
            href="/termsandconditions"
            style={{ fontSize: '0.75rem', color: '#9ca3af', textDecoration: 'none', transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#4b5563'}
            onMouseLeave={e => e.currentTarget.style.color = '#9ca3af'}
          >
            Terms &amp; Conditions
          </Link>
        </div>
      </div>

      {/* Mobile responsive style */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            padding: 36px 20px 28px !important;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer;