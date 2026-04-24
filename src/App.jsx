import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ============================================
   Data
   ============================================ */

const features = [
  {
    emoji: "🧠",
    iconClass: "feature-icon-ai",
    title: "AI Posture Tracking",
    description:
      "Built-in sensors detect slouching and micro-adjust the desk height in real time, keeping your spine aligned without you lifting a finger.",
  },
  {
    emoji: "⭕",
    iconClass: "feature-icon-ring",
    title: "Activity Rings",
    description:
      "Gentle haptic nudges remind you to stand after prolonged sitting. Hit daily goals and track your sit-stand ratio over time.",
  },
  {
    emoji: "⚡",
    iconClass: "feature-icon-cable",
    title: "Cable-Free Aesthetic",
    description:
      "Integrated wireless charging, hidden cable channels, and built-in power management keep your workspace beautifully minimal.",
  },
];

const faqs = [
  {
    q: "When will LumiDesk ship?",
    a: "We're targeting Q4 2026 for the first batch. Waitlist members get priority access and early-bird pricing up to 40% off retail.",
  },
  {
    q: "What technology powers the posture tracking?",
    a: "LumiDesk uses an array of LiDAR depth sensors and a custom-trained ML model that runs entirely on-device — no cameras, no cloud uploads, complete privacy.",
  },
  {
    q: "Does it work with my existing monitor and accessories?",
    a: "Absolutely. The desk surface is 60×30 inches with a universal VESA mount adapter and two integrated Qi2 wireless charging pads.",
  },
  {
    q: "Is the page responsive?",
    a: "Yes. This landing page fluidly adapts across mobile (320px+), tablet (768px+), and desktop (1024px+) viewports using CSS Grid and Flexbox.",
  },
];

/* ============================================
   Animated section wrapper
   ============================================ */

function AnimatedSection({ children, className = "", id = "", delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id={id} className={className} ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {children}
      </motion.div>
    </section>
  );
}

/* ============================================
   Toast component
   ============================================ */

function Toast({ message, visible }) {
  return (
    <div className={`toast ${visible ? "show" : ""}`} role="alert">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      {message}
    </div>
  );
}

