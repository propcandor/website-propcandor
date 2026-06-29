'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Navbar from '@/components/Navbar'

const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSdmGwMej_UtvDaV3qKw2HUzAIjCQgm0MY3O95dFIlEsd2Dt5g/formResponse'
const GOOGLE_FORM_ENTRIES = {
  name: 'entry.1826018080',
  email: 'entry.235437359',
  phone: 'entry.1021311663',
  interest: 'entry.1547932845',
  message: 'entry.1843891070',
}

const SVC_ICONS = ['🏠', '🏢', '💎', '📊', '📍', '📋']

const services = [
  {
    tag: 'Residential', title: 'Residential Properties',
    desc: 'Premium apartments, villas, and floors across Noida, Greater Noida, Gurugram, and Delhi NCR with RERA-verified documentation.',
    gradient: 'linear-gradient(135deg, rgba(14,165,233,0.2), rgba(56,189,248,0.1))',
    glow: 'rgba(14,165,233,0.3)',
  },
  {
    tag: 'Commercial', title: 'Commercial Spaces',
    desc: 'Office spaces, retail shops, and co-working hubs in prime business districts with high ROI potential and future growth.',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(167,139,250,0.1))',
    glow: 'rgba(139,92,246,0.3)',
  },
  {
    tag: 'Luxury', title: 'Luxury & Ultra-Premium',
    desc: 'Exclusive penthouses, luxury villas, and designer residences in the most coveted addresses of Delhi NCR.',
    gradient: 'linear-gradient(135deg, rgba(201,162,39,0.2), rgba(240,192,64,0.1))',
    glow: 'rgba(201,162,39,0.3)',
  },
  {
    tag: 'Advisory', title: 'Investment Advisory',
    desc: 'Data-driven property investment insights, market analysis, and portfolio strategies for maximum returns.',
    gradient: 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(74,222,128,0.1))',
    glow: 'rgba(34,197,94,0.3)',
  },
  {
    tag: 'Plots', title: 'Plots & Land',
    desc: 'Verified plots and land parcels in upcoming sectors with clear titles, RERA approval, and growth potential.',
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.2), rgba(251,113,133,0.1))',
    glow: 'rgba(244,63,94,0.3)',
  },
  {
    tag: 'Legal', title: 'Legal & Documentation',
    desc: 'End-to-end legal support including title verification, registration assistance, and RERA compliance checks.',
    gradient: 'linear-gradient(135deg, rgba(14,165,233,0.2), rgba(201,162,39,0.1))',
    glow: 'rgba(14,165,233,0.2)',
  },
]

const properties = [
  {
    img: '/property1.png', type: 'residential', badge: 'Residential',
    rera: 'RERA Verified', location: 'Sector 150, Noida',
    title: 'Godrej Tropical Isle — 3/4 BHK Luxury Apartments',
    specs: ['3-4 BHK', '1850-2800 sqft', '2025 Possession'],
    price: '₹2.4 Cr onwards',
  },
  {
    img: '/property2.png', type: 'commercial', badge: 'Commercial',
    rera: 'RERA Verified', location: 'Sector 62, Gurugram',
    title: 'M3M Paragon 57 — Premium Office Spaces',
    specs: ['Office Space', '600-5000 sqft', 'Ready to Move'],
    price: '₹85 L onwards',
  },
  {
    img: '/property3.png', type: 'luxury', badge: 'Luxury',
    rera: 'RERA Verified', location: 'Golf Course Road, Gurugram',
    title: 'DLF The Camellias — Ultra Luxury Residences',
    specs: ['4-5 BHK', '7000-11000 sqft', 'Ready to Move'],
    price: '₹18 Cr onwards',
  },
]

