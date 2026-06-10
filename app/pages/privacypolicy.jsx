'use client'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#fff', minHeight: '100vh' }}>

      {/* Nav bar */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #e5e7eb',
        padding: '0 24px', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Link href="/" style={{
          display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none',
        }}>
          <div style={{
            width: 26, height: 26, borderRadius: 6,
            background: 'linear-gradient(135deg,#1a5c4e,#2a9d8a)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: 10, color: '#fff',
          }}>QB</div>
          <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0d0f1a', letterSpacing: '-0.02em' }}>
            Quality<span style={{ color: '#1a5c4e' }}>Billing</span>
          </span>
        </Link>
        <Link href="/" style={{
          fontSize: '0.78rem', fontWeight: 600, color: '#1a5c4e',
          textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5,
        }}>← Back to Home</Link>
      </nav>

      {/* Content */}
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '56px 24px 80px' }}>

        <div style={{ marginBottom: 40 }}>
          <div style={{
            fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: '#1a5c4e', marginBottom: 10,
          }}>Legal</div>
          <h1 style={{
            fontSize: 'clamp(2rem,5vw,2.8rem)', fontWeight: 800,
            letterSpacing: '-0.04em', color: '#0d0f1a', lineHeight: 1.1, marginBottom: 14,
          }}>Privacy Policy</h1>
          <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 36, display: 'flex', flexDirection: 'column', gap: 32 }}>
          {[
            {
              title: '1. Information We Collect',
              body: `We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This includes: name, email address, billing address, payment information (processed securely via our payment partners), company name, phone number, and usage data related to your subscription.

We also automatically collect certain information when you use our services, including log data, device information, IP address, browser type, and cookies.`,
            },
            {
              title: '2. How We Use Your Information',
              body: `We use the information we collect to:
— Provide, maintain, and improve our billing platform and services
— Process transactions and send related billing communications
— Send transactional and promotional communications (with your consent)
— Monitor and analyse trends and usage for product improvement
— Detect, investigate, and prevent fraudulent or illegal activity
— Comply with legal obligations including tax remittance and regulatory audits`,
            },
            {
              title: '3. Sharing of Information',
              body: `We do not sell, trade, or rent your personal information to third parties. We may share information with:
— Service providers who assist in our operations (payment processors, cloud infrastructure)
— Legal authorities when required by law or to protect rights and safety
— Business partners with your explicit consent

All third-party service providers are contractually bound to process your data only as instructed.`,
            },
            {
              title: '4. Data Security',
              body: `We implement industry-standard security measures including TLS encryption, SOC 2 Type II compliant infrastructure, access controls, and regular security audits. Payment card data is handled exclusively by PCI-DSS compliant payment processors and is never stored on our servers.`,
            },
            {
              title: '5. Cookies & Tracking',
              body: `We use cookies and similar tracking technologies to enhance your experience. Essential cookies are required for platform functionality. Analytics and preference cookies are used with your consent. You may disable non-essential cookies via your browser settings or our cookie preferences centre.`,
            },
            {
              title: '6. Data Retention',
              body: `We retain your personal data for as long as your account is active or as needed to provide services. You may request deletion of your data at any time, subject to legal retention obligations such as tax records (typically 7 years).`,
            },
            {
              title: '7. Your Rights',
              body: `Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal data. For GDPR residents, you may also restrict or object to certain processing. To exercise your rights, contact us at qqualitybilling@gmail.com.`,
            },
            {
              title: '8. International Transfers',
              body: `Your data may be processed in countries outside your own. We ensure appropriate safeguards are in place for such transfers, including Standard Contractual Clauses approved by relevant authorities.`,
            },
            {
              title: '9. Contact Us',
              body: `For any privacy-related queries:\n\nEmail: qqualitybilling@gmail.com\nPhone: +91 86883 49726`,
            },
          ].map((s) => (
            <div key={s.title}>
              <h2 style={{
                fontSize: '1rem', fontWeight: 700, color: '#0d0f1a',
                letterSpacing: '-0.02em', marginBottom: 10,
              }}>{s.title}</h2>
              <p style={{ fontSize: '0.875rem', color: '#4b5563', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}