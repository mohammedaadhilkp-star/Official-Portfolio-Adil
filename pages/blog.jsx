import Head from "next/head";
import { pageContent, structuredDataHtml } from "../content/page-content";
import { loadPageContent } from "../content/load-page-content";

export const config = { unstable_runtimeJS: false };

export async function getStaticProps() {
  return loadPageContent("blog");
}

export default function BlogPage({ content }) {
  const { text, image, imageAlt, link, seo } = pageContent(content, "blog");
  const jsonLd = structuredDataHtml(seo.structuredData);
  return (
    <>
      <Head>
        {seo.snippet && <meta name="googlebot" content={seo.snippet} />}
        <title>{seo.title ?? "Blog — Mohammed Adil KP"}</title>
          <meta name="description" content={seo.description ?? "Insights on marketing, design, motion, and web development—all in one place."} />
          {seo.robots && <meta name="robots" content={seo.robots} />}
          <link rel="canonical" href={seo.canonical} />
          <link rel="icon" href="/assets/website-favicon.svg?v=2" type="image/svg+xml" />
          <link rel="stylesheet" href="/css/style.css?v=154" />
          <link rel="stylesheet" href="/css/blog-hero.css?v=5" />
          <link rel="preload" href="/assets/fonts/manrope-variable.woff2" as="font" type="font/woff2" crossOrigin />
          <link rel="preload" href="/assets/fonts/geist-variable.woff2" as="font" type="font/woff2" crossOrigin />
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
              <a data-admin-text="navigation.text5" href={link("navigation.link6")} className="nav-link" aria-current="page">{text("navigation.text5")}</a>
              <a data-admin-text="navigation.text6" href={link("navigation.link7")} className="nav-link">{text("navigation.text6")}</a>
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
          <section className="blog-hero blog-wave" aria-labelledby="blog-heading">
            <div className="gradient-bars" aria-hidden="true"></div>
            <div className="wrap">
              <h1 data-admin-text="blogHeading.text1 blogHeading.text2" id="blog-heading">{text("blogHeading.text1")}<br />{text("blogHeading.text2")}</h1>
              <p data-admin-text="blogHeading.text3" className="blog-hero-description">{text("blogHeading.text3")}</p>
            </div>
            <a className="blog-scroll-cue" aria-label="Scroll to next section" href={link("blogHeading.link1")}><span aria-hidden="true">↓</span></a>
          </section>
          <section className="blog-library wrap" id="upcoming-blogs" aria-labelledby="upcoming-blogs-heading" data-text-fx="off">
            <div className="blog-feature">
              <h2 data-admin-text="upcomingBlogs.text1" id="upcoming-blogs-heading">{text("upcomingBlogs.text1")}</h2>
              <details>
                <summary>
                  <img data-admin-image="upcomingBlogs.image1" src={image("upcomingBlogs.image1")} alt={imageAlt("upcomingBlogs.image1")} width="960" height="505" />
                  <span data-admin-text="upcomingBlogs.text2" className="blog-topic">{text("upcomingBlogs.text2")}</span>
                  <strong data-admin-text="upcomingBlogs.text3">{text("upcomingBlogs.text3")}</strong>
                  <span data-admin-text="upcomingBlogs.text4" className="blog-deck">{text("upcomingBlogs.text4")}</span>
                  <span data-admin-text="upcomingBlogs.text5" className="blog-read">{text("upcomingBlogs.text5")}</span>
                </summary>
                <div className="blog-copy">
                  <p data-admin-text="upcomingBlogs.text6">{text("upcomingBlogs.text6")}</p>
                  <p data-admin-text="upcomingBlogs.text7">{text("upcomingBlogs.text7")}</p>
                  <p data-admin-text="upcomingBlogs.text8">{text("upcomingBlogs.text8")}</p>
                  <p data-admin-text="upcomingBlogs.text9">{text("upcomingBlogs.text9")}</p>
                </div>
              </details>
            </div>
            <div className="blog-list">
              <h2 data-admin-text="upcomingBlogs.text10">{text("upcomingBlogs.text10")}</h2>
              <details>
                <summary>
                  <img data-admin-image="upcomingBlogs.image2" src={image("upcomingBlogs.image2")} alt={imageAlt("upcomingBlogs.image2")} loading="lazy" />
                  <span><span data-admin-text="upcomingBlogs.text11" className="blog-topic">{text("upcomingBlogs.text11")}</span><strong data-admin-text="upcomingBlogs.text12">{text("upcomingBlogs.text12")}</strong></span>
                </summary>
                <div className="blog-copy"><p data-admin-text="upcomingBlogs.text13">{text("upcomingBlogs.text13")}</p><p data-admin-text="upcomingBlogs.text14">{text("upcomingBlogs.text14")}</p></div>
              </details>
              <details>
                <summary>
                  <img data-admin-image="upcomingBlogs.image3" src={image("upcomingBlogs.image3")} alt={imageAlt("upcomingBlogs.image3")} loading="lazy" />
                  <span><span data-admin-text="upcomingBlogs.text15" className="blog-topic">{text("upcomingBlogs.text15")}</span><strong data-admin-text="upcomingBlogs.text16">{text("upcomingBlogs.text16")}</strong></span>
                </summary>
                <div className="blog-copy"><p data-admin-text="upcomingBlogs.text17">{text("upcomingBlogs.text17")}</p><p data-admin-text="upcomingBlogs.text18">{text("upcomingBlogs.text18")}</p></div>
              </details>
              <details>
                <summary>
                  <img data-admin-image="upcomingBlogs.image4" src={image("upcomingBlogs.image4")} alt={imageAlt("upcomingBlogs.image4")} loading="lazy" />
                  <span><span data-admin-text="upcomingBlogs.text19" className="blog-topic">{text("upcomingBlogs.text19")}</span><strong data-admin-text="upcomingBlogs.text20">{text("upcomingBlogs.text20")}</strong></span>
                </summary>
                <div className="blog-copy"><p data-admin-text="upcomingBlogs.text21">{text("upcomingBlogs.text21")}</p><p data-admin-text="upcomingBlogs.text22">{text("upcomingBlogs.text22")}</p></div>
              </details>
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
