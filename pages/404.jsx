import Head from "next/head";

export const config = { unstable_runtimeJS: false };

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>404 — Page Not Found | Mohammed Adil KP</title>
          <meta name="description" content="The page you are looking for does not exist. Return to Mohammed Adil KP’s portfolio homepage." />
          <meta name="robots" content="noindex, follow" />
          <link rel="icon" href="/assets/website-favicon.svg?v=2" type="image/svg+xml" />
          <link rel="stylesheet" href="/css/style.css?v=154" />
          <link rel="preload" href="/assets/fonts/manrope-variable.woff2" as="font" type="font/woff2" crossOrigin />
          <link rel="preload" href="/assets/fonts/geist-variable.woff2" as="font" type="font/woff2" crossOrigin />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
          {/* Floating Sticky Pill Navbar */}
        <div className="menu-backdrop" aria-hidden="true"></div>
        <header className="floating-header" id="site-header">
          <div className="header-pill-inner">
            <a className="brand-pill" href="/" aria-label="Adil KP home">
              <img src="/assets/favicon.svg?v=3" width="40" height="40" alt="" />
            </a>

            <nav className="nav-pill-track" id="navigation" aria-label="Main navigation">
              <span className="nav-hover-box" aria-hidden="true"></span>
              <a href="/" className="nav-link">Home</a>
              <a href="/services" className="nav-link">Services</a>
              <a href="/work" className="nav-link">Work</a>
              <a href="/about" className="nav-link">About</a>
              <a href="/blog" className="nav-link">Blog</a>
              <a href="/contact" className="nav-link">Contact</a>
              <a href="https://calendly.com/mohammedaadhilkp" className="mobile-schedule-btn" data-schedule-call="" target="_blank" rel="noopener noreferrer"><span className="schedule-call-dot" aria-hidden="true"></span>Schedule a call</a>
            </nav>

            <div className="header-cta-wrap">
              <button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="navigation">
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
          <a href="https://calendly.com/mohammedaadhilkp" className="header-cta-btn" data-schedule-call="" target="_blank" rel="noopener noreferrer"><span className="schedule-call-dot" aria-hidden="true"></span>Schedule a call</a>
        </header>
        <main id="main">
          <section className="error-page wrap">
            <span className="error-code">404</span>
            <h1 className="split-blur">Page not found</h1>
            <p>The page you are looking for may have been moved, renamed, or no longer exists. Let’s get you back on track.</p>
            <a className="button" href="/">Back to Home ↗</a>
          </section>
        </main>
          {/* Luxury Footer with Giant Watermark Typography */}
        <footer className="footer-luxury">
          <div className="wrap">
            <div className="footer-top-grid">
              <div className="footer-brand-col">
                <a className="footer-logo" href="/">
                  <img src="/assets/favicon.svg?v=4#hero" alt="Adil KP home" width="72" height="72" />
                </a>
                <p className="footer-tagline-text">Digital marketer from Kerala. Building brands that scale with strategy, not luck.</p>

                <a className="footer-project-link" href="/contact/">Let’s work together <span aria-hidden="true">↗</span></a>
              </div>

              <div className="footer-nav-cols">
                <div>
                  <div className="footer-col-title">Explore</div>
                  <div className="footer-col-links">
                    <a href="/">Home</a>
                    <a href="/#about">About Me</a>
                    <a href="/#faq">FAQ</a>
                  </div>
                </div>
                <div>
                  <div className="footer-col-title">Services</div>
                  <div className="footer-col-links">
                    <a href="/#services">Performance Ads</a>
                    <a href="/#services">Social Media</a>
                    <a href="/#services">SEO &amp; GEO</a>
                  </div>
                </div>
                <div>
                  <div className="footer-col-title">Works</div>
                  <div className="footer-col-links">
                    <a href="/#work">Selected Projects</a>
                    <a href="/#videos">Motion &amp; AI Video</a>
                    <a href="/contact/">Get Quote</a>
                  </div>
                </div>
                <div>
                  <div className="footer-col-title">Contact</div>
                  <div className="footer-col-links">
                    <a href="https://wa.me/917736735421" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    <a href="https://www.linkedin.com/in/mohammedadilkp/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="https://www.instagram.com/aadhil.l/" target="_blank" rel="noopener noreferrer">Instagram</a>
                    <a href="https://x.com/mohdadilkp" target="_blank" rel="noopener noreferrer">Twitter / X</a>
                    <a href="https://www.behance.net/adil-digitalmarketer" target="_blank" rel="noopener noreferrer">Behance</a>
                    <a href="mailto:mohammedaadhilkp@gmail.com">Email</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-info-bar">
              <div className="footer-company-info">
                <strong>Mohammed Adil KP</strong><br />
                Kannur, Kerala — India • <a href="mailto:mohammedaadhilkp@gmail.com">mohammedaadhilkp@gmail.com</a>
              </div>
              <div className="footer-social-icons">
                <a href="https://wa.me/917736735421" aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noopener noreferrer"><img className="whatsapp-icon" src="/assets/whatsapp-white.svg" width="24" height="24" alt="" aria-hidden="true" /></a>
                <a href="https://www.linkedin.com/in/mohammedadilkp/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4" /></svg></a>
                <a href="https://www.behance.net/adil-digitalmarketer" aria-label="Behance" title="Behance" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h5a3 3 0 0 1 0 6H2V6Zm0 6h5a3 3 0 0 1 0 6H2v-6ZM16 6h5M14 14h8a4 4 0 0 0-8 0v1a4 4 0 0 0 7.2 2.4" /></svg></a>
                <a href="https://x.com/mohdadilkp" aria-label="X" title="X" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.487 3.24H4.3l13.31 17.403Z" /></svg></a>
                <a href="https://www.instagram.com/aadhil.l/" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></svg></a>
                <a href="mailto:mohammedaadhilkp@gmail.com" aria-label="Email" title="Email"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></a>
                <a href="tel:+917736735421" aria-label="Phone" title="Phone"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m7 3 3 5-2 2a16 16 0 0 0 6 6l2-2 5 3v3a2 2 0 0 1-2 1C10 20 4 14 3 5a2 2 0 0 1 1-2Z" /></svg></a>

              </div>
            </div>

            <div className="footer-bottom-row">
              <span>© 2026 Mohammed Adil KP. All rights reserved.</span>
              <span>Built with passion in Kerala.</span>
            </div>
            <div className="footer-giant-watermark" aria-hidden="true">Mohammed Adil<span className="footer-name-highlight">Mohammed Adil</span></div>
          </div>
        </footer>
    </>
  );
}
