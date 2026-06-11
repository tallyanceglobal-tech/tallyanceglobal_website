'use client'
import { useEffect, useRef, useState } from 'react'

const ContactSection = () => {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [form, setForm] = useState({ 
    firstName: '', 
    lastName: '', 
    email: '', 
    phone: '', 
    subject: '', 
    message: '' 
  })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!acceptedTerms) return

    setSending(true)
    setError('')

    const formData = new FormData()
    formData.append("access_key", "cd8be7a7-e5c4-4bef-99d9-8ddb4e9f689b")
    formData.append("firstName", form.firstName)
    formData.append("lastName", form.lastName)
    formData.append("email", form.email)
    formData.append("phone", form.phone)
    formData.append("subject", form.subject)
    formData.append("message", form.message)
    formData.append("from_name", `${form.firstName} ${form.lastName}`)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (data.success) {
        setSent(true)
        setTimeout(() => {
          setSent(false)
          setForm({ firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' })
          setAcceptedTerms(false)
        }, 4500)
      } else {
        setError(data.message || "Something went wrong. Please try again.")
      }
    } catch (err) {
      setError("Failed to send message. Please check your connection and try again.")
    } finally {
      setSending(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    fontSize: '0.83rem',
    fontFamily: "'Inter', sans-serif",
    color: '#0d0f1a',
    background: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: '9px',
    outline: 'none',
    transition: 'border-color 0.18s, box-shadow 0.18s, background 0.18s',
  }

  const focusStyle = (e) => {
    e.target.style.borderColor = '#1a5c4e'
    e.target.style.boxShadow = '0 0 0 3px rgba(26,92,78,0.08)'
    e.target.style.background = '#fff'
  }
  const blurStyle = (e) => {
    e.target.style.borderColor = '#e5e7eb'
    e.target.style.boxShadow = 'none'
    e.target.style.background = '#f9fafb'
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        background: '#f4f5f7',
        padding: '88px 0 96px',
        fontFamily: "'Inter', sans-serif",
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 24px',
          display: 'grid',
          gridTemplateColumns: '1fr 1.35fr',
          gap: '48px 64px',
          alignItems: 'start',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.6s cubic-bezier(.22,1,.36,1), transform 0.6s cubic-bezier(.22,1,.36,1)',
        }}
        className="contact-grid"
      >

        {/* LEFT SIDE */}
        <div style={{ paddingTop: 8 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: '0.67rem', fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: '#1a5c4e', marginBottom: 14,
          }}>
            <span style={{ width: 16, height: 2, background: '#1a5c4e', borderRadius: 2, display: 'inline-block' }} />
            Get In Touch
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 2.9rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.08,
            color: '#0d0f1a',
            marginBottom: 14,
          }}>
            Let's talk<br />
            <span style={{ color: '#1a5c4e' }}>billing.</span>
          </h2>

          <p style={{
            fontSize: '0.875rem', color: '#6b7280', lineHeight: 1.68,
            maxWidth: 360, marginBottom: 36,
          }}>
            Can't find what you're looking for? Our support team
            is here to help — whether you're evaluating, onboarding,
            or scaling fast.
          </p>

          {/* Contact Items - Phone and Email Side by Side */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            {/* Phone */}
            <a
              href="tel:8688349726"
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                textDecoration: 'none', padding: '12px 14px',
                background: '#fff', borderRadius: 11,
                border: '1px solid #e5e7eb',
                transition: 'border-color 0.18s, box-shadow 0.18s',
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(26,92,78,0.25)'
                e.currentTarget.style.boxShadow = '0 4px 18px rgba(26,92,78,0.07)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e5e7eb'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                width: 38, height: 38, borderRadius: 9, flexShrink: 0,
                background: '#f0f9f5', border: '1px solid rgba(26,92,78,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#1a5c4e',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.93 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.84 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.98-.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 600, color: '#9ca3af', letterSpacing: '0.04em', marginBottom: 2 }}>
                  Call Us
                </div>
                <div style={{ fontSize: '0.83rem', fontWeight: 600, color: '#0d0f1a', letterSpacing: '-0.01em' }}>
                  +91 86883 49726
                </div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:qqualitybilling@gmail.com"
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                textDecoration: 'none', padding: '12px 14px',
                background: '#fff', borderRadius: 11,
                border: '1px solid #e5e7eb',
                transition: 'border-color 0.18s, box-shadow 0.18s',
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(26,92,78,0.25)'
                e.currentTarget.style.boxShadow = '0 4px 18px rgba(26,92,78,0.07)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e5e7eb'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                width: 38, height: 38, borderRadius: 9, flexShrink: 0,
                background: '#f0f9f5', border: '1px solid rgba(26,92,78,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#1a5c4e',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 600, color: '#9ca3af', letterSpacing: '0.04em', marginBottom: 2 }}>
                  Email
                </div>
                <div style={{ fontSize: '0.83rem', fontWeight: 600, color: '#0d0f1a', letterSpacing: '-0.01em' }}>
                  qqualitybilling@gmail.com
                </div>
              </div>
            </a>
          </div>

          {/* Office */}
          <a
            href="#"
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              textDecoration: 'none', padding: '12px 14px',
              background: '#fff', borderRadius: 11,
              border: '1px solid #e5e7eb',
              transition: 'border-color 0.18s, box-shadow 0.18s',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(26,92,78,0.25)'
              e.currentTarget.style.boxShadow = '0 4px 18px rgba(26,92,78,0.07)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#e5e7eb'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <div style={{
              width: 38, height: 38, borderRadius: 9, flexShrink: 0,
              background: '#f0f9f5', border: '1px solid rgba(26,92,78,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#1a5c4e',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: '0.65rem', fontWeight: 600, color: '#9ca3af', letterSpacing: '0.04em', marginBottom: 2 }}>
                Office
              </div>
              <div style={{ fontSize: '0.83rem', fontWeight: 600, color: '#0d0f1a', letterSpacing: '-0.01em' }}>
                Hyderabad, Telangana, India
              </div>
            </div>
          </a>
        </div>

        {/* RIGHT — FORM */}
        <div style={{
          background: '#fff',
          border: '1px solid #e5e7eb',
          borderRadius: 18,
          padding: '32px 28px',
          boxShadow: '0 4px 32px rgba(0,0,0,0.05)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.6s 0.12s cubic-bezier(.22,1,.36,1), transform 0.6s 0.12s cubic-bezier(.22,1,.36,1)',
        }}>

          {sent ? (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 14, padding: '40px 0', textAlign: 'center',
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                background: '#f0fdf4', border: '1px solid rgba(22,163,74,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22,
              }}>✓</div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#0d0f1a', letterSpacing: '-0.02em' }}>
                Message sent successfully!
              </div>
              <div style={{ fontSize: '0.82rem', color: '#6b7280', maxWidth: 260, lineHeight: 1.6 }}>
                We'll get back to you at {form.email || 'your email'} within 24 hours.
              </div>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label style={{ fontSize: '0.68rem', fontWeight: 600, color: '#4b5563', letterSpacing: '0.02em' }}>First Name</label>
                  <input
                    name="firstName" value={form.firstName} onChange={handle}
                    placeholder="Enter Your First Name" required
                    style={inputStyle}
                    onFocus={focusStyle} onBlur={blurStyle}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label style={{ fontSize: '0.68rem', fontWeight: 600, color: '#4b5563', letterSpacing: '0.02em' }}>Last Name</label>
                  <input
                    name="lastName" value={form.lastName} onChange={handle}
                    placeholder="Enter Your Last Name" required
                    style={inputStyle}
                    onFocus={focusStyle} onBlur={blurStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontSize: '0.68rem', fontWeight: 600, color: '#4b5563', letterSpacing: '0.02em' }}>Email Address</label>
                <input
                  type="email" name="email" value={form.email} onChange={handle}
                  placeholder="Enter Your Email Address" required
                  style={inputStyle}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontSize: '0.68rem', fontWeight: 600, color: '#4b5563', letterSpacing: '0.02em' }}>Phone Number <span style={{fontWeight:400,color:'#9ca3af'}}>(optional)</span></label>
                <input
                  type="tel" name="phone" value={form.phone} onChange={handle}
                  placeholder="Enter Your Mobile Number"
                  style={inputStyle}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontSize: '0.68rem', fontWeight: 600, color: '#4b5563', letterSpacing: '0.02em' }}>Requirement</label>
                <input
                  name="subject" value={form.subject} onChange={handle}
                  placeholder="Let us Know your Requirement to Meet us..." required
                  style={inputStyle}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <label style={{ fontSize: '0.68rem', fontWeight: 600, color: '#4b5563', letterSpacing: '0.02em' }}>Message</label>
                <textarea
                  name="message" value={form.message} onChange={handle}
                  placeholder="Drop Your Valuable Message Here..."
                  required rows={4}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
                  onFocus={focusStyle} onBlur={blurStyle}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginTop: 4 }}>
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  style={{ marginTop: 3, accentColor: '#1a5c4e', width: 16, height: 16 }}
                />
                <label style={{ fontSize: '0.76rem', color: '#6b7280', lineHeight: 1.5, cursor: 'pointer', userSelect: 'none' }}>
                  I accept the <span style={{color: '#1a5c4e', textDecoration: 'underline'}}>Terms and Conditions</span> and consent to receive a response regarding my inquiry.
                </label>
              </div>

              <button
                type="submit"
                disabled={sending || !acceptedTerms}
                style={{
                  width: '100%', padding: '13px',
                  background: sending ? '#2a7a6a' : (acceptedTerms ? '#0d2b24' : '#9ca3af'),
                  color: '#fff', border: 'none', borderRadius: 10,
                  fontSize: '0.87rem', fontWeight: 700,
                  fontFamily: "'Inter', sans-serif",
                  cursor: (sending || !acceptedTerms) ? 'not-allowed' : 'pointer',
                  transition: 'background 0.18s, transform 0.13s',
                  letterSpacing: '-0.01em',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  marginTop: 6,
                }}
                onMouseEnter={e => { if (!sending && acceptedTerms) e.currentTarget.style.background = '#163d32' }}
                onMouseLeave={e => { if (!sending && acceptedTerms) e.currentTarget.style.background = '#0d2b24' }}
              >
                {sending ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 0.8s linear infinite' }}>
                      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>Send Message →</>
                )}
              </button>

              {error && (
                <p style={{ fontSize: '0.78rem', color: '#ef4444', textAlign: 'center', marginTop: 4 }}>
                  {error}
                </p>
              )}

              <p style={{ fontSize: '0.68rem', color: '#9ca3af', textAlign: 'center', marginTop: 2 }}>
                We respond within 24 hours on business days.
              </p>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 640px) {
          .contact-grid > div:first-child > div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default ContactSection;