const testimonials = [
  {
    text: 'Prop Candor made our first home purchase incredibly smooth. Their transparency and market knowledge gave us confidence at every step. Highly recommend their services!',
    name: 'Amit & Priya Verma', role: 'First-time Homebuyers, Noida', initials: 'AV',
  },
  {
    text: "As an NRI investor, I needed a trusted partner in Delhi NCR. Prop Candor's data-driven approach and honest advice helped me secure a fantastic commercial property with great returns.",
    name: 'Rakesh Mehta', role: 'NRI Investor, Dubai', initials: 'RM',
  },
  {
    text: 'The team at Prop Candor went above and beyond. From property shortlisting to legal documentation, everything was handled professionally. Their RERA-first approach is truly commendable.',
    name: 'Sneha Agarwal', role: 'Property Buyer, Gurugram', initials: 'SA',
  },
]

const faqs = [
  {
    q: 'What areas does Prop Candor operate in?',
    a: 'We operate across Delhi NCR including Noida, Greater Noida, Gurugram, Faridabad, and Delhi. Our deep market knowledge covers emerging sectors and established localities alike.',
  },
  {
    q: 'Are all your listed properties RERA verified?',
    a: 'Yes, every property listed on Prop Candor is RERA verified. We ensure complete legal compliance and transparency in all our dealings.',
  },
  {
    q: 'Do you charge buyers for your services?',
    a: 'Our property search and advisory services for buyers are completely free. We earn our commission from developers, so you get unbiased, zero-cost guidance.',
  },
  {
    q: 'How do you ensure transparency in deals?',
    a: 'We provide complete documentation upfront, verified RERA details, market comparison data, and no hidden costs. Our name literally means candor — honesty is our foundation.',
  },
  {
    q: 'Can NRIs invest through Prop Candor?',
    a: 'Absolutely! We have a dedicated NRI desk that handles everything from property selection to legal documentation, power of attorney, and virtual site visits.',
  },
  {
    q: 'What types of properties do you deal in?',
    a: 'We deal in residential (apartments, villas, floors), commercial (offices, retail), luxury properties, plots, and land parcels across Delhi NCR.',
  },
]

