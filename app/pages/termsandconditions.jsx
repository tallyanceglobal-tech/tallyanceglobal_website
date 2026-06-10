'use client'
import Link from 'next/link'

export default function TermsAndConditions() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#fff', minHeight: '100vh' }}>

      {/* Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #e5e7eb',
        padding: '0 24px', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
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
          }}>Terms &amp; Conditions</h1>
          <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 36, display: 'flex', flexDirection: 'column', gap: 32 }}>
          {[
            {
              title: '1. Acceptance of Terms',
              body: `By accessing or using Quality Billing's platform, services, or website, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services. These terms apply to all users, including businesses and individuals who access or use our billing infrastructure.`,
            },
            {
              title: '2. Description of Services',
              body: `Quality Billing provides subscription management, recurring billing, global payment processing, tax compliance, and related financial infrastructure services ("Services"). We act as a Merchant of Record for applicable transactions, meaning we take on the legal and financial responsibility for the sale in those jurisdictions.`,
            },
            {
              title: '3. Account Registration & Security',
              body: `You must provide accurate, current, and complete information when creating an account. You are responsible for maintaining the confidentiality of your login credentials. You must immediately notify us at qqualitybilling@gmail.com if you suspect any unauthorised access to your account.

You may not share account credentials or allow third parties to use your account without our prior written consent.`,
            },
            {
              title: '4. Fees & Payment',
              body: `You agree to pay all fees associated with your selected plan as described on our pricing page. Fees are billed in advance on a recurring basis. All amounts are exclusive of applicable taxes unless stated otherwise.

We reserve the right to modify pricing with 30 days' written notice. Continued use after notice constitutes acceptance of the new pricing.`,
            },
            {
              title: '5. Acceptable Use',
              body: `You agree not to use our Services to:
— Process payments for illegal goods or services
— Engage in fraud, money laundering, or deceptive practices
— Violate any applicable law or regulation
— Reverse-engineer, copy, or redistribute our platform
— Transmit malware, spam, or harmful code

Violation of these terms may result in immediate termination of your account.`,
            },
            {
              title: '6. Intellectual Property',
              body: `All intellectual property in the Quality Billing platform, including software, logos, trademarks, and content, remains the exclusive property of Quality Billing. You are granted a limited, non-transferable licence to use our Services solely as permitted by these terms.`,
            },
            {
              title: '7. Limitation of Liability',
              body: `To the maximum extent permitted by law, Quality Billing shall not be liable for any indirect, incidental, special, consequential, or punitive damages. Our total liability for any claim arising from use of our Services shall not exceed the fees paid by you in the three months preceding the claim.`,
            },
            {
              title: '8. Termination',
              body: `Either party may terminate the agreement at any time with 30 days' written notice. We reserve the right to suspend or terminate your account immediately for breach of these terms. Upon termination, you remain liable for all outstanding fees.`,
            },
            {
              title: '9. Governing Law',
              body: `These Terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts located in Hyderabad, Telangana, India.`,
            },
            {
              title: '10. Contact',
              body: `For any questions about these Terms:\n\nEmail: qqualitybilling@gmail.com\nPhone: +91 86883 49726`,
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