/* ============================================
   App
   ============================================ */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const emailInput = form.querySelector('input[type="email"]');
    // Use HTML5 validation API
    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }
    const email = emailInput.value;
    if (email) {
      showToast(`🎉 You're on the list, ${email.split("@")[0]}!`);
      form.reset();
    }
  };

  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <div>
      {/* ======================== HEADER ======================== */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="logo" aria-label="LumiDesk home">
            <div className="logo-icon">L</div>
            <span className="logo-text">LumiDesk</span>
          </a>

          <nav className="nav-desktop" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#waitlist" className="btn-glow header-cta" style={{ padding: "0.65rem 1.5rem", fontSize: "0.88rem" }}>
            Join Waitlist
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </a>

          <button
            className="hamburger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 12h16" /><path d="M4 6h16" /><path d="M4 18h16" /></svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#waitlist" className="btn-glow" onClick={() => setMenuOpen(false)} style={{ textAlign: "center" }}>
              Join Waitlist
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* ======================== HERO ======================== */}
        <section className="hero" id="waitlist">
          <div className="hero-bg-orbs">
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-orb hero-orb-3" />
          </div>

          <div className="container hero-grid">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="hero-badge">
                  <span className="hero-badge-dot" />
                  Now accepting early access sign-ups
                </div>

                <h1 className="hero-title">
                  Your posture,{" "}
                  <span className="gradient-text">perfected automatically.</span>
                </h1>

                <p className="hero-subtitle">
                  Meet LumiDesk, the AI-powered smart desk that learns your habits
                  and adjusts to keep you healthy, focused, and pain-free.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              >
                <form className="hero-form" onSubmit={handleEmailSubmit}>
                  <div className="email-input-wrap">
                    <input
                      type="email"
                      className="email-input"
                      placeholder="Enter your email"
                      required
                      aria-label="Email address"
                      id="hero-email"
                    />
                    <button type="submit" className="btn-glow form-btn">
                      Get Early Access
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                  <p className="hero-trust">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    No spam. Unsubscribe anytime. Your data stays private.
                  </p>
                </form>
              </motion.div>
            </div>

            <motion.div
              className="hero-image-wrap"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              <div className="hero-image-glow" />
              <div className="hero-image-container">
                <img
                  src="/lumidesk-hero.png"
                  alt="LumiDesk AI-powered smart standing desk in a modern home office, with LED accent lighting and a clean cable-free surface"
                  className="hero-image"
                />
              </div>

              {/* Floating chips */}
              <div className="hero-chip hero-chip-1" aria-hidden="true">
                <span className="hero-chip-icon">🧠</span>
                Posture: Optimal
              </div>
              <div className="hero-chip hero-chip-2" aria-hidden="true">
                <span className="hero-chip-icon">⚡</span>
                Height adjusted
              </div>
            </motion.div>
          </div>
        </section>

        {/* ======================== FEATURES ======================== */}
        <AnimatedSection id="features" className="features">
          <div className="container">
            <div className="features-header">
              <p className="section-label">✦ Why LumiDesk</p>
              <h2 className="features-title">
                The desk that works as hard as you do.
              </h2>
              <p className="features-subtitle">
                Three intelligent systems working together to transform how you
                sit, stand, and focus throughout the day.
              </p>
            </div>

            <div className="features-grid">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  className="glass-card feature-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <div className={`feature-icon ${feature.iconClass}`}>
                    {feature.emoji}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* ======================== TESTIMONIAL ======================== */}
        <AnimatedSection id="testimonials" className="testimonial">
          <div className="container">
            <div className="features-header">
              <p className="section-label">💬 Social Proof</p>
              <h2 className="features-title">
                Don't just take our word for it.
              </h2>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="testimonial-star">★</span>
                ))}
              </div>
              <div className="testimonial-quote-mark">"</div>
              <p className="testimonial-text">
                LumiDesk completely cured my lower back pain in three weeks. It's
                like having a chiropractor in my office. The automatic adjustments
                are so subtle I barely notice them — until I realize I've been
                working pain-free for hours.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">JD</div>
                <span className="testimonial-name">Jane Doe</span>
                <span className="testimonial-role">Software Engineer, Bay Area</span>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* ======================== FAQ ======================== */}
        <AnimatedSection id="faq" className="faq">
          <div className="container">
            <div className="faq-header">
              <p className="section-label">❓ FAQ</p>
              <h2 className="faq-title">Frequently asked questions</h2>
            </div>

            <div className="faq-list">
              {faqs.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={item.q}
                    className={`faq-item ${isOpen ? "open" : ""}`}
                  >
                    <button
                      className="faq-button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      id={`faq-btn-${index}`}
                      aria-controls={`faq-panel-${index}`}
                    >
                      <span>{item.q}</span>
                      <span className="faq-toggle">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <p
                        className="faq-answer"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-btn-${index}`}
                      >
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ======================== BOTTOM CTA ======================== */}
        <AnimatedSection className="bottom-cta">
          <div className="container">
            <div className="bottom-cta-card">
              <div className="bottom-cta-bg">
                <div className="bottom-cta-orb bottom-cta-orb-1" />
                <div className="bottom-cta-orb bottom-cta-orb-2" />
              </div>

              <div className="bottom-cta-content">
                <p className="section-label">🚀 Get Started</p>
                <h2 className="bottom-cta-title">
                  Don't miss out.
                </h2>
                <p className="bottom-cta-text">
                  Join <strong>10,000+</strong> professionals upgrading their
                  workspace. Reserve your LumiDesk today and get exclusive
                  early-bird pricing.
                </p>

                <form
                  className="bottom-cta-form"
                  onSubmit={handleEmailSubmit}
                >
                  <input
                    type="email"
                    className="email-input"
                    placeholder="you@company.com"
                    required
                    aria-label="Email address for waitlist"
                    id="bottom-email"
                  />
                  <button type="submit" className="btn-glow form-btn">
                    Get Early Access
                  </button>
                </form>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </main>

      {/* ======================== FOOTER ======================== */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copy">© 2026 LumiDesk Inc. All rights reserved.</p>
          <div className="footer-links">
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Privacy Policy</a>
          </div>
        </div>
      </footer>

      {/* Toast notification */}
      <Toast message={toastMsg} visible={toastVisible} />
    </div>
  );
}
