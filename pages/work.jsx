import Head from "next/head";
import { pageContent, structuredDataHtml } from "../content/page-content";
import { loadPageContent } from "../content/load-page-content";

const instagramReelUrl = "https://www.instagram.com/reel/Dhidw-ys3Dk/";

const motionClips = [
  { id: "trizoon", title: "Trizoon", category: "Storefront motion", duration: "0:24" },
  { id: "shopify", title: "Shopify motion", category: "E-commerce explainer", duration: "0:21" },
  { id: "shopify-showcase", title: "Shopify showcase", category: "Storefront reel", duration: "0:28" },
  { id: "finder", title: "Finder app", category: "App walkthrough", duration: "0:23" },
  { id: "motion-menu", title: "Motion menu", category: "Food and drink", duration: "0:25", portrait: true },
];

function FilmPreview({ slot, poster, alt, clip }) {
  return (
    <span className="film-card-media">
      <img data-admin-image={slot} src={poster} alt={alt} loading="lazy" decoding="async" />
      <video data-src={`/assets/videos/${clip}-preview.mp4`} muted playsInline loop preload="none" aria-hidden="true" />
    </span>
  );
}

export const config = { unstable_runtimeJS: false };

export async function getStaticProps() {
  return loadPageContent("work");
}

export default function WorkPage({ content }) {
  const { text, image, imageAlt, link, seo } = pageContent(content, "work");
  const jsonLd = structuredDataHtml(seo.structuredData);
  return (
    <>
      <Head>
        {seo.snippet && <meta name="googlebot" content={seo.snippet} />}
        <link rel="canonical" href={seo.canonical} />
        <title>{seo.title ?? "Selected Work — Mohammed Adil KP"}</title><meta name="description" content={seo.description ?? "Explore advertising, branding and digital design by Mohammed Adil KP in an interactive gallery."} />
        {seo.robots && <meta name="robots" content={seo.robots} />}
        <link rel="icon" href="/assets/website-favicon.svg?v=2" type="image/svg+xml" /><link rel="stylesheet" href="/css/style.css?v=154" />
        <link rel="stylesheet" href="/css/meta-report.css" />
        <link rel="stylesheet" href="/css/work-page.css?v=49" />
        {(seo.socialTitle ?? seo.title) && <meta property="og:title" content={seo.socialTitle ?? seo.title} />}
        {(seo.socialDescription ?? seo.description) && <meta property="og:description" content={seo.socialDescription ?? seo.description} />}
        {seo.socialImage && <meta property="og:image" content={seo.socialImage} />}
        {seo.socialImageAlt && <meta property="og:image:alt" content={seo.socialImageAlt} />}
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />}
      </Head>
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
      <section className="creative-scroll">
      <div className="creative-stage">

      <div className="creative-canvas"></div>
      <h1><span data-admin-text="general.text1 general.text2">{text("general.text1")}<br />{text("general.text2")}</span><span data-admin-text="general.text3 general.text4">{text("general.text3")}<br />{text("general.text4")}</span></h1>
      <div className="intro"><p data-admin-text="general.text5 general.text6">{text("general.text5")}<br />{text("general.text6")}</p><p data-admin-text="general.text7 general.text8">{text("general.text7")}<br />{text("general.text8")}</p></div>
      <article data-text-fx="off"><h2 data-admin-text="general.text9 general.text10 general.text11">{text("general.text9")}<br />{text("general.text10")}<br />{text("general.text11")}</h2><p data-admin-text="general.text12">{text("general.text12")}</p><button data-admin-text="general.text13" className="pill">{text("general.text13")}</button></article>
      <aside></aside>
      <div data-admin-text="general.text14" className="message">{text("general.text14")}</div>
      </div></section>
      <section className="work-block wrap" id="meta-ads" aria-labelledby="ads-heading">
        <div className="meta-track"><div className="meta-stage">
        <h2 data-admin-text="metaAds.text1" id="ads-heading">{text("metaAds.text1")}<span>.</span></h2>
        <div className="meta-toolbar">
          <p data-admin-text="metaAds.text4" className="meta-intro" id="report-hint"><span data-admin-text="metaAds.text2" className="trackpad-hint">{text("metaAds.text2")}</span><span data-admin-text="metaAds.text3" className="touch-hint">{text("metaAds.text3")}</span>{text("metaAds.text4")}</p>
        </div>
        <div className="meta-rail" aria-describedby="report-hint" aria-label="Meta Ads and website analytics reports" role="region" tabIndex="0">
          <article className="meta-card">
            <div className="meta-preview " aria-hidden="true"><div className="meta-report">
              <header data-admin-text="metaAds.text5"><img src="/assets/meta-logo.svg" alt="" width="32" height="32" />{text("metaAds.text5")}</header>
              <div className="meta-bar" aria-hidden="true"><span>56</span><span>35</span></div>
            <table>
              <thead><tr><th data-admin-text="metaAds.text6">{text("metaAds.text6")}</th><th data-admin-text="metaAds.text7">{text("metaAds.text7")}</th><th data-admin-text="metaAds.text8">{text("metaAds.text8")}</th><th data-admin-text="metaAds.text9">{text("metaAds.text9")}</th></tr></thead>
              <tbody>
                <tr><th data-admin-text="metaAds.text10" scope="row">{text("metaAds.text10")}</th><td>56</td><td>₹22.82</td><td>₹1,278.05</td></tr>
                <tr><th data-admin-text="metaAds.text11" scope="row">{text("metaAds.text11")}</th><td>35</td><td>₹25.83</td><td>₹903.95</td></tr>
              </tbody>
            </table>
            </div></div>
            <div className="meta-caption">
              <p data-admin-text="metaAds.text12">{text("metaAds.text12")}</p>
              <h3><button data-admin-text="metaAds.text13" type="button" aria-haspopup="dialog" aria-label="View Dentacademy · Lead generation report">{text("metaAds.text13")}</button></h3>
              <p data-admin-text="metaAds.text14">{text("metaAds.text14")}</p>
              <span data-admin-text="metaAds.text15" className="meta-action" aria-hidden="true">{text("metaAds.text15")}<span>›</span></span>
            </div>
          </article>
          <article className="meta-card">
            <div className="meta-preview aligner" aria-hidden="true"><img data-admin-image="metaAds.image1" src={image("metaAds.image1")} alt={imageAlt("metaAds.image1")} loading="lazy" /></div>
            <div className="meta-caption">
              <p data-admin-text="metaAds.text16">{text("metaAds.text16")}</p>
              <h3><button data-admin-text="metaAds.text17" type="button" aria-haspopup="dialog" aria-label="View Aligner · Lead forms report">{text("metaAds.text17")}</button></h3>
              <p data-admin-text="metaAds.text18">{text("metaAds.text18")}</p>
              <span data-admin-text="metaAds.text19" className="meta-action" aria-hidden="true">{text("metaAds.text19")}<span>›</span></span>
            </div>
          </article>
          <article className="meta-card">
            <div className="meta-preview engagement" aria-hidden="true"><img data-admin-image="metaAds.image2" src={image("metaAds.image2")} alt={imageAlt("metaAds.image2")} loading="lazy" /></div>
            <div className="meta-caption">
              <p data-admin-text="metaAds.text20">{text("metaAds.text20")}</p>
              <h3><button data-admin-text="metaAds.text21" type="button" aria-haspopup="dialog" aria-label="View Engagement · India and GCC report">{text("metaAds.text21")}</button></h3>
              <p data-admin-text="metaAds.text22">{text("metaAds.text22")}</p>
              <span data-admin-text="metaAds.text23" className="meta-action" aria-hidden="true">{text("metaAds.text23")}<span>›</span></span>
            </div>
          </article>
          <article className="meta-card">
            <div className="meta-preview daily-leads" aria-hidden="true"><img data-admin-image="metaAds.image3" src={image("metaAds.image3")} alt={imageAlt("metaAds.image3")} loading="lazy" /></div>
            <div className="meta-caption">
              <p data-admin-text="metaAds.text24">{text("metaAds.text24")}</p>
              <h3><button data-admin-text="metaAds.text25" type="button" aria-haspopup="dialog" aria-label="View Lead activity · 14 Nov 2026 report">{text("metaAds.text25")}</button></h3>
              <p data-admin-text="metaAds.text26">{text("metaAds.text26")}</p>
              <span data-admin-text="metaAds.text27" className="meta-action" aria-hidden="true">{text("metaAds.text27")}<span>›</span></span>
            </div>
          </article>
          <article className="meta-card">
            <div className="meta-preview" aria-hidden="true">
              <div className="campaign-dashboard">
                <img src="/assets/results/meta-reach-summary.svg" width="960" height="480" alt="Reach was 79,123. Cost per result was ₹2.04 and spend was ₹161.02. Reach peaked in February." />
                <small data-admin-text="metaAds.text28">{text("metaAds.text28")}</small>
                <details><summary data-admin-text="metaAds.text29">{text("metaAds.text29")}</summary>
                  <div className="report-screen meta-reach"><img data-admin-image="metaAds.image4" src={image("metaAds.image4")} alt={imageAlt("metaAds.image4")} width="1170" height="2532" loading="lazy" /></div>
                </details>
              </div>
            </div>
            <div className="meta-caption">
              <p data-admin-text="metaAds.text30">{text("metaAds.text30")}</p>
              <h3><button data-admin-text="metaAds.text31" type="button" aria-haspopup="dialog" aria-label="View Meta Ads · Reach report">{text("metaAds.text31")}</button></h3>
              <p data-admin-text="metaAds.text32">{text("metaAds.text32")}</p>
              <span data-admin-text="metaAds.text33" className="meta-action" aria-hidden="true">{text("metaAds.text33")}<span>›</span></span>
            </div>
          </article>
          <article className="meta-card">
            <div className="meta-preview" aria-hidden="true">
              <div className="campaign-dashboard">
                <img src="/assets/results/chickart-analytics-summary.svg" width="960" height="480" alt="Chickart recorded 32 active users, 234 events, 0 key events and 32 new users over seven days." />
                <small data-admin-text="metaAds.text34">{text("metaAds.text34")}</small>
                <details><summary data-admin-text="metaAds.text35">{text("metaAds.text35")}</summary>
                  <div className="report-screen chickart-analytics"><img data-admin-image="metaAds.image5" src={image("metaAds.image5")} alt={imageAlt("metaAds.image5")} width="1170" height="2532" loading="lazy" /></div>
                </details>
              </div>
            </div>
            <div className="meta-caption">
              <p data-admin-text="metaAds.text36">{text("metaAds.text36")}</p>
              <h3><button data-admin-text="metaAds.text37" type="button" aria-haspopup="dialog" aria-label="View Chickart · Google Analytics report">{text("metaAds.text37")}</button></h3>
              <p data-admin-text="metaAds.text38">{text("metaAds.text38")}</p>
              <span data-admin-text="metaAds.text39" className="meta-action" aria-hidden="true">{text("metaAds.text39")}<span>›</span></span>
            </div>
          </article>
        </div>
        <div className="meta-dots" role="group" aria-label="Choose a report" data-text-fx="off"></div>
        <p data-admin-text="metaAds.text40" className="meta-current" data-text-fx="off">{text("metaAds.text40")}</p>
        </div></div>
        <dialog data-text-fx="off" className="meta-view" aria-labelledby="meta-view-title">
          <header><h3 id="meta-view-title"></h3><form method="dialog"><button aria-label="Close report">×</button></form></header>
          <div className="meta-content"></div>
        </dialog>
      </section>
      <section className="work-block motion-work" id="video-editing" aria-labelledby="editing-heading">
        <div className="wrap motion-work-header">
          <div>
            <h2 data-admin-text="videoEditing.text1" id="editing-heading">{text("videoEditing.text1")}<span>.</span></h2>
            <p data-admin-text="videoEditing.text2" className="editing-status">{text("videoEditing.text2")}</p>
          </div>
          <div className="motion-work-controls" hidden>
            <button type="button" aria-label="Previous videos" aria-controls="motion-work-rail" data-motion-step="-1">←</button>
            <button type="button" aria-label="Next videos" aria-controls="motion-work-rail" data-motion-step="1">→</button>
          </div>
        </div>
        <div className="motion-work-rail" id="motion-work-rail" role="region" aria-labelledby="editing-heading" tabIndex="0">
          <article className="motion-work-card">
            <button className="motion-work-media motion-work-reel" type="button" data-film="/assets/videos/motion/urbanhub-reel.mp4" data-film-instagram aria-haspopup="dialog" aria-label="Play Urbanhub reel">
              <span data-film-title hidden>Urbanhub reel</span>
              <img src="/assets/videos/motion/urbanhub-reel.jpg" alt="" decoding="async" />
              <video data-src="/assets/videos/motion/urbanhub-reel-preview.mp4" muted playsInline loop preload="none" aria-hidden="true" />
              <span className="motion-work-play" aria-hidden="true"></span>
            </button>
            <a className="motion-work-caption" href={instagramReelUrl} target="_blank" rel="noopener noreferrer">
              Watch on Instagram <span aria-hidden="true">↗</span>
            </a>
          </article>
          {motionClips.map(({ id, title, category, duration, portrait }) => {
            const asset = `/assets/videos/motion/${id}`;
            return <button key={id} type="button" className={`motion-work-card${portrait ? " motion-work-card--portrait" : ""}`}
              data-film={`${asset}.mp4`} aria-haspopup="dialog" aria-label={`Play ${title}, ${category}`}>
              <span className="motion-work-media">
                <img src={`${asset}.jpg`} alt="" loading="lazy" decoding="async" />
                <video data-src={`${asset}-preview.mp4`} muted playsInline loop preload="none" aria-hidden="true" />
                <span className="motion-work-play" aria-hidden="true"></span>
              </span>
              <span className="motion-work-caption">
                <span><strong data-film-title>{title}</strong><small>{category}</small></span>
                <span className="motion-work-duration">{duration}</span>
              </span>
            </button>;
          })}
        </div>
        <div className="motion-work-dots" role="group" aria-label="Choose a video preview" hidden>
          <button type="button" aria-label="Show Instagram reel" aria-controls="motion-work-rail" />
          {motionClips.map(({ id, title }) => <button key={id} type="button" aria-label={`Show ${title}`} aria-controls="motion-work-rail" />)}
        </div>
      </section>
      <section className="work-block wrap" id="videos" aria-labelledby="film-heading">
        <h2 data-admin-text="videos.text1" id="film-heading">{text("videos.text1")}<span>.</span></h2>
        <div className="film-grid">
          <a className="film-card" href={link("videos.link1")} target="_blank" rel="noopener noreferrer" aria-label="Watch the full MANBEHIND brand film on Instagram">
            <video data-admin-image="videos.image1" poster={image("videos.image1")} data-src="/assets/videos/manbehind-preview.mp4" muted playsInline loop preload="none" aria-hidden="true"></video>
            <span data-admin-text="videos.text2" className="film-title">{text("videos.text2")}</span><span data-admin-text="videos.text3" className="film-social">{text("videos.text3")}</span>
            <span data-admin-text="videos.text4" className="film-meta">{text("videos.text4")}<span>1:02</span></span>
          </a>
          <button className="film-card" data-film="/assets/videos/chickart.mp4" aria-haspopup="dialog" aria-label="Play Chickart">
            <FilmPreview slot="videos.image2" poster={image("videos.image2")} alt={imageAlt("videos.image2")} clip="chickart" />
            <span data-admin-text="videos.text5" className="film-title">{text("videos.text5")}</span>
            <span data-admin-text="videos.text6" className="film-meta">{text("videos.text6")}<span>0:18</span></span>
          </button>
          <a className="film-card" href={link("videos.link2")} target="_blank" rel="noopener noreferrer" aria-label="Visit Urbanhub Innovations on Instagram">
            <video data-admin-image="videos.image3" poster={image("videos.image3")} data-src="/assets/videos/urbanhub-story-preview-hd.mp4" muted playsInline loop preload="none" aria-hidden="true"></video>
            <span data-admin-text="videos.text7" className="film-title">{text("videos.text7")}</span><span data-admin-text="videos.text8" className="film-social">{text("videos.text8")}</span>
            <span data-admin-text="videos.text9" className="film-meta">{text("videos.text9")}<span>0:12</span></span>
          </a>
          <button className="film-card" data-film="/assets/videos/ai-rolex.mp4" aria-haspopup="dialog" aria-label="Play Rolex concept">
            <FilmPreview slot="videos.image4" poster={image("videos.image4")} alt={imageAlt("videos.image4")} clip="ai-rolex" />
            <span data-admin-text="videos.text10" className="film-title">{text("videos.text10")}</span>
            <span data-admin-text="videos.text11" className="film-meta">{text("videos.text11")}<span>0:08</span></span>
          </button>
          <button className="film-card" data-film="/assets/videos/ai-bike.mp4" aria-haspopup="dialog" aria-label="Play Bike concept">
            <FilmPreview slot="videos.image5" poster={image("videos.image5")} alt={imageAlt("videos.image5")} clip="ai-bike" />
            <span data-admin-text="videos.text12" className="film-title">{text("videos.text12")}</span>
            <span data-admin-text="videos.text13" className="film-meta">{text("videos.text13")}<span>0:08</span></span>
          </button>
          <button className="film-card" data-film="/assets/videos/ai-dent.mp4" aria-haspopup="dialog" aria-label="Play Dental explainer">
            <FilmPreview slot="videos.image6" poster={image("videos.image6")} alt={imageAlt("videos.image6")} clip="ai-dent" />
            <span data-admin-text="videos.text14" className="film-title">{text("videos.text14")}</span>
            <span data-admin-text="videos.text15" className="film-meta">{text("videos.text15")}<span>0:50</span></span>
          </button>
          <button className="film-card" data-film="/assets/videos/restaurant-walkthrough.mp4" aria-haspopup="dialog" aria-label="Play Restaurant tour">
            <FilmPreview slot="videos.image7" poster={image("videos.image7")} alt={imageAlt("videos.image7")} clip="restaurant-walkthrough" />
            <span data-admin-text="videos.text16" className="film-title">{text("videos.text16")}</span>
            <span data-admin-text="videos.text17" className="film-meta">{text("videos.text17")}<span>0:08</span></span>
          </button>
        </div>
      </section>
      <section className="work-cta wrap" id="start-project" aria-labelledby="work-cta-title">
        <span data-admin-text="startProject.text1" data-text-fx="" className="work-cta-label">{text("startProject.text1")}</span>
        <h2 data-admin-text="startProject.text2 startProject.text3" id="work-cta-title">{text("startProject.text2")}<br />{text("startProject.text3")}</h2>
        <p data-admin-text="startProject.text4">{text("startProject.text4")}</p>
        <a data-admin-text="startProject.text5" href={link("startProject.link1")}>{text("startProject.text5")}<span aria-hidden="true">↗</span></a>
      </section>
      <dialog data-text-fx="off" className="film-player" aria-labelledby="film-name">
        <div><h2 id="film-name"></h2><button aria-label="Close video" autoFocus>×</button></div>
        <video controls playsInline preload="none"></video>
        <a className="film-reel-link" href={instagramReelUrl} target="_blank" rel="noopener noreferrer" hidden>Watch on Instagram ↗</a>
      </dialog>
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

      <dialog data-text-fx="off" className="creative-dialog" aria-labelledby="art-title"><header><h2 data-admin-text="general.text15" id="art-title">{text("general.text15")}</h2><button data-admin-text="general.text16" className="creative-close" aria-label="Close preview">{text("general.text16")}</button></header><div className="creative-preview"></div></dialog>
    </>
  );
}
