import Head from "next/head";
import { pageContent, structuredDataHtml } from "../content/page-content";
import { loadPageContent } from "../content/load-page-content";
import structuredData from "../components/index-structured-data.json";

export const config = { unstable_runtimeJS: false };

export async function getStaticProps() {
  return loadPageContent("index");
}

export default function HomePage({ content }) {
  const { text, image, imageAlt, link, seo } = pageContent(content, "index");
  const jsonLd = structuredDataHtml(seo.structuredData, structuredData);
  return (
    <>
      <Head>
        {seo.snippet && <meta name="googlebot" content={seo.snippet} />}
        <title>{seo.title ?? "Mohammed Adil KP | Digital Marketing Specialist in Kerala"}</title>
          <meta name="description" content={seo.description ?? "Digital marketing specialist in Kannur, Kerala. Meta Ads, Google Ads, SEO, social media, motion graphics and web design that bring businesses more enquiries."} />
          {seo.robots && <meta name="robots" content={seo.robots} />}
          <link rel="canonical" href={seo.canonical} />
          {/* Open Graph / Facebook */}
          <meta property="og:site_name" content="Mohammed Adil KP" />
          <meta property="og:type" content="website" />
          <meta property="og:title" content={seo.socialTitle ?? seo.title ?? "Mohammed Adil KP | Digital Marketing Specialist in Kerala"} />
          <meta property="og:description" content={seo.socialDescription ?? seo.description ?? "Digital marketing specialist in Kannur, Kerala. Meta Ads, Google Ads, SEO, social media, motion graphics and web design that bring businesses more enquiries."} />
          <meta property="og:url" content={seo.canonical} />
          <meta property="og:image" content={seo.socialImage ?? "https://adilkp.vercel.app/assets/adil-share-card.jpg"} />
          {!seo.socialImage && <meta property="og:image:type" content="image/jpeg" />}
          {!seo.socialImage && <meta property="og:image:width" content="720" />}
          {!seo.socialImage && <meta property="og:image:height" content="838" />}
          <meta property="og:image:alt" content={seo.socialImageAlt ?? "Mohammed Adil KP, Performance Marketing Specialist"} />
          {/* Twitter */}
          <meta name="twitter:card" content="summary" />
          <meta name="twitter:title" content={seo.socialTitle ?? seo.title ?? "Mohammed Adil KP | Digital Marketing Specialist in Kerala"} />
          <meta name="twitter:description" content={seo.socialDescription ?? seo.description ?? "Digital marketing specialist in Kannur, Kerala. Meta Ads, Google Ads, SEO, social media, motion graphics and web design that bring businesses more enquiries."} />
          <meta name="twitter:image" content={seo.socialImage ?? "https://adilkp.vercel.app/assets/adil-share-card.jpg"} />
          <meta name="twitter:image:alt" content={seo.socialImageAlt ?? "Mohammed Adil KP, Performance Marketing Specialist"} />
          <link rel="icon" href="/assets/website-favicon.svg?v=2" type="image/svg+xml" />
          <link rel="stylesheet" href="/css/style.css?v=155" />
          <link rel="stylesheet" href="/css/growth.css?v=7" />
          {/* Structured Data: WebSite, Person & FAQPage */}
          {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />}
          <link rel="preload" href="/assets/fonts/manrope-variable.woff2" as="font" type="font/woff2" crossOrigin />
          <link rel="preload" href="/assets/fonts/geist-variable.woff2" as="font" type="font/woff2" crossOrigin />
          <link rel="stylesheet" href="/css/marketing.css?v=6" />
          <link rel="stylesheet" href="/css/meta-report.css" />
          <link rel="stylesheet" href="/css/report-deck.css?v=16" />
          <link rel="stylesheet" href="/css/reach.css?v=10" />
          <link rel="stylesheet" href="/css/blog-hero.css?v=5" />
      </Head>
      <a data-admin-text="general.text1" className="skip-link" href={link("general.link1")}>{text("general.text1")}</a>

        {/* Floating Sticky Pill Navbar */}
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
      <section className="blog-hero blog-wave" id="hero" aria-labelledby="hero-title">
          <div className="gradient-bars" aria-hidden="true"></div>
          <div className="wrap">
            <h1 data-admin-text="hero.text1 hero.text2" id="hero-title">{text("hero.text1")}<br />{text("hero.text2")}</h1>
            <p data-admin-text="hero.text3 hero.text4" className="blog-hero-description">{text("hero.text3")}<br />{text("hero.text4")}</p>
            <div className="hero-cta-buttons">
              <a href={link("hero.link1")} className="hero-btn-white"><span data-admin-text="hero.text5">{text("hero.text5")}</span><svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg></a>
              <a href={link("hero.link2")} className="hero-btn-glass"><span data-admin-text="hero.text6">{text("hero.text6")}</span><svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg></a>
            </div>
          </div>
          <a className="blog-scroll-cue" aria-label="Scroll to next section" href={link("hero.link3")}><span aria-hidden="true">↓</span></a>
        </section>

      <section id="brands" className="brand-logos-section" aria-label="Brands and Clients">
              <p data-admin-text="brands.text1" className="brand-trust">{text("brands.text1")}</p>
              <div className="brand-marquee">
                <div className="brand-marquee-track">
                  <div className="brand-marquee-group">
                    <div className="brand-logo-item"><img data-admin-image="brands.image1" src={image("brands.image1")} alt={imageAlt("brands.image1")} width="410" height="350" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image2" src={image("brands.image2")} alt={imageAlt("brands.image2")} width="1774" height="887" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image3" src={image("brands.image3")} alt={imageAlt("brands.image3")} width="390" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image4" src={image("brands.image4")} alt={imageAlt("brands.image4")} width="145" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image5" src={image("brands.image5")} alt={imageAlt("brands.image5")} width="280" height="160" loading="lazy" /></div>
                  </div>
                  <div className="brand-marquee-group" aria-hidden="true">
                    <div className="brand-logo-item"><img data-admin-image="brands.image6" src={image("brands.image6")} alt={imageAlt("brands.image6")} width="410" height="350" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image7" src={image("brands.image7")} alt={imageAlt("brands.image7")} width="1774" height="887" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image8" src={image("brands.image8")} alt={imageAlt("brands.image8")} width="390" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image9" src={image("brands.image9")} alt={imageAlt("brands.image9")} width="145" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image10" src={image("brands.image10")} alt={imageAlt("brands.image10")} width="280" height="160" loading="lazy" /></div>
                  </div>
                </div>
              </div>
              <div className="brand-marquee brand-marquee-secondary">
                <div className="brand-marquee-track">
                  <div className="brand-marquee-group">
                    <div className="brand-logo-item"><img data-admin-image="brands.image11" src={image("brands.image11")} alt={imageAlt("brands.image11")} width="150" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image12" src={image("brands.image12")} alt={imageAlt("brands.image12")} width="145" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image13" src={image("brands.image13")} alt={imageAlt("brands.image13")} width="145" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image14" src={image("brands.image14")} alt={imageAlt("brands.image14")} width="240" height="160" loading="lazy" /></div>
                  </div>
                  <div className="brand-marquee-group" aria-hidden="true">
                    <div className="brand-logo-item"><img data-admin-image="brands.image15" src={image("brands.image15")} alt={imageAlt("brands.image15")} width="150" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image16" src={image("brands.image16")} alt={imageAlt("brands.image16")} width="145" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image17" src={image("brands.image17")} alt={imageAlt("brands.image17")} width="145" height="160" loading="lazy" /></div>
                    <div className="brand-logo-item"><img data-admin-image="brands.image18" src={image("brands.image18")} alt={imageAlt("brands.image18")} width="240" height="160" loading="lazy" /></div>
                  </div>
                </div>
              </div>
      </section>

      <section className="proof-section" id="proof" aria-labelledby="proof-title">
            <div className="proof-inner wrap">
            <div className="proof-header">
              <h2 data-admin-text="proof.text1" className="proof-title" id="proof-title">
                {text("proof.text1")}<br />
                <span data-admin-text="proof.text2" className="text-muted">{text("proof.text2")}</span>
              </h2>
            </div>

            <div className="results-grid" data-text-fx="off">
              <article className="result-card result-revenue">
                <p data-admin-text="proof.text3" className="result-number">{text("proof.text3")}</p>
                <div className="result-copy"><h3 data-admin-text="proof.text4">{text("proof.text4")}</h3><p data-admin-text="proof.text5">{text("proof.text5")}</p><a data-admin-text="proof.text6" href={link("proof.link1")} className="result-link">{text("proof.text6")}<span aria-hidden="true">↗</span></a></div>
              </article>
              <div className="results-middle">
                <article className="result-projects"><div><h3 data-admin-text="proof.text7">{text("proof.text7")}</h3><p data-admin-text="proof.text8">{text("proof.text8")}</p></div><span className="result-badge"><span className="result-project-count">50+</span><span data-admin-text="proof.text9" className="result-project-unit">{text("proof.text9")}</span></span></article>
                <article className="result-card result-mentored">
                  <p className="result-number">200+</p>
                  <div className="result-copy"><h3 data-admin-text="proof.text10">{text("proof.text10")}</h3><p data-admin-text="proof.text11">{text("proof.text11")}</p></div>
                </article>
              </div>
              <article className="result-card result-leads">
                <p className="result-number">500+</p>
                <div className="result-copy"><h3 data-admin-text="proof.text12">{text("proof.text12")}</h3><p data-admin-text="proof.text13">{text("proof.text13")}</p><div className="result-followers"><strong data-admin-text="proof.text14">{text("proof.text14")}</strong><span data-admin-text="proof.text15">{text("proof.text15")}</span></div></div>
              </article>
              <article className="result-card result-followers-mobile"><p data-admin-text="proof.text16" className="result-number">{text("proof.text16")}</p><div className="result-copy"><h3 data-admin-text="proof.text17">{text("proof.text17")}</h3></div></article>
            </div>

            <p data-admin-text="proof.text18" className="proof-signoff">{text("proof.text18")}</p>
            </div>
          </section>

          <section className="growth-introduction" id="growth-introduction" aria-labelledby="growth-intro-title">
            <div className="wrap">
              <header className="growth-lead">
                <h2 data-admin-text="growthIntroduction.text1 growthIntroduction.text2" id="growth-intro-title">{text("growthIntroduction.text1")}<br />{text("growthIntroduction.text2")}<span data-admin-text="growthIntroduction.text3">{text("growthIntroduction.text3")}</span></h2>
                <p data-admin-text="growthIntroduction.text4">{text("growthIntroduction.text4")}</p>
              </header>
              <div className="growth-deck" data-text-fx="off">
                <article className="growth-panel">
                  <button type="button" aria-expanded="true" aria-controls="growth-copy-0" aria-label="Mohammed Adil KP">
                    <img data-admin-image="growthIntroduction.image1" src={image("growthIntroduction.image1")} alt={imageAlt("growthIntroduction.image1")} loading="lazy" />
                    <span aria-hidden="true">↗</span>
                  </button>
                  <div className="growth-copy" id="growth-copy-0">
                    <h3 data-admin-text="growthIntroduction.text5 growthIntroduction.text6">{text("growthIntroduction.text5")}<br />{text("growthIntroduction.text6")}</h3>
                    <p data-admin-text="growthIntroduction.text7">{text("growthIntroduction.text7")}</p>
                    <a data-admin-text="growthIntroduction.text8" href={link("growthIntroduction.link1")}>{text("growthIntroduction.text8")}<span aria-hidden="true">↗</span></a>
                  </div>
                </article>
                <article className="growth-panel">
                  <button type="button" aria-expanded="false" aria-controls="growth-copy-1" aria-label="Strategy meets creativity">
                    <img data-admin-image="growthIntroduction.image2" src={image("growthIntroduction.image2")} alt={imageAlt("growthIntroduction.image2")} loading="lazy" />
                    <span aria-hidden="true">↗</span>
                  </button>
                  <div className="growth-copy" id="growth-copy-1">
                    <h3 data-admin-text="growthIntroduction.text9 growthIntroduction.text10">{text("growthIntroduction.text9")}<br />{text("growthIntroduction.text10")}</h3>
                    <p data-admin-text="growthIntroduction.text11">{text("growthIntroduction.text11")}</p>
                    <a data-admin-text="growthIntroduction.text12" href={link("growthIntroduction.link2")}>{text("growthIntroduction.text12")}<span aria-hidden="true">↗</span></a>
                  </div>
                </article>
                <article className="growth-panel">
                  <button type="button" aria-expanded="false" aria-controls="growth-copy-2" aria-label="Full-stack digital marketing">
                    <img data-admin-image="growthIntroduction.image3" className="growth-shoot-photo" src={image("growthIntroduction.image3")} alt={imageAlt("growthIntroduction.image3")} width="1000" height="2164" loading="lazy" decoding="async" />
                    <span aria-hidden="true">↗</span>
                  </button>
                  <div className="growth-copy" id="growth-copy-2">
                    <h3 data-admin-text="growthIntroduction.text13">{text("growthIntroduction.text13")}</h3>
                    <p data-admin-text="growthIntroduction.text14">{text("growthIntroduction.text14")}</p>
                    <a data-admin-text="growthIntroduction.text15" href={link("growthIntroduction.link3")}>{text("growthIntroduction.text15")}<span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="service-scroll wide-service-images" id="services" aria-labelledby="services-title">
            <div className="service-stage wrap">
              <header className="service-heading"><div><h2 data-admin-text="services.text1" id="services-title">{text("services.text1")}</h2></div><a data-admin-text="services.text2" className="button service-all-button" href={link("services.link1")}>{text("services.text2")}</a></header>
              <div className="service-layout">
                <div className="service-menu" aria-label="Choose a service">              <button className="service-select" type="button" aria-controls="service-panel-0" aria-pressed="true"><span className="service-number">01</span><span data-admin-text="services.text3">{text("services.text3")}</span></button>
                    <button className="service-select" type="button" aria-controls="service-panel-1" aria-pressed="false"><span className="service-number">02</span><span data-admin-text="services.text4">{text("services.text4")}</span></button>
                    <button className="service-select" type="button" aria-controls="service-panel-2" aria-pressed="false"><span className="service-number">03</span><span data-admin-text="services.text5">{text("services.text5")}</span></button>
                    <button className="service-select" type="button" aria-controls="service-panel-3" aria-pressed="false"><span className="service-number">04</span><span data-admin-text="services.text6">{text("services.text6")}</span></button>
                    <button className="service-select" type="button" aria-controls="service-panel-4" aria-pressed="false"><span className="service-number">05</span><span data-admin-text="services.text7">{text("services.text7")}</span></button>
                    <button className="service-select" type="button" aria-controls="service-panel-5" aria-pressed="false"><span className="service-number">06</span><span data-admin-text="services.text8">{text("services.text8")}</span></button>
                    <button className="service-select" type="button" aria-controls="service-panel-6" aria-pressed="false"><span className="service-number">07</span><span data-admin-text="services.text9">{text("services.text9")}</span></button>
                    <button className="service-select" type="button" aria-controls="service-panel-7" aria-pressed="false"><span className="service-number">08</span><span data-admin-text="services.text10">{text("services.text10")}</span></button>
                    <button className="service-select" type="button" aria-controls="service-panel-8" aria-pressed="false"><span className="service-number">09</span><span data-admin-text="services.text11">{text("services.text11")}</span></button>
                </div>
                <div className="service-panels">              <article className="service-panel" id="service-panel-0" aria-labelledby="service-heading-0">
                      <img data-admin-image="services.image1" src={image("services.image1")} alt={imageAlt("services.image1")} width="1170" height="867" loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text12" id="service-heading-0">{text("services.text12")}</h3>
                      <p data-admin-text="services.text13">{text("services.text13")}</p>
                      <a data-admin-text="services.text14" className="service-enquire" href={link("services.link2")}>{text("services.text14")}</a>
                    </article>
                    <article className="service-panel" id="service-panel-1" aria-labelledby="service-heading-1">
                      <img data-admin-image="services.image2" src={image("services.image2")} alt={imageAlt("services.image2")} width="960" height="552" loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text15" id="service-heading-1">{text("services.text15")}</h3>
                      <p data-admin-text="services.text16">{text("services.text16")}</p>
                      <a data-admin-text="services.text17" className="service-enquire" href={link("services.link3")}>{text("services.text17")}</a>
                    </article>
                    <article className="service-panel" id="service-panel-2" aria-labelledby="service-heading-2">
                      <img data-admin-image="services.image3" src={image("services.image3")} alt={imageAlt("services.image3")} width="960" height="505" loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text18" id="service-heading-2">{text("services.text18")}</h3>
                      <p data-admin-text="services.text19">{text("services.text19")}</p>
                      <a data-admin-text="services.text20" className="service-enquire" href={link("services.link4")}>{text("services.text20")}</a>
                    </article>
                    <article className="service-panel" id="service-panel-3" aria-labelledby="service-heading-3">
                      <img data-admin-image="services.image4" src={image("services.image4")} alt={imageAlt("services.image4")} width="1440" height="720" style={{objectPosition: "65% center"}} loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text21" id="service-heading-3">{text("services.text21")}</h3>
                      <p data-admin-text="services.text22">{text("services.text22")}</p>
                      <a data-admin-text="services.text23" className="service-enquire" href={link("services.link5")}>{text("services.text23")}</a>
                    </article>
                    <article className="service-panel" id="service-panel-4" aria-labelledby="service-heading-4">
                      <img data-admin-image="services.image5" src={image("services.image5")} alt={imageAlt("services.image5")} width="736" height="553" loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text24" id="service-heading-4">{text("services.text24")}</h3>
                      <p data-admin-text="services.text25">{text("services.text25")}</p>
                      <a data-admin-text="services.text26" className="service-enquire" href={link("services.link6")}>{text("services.text26")}</a>
                    </article>
                    <article className="service-panel" id="service-panel-5" aria-labelledby="service-heading-5">
                      <img data-admin-image="services.image6" src={image("services.image6")} alt={imageAlt("services.image6")} width="960" height="552" loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text27" id="service-heading-5">{text("services.text27")}</h3>
                      <p data-admin-text="services.text28">{text("services.text28")}</p>
                      <a data-admin-text="services.text29" className="service-enquire" href={link("services.link7")}>{text("services.text29")}</a>
                    </article>
                    <article className="service-panel" id="service-panel-6" aria-labelledby="service-heading-6">
                      <img data-admin-image="services.image7" src={image("services.image7")} alt={imageAlt("services.image7")} width="960" height="720" loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text30" id="service-heading-6">{text("services.text30")}</h3>
                      <p data-admin-text="services.text31">{text("services.text31")}</p>
                      <a data-admin-text="services.text32" className="service-enquire" href={link("services.link8")}>{text("services.text32")}</a>
                    </article>
                    <article className="service-panel" id="service-panel-7" aria-labelledby="service-heading-7">
                      <img data-admin-image="services.image8" src={image("services.image8")} alt={imageAlt("services.image8")} width="960" height="520" loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text33" id="service-heading-7">{text("services.text33")}</h3>
                      <p data-admin-text="services.text34">{text("services.text34")}</p>
                      <a data-admin-text="services.text35" className="service-enquire" href={link("services.link9")}>{text("services.text35")}</a>
                    </article>
                    <article className="service-panel" id="service-panel-8" aria-labelledby="service-heading-8">
                      <img data-admin-image="services.image9" src={image("services.image9")} alt={imageAlt("services.image9")} width="960" height="720" loading="lazy" decoding="async" />
                      <h3 data-admin-text="services.text36" id="service-heading-8">{text("services.text36")}</h3>
                      <p data-admin-text="services.text37">{text("services.text37")}</p>
                      <a data-admin-text="services.text38" className="service-enquire" href={link("services.link10")}>{text("services.text38")}</a>
                    </article>
                </div>
              </div>
            </div>
          </section>

      <section className="about-studio" id="about" aria-labelledby="about-bento-title">
        <div className="wrap about-studio-layout">
          <figure className="about-studio-portrait about-studio-portrait-photo">
            <span data-admin-text="about.text1" className="about-photo-label">{text("about.text1")}</span>
            <img data-admin-image="about.image1" src={image("about.image1")} alt={imageAlt("about.image1")} width="941" height="1672" loading="eager" />
            <div className="portrait-apps" aria-hidden="true">
              <span className="app-facebook"><svg viewBox="0 0 24 24" fill="white"><path d="M14 24V13h3.7l.6-4H14V6.6C14 5.4 14.5 5 16 5h2.5V1.3C17.7 1.1 16.5 1 15 1c-3.6 0-5.6 2.1-5.6 5.8V9H6v4h3.4v11Z" /></svg></span>
              <span className="app-instagram"><svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="6" /><circle cx="12" cy="12" r="4.7" /><circle cx="18" cy="6" r="1.3" fill="white" stroke="none" /></svg></span>
              <span className="app-chatgpt"></span>
              <span className="app-claude"></span>
              <span className="app-google-ads"></span>
              <span className="app-higgsfield"></span>
              <span className="app-muse"></span>
            </div>
            <figcaption><span data-admin-text="about.text2">{text("about.text2")}</span><span data-admin-text="about.text3">{text("about.text3")}</span></figcaption>
          </figure>
          <div className="about-studio-copy">
            <h2 data-admin-text="about.text4" id="about-bento-title">{text("about.text4")}</h2>
            <p data-admin-text="about.text5" className="about-studio-intro">{text("about.text5")}</p>
            <p data-admin-text="about.text6">{text("about.text6")}</p>
            <p data-admin-text="about.text7">{text("about.text7")}</p>
            <div className="about-studio-signoff"><a data-admin-text="about.text8" className="button" href={link("about.link1")}>{text("about.text8")}<span aria-hidden="true">↗</span></a><span data-admin-text="about.text9"><i aria-hidden="true"></i>{text("about.text9")}</span></div>
          </div>
        </div>
        <div className="about-tools">
          <div className="wrap about-tools-heading"><div><h3 data-admin-text="about.text10">{text("about.text10")}</h3></div></div>
          <div className="about-tools-rows" role="group" aria-label="My everyday tools">
            <div className="about-tools-window"><div className="about-tools-track">
              <ul className="about-tools-group"><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/meta.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text11">{text("about.text11")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image2" src={image("about.image2")} alt={imageAlt("about.image2")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text12">{text("about.text12")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/chatgpt.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text13">{text("about.text13")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/claude.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text14">{text("about.text14")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image3" src={image("about.image3")} alt={imageAlt("about.image3")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text15">{text("about.text15")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/codex.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text16">{text("about.text16")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image4" src={image("about.image4")} alt={imageAlt("about.image4")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text17">{text("about.text17")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/code.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text18">{text("about.text18")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/github.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text19">{text("about.text19")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/vercel.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text20">{text("about.text20")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/search.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text21">{text("about.text21")}</span></li></ul>
              <ul className="about-tools-group" aria-hidden="true"><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/meta.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text22">{text("about.text22")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image5" src={image("about.image5")} alt={imageAlt("about.image5")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text23">{text("about.text23")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/chatgpt.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text24">{text("about.text24")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/claude.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text25">{text("about.text25")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image6" src={image("about.image6")} alt={imageAlt("about.image6")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text26">{text("about.text26")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/codex.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text27">{text("about.text27")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image7" src={image("about.image7")} alt={imageAlt("about.image7")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text28">{text("about.text28")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/code.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text29">{text("about.text29")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/github.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text30">{text("about.text30")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/vercel.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text31">{text("about.text31")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/search.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text32">{text("about.text32")}</span></li></ul>
            </div></div>
            <div className="about-tools-window"><div className="about-tools-track about-tools-reverse">
              <ul className="about-tools-group"><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/photoshop.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text33">{text("about.text33")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/illustrator.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text34">{text("about.text34")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image8" src={image("about.image8")} alt={imageAlt("about.image8")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text35">{text("about.text35")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/premiere.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text36">{text("about.text36")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/aftereffects.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text37">{text("about.text37")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/cavalry.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text38">{text("about.text38")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image9" src={image("about.image9")} alt={imageAlt("about.image9")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text39">{text("about.text39")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image10" src={image("about.image10")} alt={imageAlt("about.image10")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text40">{text("about.text40")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/figma.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text41">{text("about.text41")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/framer.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text42">{text("about.text42")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image11" src={image("about.image11")} alt={imageAlt("about.image11")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text43">{text("about.text43")}</span></li></ul>
              <ul className="about-tools-group" aria-hidden="true"><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/photoshop.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text44">{text("about.text44")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/illustrator.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text45">{text("about.text45")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image12" src={image("about.image12")} alt={imageAlt("about.image12")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text46">{text("about.text46")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/premiere.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text47">{text("about.text47")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/aftereffects.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text48">{text("about.text48")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/cavalry.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text49">{text("about.text49")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image13" src={image("about.image13")} alt={imageAlt("about.image13")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text50">{text("about.text50")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image14" src={image("about.image14")} alt={imageAlt("about.image14")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text51">{text("about.text51")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/figma.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text52">{text("about.text52")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/framer.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text53">{text("about.text53")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image15" src={image("about.image15")} alt={imageAlt("about.image15")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text54">{text("about.text54")}</span></li></ul>
            </div></div>
            <div className="about-tools-window"><div className="about-tools-track">
              <ul className="about-tools-group"><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/wordpress.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text55">{text("about.text55")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image16" src={image("about.image16")} alt={imageAlt("about.image16")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text56">{text("about.text56")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image17" src={image("about.image17")} alt={imageAlt("about.image17")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text57">{text("about.text57")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image18" src={image("about.image18")} alt={imageAlt("about.image18")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text58">{text("about.text58")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/muse.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text59">{text("about.text59")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/gemini.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text60">{text("about.text60")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/shopify.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text61">{text("about.text61")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/woocommerce.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text62">{text("about.text62")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/antigravity.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text63">{text("about.text63")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/ga4-current.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text64">{text("about.text64")}</span></li></ul>
              <ul className="about-tools-group" aria-hidden="true"><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/wordpress.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text65">{text("about.text65")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image19" src={image("about.image19")} alt={imageAlt("about.image19")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text66">{text("about.text66")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image20" src={image("about.image20")} alt={imageAlt("about.image20")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text67">{text("about.text67")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image21" src={image("about.image21")} alt={imageAlt("about.image21")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text68">{text("about.text68")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/muse.svg?v=2" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text69">{text("about.text69")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/gemini.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text70">{text("about.text70")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/shopify.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text71">{text("about.text71")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/woocommerce.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text72">{text("about.text72")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/antigravity.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text73">{text("about.text73")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/ga4-current.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text74">{text("about.text74")}</span></li></ul>
            </div></div>
            <div className="about-tools-window"><div className="about-tools-track about-tools-reverse">
              <ul className="about-tools-group"><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image22" src={image("about.image22")} alt={imageAlt("about.image22")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text75">{text("about.text75")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/tagmanager-brand.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text76">{text("about.text76")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image23" src={image("about.image23")} alt={imageAlt("about.image23")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text77">{text("about.text77")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image24" src={image("about.image24")} alt={imageAlt("about.image24")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text78">{text("about.text78")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image25" src={image("about.image25")} alt={imageAlt("about.image25")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text79">{text("about.text79")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/ahrefs.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text80">{text("about.text80")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/runway.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text81">{text("about.text81")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image26" src={image("about.image26")} alt={imageAlt("about.image26")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text82">{text("about.text82")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/midjourney.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text83">{text("about.text83")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image27" src={image("about.image27")} alt={imageAlt("about.image27")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text84">{text("about.text84")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/notion.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text85">{text("about.text85")}</span></li></ul>
              <ul className="about-tools-group" aria-hidden="true"><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image28" src={image("about.image28")} alt={imageAlt("about.image28")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text86">{text("about.text86")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/tagmanager-brand.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text87">{text("about.text87")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image29" src={image("about.image29")} alt={imageAlt("about.image29")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text88">{text("about.text88")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image30" src={image("about.image30")} alt={imageAlt("about.image30")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text89">{text("about.text89")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image31" src={image("about.image31")} alt={imageAlt("about.image31")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text90">{text("about.text90")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/ahrefs.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text91">{text("about.text91")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/runway.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text92">{text("about.text92")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image32" src={image("about.image32")} alt={imageAlt("about.image32")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text93">{text("about.text93")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/midjourney.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text94">{text("about.text94")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img data-admin-image="about.image33" src={image("about.image33")} alt={imageAlt("about.image33")} width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text95">{text("about.text95")}</span></li><li className="about-tool"><span className="about-tool-icon" aria-hidden="true"><img src="assets/tools/notion.svg" alt="" width="28" height="28" loading="lazy" decoding="async" /></span><span data-admin-text="about.text96">{text("about.text96")}</span></li></ul>
            </div></div>
          </div>
        </div>
      </section>

          <section id="behind-the-scenes" className="studio-moments" aria-labelledby="moments-title" data-text-fx="off">
            <div className="wrap">
              <h2 data-admin-text="behindTheScenes.text1" id="moments-title">{text("behindTheScenes.text1")}<br /><span data-admin-text="behindTheScenes.text2">{text("behindTheScenes.text2")}</span></h2>
              <p data-admin-text="behindTheScenes.text3" className="moments-intro">{text("behindTheScenes.text3")}</p>
              <div className="moment-prints">
                <figure>
                  <img data-admin-image="behindTheScenes.image1" src={image("behindTheScenes.image1")} alt={imageAlt("behindTheScenes.image1")} loading="lazy" decoding="async" />
                  <figcaption data-admin-text="behindTheScenes.text4">{text("behindTheScenes.text4")}</figcaption>
                </figure>
                <figure>
                  <img data-admin-image="behindTheScenes.image2" src={image("behindTheScenes.image2")} alt={imageAlt("behindTheScenes.image2")} loading="lazy" decoding="async" />
                  <figcaption data-admin-text="behindTheScenes.text5">{text("behindTheScenes.text5")}</figcaption>
                </figure>
                <figure>
                  <img data-admin-image="behindTheScenes.image3" src={image("behindTheScenes.image3")} alt={imageAlt("behindTheScenes.image3")} loading="lazy" decoding="async" />
                  <figcaption data-admin-text="behindTheScenes.text6">{text("behindTheScenes.text6")}</figcaption>
                </figure>
                <figure>
                  <img data-admin-image="behindTheScenes.image4" src={image("behindTheScenes.image4")} alt={imageAlt("behindTheScenes.image4")} loading="lazy" decoding="async" />
                  <figcaption data-admin-text="behindTheScenes.text7">{text("behindTheScenes.text7")}</figcaption>
                </figure>
                <figure>
                  <img data-admin-image="behindTheScenes.image5" src={image("behindTheScenes.image5")} alt={imageAlt("behindTheScenes.image5")} loading="lazy" decoding="async" />
                  <figcaption data-admin-text="behindTheScenes.text8">{text("behindTheScenes.text8")}</figcaption>
                </figure>
              </div>
            </div>
          </section>

          <section className="featured-showcase" id="featured-projects" aria-labelledby="featured-showcase-title">
            <div className="wrap">
              <div className="featured-showcase-heading">
                <div><h2 data-admin-text="featuredProjects.text1" className="split-blur" id="featured-showcase-title">{text("featuredProjects.text1")}</h2></div>
              </div>
              <div className="featured-panels" aria-label="Featured projects">
                <article className="featured-panel" data-active="true">
                  <img data-admin-image="featuredProjects.image1" className="featured-panel-image" src={image("featuredProjects.image1")} alt={imageAlt("featuredProjects.image1")} loading="lazy" width="1122" height="1402" />
                  <button className="featured-panel-select" type="button" aria-label="Explore Urbanhub" aria-expanded="true" aria-controls="featured-detail-1"></button>
                  <div className="featured-panel-top"><span className="featured-panel-symbol" aria-hidden="true">+</span></div>
                  <div className="featured-panel-bottom"><h3 data-admin-text="featuredProjects.text2">{text("featuredProjects.text2")}</h3><div className="featured-panel-detail" id="featured-detail-1"><p data-admin-text="featuredProjects.text3">{text("featuredProjects.text3")}</p><a data-admin-text="featuredProjects.text4" href={link("featuredProjects.link1")} className="featured-panel-link">{text("featuredProjects.text4")}</a></div></div>
                </article>
                <article className="featured-panel" data-active="false">
                  <img data-admin-image="featuredProjects.image2" className="featured-panel-image" src={image("featuredProjects.image2")} alt={imageAlt("featuredProjects.image2")} loading="lazy" width="540" height="720" />
                  <video className="featured-panel-image" src="assets/videos/chickart-preview.mp4?v=2" muted playsInline loop preload="none" aria-hidden="true"></video>
                  <button className="featured-panel-select" type="button" aria-label="Explore Chickart" aria-expanded="false" aria-controls="featured-detail-2"></button>
                  <div className="featured-panel-top"><span className="featured-panel-symbol" aria-hidden="true">+</span></div>
                  <div className="featured-panel-bottom"><h3 data-admin-text="featuredProjects.text5">{text("featuredProjects.text5")}</h3><div className="featured-panel-detail" id="featured-detail-2"><p data-admin-text="featuredProjects.text6">{text("featuredProjects.text6")}</p><a data-admin-text="featuredProjects.text7" href={link("featuredProjects.link2")} className="featured-panel-link">{text("featuredProjects.text7")}</a></div></div>
                </article>
                <article className="featured-panel" data-active="false">
                  <img data-admin-image="featuredProjects.image3" className="featured-panel-image" src={image("featuredProjects.image3")} alt={imageAlt("featuredProjects.image3")} loading="lazy" width="675" height="1200" />
                  <button className="featured-panel-select" type="button" aria-label="Explore Built to connect" aria-expanded="false" aria-controls="featured-detail-3"></button>
                  <div className="featured-panel-top"><span className="featured-panel-symbol" aria-hidden="true">+</span></div>
                  <div className="featured-panel-bottom"><h3 data-admin-text="featuredProjects.text8">{text("featuredProjects.text8")}</h3><div className="featured-panel-detail" id="featured-detail-3"><p data-admin-text="featuredProjects.text9">{text("featuredProjects.text9")}</p><a data-admin-text="featuredProjects.text10" href={link("featuredProjects.link3")} className="featured-panel-link">{text("featuredProjects.text10")}</a></div></div>
                </article>
              </div>
              <div className="featured-showcase-foot"><span data-admin-text="featuredProjects.text11">{text("featuredProjects.text11")}</span></div>
            </div>
          </section>

          <section className="work-dome-section" id="work" aria-labelledby="work-dome-title">
            <div className="wrap work-dome-heading">
              <div><h2 data-admin-text="work.text1" className="split-blur" id="work-dome-title">{text("work.text1")}</h2></div>
            </div>
            <div className="work-dome" tabIndex="0" role="group" aria-label="Interactive work gallery. Drag to explore, or use the arrow keys. Select an artwork to enlarge it.">
              <div className="work-dome-sphere"></div>
              <div className="work-dome-shade" aria-hidden="true"></div>
              <noscript><img data-admin-image="work.image1" className="work-dome-fallback" src={image("work.image1")} width="3840" height="2621" alt={imageAlt("work.image1")} /></noscript>
            </div>
            <div className="wrap work-dome-footer">
              <div className="work-dome-controls"><button data-admin-text="work.text2" type="button" className="work-dome-motion" aria-pressed="false">{text("work.text2")}</button><button data-admin-text="work.text3" type="button" className="work-dome-reset">{text("work.text3")}</button></div>
            </div>
            <dialog className="work-art-dialog" aria-labelledby="work-art-title">
              <div className="work-art-dialog-top"><h3 data-admin-text="work.text4" id="work-art-title">{text("work.text4")}</h3><button data-admin-text="work.text5" type="button" className="work-art-close" aria-label="Close artwork preview">{text("work.text5")}<span aria-hidden="true">×</span></button></div>
              <div className="work-art-preview"></div>
              <div className="work-art-dialog-bottom"><a data-admin-text="work.text6" href={link("work.link1")}>{text("work.text6")}</a></div>
            </dialog>
          </section>

      <section className="video-showcase-section" id="videos" aria-labelledby="videos-title">
            <div className="video-showcase-header">
              <h2 data-admin-text="videos.text1" className="video-showcase-title" id="videos-title">{text("videos.text1")}</h2>
              <p data-admin-text="videos.text2" className="video-showcase-sub">{text("videos.text2")}</p>
              <div className="video-cta-group">
                <a data-admin-text="videos.text3" href={link("videos.link1")} className="video-btn-primary">{text("videos.text3")}</a>
                <a data-admin-text="videos.text4" href={link("videos.link2")} className="video-btn-secondary">{text("videos.text4")}</a>
              </div>
            </div>
            <div className="bend-carousel" tabIndex="0" role="region" aria-label="AI video showcase. Drag or use the arrow keys to explore." data-text-fx="off">
              <article className="bend-card bend-card-local" aria-label="MANBEHIND brand story preview">
                <video data-admin-image="videos.image1" className="bend-local-preview" data-src="assets/videos/manbehind-preview.mp4" poster={image("videos.image1")} preload="none" muted loop playsInline tabIndex="-1" aria-hidden="true" width="360" height="640"></video>
                <a className="bend-watch bend-watch-instagram" href={link("videos.link3")} target="_blank" rel="noopener noreferrer" aria-label="Watch the full MANBEHIND video on Instagram"><span className="bend-play" aria-hidden="true">▶</span><span data-admin-text="videos.text5">{text("videos.text5")}</span></a>
              </article>
              <article className="bend-card bend-card-local" aria-label="Urbanhub Innovations brand story preview">
                <video data-admin-image="videos.image2" className="bend-local-preview" data-src="assets/videos/urbanhub-story-preview-hd.mp4" poster={image("videos.image2")} preload="none" muted loop playsInline tabIndex="-1" aria-hidden="true" width="360" height="640"></video>
                <a className="bend-watch bend-watch-instagram" href={link("videos.link4")} target="_blank" rel="noopener noreferrer" aria-label="Watch the full Urbanhub Innovations video on Instagram"><span className="bend-play" aria-hidden="true">▶</span><span data-admin-text="videos.text6">{text("videos.text6")}</span></a>
              </article>
              <article className="bend-card bend-card-local" data-video="assets/videos/ai-rolex.mp4" data-title="Rolex concept film" aria-label="Rolex concept film">
                <video data-admin-image="videos.image3" className="bend-local-preview" data-src="assets/videos/ai-rolex-preview.mp4" poster={image("videos.image3")} preload="none" muted loop playsInline tabIndex="-1" aria-hidden="true" width="432" height="768"></video>
                <button className="bend-watch" type="button" aria-label="Play Rolex concept film"><span className="bend-play" aria-hidden="true">▶</span><span data-admin-text="videos.text7">{text("videos.text7")}</span></button>
              </article>
              <article className="bend-card bend-card-local" data-video="assets/videos/ai-dent.mp4" data-title="Dental presentation" aria-label="Dental presentation">
                <video data-admin-image="videos.image4" className="bend-local-preview" data-src="assets/videos/ai-dent-preview.mp4" poster={image("videos.image4")} preload="none" muted loop playsInline tabIndex="-1" aria-hidden="true" width="432" height="768"></video>
                <button className="bend-watch" type="button" aria-label="Play Dental presentation"><span className="bend-play" aria-hidden="true">▶</span><span data-admin-text="videos.text8">{text("videos.text8")}</span></button>
              </article>
              <article className="bend-card bend-card-local" data-video="assets/videos/ai-bike.mp4" data-title="Bike concept film" aria-label="Bike concept film">
                <video data-admin-image="videos.image5" className="bend-local-preview" data-src="assets/videos/ai-bike-preview.mp4" poster={image("videos.image5")} preload="none" muted loop playsInline tabIndex="-1" aria-hidden="true" width="432" height="768"></video>
                <button className="bend-watch" type="button" aria-label="Play Bike concept film"><span className="bend-play" aria-hidden="true">▶</span><span data-admin-text="videos.text9">{text("videos.text9")}</span></button>
              </article>
              <article className="bend-card bend-card-local" data-video="assets/videos/restaurant-walkthrough.mp4?v=2" data-title="Restaurant homepage walkthrough" aria-label="Restaurant homepage walkthrough video">
                <video data-admin-image="videos.image6" className="bend-local-preview" data-src="assets/videos/restaurant-walkthrough-preview.mp4?v=2" poster={image("videos.image6")} preload="none" muted loop playsInline tabIndex="-1" aria-hidden="true" width="360" height="640"></video>
                <button className="bend-watch" type="button" aria-label="Play restaurant homepage walkthrough"><span className="bend-play" aria-hidden="true">▶</span><span data-admin-text="videos.text10">{text("videos.text10")}</span></button>
              </article>
            </div>
            <dialog className="bend-dialog" aria-labelledby="bend-dialog-title">
              <div className="bend-dialog-top"><h3 data-admin-text="videos.text11" id="bend-dialog-title">{text("videos.text11")}</h3><button data-admin-text="videos.text12" className="bend-close" type="button" aria-label="Close video">{text("videos.text12")}</button></div>
              <div className="bend-dialog-player"></div>
              <a data-admin-text="videos.text13" className="bend-instagram-link" href={link("videos.link5")} target="_blank" rel="noopener noreferrer">{text("videos.text13")}</a>
            </dialog>
            <ul className="creative-capabilities" aria-label="Creative capabilities" data-text-fx="off">
              <li className="creative-capability capability-video">
                <div className="capability-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></svg></div>
                <div className="capability-copy"><h3 data-admin-text="videos.text14">{text("videos.text14")}</h3></div>
              </li>
              <li className="creative-capability capability-motion">
                <div className="capability-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="7" width="10" height="10" rx="2" transform="rotate(25 12 12)" /><path d="M3 9a9 9 0 0 1 14-5M21 15a9 9 0 0 1-14 5M3 4v5h5M21 20v-5h-5" /></svg></div>
                <div className="capability-copy"><h3 data-admin-text="videos.text15">{text("videos.text15")}</h3></div>
              </li>
              <li className="creative-capability capability-growth">
                <div className="capability-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V13M10 20V9M16 20v-5M3 8l6-4 6 5 6-6M16 3h5v5" /></svg></div>
                <div className="capability-copy"><h3 data-admin-text="videos.text16">{text("videos.text16")}</h3></div>
              </li>
            </ul>
          </section>

          <section id="performance" className="report-show" aria-labelledby="performance-title" data-text-fx="off">
            <h2 data-admin-text="performance.text1" id="performance-title">{text("performance.text1")}</h2>
            <p data-admin-text="performance.text2">{text("performance.text2")}</p>
            <div className="campaign-folder">
              <button type="button" className="campaign-folder-toggle" aria-controls="campaign-report-cards" aria-expanded="false">
                <span className="campaign-folder-art" aria-hidden="true">
                  <span className="campaign-folder-back"></span>
                  <span className="campaign-folder-papers">
                    <span></span><span></span><span></span><span></span>
                  </span>
                  <span className="campaign-folder-cover"></span>
                </span>
                <span className="campaign-folder-label">Campaign reports <span aria-hidden="true"></span></span>
              </button>
              <div id="campaign-report-cards" className="report-stage" inert aria-hidden="true">
                <article className="report-sheet">
                  <div className="meta-preview" aria-hidden="true">
                    <div className="meta-report">
                      <header data-admin-text="performance.text5"><img src="/assets/meta-logo.svg" alt="" width="32" height="32" />{text("performance.text5")}</header>
                      <div className="meta-bar" aria-hidden="true"><span>56</span><span>35</span></div>
                      <table>
                        <thead><tr><th data-admin-text="performance.text6">{text("performance.text6")}</th><th data-admin-text="performance.text7">{text("performance.text7")}</th><th data-admin-text="performance.text8">{text("performance.text8")}</th><th data-admin-text="performance.text9">{text("performance.text9")}</th></tr></thead>
                        <tbody>
                          <tr><th data-admin-text="performance.text10" scope="row">{text("performance.text10")}</th><td>56</td><td>₹22.82</td><td>₹1,278.05</td></tr>
                          <tr><th data-admin-text="performance.text11" scope="row">{text("performance.text11")}</th><td>35</td><td>₹25.83</td><td>₹903.95</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="report-sheet-copy">
                    <h3 data-admin-text="performance.text3">{text("performance.text3")}</h3>
                    <p>91 <span data-admin-text="performance.text4">{text("performance.text4")}</span></p>
                    <footer data-admin-text="footer.text1">{text("footer.text1")}</footer>
                  </div>
                  <button type="button" className="report-sheet-open" aria-label={`View report for ${text("performance.text3")}`}>View report</button>
                </article>
                <article className="report-sheet">
                  <div className="meta-preview aligner" aria-hidden="true"><img data-admin-image="performance.image1" src={image("performance.image1")} alt={imageAlt("performance.image1")} loading="lazy" /></div>
                  <div className="report-sheet-copy">
                    <h3 data-admin-text="performance.text12">{text("performance.text12")}</h3>
                    <p>₹13.96 <span data-admin-text="performance.text13">{text("performance.text13")}</span></p>
                    <footer data-admin-text="footer.text2">{text("footer.text2")}</footer>
                  </div>
                  <button type="button" className="report-sheet-open" aria-label={`View report for ${text("performance.text12")}`}>View report</button>
                </article>
                <article className="report-sheet">
                  <div className="meta-preview engagement" aria-hidden="true"><img data-admin-image="performance.image2" src={image("performance.image2")} alt={imageAlt("performance.image2")} loading="lazy" /></div>
                  <div className="report-sheet-copy">
                    <h3 data-admin-text="performance.text14">{text("performance.text14")}</h3>
                    <p>11 <span data-admin-text="performance.text15">{text("performance.text15")}</span></p>
                    <footer data-admin-text="footer.text3">{text("footer.text3")}</footer>
                  </div>
                  <button type="button" className="report-sheet-open" aria-label={`View report for ${text("performance.text14")}`}>View report</button>
                </article>
                <article className="report-sheet">
                  <div className="meta-preview daily-leads" aria-hidden="true"><img data-admin-image="performance.image3" src={image("performance.image3")} alt={imageAlt("performance.image3")} loading="lazy" /></div>
                  <div className="report-sheet-copy">
                    <h3 data-admin-text="performance.text16">{text("performance.text16")}</h3>
                    <p>22 <span data-admin-text="performance.text17">{text("performance.text17")}</span></p>
                    <footer data-admin-text="footer.text4">{text("footer.text4")}</footer>
                  </div>
                  <button type="button" className="report-sheet-open" aria-label={`View report for ${text("performance.text16")}`}>View report</button>
                </article>
              </div>
            </div>
            <dialog className="report-detail" aria-labelledby="report-detail-title">
              <form method="dialog"><strong id="report-detail-title"></strong><button aria-label="Close report">×</button></form>
              <div></div>
            </dialog>
            <div className="report-nav">
              <a href={link("performance.link1")}>See more reports <span aria-hidden="true">↗</span></a>
            </div>
          </section>

      <section className="global-section" id="worldwide" aria-labelledby="global-title">
            <div className="wrap global-layout">
              <div className="global-copy">
                <h2 data-admin-text="worldwide.text1 worldwide.text2" id="global-title">{text("worldwide.text1")}<br />{text("worldwide.text2")}<br /><span data-admin-text="worldwide.text3">{text("worldwide.text3")}</span></h2>
                <p data-admin-text="worldwide.text4" className="global-description">{text("worldwide.text4")}</p>
                <a data-admin-text="worldwide.text5" className="button global-cta" href={link("worldwide.link1")}>{text("worldwide.text5")}</a>
                <p data-admin-text="worldwide.text6" className="global-availability">{text("worldwide.text6")}</p>
              </div>
              <div className="global-visual">
                <canvas className="global-canvas" tabIndex="0" role="img" aria-label="Interactive world globe with routes from Kerala to Sharjah, Canada, Qatar, Saudi Arabia and UAE. Drag to rotate, or use the arrow keys."></canvas>
                <p className="global-drag-help"></p>
                <button data-admin-text="worldwide.text7" className="global-motion" type="button" aria-pressed="false">{text("worldwide.text7")}</button>
              </div>
            </div>
          </section>

      <section className="premium-journey" id="journey" aria-labelledby="experience-title"><div className="wrap"><header className="journey-heading"><p data-admin-text="journey.text1">{text("journey.text1")}</p><h2 data-admin-text="journey.text2" className="split-blur" id="experience-title">{text("journey.text2")}</h2><p data-admin-text="journey.text3">{text("journey.text3")}</p></header><div className="journey-map"><svg className="journey-road" viewBox="0 0 1000 1400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="journey-blue" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e2eaff" /><stop offset="1" stopColor="#2165ff" /></linearGradient><clipPath id="journey-fill-clip"><rect className="journey-fill-mask" width="1000" height="1400" /></clipPath></defs><path className="road-shadow" d="M500 20 C440 200 440 200 460 250 S600 490 570 560 S440 780 460 870 S570 1100 570 1180" /><path className="road-base" d="M500 20 C440 200 440 200 460 250 S600 490 570 560 S440 780 460 870 S570 1100 570 1180" /><path className="road-fill" clipPath="url(#journey-fill-clip)" d="M500 20 C440 200 440 200 460 250 S600 490 570 560 S440 780 460 870 S570 1100 570 1180" /><path className="road-dashes" d="M500 20 C440 200 440 200 460 250 S600 490 570 560 S440 780 460 870 S570 1100 570 1180" /><path className="road-future" d="M570 1180 Q550 1280 500 1390" /></svg><div data-admin-text="journey.text4" className="journey-start">{text("journey.text4")}<small data-admin-text="journey.text5">{text("journey.text5")}</small></div><article className="journey-stop stop-1"><span className="journey-year" aria-hidden="true">2025</span><span className="journey-node" aria-hidden="true"></span><div className="journey-card"><div data-admin-text="journey.text6" className="journey-date">{text("journey.text6")}</div><h3 data-admin-text="journey.text7">{text("journey.text7")}</h3><p data-admin-text="journey.text8">{text("journey.text8")}</p><div className="journey-skills"><span data-admin-text="journey.text9">{text("journey.text9")}</span><span data-admin-text="journey.text10">{text("journey.text10")}</span><span data-admin-text="journey.text11">{text("journey.text11")}</span></div></div></article><article className="journey-stop stop-2"><span className="journey-year" aria-hidden="true">2025</span><span className="journey-node" aria-hidden="true"></span><div className="journey-card"><div data-admin-text="journey.text12" className="journey-date">{text("journey.text12")}</div><h3 data-admin-text="journey.text13">{text("journey.text13")}</h3><p data-admin-text="journey.text14">{text("journey.text14")}</p><div className="journey-skills"><span data-admin-text="journey.text15">{text("journey.text15")}</span><span data-admin-text="journey.text16">{text("journey.text16")}</span><span data-admin-text="journey.text17">{text("journey.text17")}</span><span data-admin-text="journey.text18">{text("journey.text18")}</span></div></div></article><article className="journey-stop stop-3"><span className="journey-year" aria-hidden="true">2026</span><span className="journey-node" aria-hidden="true"></span><div className="journey-card"><div className="journey-date">2026</div><h3 data-admin-text="journey.text19">{text("journey.text19")}</h3><p data-admin-text="journey.text20">{text("journey.text20")}</p><div className="journey-skills"><span data-admin-text="journey.text21">{text("journey.text21")}</span><span data-admin-text="journey.text22">{text("journey.text22")}</span><span data-admin-text="journey.text23">{text("journey.text23")}</span></div></div></article><article className="journey-stop stop-4"><span className="journey-year" aria-hidden="true">2026</span><span className="journey-node" aria-hidden="true"></span><div className="journey-card"><div data-admin-text="journey.text24" className="journey-date">{text("journey.text24")}</div><span data-admin-text="journey.text25" className="journey-now">{text("journey.text25")}</span><h3 data-admin-text="journey.text26">{text("journey.text26")}</h3><p data-admin-text="journey.text27">{text("journey.text27")}</p><div className="journey-skills"><span data-admin-text="journey.text28">{text("journey.text28")}</span><span data-admin-text="journey.text29">{text("journey.text29")}</span><span data-admin-text="journey.text30">{text("journey.text30")}</span><span data-admin-text="journey.text31">{text("journey.text31")}</span></div></div></article><div data-admin-text="journey.text32" className="journey-next"><span aria-hidden="true"></span>{text("journey.text32")}</div></div></div></section>





      <section className="reviews-riff-section" id="testimonials" aria-labelledby="testimonials-title" aria-roledescription="carousel">
            <header className="wrap reviews-riff-heading">
              <div><h2 data-admin-text="testimonials.text1 testimonials.text2" id="testimonials-title">{text("testimonials.text1")}<br />{text("testimonials.text2")}</h2></div>
              <div className="reviews-riff-arrows" role="group" aria-label="Review navigation">
                <button className="reviews-prev" type="button" aria-label="Previous review"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7" /></svg></button>
                <button className="reviews-next" type="button" aria-label="Next review"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></button>
              </div>
            </header>
            <div className="reviews-riff-stage" tabIndex="0" aria-label="Reviews. Drag left or right, scroll sideways with two fingers, or use arrow keys." data-text-fx="off">
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text3">{text("testimonials.text3")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text4 testimonials.text6" className="review-riff-quote">{text("testimonials.text4")}<mark data-admin-text="testimonials.text5">{text("testimonials.text5")}</mark>{text("testimonials.text6")}</p><footer className="review-riff-author"><span data-admin-text="footer.text5" className="review-riff-avatar" aria-hidden="true">{text("footer.text5")}</span><div><p data-admin-text="footer.text6">{text("footer.text6")}</p><small data-admin-text="footer.text7">{text("footer.text7")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text7">{text("testimonials.text7")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text8" className="review-riff-quote">{text("testimonials.text8")}</p><footer className="review-riff-author"><span data-admin-text="footer.text8" className="review-riff-avatar" aria-hidden="true">{text("footer.text8")}</span><div><p data-admin-text="footer.text9">{text("footer.text9")}</p><small data-admin-text="footer.text10">{text("footer.text10")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text9">{text("testimonials.text9")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text10" className="review-riff-quote">{text("testimonials.text10")}</p><footer className="review-riff-author"><span data-admin-text="footer.text11" className="review-riff-avatar" aria-hidden="true">{text("footer.text11")}</span><div><p data-admin-text="footer.text12">{text("footer.text12")}</p><small data-admin-text="footer.text13">{text("footer.text13")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text11">{text("testimonials.text11")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text12" className="review-riff-quote">{text("testimonials.text12")}</p><footer className="review-riff-author"><span data-admin-text="footer.text14" className="review-riff-avatar" aria-hidden="true">{text("footer.text14")}</span><div><p data-admin-text="footer.text15">{text("footer.text15")}</p><small data-admin-text="footer.text16">{text("footer.text16")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text13">{text("testimonials.text13")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text14" className="review-riff-quote">{text("testimonials.text14")}</p><footer className="review-riff-author"><span data-admin-text="footer.text17" className="review-riff-avatar" aria-hidden="true">{text("footer.text17")}</span><div><p data-admin-text="footer.text18">{text("footer.text18")}</p><small data-admin-text="footer.text19">{text("footer.text19")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text15">{text("testimonials.text15")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text16" className="review-riff-quote">{text("testimonials.text16")}</p><footer className="review-riff-author"><span data-admin-text="footer.text20" className="review-riff-avatar" aria-hidden="true">{text("footer.text20")}</span><div><p data-admin-text="footer.text21">{text("footer.text21")}</p><small data-admin-text="footer.text22">{text("footer.text22")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text17">{text("testimonials.text17")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text18" className="review-riff-quote">{text("testimonials.text18")}</p><footer className="review-riff-author"><span data-admin-text="footer.text23" className="review-riff-avatar" aria-hidden="true">{text("footer.text23")}</span><div><p data-admin-text="footer.text24">{text("footer.text24")}</p><small data-admin-text="footer.text25">{text("footer.text25")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text19">{text("testimonials.text19")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text20" className="review-riff-quote">{text("testimonials.text20")}</p><footer className="review-riff-author"><span data-admin-text="footer.text26" className="review-riff-avatar" aria-hidden="true">{text("footer.text26")}</span><div><p data-admin-text="footer.text27">{text("footer.text27")}</p><small data-admin-text="footer.text28">{text("footer.text28")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text21">{text("testimonials.text21")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text22" className="review-riff-quote">{text("testimonials.text22")}</p><footer className="review-riff-author"><span data-admin-text="footer.text29" className="review-riff-avatar" aria-hidden="true">{text("footer.text29")}</span><div><p data-admin-text="footer.text30">{text("footer.text30")}</p><small data-admin-text="footer.text31">{text("footer.text31")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text23">{text("testimonials.text23")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text24" className="review-riff-quote">{text("testimonials.text24")}</p><footer className="review-riff-author"><span data-admin-text="footer.text32" className="review-riff-avatar" aria-hidden="true">{text("footer.text32")}</span><div><p data-admin-text="footer.text33">{text("footer.text33")}</p><small data-admin-text="footer.text34">{text("footer.text34")}</small></div></footer></article>
              <article className="review-riff-card"><div className="review-riff-top"><span data-admin-text="testimonials.text25">{text("testimonials.text25")}</span><span className="review-riff-quote-mark" aria-hidden="true">“</span></div><p data-admin-text="testimonials.text26" className="review-riff-quote">{text("testimonials.text26")}</p><footer className="review-riff-author"><span data-admin-text="footer.text35" className="review-riff-avatar" aria-hidden="true">{text("footer.text35")}</span><div><p data-admin-text="footer.text36">{text("footer.text36")}</p><small data-admin-text="footer.text37">{text("footer.text37")}</small></div></footer></article>
            </div>
            <p className="reviews-riff-status sr-only" aria-live="polite" aria-atomic="true"></p>
          </section>

      <section id="audit" data-text-fx="off" className="marketing wrap" aria-labelledby="audit-title">
            <header>
              <h2 data-admin-text="audit.text1" id="audit-title">{text("audit.text1")}<span data-admin-text="audit.text2">{text("audit.text2")}</span></h2>
            </header>
            <div className="audit-copy">
              <p data-admin-text="audit.text3">{text("audit.text3")}</p>
              <p data-admin-text="audit.text4">{text("audit.text4")}</p>
            </div>
            <form data-email-enquiry="" action="/api/audit" method="post">
              <input type="hidden" name="service" defaultValue="Free marketing audit" />
              <input name="_honey" hidden tabIndex="-1" autoComplete="off" />
              <label data-admin-text="audit.text5">{text("audit.text5")}<input name="name" autoComplete="name" required pattern=".*\S.*" /></label>
              <label data-admin-text="audit.text6">{text("audit.text6")}<input name="company" autoComplete="organization" required pattern=".*\S.*" /></label>
              <label data-admin-text="audit.text7">{text("audit.text7")}<input type="email" name="email" autoComplete="email" required /></label>
              <label data-admin-text="audit.text8">{text("audit.text8")}<input type="url" name="website" autoComplete="url" placeholder="https://yourwebsite.com" pattern="https?://.+" required /></label>
              <label data-admin-text="audit.text9">{text("audit.text9")}<textarea name="message" rows="3" required placeholder="Where are you losing customers?"></textarea></label>
              <button data-admin-text="audit.text10" className="button" type="submit">{text("audit.text10")}</button>
              <p role="status" data-email-status=""></p>
            </form>
          </section>

      <section className="faq-v2-section" id="faq" aria-labelledby="faq-title">
            <div className="faq-v2-layout wrap">
              <div className="faq-v2-left">
                <h2 data-admin-text="faq.text1 faq.text2" className="faq-v2-title" id="faq-title">{text("faq.text1")}<br />{text("faq.text2")}</h2>
                <p data-admin-text="faq.text3" className="faq-v2-sub">{text("faq.text3")}</p>
                <button data-admin-text="faq.text4" className="faq-wa-btn faq-expand-all" type="button">{text("faq.text4")}<span className="faq-button-arrow" aria-hidden="true">↗</span></button>
              </div>

              <div className="faq-v2-accordion faq-cards">
                <details className="faq-v2-item" name="home-faq" open>
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text5">{text("faq.text5")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text6">{text("faq.text6")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text7">{text("faq.text7")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text8">{text("faq.text8")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text9">{text("faq.text9")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text10">{text("faq.text10")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text11">{text("faq.text11")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text12">{text("faq.text12")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text13">{text("faq.text13")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text14">{text("faq.text14")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text15">{text("faq.text15")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text16">{text("faq.text16")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text17">{text("faq.text17")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text18">{text("faq.text18")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text19">{text("faq.text19")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text20">{text("faq.text20")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text21">{text("faq.text21")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text22">{text("faq.text22")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="home-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text23">{text("faq.text23")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text24">{text("faq.text24")}</p>
                  </div>
                </details>
              </div>
            </div>
          </section>


          {/* Contact Section */}


          <section className="wrap" id="contact" style={{paddingTop: "80px", marginBottom: "80px"}} aria-labelledby="contact-heading">
            <div style={{textAlign: "center", margin: "0 auto 48px", textWrap: "balance"}}>
              <h2 data-admin-text="contact.text1" id="contact-heading">{text("contact.text1")}</h2>
              <p data-admin-text="contact.text2" style={{fontSize: "16px", color: "var(--muted)", marginTop: "12px"}}>{text("contact.text2")}</p>
            </div>

            <div className="reach" data-text-fx="off">
            <div className="reach-info">
              <span className="reach-mark"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M3 5h18v14H3z M3 5l9 8 9-8" /></svg></span>
              <p data-admin-text="contact.text3">{text("contact.text3")}</p>
              <h2 data-admin-text="contact.text4" id="enquiry-title">{text("contact.text4")}</h2>
              <a data-admin-text="contact.text5" href={link("contact.link1")}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M3 5h18v14H3z M3 5l9 8 9-8" /></svg>{text("contact.text5")}</a>
              <a href={link("contact.link2")} target="_blank" rel="noopener noreferrer"><img src="/assets/whatsapp-white.svg" width="20" height="20" alt="WhatsApp" />+91 77367 35421</a>
              <p data-admin-text="contact.text6"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0" /></svg>{text("contact.text6")}</p>
              <p data-admin-text="contact.text7"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2" /></svg>{text("contact.text7")}</p>
              <a data-admin-text="contact.text8" className="reach-call" href={link("contact.link3")} data-schedule-call="" target="_blank" rel="noopener noreferrer"><span className="schedule-call-dot" aria-hidden="true"></span>{text("contact.text8")}</a>
              <div className="reach-links">
                  <a href={link("contact.link4")} data-schedule-call="" target="_blank" rel="noopener noreferrer" aria-label="Schedule a call" title="Schedule a call"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 10h18M9 15l2 2 4-4" /></svg></a>
                  <a href={link("contact.link5")} aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L.06 24l6.29-1.65a11.9 11.9 0 0 0 5.7 1.45h.01C18.62 23.8 24 18.46 24 11.9c0-3.18-1.24-6.17-3.48-8.42ZM12.06 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.28C2.18 6.45 6.61 2 12.07 2a9.82 9.82 0 0 1 7.02 2.91A9.83 9.83 0 0 1 22 11.9c0 5.46-4.46 9.9-9.94 9.9Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" /></svg></a>
                  <a href={link("contact.link6")} aria-label="Email" title="Email"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></a>
                  <a href={link("contact.link7")} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4" /></svg></a>
                  <a href={link("contact.link8")} aria-label="X" title="X" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.487 3.24H4.3l13.31 17.403Z" /></svg></a>
                  <a href={link("contact.link9")} aria-label="Behance" title="Behance" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h5a3 3 0 0 1 0 6H2V6Zm0 6h5a3 3 0 0 1 0 6H2v-6ZM16 6h5M14 14h8a4 4 0 0 0-8 0v1a4 4 0 0 0 7.2 2.4" /></svg></a>
                </div><details className="reach-more">
                  <summary data-admin-text="contact.text9">{text("contact.text9")}</summary>
                  <div>
                    <strong data-admin-text="contact.text10">{text("contact.text10")}</strong>
                    <p data-admin-text="contact.text11">{text("contact.text11")}</p>
                  </div>
                  <div>
                    <strong data-admin-text="contact.text12">{text("contact.text12")}</strong>
                    <p data-admin-text="contact.text13">{text("contact.text13")}</p>
                  </div>
                </details>
            </div>
            <div className="reach-panel">
              <h3 data-admin-text="contact.text14">{text("contact.text14")}</h3>
              <form data-email-enquiry="" action="/api/enquiry" method="POST">
                  <input type="text" name="_honey" style={{display: "none"}} tabIndex="-1" autoComplete="off" aria-hidden="true" />

                  <div>
                    <label data-admin-text="contact.text15" htmlFor="contact-name">{text("contact.text15")}<span>*</span></label>
                    <input type="text" id="contact-name" name="name" maxLength="100" required placeholder="e.g. Rahul Sharma" autoComplete="name" />
                  </div>

                  <div>
                    <label data-admin-text="contact.text16" htmlFor="contact-email">{text("contact.text16")}<span>*</span></label>
                    <input type="email" id="contact-email" name="email" maxLength="160" required placeholder="you@company.com" autoComplete="email" />
                  </div>

                  <div>
                    <label data-admin-text="contact.text17" htmlFor="contact-phone">{text("contact.text17")}</label>
                    <input type="tel" id="contact-phone" name="phone" maxLength="40" placeholder="+91 98765 43210" autoComplete="tel" />
                  </div>

                  <div>
                    <label data-admin-text="contact.text18" htmlFor="contact-budget">{text("contact.text18")}</label>
                    <select id="contact-budget" name="budget">
                      <option data-admin-text="contact.text19" value="Not sure yet">{text("contact.text19")}</option>
                      <option data-admin-text="contact.text20" value="Small">{text("contact.text20")}</option>
                      <option data-admin-text="contact.text21" value="Medium">{text("contact.text21")}</option>
                      <option data-admin-text="contact.text22" value="Large">{text("contact.text22")}</option>
                    </select>
                  </div>

                  <div>
                    <label data-admin-text="contact.text23" htmlFor="contact-interest">{text("contact.text23")}</label>
                    <select id="contact-interest" name="interest">
                      <option data-admin-text="contact.text24" value="Meta Ads">{text("contact.text24")}</option>
                      <option data-admin-text="contact.text25" value="Google Ads">{text("contact.text25")}</option>
                      <option data-admin-text="contact.text26">{text("contact.text26")}</option>
                      <option data-admin-text="contact.text27">{text("contact.text27")}</option>
                      <option data-admin-text="contact.text28">{text("contact.text28")}</option>
                      <option data-admin-text="contact.text29" value="Social Media Management">{text("contact.text29")}</option>
                      <option data-admin-text="contact.text30" value="Motion Graphics / Video">{text("contact.text30")}</option>
                      <option data-admin-text="contact.text31" value="Website">{text("contact.text31")}</option>
                      <option data-admin-text="contact.text32" value="Full-time job opportunity">{text("contact.text32")}</option>
                      <option data-admin-text="contact.text33" value="Other">{text("contact.text33")}</option>
                    </select>
                  </div>

                  <div className="reach-message">
                    <label data-admin-text="contact.text34" htmlFor="contact-message">{text("contact.text34")}<span>*</span></label>
                    <textarea id="contact-message" name="message" maxLength="3000" required placeholder="What are you working on, and how can I help?"></textarea><small className="reach-count"></small></div>
                <div className="reach-actions">
                  <small data-admin-text="contact.text35">{text("contact.text35")}</small>
                  <button data-admin-text="contact.text36" type="reset">{text("contact.text36")}</button>
                  <button className="fold-send" type="submit" name="channel" value="email">
                    <span data-admin-text="contact.text37" className="fold-label">{text("contact.text37")}</span>
                    <span className="fold-paper" aria-hidden="true"></span>
                  </button>
                </div>
                <p data-email-status="" id="enquiry-feedback" role="status" aria-live="polite"></p>
              </form>
            </div>
          </div>
        </section>
        </main>

        {/* Luxury Footer with Giant Watermark Typography */}
        <footer className="footer-luxury">
          <div className="wrap">
            <div className="footer-top-grid">
              <div className="footer-brand-col">
                <a className="footer-logo" href={link("footer.link1")}>
                  <img src="/assets/favicon.svg?v=4#hero" alt="Adil KP home" width="72" height="72" />
                </a>
                <p data-admin-text="footer.text38" className="footer-tagline-text">{text("footer.text38")}</p>

                <a data-admin-text="footer.text39" className="footer-project-link" href={link("footer.link2")}>{text("footer.text39")}<span aria-hidden="true">↗</span></a>
              </div>

              <div className="footer-nav-cols">
                <div>
                  <div data-admin-text="footer.text40" className="footer-col-title">{text("footer.text40")}</div>
                  <div className="footer-col-links">
                    <a data-admin-text="footer.text41" href={link("footer.link3")}>{text("footer.text41")}</a>
                    <a data-admin-text="footer.text42" href={link("footer.link4")}>{text("footer.text42")}</a>
                    <a data-admin-text="footer.text43" href={link("footer.link5")}>{text("footer.text43")}</a>
                  </div>
                </div>
                <div>
                  <div data-admin-text="footer.text44" className="footer-col-title">{text("footer.text44")}</div>
                  <div className="footer-col-links">
                    <a data-admin-text="footer.text45" href={link("footer.link6")}>{text("footer.text45")}</a>
                    <a data-admin-text="footer.text46" href={link("footer.link7")}>{text("footer.text46")}</a>
                    <a data-admin-text="footer.text47" href={link("footer.link8")}>{text("footer.text47")}</a>
                  </div>
                </div>
                <div>
                  <div data-admin-text="footer.text48" className="footer-col-title">{text("footer.text48")}</div>
                  <div className="footer-col-links">
                    <a data-admin-text="footer.text49" href={link("footer.link9")}>{text("footer.text49")}</a>
                    <a data-admin-text="footer.text50" href={link("footer.link10")}>{text("footer.text50")}</a>
                    <a data-admin-text="footer.text51" href={link("footer.link11")}>{text("footer.text51")}</a>
                  </div>
                </div>
                <div>
                  <div data-admin-text="footer.text52" className="footer-col-title">{text("footer.text52")}</div>
                  <div className="footer-col-links">
                    <a data-admin-text="footer.text53" href={link("footer.link12")} target="_blank" rel="noopener noreferrer">{text("footer.text53")}</a>
                    <a data-admin-text="footer.text54" href={link("footer.link13")} target="_blank" rel="noopener noreferrer">{text("footer.text54")}</a>
                    <a data-admin-text="footer.text55" href={link("footer.link14")} target="_blank" rel="noopener noreferrer">{text("footer.text55")}</a>
                    <a data-admin-text="footer.text56" href={link("footer.link15")} target="_blank" rel="noopener noreferrer">{text("footer.text56")}</a>
                    <a data-admin-text="footer.text57" href={link("footer.link16")} target="_blank" rel="noopener noreferrer">{text("footer.text57")}</a>
                    <a data-admin-text="footer.text58" href={link("footer.link17")}>{text("footer.text58")}</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-info-bar">
              <div data-admin-text="footer.text60" className="footer-company-info">
                <strong data-admin-text="footer.text59">{text("footer.text59")}</strong><br />
                {text("footer.text60")}<a data-admin-text="footer.text61" href={link("footer.link18")}>{text("footer.text61")}</a>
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
              <span data-admin-text="footer.text62">{text("footer.text62")}</span>
              <span data-admin-text="footer.text63">{text("footer.text63")}</span>
            </div>
            <div data-admin-text="footer.text64" className="footer-giant-watermark" aria-hidden="true">{text("footer.text64")}<span data-admin-text="footer.text65" className="footer-name-highlight">{text("footer.text65")}</span></div>
          </div>
        </footer>
    </>
  );
}
