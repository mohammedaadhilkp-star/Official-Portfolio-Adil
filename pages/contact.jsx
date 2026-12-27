import Head from "next/head";
import { pageContent, structuredDataHtml } from "../content/page-content";
import { loadPageContent } from "../content/load-page-content";

export const config = { unstable_runtimeJS: false };

export async function getStaticProps() {
  return loadPageContent("contact");
}

export default function ContactPage({ content }) {
  const { text, image, imageAlt, link, seo } = pageContent(content, "contact");
  const jsonLd = structuredDataHtml(seo.structuredData);
  return (
    <>
      <Head>
        {seo.snippet && <meta name="googlebot" content={seo.snippet} />}
        <title>{seo.title ?? "Contact — Mohammed Adil KP"}</title>
          <meta name="description" content={seo.description ?? "Request a free business audit, start a project, or schedule a call with Mohammed Adil KP."} />
          {seo.robots && <meta name="robots" content={seo.robots} />}
          <link rel="canonical" href={seo.canonical} />
          <link rel="icon" href="/assets/website-favicon.svg?v=2" type="image/svg+xml" />
          <link rel="stylesheet" href="/css/style.css?v=154" />
          <link rel="preload" href="/assets/fonts/manrope-variable.woff2" as="font" type="font/woff2" crossOrigin />
          <link rel="preload" href="/assets/fonts/geist-variable.woff2" as="font" type="font/woff2" crossOrigin />
          <link rel="stylesheet" href="/css/reach.css?v=10" />
          <link rel="stylesheet" href="/css/blog-hero.css?v=5" />
        {(seo.socialTitle ?? seo.title) && <meta property="og:title" content={seo.socialTitle ?? seo.title} />}
        {(seo.socialDescription ?? seo.description) && <meta property="og:description" content={seo.socialDescription ?? seo.description} />}
        {seo.socialImage && <meta property="og:image" content={seo.socialImage} />}
        {seo.socialImageAlt && <meta property="og:image:alt" content={seo.socialImageAlt} />}
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />}
      </Head>
      <a data-admin-text="general.text1" className="skip-link" href={link("general.link1")}>{text("general.text1")}</a>
          <div className="menu-backdrop" aria-hidden="true"></div>
          <header className="floating-header" id="site-header">
          <div className="header-pill-inner">
            <a className="brand-pill" href={link("navigation.link1")} aria-label="Adil KP home">
              <img src="/assets/favicon.svg?v=3" width="40" height="40" alt="" />
            </a>

            <nav className="nav-pill-track" id="navigation" aria-label="Main navigation">
              <span className="nav-hover-box" aria-hidden="true"></span>
              <a data-admin-text="navigation.text1" href={link("navigation.link2")} className="nav-link">{text("navigation.text1")}</a>
              <a data-admin-text="navigation.text2" href={link("navigation.link3")} className="nav-link">{text("navigation.text2")}</a>
              <a data-admin-text="navigation.text3" href={link("navigation.link4")} className="nav-link">{text("navigation.text3")}</a>
              <a data-admin-text="navigation.text4" href={link("navigation.link5")} className="nav-link">{text("navigation.text4")}</a>
              <a data-admin-text="navigation.text5" href={link("navigation.link6")} className="nav-link">{text("navigation.text5")}</a>
              <a data-admin-text="navigation.text6" href={link("navigation.link7")} className="nav-link" aria-current="page">{text("navigation.text6")}</a>
              <a data-admin-text="navigation.text7" href={link("navigation.link8")} className="mobile-schedule-btn" data-schedule-call="" target="_blank" rel="noopener noreferrer"><span className="schedule-call-dot" aria-hidden="true"></span>{text("navigation.text7")}</a>
            </nav>

            <div className="header-cta-wrap">
              <button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="navigation">
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
          <a data-admin-text="navigation.text8" href={link("navigation.link9")} className="header-cta-btn" data-schedule-call="" target="_blank" rel="noopener noreferrer"><span className="schedule-call-dot" aria-hidden="true"></span>{text("navigation.text8")}</a>
        </header>

      <main id="main">
        <section className="blog-hero blog-wave" id="hero" aria-labelledby="contact-title">
          <div className="gradient-bars" aria-hidden="true"></div>
          <div className="wrap">
            <h1 data-admin-text="hero.text1 hero.text2" id="contact-title">{text("hero.text1")}<br />{text("hero.text2")}</h1>
            <p data-admin-text="hero.text3 hero.text4" className="blog-hero-description">{text("hero.text3")}<br />{text("hero.text4")}</p>
            <div className="hero-cta-buttons">
              <a href={link("hero.link1")} className="hero-btn-white"><span data-admin-text="hero.text5">{text("hero.text5")}</span><svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg></a>
              <a href={link("hero.link2")} data-schedule-call="" target="_blank" rel="noopener noreferrer" className="hero-btn-glass"><span data-admin-text="hero.text6">{text("hero.text6")}</span><svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg></a>
            </div>
          </div>
          <a className="blog-scroll-cue" aria-label="Scroll to next section" href={link("hero.link3")}><span aria-hidden="true">↓</span></a>
        </section>
        <section className="consultation-section" id="business-audit" aria-labelledby="business-audit-title">
          <div className="wrap consultation-grid">
            <div className="audit-intro">
              <h2 data-admin-text="businessAudit.text1" id="business-audit-title">{text("businessAudit.text1")}</h2>
              <p data-admin-text="businessAudit.text2">{text("businessAudit.text2")}</p>
              <p data-admin-text="businessAudit.text3">{text("businessAudit.text3")}</p>
            </div>
            <form data-email-enquiry="" className="consultation-form" action="/api/audit" method="post">
              <input type="hidden" name="service" defaultValue="Free business audit" />
              <input name="_honey" hidden tabIndex="-1" autoComplete="off" />
              <div className="contact-field-grid">
                <div className="contact-field">
                  <label data-admin-text="businessAudit.text4" htmlFor="audit-name">{text("businessAudit.text4")}</label>
                  <input id="audit-name" name="name" autoComplete="name" required maxLength="100" pattern=".*\S.*" placeholder="Your full name" />
                </div>
                <div className="contact-field">
                  <label data-admin-text="businessAudit.text5" htmlFor="audit-email">{text("businessAudit.text5")}</label>
                  <input id="audit-email" name="email" type="email" autoComplete="email" required maxLength="160" placeholder="you@company.com" />
                </div>
                <div className="contact-field">
                  <label data-admin-text="businessAudit.text6" htmlFor="audit-company">{text("businessAudit.text6")}</label>
                  <input id="audit-company" name="company" autoComplete="organization" required maxLength="150" pattern=".*\S.*" placeholder="Your business name" />
                </div>
                <div className="contact-field">
                  <label data-admin-text="businessAudit.text7" htmlFor="audit-website">{text("businessAudit.text7")}</label>
                  <input id="audit-website" name="website" type="url" required pattern="https?://.+" placeholder="https://example.com" />
                </div>
              </div>
              <div className="contact-field">
                <label data-admin-text="businessAudit.text8" htmlFor="audit-goals">{text("businessAudit.text8")}</label>
                <textarea id="audit-goals" name="message" required maxLength="1500" placeholder="For example, I’d like more visitors to book a call."></textarea>
              </div>
              <button data-admin-text="businessAudit.text9" type="submit">{text("businessAudit.text9")}</button>
              <p className="contact-feedback" data-email-status="" role="status"></p>
            </form>
          </div>
        </section>
        <section className="wrap" id="enquiry" aria-labelledby="enquiry-title">
          <div className="reach" data-text-fx="off">
            <div className="reach-info">
              <span className="reach-mark"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M3 5h18v14H3z M3 5l9 8 9-8" /></svg></span>
              <p data-admin-text="enquiry.text1">{text("enquiry.text1")}</p>
              <h2 data-admin-text="enquiry.text2" id="enquiry-title">{text("enquiry.text2")}</h2>
              <a data-admin-text="enquiry.text3" href={link("enquiry.link1")}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M3 5h18v14H3z M3 5l9 8 9-8" /></svg>{text("enquiry.text3")}</a>
              <a href={link("enquiry.link2")} target="_blank" rel="noopener noreferrer"><img src="/assets/whatsapp-white.svg" width="20" height="20" alt="WhatsApp" />+91 77367 35421</a>
              <p data-admin-text="enquiry.text4"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0" /></svg>{text("enquiry.text4")}</p>
              <p data-admin-text="enquiry.text5"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2" /></svg>{text("enquiry.text5")}</p>
              <a data-admin-text="enquiry.text6" className="reach-call" href={link("enquiry.link3")} data-schedule-call="" target="_blank" rel="noopener noreferrer"><span className="schedule-call-dot" aria-hidden="true"></span>{text("enquiry.text6")}</a>
              <div className="reach-links"><a href={link("enquiry.link4")} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h5a3 3 0 0 1 0 6H2V6Zm0 6h5a3 3 0 0 1 0 6H2v-6ZM16 6h5M14 14h8a4 4 0 0 0-8 0v1a4 4 0 0 0 7.2 2.4" /></svg><span data-admin-text="enquiry.text7">{text("enquiry.text7")}</span></a><a href={link("enquiry.link5")} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.487 3.24H4.3l13.31 17.403Z" /></svg><span data-admin-text="enquiry.text8">{text("enquiry.text8")}</span></a><a href={link("enquiry.link6")} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4" /></svg><span data-admin-text="enquiry.text9">{text("enquiry.text9")}</span></a><a href={link("enquiry.link7")} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></svg><span data-admin-text="enquiry.text10">{text("enquiry.text10")}</span></a></div>
            </div>
            <div className="reach-panel">
              <h3 data-admin-text="enquiry.text11">{text("enquiry.text11")}</h3>
              <form data-email-enquiry="" id="project-enquiry" action="/api/enquiry" method="post">
              <input type="text" name="_honey" tabIndex="-1" autoComplete="off" hidden aria-hidden="true" />
              <div><label data-admin-text="enquiry.text12" htmlFor="enquiry-name">{text("enquiry.text12")}<span>*</span></label><input id="enquiry-name" name="name" autoComplete="name" required maxLength="100" placeholder="Your full name" /></div>
                <div><label data-admin-text="enquiry.text13" htmlFor="enquiry-email">{text("enquiry.text13")}<span>*</span></label><input id="enquiry-email" name="email" type="email" autoComplete="email" required maxLength="160" placeholder="you@company.com" /></div>
                <div><label data-admin-text="enquiry.text14" htmlFor="enquiry-company">{text("enquiry.text14")}</label><input id="enquiry-company" name="company" autoComplete="organization" maxLength="150" placeholder="Your business name" /></div>
                <div><label data-admin-text="enquiry.text15" htmlFor="enquiry-phone">{text("enquiry.text15")}</label><input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" maxLength="40" placeholder="Include your country code" /></div>
                <div><label data-admin-text="enquiry.text16" htmlFor="enquiry-service">{text("enquiry.text16")}<span>*</span></label><select id="enquiry-service" name="service" required>
                    <option data-admin-text="enquiry.text17" value="">{text("enquiry.text17")}</option>
                    <option data-admin-text="enquiry.text18">{text("enquiry.text18")}</option>
                    <option data-admin-text="enquiry.text19">{text("enquiry.text19")}</option>
                    <option data-admin-text="enquiry.text20">{text("enquiry.text20")}</option>
                    <option data-admin-text="enquiry.text21">{text("enquiry.text21")}</option>
                    <option data-admin-text="enquiry.text22">{text("enquiry.text22")}</option>
                    <option data-admin-text="enquiry.text23">{text("enquiry.text23")}</option>
                    <option data-admin-text="enquiry.text24">{text("enquiry.text24")}</option>
                    <option data-admin-text="enquiry.text25">{text("enquiry.text25")}</option>
                    <option data-admin-text="enquiry.text26">{text("enquiry.text26")}</option>
                    <option data-admin-text="enquiry.text27">{text("enquiry.text27")}</option>
                    <option data-admin-text="enquiry.text28">{text("enquiry.text28")}</option>
                    <option data-admin-text="enquiry.text29">{text("enquiry.text29")}</option>
                  </select></div>
                <div><label data-admin-text="enquiry.text30" htmlFor="enquiry-budget">{text("enquiry.text30")}</label><select id="enquiry-budget" name="budget">
                    <option data-admin-text="enquiry.text31">{text("enquiry.text31")}</option>
                    <option data-admin-text="enquiry.text32">{text("enquiry.text32")}</option>
                    <option>₹10,000–₹24,999</option>
                    <option>₹25,000–₹49,999</option>
                    <option>₹50,000–₹99,999</option>
                    <option>₹1,00,000+</option>
                  </select></div>
              <div className="reach-message"><label data-admin-text="enquiry.text33" htmlFor="enquiry-message">{text("enquiry.text33")}<span>*</span></label><textarea id="enquiry-message" name="message" required minLength="10" maxLength="3000" rows="3" placeholder="What do you do, what do you need, and what would success look like?"></textarea><small className="reach-count"></small></div>
                <div className="reach-actions">
                  <button data-admin-text="enquiry.text34" type="reset">{text("enquiry.text34")}</button>
                  <button className="fold-send" type="submit" name="channel" value="email">
                    <span data-admin-text="enquiry.text35" className="fold-label">{text("enquiry.text35")}</span>
                    <span className="fold-paper" aria-hidden="true"></span>
                  </button>
                  <button data-admin-text="enquiry.text36" type="submit" name="channel" value="whatsapp" id="enquiry-whatsapp" hidden><img src="/assets/whatsapp-white.svg" width="20" height="20" alt="" />{text("enquiry.text36")}</button>
                </div>
                <p data-email-status="" id="enquiry-feedback" role="status" aria-live="polite"></p>
              </form>
            </div>
          </div>
        </section>
        <section id="contact-faq" aria-labelledby="contact-faq-title">
          <div className="contact-faq wrap">
          <div><p data-admin-text="contactFaq.text1" className="contact-kicker blue">{text("contactFaq.text1")}</p><h2 data-admin-text="contactFaq.text2 contactFaq.text3" id="contact-faq-title" className="split-blur">{text("contactFaq.text2")}<br />{text("contactFaq.text3")}</h2><p data-admin-text="contactFaq.text4">{text("contactFaq.text4")}<a data-admin-text="contactFaq.text5" href={link("contactFaq.link1")}>{text("contactFaq.text5")}</a></p></div>
          <div className="contact-faq-list faq-cards">
            <details name="contact-faq"><summary data-admin-text="contactFaq.text6">{text("contactFaq.text6")}<span aria-hidden="true">+</span></summary><p data-admin-text="contactFaq.text7">{text("contactFaq.text7")}</p></details>
      <details name="contact-faq"><summary data-admin-text="contactFaq.text8">{text("contactFaq.text8")}<span aria-hidden="true">+</span></summary><p data-admin-text="contactFaq.text9">{text("contactFaq.text9")}</p></details>
      <details name="contact-faq"><summary data-admin-text="contactFaq.text10">{text("contactFaq.text10")}<span aria-hidden="true">+</span></summary><p data-admin-text="contactFaq.text11">{text("contactFaq.text11")}</p></details>
      <details name="contact-faq"><summary data-admin-text="contactFaq.text12">{text("contactFaq.text12")}<span aria-hidden="true">+</span></summary><p data-admin-text="contactFaq.text13">{text("contactFaq.text13")}</p></details>
      <details name="contact-faq"><summary data-admin-text="contactFaq.text14">{text("contactFaq.text14")}<span aria-hidden="true">+</span></summary><p data-admin-text="contactFaq.text15">{text("contactFaq.text15")}</p></details>
      <details name="contact-faq"><summary data-admin-text="contactFaq.text16">{text("contactFaq.text16")}<span aria-hidden="true">+</span></summary><p data-admin-text="contactFaq.text17">{text("contactFaq.text17")}</p></details>
      <details name="contact-faq"><summary data-admin-text="contactFaq.text18">{text("contactFaq.text18")}<span aria-hidden="true">+</span></summary><p data-admin-text="contactFaq.text19">{text("contactFaq.text19")}</p></details>
          </div>
          </div>
        </section>
      </main>
        <footer className="footer-luxury">
          <div className="wrap">
            <div className="footer-top-grid">
              <div className="footer-brand-col">
                <a className="footer-logo" href={link("footer.link1")}>
                  <img src="/assets/favicon.svg?v=4#hero" alt="Adil KP home" width="72" height="72" />
                </a>
                <p data-admin-text="footer.text1" className="footer-tagline-text">{text("footer.text1")}</p>

                <a data-admin-text="footer.text2" className="footer-project-link" href={link("footer.link2")}>{text("footer.text2")}<span aria-hidden="true">↗</span></a>
              </div>

              <div className="footer-nav-cols">
                <div>
                  <div data-admin-text="footer.text3" className="footer-col-title">{text("footer.text3")}</div>
                  <div className="footer-col-links">
                    <a data-admin-text="footer.text4" href={link("footer.link3")}>{text("footer.text4")}</a>
                    <a data-admin-text="footer.text5" href={link("footer.link4")}>{text("footer.text5")}</a>
                    <a data-admin-text="footer.text6" href={link("footer.link5")}>{text("footer.text6")}</a>
                  </div>
                </div>
                <div>
                  <div data-admin-text="footer.text7" className="footer-col-title">{text("footer.text7")}</div>
                  <div className="footer-col-links">
                    <a data-admin-text="footer.text8" href={link("footer.link6")}>{text("footer.text8")}</a>
                    <a data-admin-text="footer.text9" href={link("footer.link7")}>{text("footer.text9")}</a>
                    <a data-admin-text="footer.text10" href={link("footer.link8")}>{text("footer.text10")}</a>
                  </div>
                </div>
                <div>
                  <div data-admin-text="footer.text11" className="footer-col-title">{text("footer.text11")}</div>
                  <div className="footer-col-links">
                    <a data-admin-text="footer.text12" href={link("footer.link9")}>{text("footer.text12")}</a>
                    <a data-admin-text="footer.text13" href={link("footer.link10")}>{text("footer.text13")}</a>
                    <a data-admin-text="footer.text14" href={link("footer.link11")}>{text("footer.text14")}</a>
                  </div>
                </div>
                <div>
                  <div data-admin-text="footer.text15" className="footer-col-title">{text("footer.text15")}</div>
                  <div className="footer-col-links">
                    <a data-admin-text="footer.text16" href={link("footer.link12")} target="_blank" rel="noopener noreferrer">{text("footer.text16")}</a>
                    <a data-admin-text="footer.text17" href={link("footer.link13")} target="_blank" rel="noopener noreferrer">{text("footer.text17")}</a>
                    <a data-admin-text="footer.text18" href={link("footer.link14")} target="_blank" rel="noopener noreferrer">{text("footer.text18")}</a>
                    <a data-admin-text="footer.text19" href={link("footer.link15")} target="_blank" rel="noopener noreferrer">{text("footer.text19")}</a>
                    <a data-admin-text="footer.text20" href={link("footer.link16")} target="_blank" rel="noopener noreferrer">{text("footer.text20")}</a>
                    <a data-admin-text="footer.text21" href={link("footer.link17")}>{text("footer.text21")}</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-info-bar">
              <div data-admin-text="footer.text23" className="footer-company-info">
                <strong data-admin-text="footer.text22">{text("footer.text22")}</strong><br />
                {text("footer.text23")}<a data-admin-text="footer.text24" href={link("footer.link18")}>{text("footer.text24")}</a>
              </div>
              <div className="footer-social-icons">
                <a href={link("footer.link19")} aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noopener noreferrer"><img className="whatsapp-icon" src="/assets/whatsapp-white.svg" width="24" height="24" alt="" aria-hidden="true" /></a>
                <a href={link("footer.link20")} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4" /></svg></a>
                <a href={link("footer.link21")} aria-label="Behance" title="Behance" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h5a3 3 0 0 1 0 6H2V6Zm0 6h5a3 3 0 0 1 0 6H2v-6ZM16 6h5M14 14h8a4 4 0 0 0-8 0v1a4 4 0 0 0 7.2 2.4" /></svg></a>
                <a href={link("footer.link22")} aria-label="X" title="X" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.487 3.24H4.3l13.31 17.403Z" /></svg></a>
                <a href={link("footer.link23")} aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></svg></a>
                <a href={link("footer.link24")} aria-label="Email" title="Email"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></a>
                <a href={link("footer.link25")} aria-label="Phone" title="Phone"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m7 3 3 5-2 2a16 16 0 0 0 6 6l2-2 5 3v3a2 2 0 0 1-2 1C10 20 4 14 3 5a2 2 0 0 1 1-2Z" /></svg></a>

              </div>
            </div>

            <div className="footer-bottom-row">
              <span data-admin-text="footer.text25">{text("footer.text25")}</span>
              <span data-admin-text="footer.text26">{text("footer.text26")}</span>
            </div>
            <div data-admin-text="footer.text27" className="footer-giant-watermark" aria-hidden="true">{text("footer.text27")}<span data-admin-text="footer.text28" className="footer-name-highlight">{text("footer.text28")}</span></div>
          </div>
        </footer>
    </>
  );
}
