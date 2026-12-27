import Head from "next/head";
import { pageContent, structuredDataHtml } from "../content/page-content";
import { loadPageContent } from "../content/load-page-content";
import structuredData from "../components/services-structured-data.json";

export const config = { unstable_runtimeJS: false };

export async function getStaticProps() {
  return loadPageContent("services");
}

export default function ServicesPage({ content }) {
  const { text, image, imageAlt, link, seo } = pageContent(content, "services");
  const jsonLd = structuredDataHtml(seo.structuredData, structuredData);
  return (
    <>
      <Head>
        {seo.snippet && <meta name="googlebot" content={seo.snippet} />}
        <title>{seo.title ?? "Digital Marketing & Creative Services | Adil KP"}</title>
        <meta name="description" content={seo.description ?? "Explore Adil KP’s performance marketing, SEO, social media, website development, AI video, branding and motion graphics services."} />
        {seo.robots && <meta name="robots" content={seo.robots} />}
        <link rel="canonical" href={seo.canonical} />
        <link rel="stylesheet" href="/css/style.css?v=154" />
        <link rel="icon" href="/assets/website-favicon.svg?v=2" type="image/svg+xml" />
          <link rel="preload" href="/assets/fonts/manrope-variable.woff2" as="font" type="font/woff2" crossOrigin />
          <link rel="preload" href="/assets/fonts/geist-variable.woff2" as="font" type="font/woff2" crossOrigin />
          <link rel="stylesheet" href="/css/marketing.css?v=9" />
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />}
          <link rel="stylesheet" href="/css/blog-hero.css?v=5" />
        {(seo.socialTitle ?? seo.title) && <meta property="og:title" content={seo.socialTitle ?? seo.title} />}
        {(seo.socialDescription ?? seo.description) && <meta property="og:description" content={seo.socialDescription ?? seo.description} />}
        {seo.socialImage && <meta property="og:image" content={seo.socialImage} />}
        {seo.socialImageAlt && <meta property="og:image:alt" content={seo.socialImageAlt} />}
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
              <a data-admin-text="navigation.text2" href={link("navigation.link3")} className="nav-link" aria-current="page">{text("navigation.text2")}</a>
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
      <section className="blog-hero blog-wave" aria-labelledby="services-hero-title">
        <div className="gradient-bars" aria-hidden="true"></div>
        <div className="wrap">
          <h1 data-admin-text="servicesHeroTitle.text1 servicesHeroTitle.text2" id="services-hero-title">{text("servicesHeroTitle.text1")}<br />{text("servicesHeroTitle.text2")}</h1>
          <p data-admin-text="servicesHeroTitle.text3 servicesHeroTitle.text4" className="blog-hero-description">{text("servicesHeroTitle.text3")}<br />{text("servicesHeroTitle.text4")}</p>
        </div>
        <a className="blog-scroll-cue" aria-label="Scroll to next section" href={link("servicesHeroTitle.link1")}><span aria-hidden="true">↓</span></a>
      </section>
      <div className="services-directory wrap" id="all-services">
      <div className="services-list-heading">
        <h2 data-admin-text="general.text2 general.text3">{text("general.text2")}<br />{text("general.text3")}</h2>
        <p data-admin-text="general.text4">{text("general.text4")}</p>
      </div>
      <section className="services-directory-grid" aria-label="All services"><article className="service-detail-card" id="service-panel-0" aria-labelledby="service-heading-0">
                      <img data-admin-image="general.image1" src={image("general.image1")} alt={imageAlt("general.image1")} width="1170" height="867" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text5" className="service-card-category">{text("general.text5")}</p>
                      <h2 data-admin-text="general.text6" id="service-heading-0">{text("general.text6")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text7">{text("general.text7")}</li><li data-admin-text="general.text8">{text("general.text8")}</li></ul>
                      <p data-admin-text="general.text9">{text("general.text9")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text10" className="service-enquire" href={link("general.link2")}>{text("general.text10")}</a></div>
                    </div>
                    </article>
      <article className="service-detail-card" id="service-panel-1" aria-labelledby="service-heading-1">
                      <img data-admin-image="general.image2" src={image("general.image2")} alt={imageAlt("general.image2")} width="960" height="552" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text11" className="service-card-category">{text("general.text11")}</p>
                      <h2 data-admin-text="general.text12" id="service-heading-1">{text("general.text12")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text13">{text("general.text13")}</li><li data-admin-text="general.text14">{text("general.text14")}</li></ul>
                      <p data-admin-text="general.text15">{text("general.text15")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text16" className="service-enquire" href={link("general.link3")}>{text("general.text16")}</a></div>
                    </div>
                    </article>
      <article className="service-detail-card" id="service-panel-2" aria-labelledby="service-heading-2">
                      <img data-admin-image="general.image3" src={image("general.image3")} alt={imageAlt("general.image3")} width="960" height="505" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text17" className="service-card-category">{text("general.text17")}</p>
                      <h2 data-admin-text="general.text18" id="service-heading-2">{text("general.text18")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text19">{text("general.text19")}</li><li data-admin-text="general.text20">{text("general.text20")}</li></ul>
                      <p data-admin-text="general.text21">{text("general.text21")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text22" className="service-enquire" href={link("general.link4")}>{text("general.text22")}</a></div>
                    </div>
                    </article>
      <article className="service-detail-card" id="service-panel-3" aria-labelledby="service-heading-3">
                      <img data-admin-image="general.image4" src={image("general.image4")} alt={imageAlt("general.image4")} width="960" height="520" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text23" className="service-card-category">{text("general.text23")}</p>
                      <h2 data-admin-text="general.text24" id="service-heading-3">{text("general.text24")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text25">{text("general.text25")}</li><li data-admin-text="general.text26">{text("general.text26")}</li></ul>
                      <p data-admin-text="general.text27">{text("general.text27")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text28" className="service-enquire" href={link("general.link5")}>{text("general.text28")}</a></div>
                    </div>
                    </article>
                    <article className="service-detail-card" id="service-panel-4" aria-labelledby="service-heading-4">
                      <img data-admin-image="general.image5" src={image("general.image5")} alt={imageAlt("general.image5")} width="960" height="720" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text29" className="service-card-category">{text("general.text29")}</p>
                      <h2 data-admin-text="general.text30" id="service-heading-4">{text("general.text30")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text31">{text("general.text31")}</li><li data-admin-text="general.text32">{text("general.text32")}</li></ul>
                      <p data-admin-text="general.text33">{text("general.text33")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text34" className="service-enquire" href={link("general.link6")}>{text("general.text34")}</a></div>
                    </div>
                    </article>
      <article className="service-detail-card" id="service-panel-5" aria-labelledby="service-heading-5">
                      <img data-admin-image="general.image6" src={image("general.image6")} alt={imageAlt("general.image6")} width="960" height="552" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text35" className="service-card-category">{text("general.text35")}</p>
                      <h2 data-admin-text="general.text36" id="service-heading-5">{text("general.text36")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text37">{text("general.text37")}</li><li data-admin-text="general.text38">{text("general.text38")}</li></ul>
                      <p data-admin-text="general.text39">{text("general.text39")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text40" className="service-enquire" href={link("general.link7")}>{text("general.text40")}</a></div>
                    </div>
                    </article>
      <article className="service-detail-card" id="service-panel-6" aria-labelledby="service-heading-6">
                      <img data-admin-image="general.image7" src={image("general.image7")} alt={imageAlt("general.image7")} width="960" height="720" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text41" className="service-card-category">{text("general.text41")}</p>
                      <h2 data-admin-text="general.text42" id="service-heading-6">{text("general.text42")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text43">{text("general.text43")}</li><li data-admin-text="general.text44">{text("general.text44")}</li></ul>
                      <p data-admin-text="general.text45">{text("general.text45")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text46" className="service-enquire" href={link("general.link8")}>{text("general.text46")}</a></div>
                    </div>
                    </article>
      <article className="service-detail-card" id="service-panel-7" aria-labelledby="service-heading-7">
                      <img data-admin-image="general.image8" src={image("general.image8")} alt={imageAlt("general.image8")} width="960" height="520" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text47" className="service-card-category">{text("general.text47")}</p>
                      <h2 data-admin-text="general.text48" id="service-heading-7">{text("general.text48")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text49">{text("general.text49")}</li><li data-admin-text="general.text50">{text("general.text50")}</li></ul>
                      <p data-admin-text="general.text51">{text("general.text51")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text52" className="service-enquire" href={link("general.link9")}>{text("general.text52")}</a></div>
                    </div>
                    </article>
      <article className="service-detail-card" id="service-panel-8" aria-labelledby="service-heading-8">
                      <img data-admin-image="general.image9" src={image("general.image9")} alt={imageAlt("general.image9")} width="960" height="720" loading="lazy" decoding="async" />
                      <div className="service-card-content">
                      <p data-admin-text="general.text53" className="service-card-category">{text("general.text53")}</p>
                      <h2 data-admin-text="general.text54" id="service-heading-8">{text("general.text54")}</h2>
                      <ul className="service-card-tags" aria-label="Specialties"><li data-admin-text="general.text55">{text("general.text55")}</li><li data-admin-text="general.text56">{text("general.text56")}</li></ul>
                      <p data-admin-text="general.text57">{text("general.text57")}</p>
                      <div className="service-card-footer"><a data-admin-text="general.text58" className="service-enquire" href={link("general.link10")}>{text("general.text58")}</a></div>
                    </div>
                    </article></section>
      <section className="project-timelines project-process" aria-labelledby="project-timelines-title">
        <div className="project-timelines-heading">
          <h2 data-admin-text="projectTimelinesTitle.text1 projectTimelinesTitle.text2" id="project-timelines-title">{text("projectTimelinesTitle.text1")}<br />{text("projectTimelinesTitle.text2")}</h2>
          <p data-admin-text="projectTimelinesTitle.text3">{text("projectTimelinesTitle.text3")}</p>
          <a data-admin-text="projectTimelinesTitle.text4" className="process-start" href={link("projectTimelinesTitle.link1")}>{text("projectTimelinesTitle.text4")}<span aria-hidden="true">↗</span></a>
        </div>
        <div className="process-route">
          <div className="process-rail" aria-hidden="true"><span className="process-fill"></span><span className="process-traveller"></span></div>
          <ol className="process-stops">
            <li className="process-stop"><span className="process-pin" aria-hidden="true">01</span><div className="process-stop-copy"><p data-admin-text="projectTimelinesTitle.text5" className="process-stage">{text("projectTimelinesTitle.text5")}</p><h3 data-admin-text="projectTimelinesTitle.text6">{text("projectTimelinesTitle.text6")}</h3><p data-admin-text="projectTimelinesTitle.text7" className="process-description">{text("projectTimelinesTitle.text7")}</p><span data-admin-text="projectTimelinesTitle.text8" className="process-outcome"><span aria-hidden="true">↳</span>{text("projectTimelinesTitle.text8")}</span></div></li>
            <li className="process-stop"><span className="process-pin" aria-hidden="true">02</span><div className="process-stop-copy"><p data-admin-text="projectTimelinesTitle.text9" className="process-stage">{text("projectTimelinesTitle.text9")}</p><h3 data-admin-text="projectTimelinesTitle.text10">{text("projectTimelinesTitle.text10")}</h3><p data-admin-text="projectTimelinesTitle.text11" className="process-description">{text("projectTimelinesTitle.text11")}</p><span data-admin-text="projectTimelinesTitle.text12" className="process-outcome"><span aria-hidden="true">↳</span>{text("projectTimelinesTitle.text12")}</span></div></li>
            <li className="process-stop"><span className="process-pin" aria-hidden="true">03</span><div className="process-stop-copy"><p data-admin-text="projectTimelinesTitle.text13" className="process-stage">{text("projectTimelinesTitle.text13")}</p><h3 data-admin-text="projectTimelinesTitle.text14">{text("projectTimelinesTitle.text14")}</h3><p data-admin-text="projectTimelinesTitle.text15" className="process-description">{text("projectTimelinesTitle.text15")}</p><span data-admin-text="projectTimelinesTitle.text16" className="process-outcome"><span aria-hidden="true">↳</span>{text("projectTimelinesTitle.text16")}</span></div></li>
            <li className="process-stop"><span className="process-pin" aria-hidden="true">04</span><div className="process-stop-copy"><p data-admin-text="projectTimelinesTitle.text17" className="process-stage">{text("projectTimelinesTitle.text17")}</p><h3 data-admin-text="projectTimelinesTitle.text18">{text("projectTimelinesTitle.text18")}</h3><p data-admin-text="projectTimelinesTitle.text19" className="process-description">{text("projectTimelinesTitle.text19")}</p><span data-admin-text="projectTimelinesTitle.text20" className="process-outcome"><span aria-hidden="true">↳</span>{text("projectTimelinesTitle.text20")}</span></div></li>
            <li className="process-stop"><span className="process-pin" aria-hidden="true">05</span><div className="process-stop-copy"><p data-admin-text="projectTimelinesTitle.text21" className="process-stage">{text("projectTimelinesTitle.text21")}</p><h3 data-admin-text="projectTimelinesTitle.text22">{text("projectTimelinesTitle.text22")}</h3><p data-admin-text="projectTimelinesTitle.text23" className="process-description">{text("projectTimelinesTitle.text23")}</p><span data-admin-text="projectTimelinesTitle.text24" className="process-outcome"><span aria-hidden="true">↳</span>{text("projectTimelinesTitle.text24")}</span></div></li>
            <li className="process-stop"><span className="process-pin" aria-hidden="true">06</span><div className="process-stop-copy"><p data-admin-text="projectTimelinesTitle.text25" className="process-stage">{text("projectTimelinesTitle.text25")}</p><h3 data-admin-text="projectTimelinesTitle.text26">{text("projectTimelinesTitle.text26")}</h3><p data-admin-text="projectTimelinesTitle.text27" className="process-description">{text("projectTimelinesTitle.text27")}</p><span data-admin-text="projectTimelinesTitle.text28" className="process-outcome"><span aria-hidden="true">↳</span>{text("projectTimelinesTitle.text28")}</span></div></li>
          </ol>
        </div>
      </section>
      </div>
      <section id="framework" className="marketing global-section" data-text-fx="off" aria-labelledby="framework-title">
            <header>
              <h2 data-admin-text="framework.text1" id="framework-title">{text("framework.text1")}</h2>
            </header>
            <svg className="funnel" viewBox="0 0 540 510" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="funnel-ink">
                  <stop stopColor="#accaff" />
                  <stop offset=".4" stopColor="#6896fc" />
                  <stop offset=".84" stopColor="#386be0" />
                  <stop offset="1" stopColor="#83baff" />
                </linearGradient>
              </defs>
              <g transform="translate(270 81)">
                <g className="tier selected" data-step="0">
                  <path d="M-245 0 A245 65 0 0 0 245 0 L212 58 A212 56 0 0 1 -212 58Z" />
                  <ellipse rx="245" ry="65" className="rim" />
                  <ellipse cy="58" rx="212" ry="56" />
                </g>
              </g>
              <g transform="translate(270 150)">
                <g className="tier" data-step="1">
                  <path d="M-207 0 A207 55 0 0 0 207 0 L166 58 A166 44 0 0 1 -166 58Z" />
                  <ellipse rx="207" ry="55" />
                  <ellipse cy="58" rx="166" ry="44" />
                </g>
              </g>
              <g transform="translate(270 219)">
                <g className="tier" data-step="2">
                  <path d="M-161 0 A161 43 0 0 0 161 0 L121 58 A121 32 0 0 1 -121 58Z" />
                  <ellipse rx="161" ry="43" />
                  <ellipse cy="58" rx="121" ry="32" />
                </g>
              </g>
              <g transform="translate(270 288)">
                <g className="tier" data-step="3">
                  <path d="M-116 0 A116 31 0 0 0 116 0 L86 58 A86 23 0 0 1 -86 58Z" />
                  <ellipse rx="116" ry="31" />
                  <ellipse cy="58" rx="86" ry="23" />
                </g>
              </g>
              <g transform="translate(270 357)">
                <g className="tier" data-step="4">
                  <path d="M-83 0 A83 22 0 0 0 83 0 L66 58 A66 17 0 0 1 -66 58Z" />
                  <ellipse rx="83" ry="22" />
                  <ellipse cy="58" rx="66" ry="17" />
                </g>
              </g>
              <g transform="translate(270 426)">
                <g className="tier" data-step="5">
                  <path d="M-64 0 A64 17 0 0 0 64 0 L60 58 A60 16 0 0 1 -60 58Z" />
                  <ellipse rx="64" ry="17" />
                  <ellipse cy="58" rx="60" ry="16" />
                </g>
              </g>
            </svg>
            <div className="method">
              <details name="method" open>
                <summary data-admin-text="framework.text2"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M17 17l5 5 M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0" /></svg><small>01</small>{text("framework.text2")}</summary>
                <p data-admin-text="framework.text3">{text("framework.text3")}</p>
              </details>
              <details name="method">
                <summary data-admin-text="framework.text4"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21V4l9 3 9-3v16l-9 2-9-3M12 7v15" /></svg><small>02</small>{text("framework.text4")}</summary>
                <p data-admin-text="framework.text5">{text("framework.text5")}</p>
              </details>
              <details name="method">
                <summary data-admin-text="framework.text6"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4" /></svg><small>03</small>{text("framework.text6")}</summary>
                <p data-admin-text="framework.text7">{text("framework.text7")}</p>
              </details>
              <details name="method">
                <summary data-admin-text="framework.text8"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3v18h18M8 16v-4m5 4V6m5 10V9" /></svg><small>04</small>{text("framework.text8")}</summary>
                <p data-admin-text="framework.text9">{text("framework.text9")}</p>
              </details>
              <details name="method">
                <summary data-admin-text="framework.text10"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h18M3 17h18M8 4v6m8 4v6" /></svg><small>05</small>{text("framework.text10")}</summary>
                <p data-admin-text="framework.text11">{text("framework.text11")}</p>
              </details>
              <details name="method">
                <summary data-admin-text="framework.text12"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 18l7-7 4 4 7-9M14 6h7v7" /></svg><small>06</small>{text("framework.text12")}</summary>
                <p data-admin-text="framework.text13">{text("framework.text13")}</p>
              </details>
            </div>
          </section>

      <section className="services-directory-contact wrap"><h2 data-admin-text="general.text59">{text("general.text59")}</h2><p data-admin-text="general.text60">{text("general.text60")}</p><a data-admin-text="general.text61" className="button" href={link("general.link11")}>{text("general.text61")}</a></section>
      <section className="faq-v2-section" id="faq" aria-labelledby="faq-title">
            <div className="faq-v2-layout wrap">
              <div className="faq-v2-left">
                <h2 data-admin-text="faq.text1 faq.text2" className="faq-v2-title" id="faq-title">{text("faq.text1")}<br />{text("faq.text2")}</h2>
                <p data-admin-text="faq.text3" className="faq-v2-sub">{text("faq.text3")}</p>
                <button data-admin-text="faq.text4" className="faq-wa-btn faq-expand-all" type="button">{text("faq.text4")}<span className="faq-button-arrow" aria-hidden="true">↗</span></button>
              </div>

              <div className="faq-v2-accordion faq-cards">
                <details className="faq-v2-item" name="services-faq" open>
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text5">{text("faq.text5")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text6">{text("faq.text6")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="services-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text7">{text("faq.text7")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text8">{text("faq.text8")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="services-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text9">{text("faq.text9")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text10">{text("faq.text10")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="services-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text11">{text("faq.text11")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text12">{text("faq.text12")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="services-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text13">{text("faq.text13")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text14">{text("faq.text14")}</p>
                  </div>
                </details>

                <details className="faq-v2-item" name="services-faq">
                  <summary className="faq-v2-summary">
                    <span data-admin-text="faq.text15">{text("faq.text15")}</span>
                    <span className="faq-v2-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-v2-body">
                    <p data-admin-text="faq.text16">{text("faq.text16")}</p>
                  </div>
                </details>

              </div>
            </div>
          </section>
      </main><footer className="footer-luxury">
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