const FEAT_ICONS = ['🔍', '⚡', '🤝', '📱']

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [testiIndex, setTestiIndex] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [savedProps, setSavedProps] = useState<Set<number>>(new Set())
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', interest: '', message: '',
  })
  const [formErrors, setFormErrors] = useState<Record<string, boolean>>({})
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formSubmitting, setFormSubmitting] = useState(false)
  const testiTrackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 },
    )
    document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (testiTrackRef.current) {
      testiTrackRef.current.style.transform = `translateX(-${testiIndex * 100}%)`
    }
  }, [testiIndex])

  useEffect(() => {
    const timer = setInterval(() => {
      setTestiIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const filteredProperties =
    activeFilter === 'all' ? properties : properties.filter((p) => p.type === activeFilter)

  const toggleSave = (idx: number) => {
    setSavedProps((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx); else next.add(idx)
      return next
    })
  }

  const validateForm = () => {
    const errors: Record<string, boolean> = {}
    if (!formData.name.trim()) errors.name = true
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errors.email = true
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone.replace(/\D/g, '')))
      errors.phone = true
    if (!formData.interest) errors.interest = true
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    setFormSubmitting(true)
    try {
      if (GOOGLE_FORM_ACTION) {
        const params = new URLSearchParams()
        if (GOOGLE_FORM_ENTRIES.name) params.append(GOOGLE_FORM_ENTRIES.name, formData.name)
        if (GOOGLE_FORM_ENTRIES.email) params.append(GOOGLE_FORM_ENTRIES.email, formData.email)
        if (GOOGLE_FORM_ENTRIES.phone) params.append(GOOGLE_FORM_ENTRIES.phone, formData.phone)
        if (GOOGLE_FORM_ENTRIES.interest) params.append(GOOGLE_FORM_ENTRIES.interest, formData.interest)
        if (GOOGLE_FORM_ENTRIES.message) params.append(GOOGLE_FORM_ENTRIES.message, formData.message)
        await fetch(GOOGLE_FORM_ACTION, {
          method: 'POST', mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params.toString(),
        })
      }
      setFormSubmitted(true)
      setFormData({ name: '', email: '', phone: '', interest: '', message: '' })
      setTimeout(() => setFormSubmitted(false), 5000)
    } catch {
      setFormSubmitted(true)
      setFormData({ name: '', email: '', phone: '', interest: '', message: '' })
      setTimeout(() => setFormSubmitted(false), 5000)
    } finally {
      setFormSubmitting(false)
    }
  }

  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section id="hero">
        <div className="hero-bg">
          <Image src="/hero_bg.png" alt="Delhi NCR Skyline" fill style={{ objectFit: 'cover' }} priority />
        </div>
        <div className="hero-overlay" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            {"Delhi NCR's #1 Property Intelligence Firm"}
          </div>
          <h1 className="hero-h1">
            Your Property Journey,<br />Powered by Intelligence
          </h1>
          <p className="hero-sub">
            Experience property buying, selling, and investment with unprecedented
            transparency, speed, and data-driven insights across Delhi NCR.
          </p>
          <div className="hero-search">
            <input type="text" placeholder="Search locality, project, or builder..." />
            <select defaultValue="">
              <option value="" disabled>Type</option>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Luxury</option>
              <option>Plots</option>
            </select>
            <button className="hero-search-btn" onClick={() => scrollToSection('properties')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              Search
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><span className="hero-stat-num">500+</span><span className="hero-stat-label">Properties</span></div>
            <div className="hero-divider" />
            <div className="hero-stat"><span className="hero-stat-num">1000+</span><span className="hero-stat-label">Happy Families</span></div>
            <div className="hero-divider" />
            <div className="hero-stat"><span className="hero-stat-num">50+</span><span className="hero-stat-label">Top Builders</span></div>
            <div className="hero-divider" />
            <div className="hero-stat"><span className="hero-stat-num">10+</span><span className="hero-stat-label">Years Expertise</span></div>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-mouse"><div className="scroll-wheel" /></div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-visual fade-left">
              <div className="orbit-container">
                <div className="orbit-logo">
                  <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M25 8L8 22V42H20V32H30V42H42V22L25 8Z" fill="white" opacity="0.9" />
                    <circle cx="25" cy="24" r="4" fill="rgba(4,13,26,0.6)" />
                  </svg>
                </div>
                <div className="orbit-ring orbit-ring-1"><div className="orbit-dot" /></div>
                <div className="orbit-ring orbit-ring-2"><div className="orbit-dot orbit-dot-gold" /></div>
                <div className="orbit-ring orbit-ring-3"><div className="orbit-dot" /></div>
              </div>
              <div className="about-badges">
                <div className="about-badge-card">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  RERA Certified
                </div>
                <div className="about-badge-card">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  Top Rated
                </div>
              </div>
              <div className="mini-stats">
                <div className="mini-stat-card"><div className="num">98%</div><div className="lbl">Client Satisfaction</div></div>
                <div className="mini-stat-card"><div className="num">24hr</div><div className="lbl">Response Time</div></div>
              </div>
            </div>
            <div className="about-text fade-right">
              <div className="section-tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
                About Us
              </div>
              <h2 className="section-title">Redefining Real Estate with Radical Transparency</h2>
              <p className="section-sub">
                Prop Candor was founded on a simple belief &mdash; every property transaction
                should be honest, intelligent, and stress-free. We combine deep market expertise
                with data-driven insights to deliver an unmatched experience.
              </p>
              <div className="pillars">
                <div className="pillar">
                  <div className="pillar-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </div>
                  <div className="pillar-text">
                    <h4>Transparent Dealings</h4>
                    <p>No hidden costs, no surprises. Complete documentation upfront.</p>
                  </div>
                </div>
                <div className="pillar">
                  <div className="pillar-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                  </div>
                  <div className="pillar-text">
                    <h4>Data-Driven Insights</h4>
                    <p>Market analytics and pricing intelligence for smarter decisions.</p>
                  </div>
                </div>
                <div className="pillar">
                  <div className="pillar-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  </div>
                  <div className="pillar-text">
                    <h4>RERA-First Approach</h4>
                    <p>Every property is RERA verified and legally compliant.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="container text-center">
          <div className="section-tag fade-up">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            Our Services
          </div>
          <h2 className="section-title fade-up delay-1">Comprehensive Real Estate Solutions</h2>
          <p className="section-sub fade-up delay-2">
            From your first home to your next big investment &mdash; we cover every dimension
            of real estate with expertise and integrity.
          </p>
          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className={`service-card fade-up delay-${Math.min(i + 1, 5)}`}>
                <div className="service-icon" style={{ background: s.gradient }}>{SVC_ICONS[i]}</div>
                <span className="service-tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-glow" style={{ background: `radial-gradient(circle, ${s.glow}, transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTIES */}
      <section id="properties" className="section">
        <div className="container text-center">
          <div className="section-tag fade-up">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            Featured Properties
          </div>
          <h2 className="section-title fade-up delay-1">Handpicked Properties Across Delhi NCR</h2>
          <p className="section-sub fade-up delay-2">
            Every property is RERA verified, legally vetted, and chosen for maximum value and livability.
          </p>
          <div className="filter-bar fade-up delay-3">
            {['all', 'residential', 'commercial', 'luxury'].map((f) => (
              <button key={f} className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}>
                {f === 'all' ? 'All Properties' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="properties-grid">
            {filteredProperties.map((p, i) => (
              <div key={i} className="prop-card fade-up">
                <div className="prop-img-wrap">
                  <Image src={p.img} alt={p.title} width={400} height={220}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span className={`prop-badge ${p.type}`}>{p.badge}</span>
                  <span className="rera-badge">{p.rera}</span>
                  <button className={`save-btn ${savedProps.has(i) ? 'saved' : ''}`}
                    onClick={() => toggleSave(i)} aria-label="Save property">
                    {savedProps.has(i) ? '❤' : '♡'}
                  </button>
                </div>
                <div className="prop-body">
                  <div className="prop-location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {p.location}
                  </div>
                  <div className="prop-title">{p.title}</div>
                  <div className="prop-specs">
                    {p.specs.map((spec, j) => <span key={j} className="prop-spec">{spec}</span>)}
                  </div>
                  <div className="prop-footer">
                    <span className="prop-price">{p.price}</span>
                    <button className="prop-enq-btn" onClick={() => scrollToSection('contact')}>
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="whyus" className="section">
        <div className="container text-center">
          <div className="section-tag fade-up">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Why Choose Us
          </div>
          <h2 className="section-title fade-up delay-1">Numbers That Speak for Themselves</h2>
          <p className="section-sub fade-up delay-2">
            {"Our track record of transparency, speed, and client satisfaction sets us apart in Delhi NCR's real estate landscape."}
          </p>
          <div className="stats-grid" style={{ marginTop: 48 }}>
            {[
              { num: '1000+', label: 'Happy Families Served', gold: false },
              { num: '₹500 Cr+', label: 'Worth of Properties Sold', gold: true },
              { num: '98%', label: 'Client Satisfaction Rate', gold: false },
            ].map((s, i) => (
              <div key={i} className={`stat-card fade-up delay-${i + 1}`}>
                <span className={`stat-num ${s.gold ? 'gold' : ''}`}>{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="features-grid">
            {[
              { title: 'RERA Verified', desc: 'Every property is verified and compliant' },
              { title: 'Fast Closings', desc: 'Average deal closure in under 30 days' },
              { title: 'Zero Brokerage*', desc: 'Free service for property buyers' },
              { title: '24/7 Support', desc: 'Dedicated relationship manager for you' },
            ].map((f, i) => (
              <div key={i} className={`feat-card fade-up delay-${i + 1}`}>
                <div className="feat-icon">{FEAT_ICONS[i]}</div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="section">
        <div className="container text-center">
          <div className="section-tag fade-up">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Client Testimonials
          </div>
          <h2 className="section-title fade-up delay-1">Trusted by 1000+ Families</h2>
          <p className="section-sub fade-up delay-2">
            Real stories from real people who found their dream properties with Prop Candor.
          </p>
          <div className="testi-slider fade-up delay-3">
            <div className="testi-track" ref={testiTrackRef}>
              {testimonials.map((t, i) => (
                <div key={i} className="testi-card">
                  <div className="testi-stars">{'★★★★★'}</div>
                  <p className="testi-text">&ldquo;{t.text}&rdquo;</p>
                  <div className="testi-author">
                    <div className="testi-avatar">{t.initials}</div>
                    <div>
                      <div className="testi-name">{t.name}</div>
                      <div className="testi-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="testi-controls">
              <button className="testi-btn" onClick={() => setTestiIndex((p) => (p - 1 + testimonials.length) % testimonials.length)} aria-label="Previous">&lsaquo;</button>
              <div className="testi-dots">
                {testimonials.map((_, i) => (
                  <button key={i} className={`testi-dot ${testiIndex === i ? 'active' : ''}`} onClick={() => setTestiIndex(i)} aria-label={`Testimonial ${i + 1}`} />
                ))}
              </div>
              <button className="testi-btn" onClick={() => setTestiIndex((p) => (p + 1) % testimonials.length)} aria-label="Next">&rsaquo;</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="container text-center">
          <div className="section-tag fade-up">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            FAQ
          </div>
          <h2 className="section-title fade-up delay-1">Frequently Asked Questions</h2>
          <p className="section-sub fade-up delay-2">
            {"Got questions? We've got answers. If you don't find what you're looking for, reach out to us directly."}
          </p>
          <div className="faq-grid">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item fade-up delay-${Math.min(i + 1, 5)} ${openFaq === i ? 'open' : ''}`}>
                <div className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span className="faq-q-text">{faq.q}</span>
                  <span className="faq-chevron">{'▼'}</span>
                </div>
                <div className="faq-a">
                  <div className="faq-a-inner">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 0 }}>
            <div className="section-tag fade-up">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Get In Touch
            </div>
            <h2 className="section-title fade-up delay-1">Start Your Property Journey Today</h2>
            <p className="section-sub fade-up delay-2">
              {"Whether you're buying your first home or making a strategic investment, our experts are ready to help."}
            </p>
          </div>
          <div className="contact-grid">
            <div className="fade-left">
              <div className="contact-info-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <h4>Phone</h4>
                  <p><a href="tel:+917497837658">+91 74978 37658</a></p>
                  <p><a href="tel:+918750812024">+91 87508 12024</a></p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <p><a href="mailto:contact@propcandor.com">contact@propcandor.com</a></p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <h4>Office</h4>
                  <p>Delhi NCR, India</p>
                </div>
              </div>
              <div className="social-row">
                <a href="https://www.instagram.com/propcandor" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://www.facebook.com/propcandor" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://www.linkedin.com/company/propcandor" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="https://www.youtube.com/@propcandor" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                </a>
              </div>
            </div>

            <form className="contact-form fade-right" onSubmit={handleSubmit} noValidate>
              {formSubmitted && (
                <div style={{
                  background: 'rgba(34,197,94,0.15)',
                  border: '1px solid rgba(34,197,94,0.4)',
                  borderRadius: 10, padding: '14px 20px', marginBottom: 20,
                  color: '#4ade80', fontWeight: 600, fontSize: '0.95rem',
                }}>
                  {"Thank you! Your enquiry has been submitted successfully. We'll get back to you shortly."}
                </div>
              )}
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Your name" value={formData.name}
                    onChange={(e) => { setFormData({ ...formData, name: e.target.value }); setFormErrors({ ...formErrors, name: false }) }} />
                  {formErrors.name && <div className="form-error show">Please enter your name</div>}
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" placeholder="your@email.com" value={formData.email}
                    onChange={(e) => { setFormData({ ...formData, email: e.target.value }); setFormErrors({ ...formErrors, email: false }) }} />
                  {formErrors.email && <div className="form-error show">Please enter a valid email</div>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone *</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" value={formData.phone}
                    onChange={(e) => { setFormData({ ...formData, phone: e.target.value }); setFormErrors({ ...formErrors, phone: false }) }} />
                  {formErrors.phone && <div className="form-error show">Please enter a valid 10-digit phone number</div>}
                </div>
                <div className="form-group">
                  <label>Interested In *</label>
                  <select value={formData.interest}
                    onChange={(e) => { setFormData({ ...formData, interest: e.target.value }); setFormErrors({ ...formErrors, interest: false }) }}>
                    <option value="">Select interest</option>
                    <option>Residential Property</option>
                    <option>Commercial Property</option>
                    <option>Luxury Property</option>
                    <option>Plot / Land</option>
                    <option>Investment Advisory</option>
                    <option>Other</option>
                  </select>
                  {formErrors.interest && <div className="form-error show">Please select your interest</div>}
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Tell us about your requirements..." value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
              </div>
              <button type="submit" className="btn btn-gold"
                style={{ width: '100%', justifyContent: 'center' }} disabled={formSubmitting}>
                {formSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                {!formSubmitting && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#hero" className="nav-logo">
                <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 4L4 16V32H14V22H22V32H32V16L18 4Z" fill="url(#houseGradF)" stroke="rgba(56,189,248,0.6)" strokeWidth="0.5" />
                  <circle cx="18" cy="17" r="3" fill="rgba(56,189,248,0.8)" />
                  <defs>
                    <linearGradient id="houseGradF" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0ea5e9" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="nav-logo-text">PROP CANDOR</span>
              </a>
              <p>{"Delhi NCR's leading property intelligence firm. Transparent, fast, and trusted real estate services."}</p>
              <div className="social-row">
                <a href="https://www.instagram.com/propcandor" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://www.facebook.com/propcandor" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://www.linkedin.com/company/propcandor" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
              </div>
            </div>
            <div className="footer-col">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#properties">Properties</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Services</h5>
              <ul>
                <li><a href="#services">Residential</a></li>
                <li><a href="#services">Commercial</a></li>
                <li><a href="#services">Luxury</a></li>
                <li><a href="#services">Investment Advisory</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Contact</h5>
              <ul>
                <li><a href="tel:+917497837658">+91 74978 37658</a></li>
                <li><a href="tel:+918750812024">+91 87508 12024</a></li>
                <li><a href="mailto:contact@propcandor.com">contact@propcandor.com</a></li>
                <li><a href="#contact">Delhi NCR, India</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-rera">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              RERA Compliant
            </span>
            <span className="footer-copy">&copy; {new Date().getFullYear()} Prop Candor. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FLOAT */}
      <a id="wa-float"
        href="https://wa.me/917497837658?text=Hi%20Prop%20Candor%2C%20I%27m%20interested%20in%20property%20consultation."
        target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.004 0h-.008C7.174 0 .004 7.176.004 16.004c0 3.502 1.132 6.744 3.054 9.378L1.054 31.076l5.882-1.936a15.91 15.91 0 0 0 9.068 2.86C24.826 31.996 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.554 22.618c-.396 1.116-2.33 2.058-3.25 2.14-.838.074-1.894.106-3.06-.192a28.42 28.42 0 0 1-2.772-1.024c-4.88-2.114-8.068-7.052-8.312-7.382-.244-.33-1.99-2.648-1.99-5.052 0-2.404 1.258-3.586 1.704-4.076.446-.49.976-.614 1.302-.614.326 0 .652.004.936.018.3.014.704-.114 1.102.842.396.954 1.35 3.294 1.468 3.534.12.24.198.524.04.844-.158.326-.24.524-.474.808-.236.284-.496.636-.708.852-.236.238-.482.498-.208.976.276.478 1.226 2.024 2.632 3.278 1.81 1.614 3.336 2.114 3.812 2.354.476.24.754.2 1.032-.12.278-.32 1.194-1.394 1.512-1.874.316-.48.636-.396 1.072-.238.436.158 2.77 1.308 3.246 1.546.476.238.794.356.914.554.118.2.118 1.14-.278 2.256z"/>
        </svg>
      </a>
    </>
  )
}
