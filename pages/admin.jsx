import Head from "next/head";
import { useEffect, useRef, useState } from "react";
import { AiOverview, AnswerAndEvidence } from "../components/admin/discovery";
import { ImageField, TextField } from "../components/admin/content-fields";
import { adminCookie, getHostedAdmin, isLocalAdmin } from "../content/admin-access";
import { usesSupabase } from "../content/supabase";
import { readContent } from "../content/admin-store";
import publishedSnapshot from "../content/published.json";
import { managedPages, seoFields } from "../content/pages";
import { canonicalFor, isCanonicalUrl } from "../content/canonical";

const blank = { copy: {}, images: {}, links: {}, seo: {} };
const utilitySections = new Set(["general", "navigation", "footer"]);
const formatting = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

export async function getServerSideProps({ req, res }) {
  res.setHeader("Cache-Control", "private, no-store");
  const hosted = usesSupabase();
  if (!hosted && !isLocalAdmin(req)) return { notFound: true };
  if (hosted && !await getHostedAdmin(req.cookies[adminCookie])) {
    return { props: { initialRecords: null, hosted } };
  }
  const records = await readContent();
  for (const [key, published] of Object.entries(publishedSnapshot)) {
    if (!records[key]?.published) records[key] = { ...records[key], published };
  }
  return { props: { initialRecords: records, hosted } };
}

function status(record) {
  if (record?.draft) return ["amber", record.published ? "Live + draft" : "Draft"];
  if (record?.published) return ["green", "Published"];
  return ["neutral", "Site default"];
}

function timeLabel(value) {
  return value ? formatting.format(new Date(value)) : "—";
}

async function checkPage(path, signal) {
  try {
    const response = await fetch(path, {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
    });
    return response.ok ? null : `HTTP ${response.status}`;
  } catch (error) {
    return error.name === "TimeoutError" ? "Request timed out" : "Couldn’t reach page";
  }
}

function PageHealthButton({ checking, recheck }) {
  return <button type="button" className="site-admin-button" disabled={checking} onClick={recheck}>
    {checking ? "Checking pages…" : "Recheck pages"}
  </button>;
}

function Overview({ records, open, setView, health, recheck }) {
  const failures = managedPages.filter(({ key }) => health?.[key]);
  const published = managedPages.filter(({ key }) => records[key]?.published);
  const drafts = managedPages.filter(({ key }) => records[key]?.draft);
  const recent = managedPages.filter(({ key }) => records[key]?.draftAt || records[key]?.publishedAt).sort((a, b) =>
    (records[b.key].draftAt || records[b.key].publishedAt).localeCompare(records[a.key].draftAt || records[a.key].publishedAt)
  );
  return (
    <div className="site-admin-stack">
      <div className="site-admin-overview">
        <section className="site-admin-panel site-admin-page-summary">
          <div className="site-admin-panel-head">
            <div><h2>Website pages</h2><p>{managedPages.length} pages to manage</p></div>
            <button className="site-admin-text-button" onClick={() => setView("pages")}>View all →</button>
          </div>
          <ul className="site-admin-overview-list">
            {managedPages.map((page) => <li key={page.key}>
              <button className="site-admin-page-link" onClick={() => open(page.key)}>
                <strong>{page.title}</strong><span>{page.path}</span>
              </button>
              <PageStatus record={records[page.key]} />
            </li>)}
          </ul>
        </section>
        <div className="site-admin-metrics">
          <section className="site-admin-card"><h2>Published edits</h2><strong>{published.length}</strong><p>Pages with published dashboard edits</p></section>
          <section className="site-admin-card"><h2>Waiting to publish</h2><strong>{drafts.length}</strong><button className="site-admin-text-button" onClick={() => setView("drafts")}>Review drafts →</button></section>
        </div>
      </div>
      <section className="site-admin-panel">
        <div className="site-admin-panel-head site-admin-health-head">
          <div>
            <h2>Page errors</h2>
            <p role="status">{!health ? "Checking published pages…" : failures.length
              ? `${failures.length} of ${managedPages.length} published pages failed the HTTP check.`
              : "All published pages passed the HTTP check."}</p>
          </div>
          <PageHealthButton checking={!health} recheck={recheck} />
        </div>
        {failures.length > 0 && <ul className="site-admin-activity">
          {failures.map((page) => <li key={page.key}>
            <div><strong>{page.title}</strong><div className="site-admin-muted">{page.path}</div></div>
            <span className="site-admin-status site-admin-status--red">{health[page.key]}</span>
            <button type="button" className="site-admin-button site-admin-edit-button" aria-label={`Edit ${page.title}`} onClick={() => open(page.key)}>Edit <span aria-hidden="true">→</span></button>
          </li>)}
        </ul>}
      </section>
      <section className="site-admin-panel">
        <div className="site-admin-panel-head"><h2>Recent changes</h2></div>
        {recent.length ? <ul className="site-admin-activity">
          {recent.map((page) => <li key={page.key}><div><strong>{page.title}</strong><div className="site-admin-muted">{timeLabel(records[page.key].draftAt || records[page.key].publishedAt)}</div></div>
            <PageStatus record={records[page.key]} /><button type="button" className="site-admin-button site-admin-edit-button" aria-label={`Edit ${page.title}`} onClick={() => open(page.key)}>Edit <span aria-hidden="true">→</span></button></li>)}
        </ul> : <p className="site-admin-empty">Your edits will appear here after you save a draft or publish.</p>}
      </section>
    </div>
  );
}

function PageStatus({ record }) {
  const [tone, label] = status(record);
  return <span className={`site-admin-status site-admin-status--${tone}`}>{label}</span>;
}

function PageList({ records, open, draftsOnly, health, recheck }) {
  const [query, setQuery] = useState("");
  const match = query.trim().toLowerCase();
  const rows = managedPages.filter(({ key, title, path }) => (!draftsOnly || records[key]?.draft) && `${title} ${path}`.toLowerCase().includes(match));
  return <section className="site-admin-panel">
    <div className="site-admin-table-controls">
      <label><span className="site-admin-sr-only">Search pages</span><input type="search" placeholder="Search pages or URLs" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      {!draftsOnly && <PageHealthButton checking={!health} recheck={recheck} />}
    </div>
    <div className="site-admin-table-scroll"><table className={draftsOnly ? undefined : "site-admin-health-table"} role="table" aria-label={draftsOnly ? "Drafts" : "Website pages"}>
      <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Page</th><th scope="col" role="columnheader">URL</th><th scope="col" role="columnheader">Status</th><th scope="col" role="columnheader">Last updated</th>{!draftsOnly && <th scope="col" role="columnheader">Errors</th>}<th scope="col" role="columnheader"><span className="site-admin-sr-only">Edit</span></th></tr></thead>
      <tbody role="rowgroup">{rows.map((page) => <tr key={page.key} role="row">
        <th scope="row" role="rowheader">{page.title}</th><td role="cell"><a href={page.path} target="_blank" rel="noreferrer">{page.path}</a></td>
        <td role="cell"><PageStatus record={records[page.key]} /></td><td role="cell">{timeLabel(records[page.key]?.draftAt || records[page.key]?.publishedAt)}</td>
        {!draftsOnly && <td role="cell" className="site-admin-health-cell"><span className={`site-admin-status site-admin-status--${!health ? "neutral" : health[page.key] ? "red" : "green"}`}>{!health ? "Checking…" : health[page.key] || "No HTTP errors"}</span></td>}
        <td role="cell"><button type="button" className="site-admin-button site-admin-edit-button" aria-label={`Edit ${page.title}`} onClick={() => open(page.key)}>Edit <span aria-hidden="true">→</span></button></td>
      </tr>)}</tbody>
    </table></div>
    {!rows.length && <p className="site-admin-empty">No matching pages.</p>}
  </section>;
}

function CanonicalField({ page, draft, published, update }) {
  const fallback = page.seo.canonical;
  const liveUrl = canonicalFor(published, fallback);
  const draftUrl = canonicalFor(draft, fallback);
  const valid = isCanonicalUrl(draftUrl);
  return <div className="admin-discovery-preview">
    <TextField label="Canonical URL" type="url" value={draft} fallback={fallback} update={update} />
    <p>The preferred URL search engines should use for this page. Editing it won’t change the page’s address.</p>
    <p><strong>Published:</strong> <code>{liveUrl}</code></p>
    {draftUrl !== liveUrl && <p role="status">
      {valid ? <><strong>After publishing:</strong> <code>{draftUrl}</code></> : "Enter a full http:// or https:// URL without a #fragment."}
    </p>}
  </div>;
}

function Editor({ page, record, saved, onDirty, hosted }) {
  const [form, setForm] = useState(record?.draft ?? record?.published ?? blank);
  const [section, setSection] = useState(page.defaults.firstSection);
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState("content");
  const [preview, setPreview] = useState(true);
  const [previewVersion, setPreviewVersion] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const frame = useRef(null);
  const pendingPreview = useRef(null);
  const activeSection = page.defaults.sections[section];
  const sections = Object.entries(page.sections).sort(([a], [b]) => {
    const rank = (key) => key === page.defaults.firstSection ? -1 : utilitySections.has(key) ? 1 : 0;
    return rank(a) - rank(b);
  });

  useEffect(() => {
    function pick(event) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow || event.data?.type !== "portfolio:select") return;
      const { slot, kind } = event.data;
      if (typeof slot !== "string" || !["image", "text"].includes(kind)) return;
      const [group, key] = slot.split(".");
      const fields = page.defaults.sections[group]?.[kind === "image" ? "images" : "text"];
      if (!fields?.[key]) return;
      setTab("content");
      setSection(group);
      setSelected({ slot, kind });
    }
    window.addEventListener("message", pick);
    return () => window.removeEventListener("message", pick);
  }, [page]);

  useEffect(() => {
    if (!selected) return;
    document.getElementById(`admin-${selected.kind}-${selected.slot}`)?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  useEffect(() => {
    if (!dirty) return;
    function warn(event) { event.preventDefault(); event.returnValue = ""; }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(path, value) {
    setDirty(true);
    onDirty(true);
    setForm((previous) => {
      const next = structuredClone(previous);
      const parent = path.slice(0, -1).reduce((item, key) => (item[key] ??= {}), next);
      if (value === undefined) delete parent[path.at(-1)];
      else parent[path.at(-1)] = value;
      return next;
    });
  }

  function focusPreview(slot) {
    frame.current?.contentWindow?.postMessage({ type: "portfolio:focus", slot }, window.location.origin);
  }

  function showOnPage(slot) {
    if (frame.current?.contentDocument?.documentElement.classList.contains("portfolio-admin-preview")) {
      focusPreview(slot);
    } else {
      pendingPreview.current = slot;
      setPreview(true);
    }
    frame.current?.scrollIntoView({ block: "nearest" });
  }

  useEffect(() => {
    function focusPending(event) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow || event.data?.type !== "portfolio:ready") return;
      if (!pendingPreview.current) return;
      focusPreview(pendingPreview.current);
      pendingPreview.current = null;
      frame.current?.scrollIntoView({ block: "nearest" });
    }
    window.addEventListener("message", focusPending);
    return () => window.removeEventListener("message", focusPending);
  }, []);

  async function save(action) {
    setBusy(true);
    setFeedback(null);
    try {
      const response = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: page.key, content: form, action, revision: record?.revision ?? 0 }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      saved(data, action);
      setForm(data.draft ?? data.published);
      setDirty(false);
      onDirty(false);
      if (action === "publish") setPreviewVersion((value) => value + 1);
      setFeedback({ text: action === "publish" ? "Published to your site." : "Draft saved." });
    } catch (error) {
      setFeedback({ text: error.message || "Couldn’t save. Try again.", error: true });
    } finally { setBusy(false); }
  }

  function openSection(key) {
    setSection(key);
    setSelected(null);
    setTab("content");
  }

  const hasContent = dirty || Boolean(record?.draft);
  return <div className="portfolio-editor admin-editor">
    <header className="portfolio-editor-header">
      <div><div className="admin-editor-heading"><h2>{page.title}</h2><PageStatus record={record} /></div>
        <p>Choose a section, or select text or an image in the site preview.</p></div>
      <div className="site-admin-header-actions">
        <button type="button" className="site-admin-button" aria-pressed={preview} onClick={() => setPreview(!preview)}>{preview ? "Hide site preview" : "Open site preview"}</button>
        <a className="site-admin-button" href={page.path} target="_blank" rel="noreferrer">View live page ↗</a>
      </div>
    </header>
    <nav className="portfolio-editor-tabs" aria-label="Page editor">
      <button type="button" aria-pressed={tab === "content"} onClick={() => setTab("content")}>Page content</button>
      {["seo", "aeo", "geo", "aio"].map((mode) => <button key={mode} type="button" aria-pressed={tab === mode} onClick={() => setTab(mode)}>{mode.toUpperCase()}</button>)}
    </nav>
    <div className={preview ? "admin-editor-body admin-editor-with-preview" : "admin-editor-body"}>
      <div>
        {tab === "content" ? <div className="portfolio-editor-layout">
          <nav className="portfolio-editor-sections" aria-label="Page sections">{sections.map(([id, group]) =>
            <button key={id} aria-current={id === section ? "true" : undefined} onClick={() => {
              setSection(id); setSelected(null);
              const text = Object.keys(page.defaults.sections[id]?.text ?? {})[0];
              const image = Object.keys(page.defaults.sections[id]?.images ?? {})[0];
              if (text || image) focusPreview(`${id}.${text || image}`);
            }}>{group.title}</button>
          )}</nav>
          <section className="portfolio-editor-panel">
            <h3>{page.sections[section].title}</h3>
            {Object.entries(activeSection?.images ?? {}).map(([key, image], index) => {
              const slot = `${section}.${key}`;
              const value = form.images?.[section]?.[key];
              return <ImageField maxSizeMB={hosted ? 3 : 5} key={slot} id={`admin-image-${slot}`} label={`${image.label} ${index + 1}`}
                fallback={image} source={value?.url} alt={value?.alt} selected={selected?.kind === "image" && selected.slot === slot} focus={() => focusPreview(slot)}
                updateSource={(next) => change(["images", section, key, "url"], next)}
                updateAlt={(next) => change(["images", section, key, "alt"], next)}
                onBusy={(delta) => setUploads((count) => count + delta)} />;
            })}
            {Object.entries(activeSection?.text ?? {}).map(([key, text]) => {
              const slot = `${section}.${key}`;
              return <TextField key={slot} id={`admin-text-${slot}`} label={text.label}
                value={form.copy?.[section]?.[key]} fallback={text.value} multiline={text.value.length > 90}
                selected={selected?.kind === "text" && selected.slot === slot} focus={() => focusPreview(slot)}
                update={(next) => change(["copy", section, key], next)} />;
            })}
            {Object.keys(activeSection?.links ?? {}).length > 0 && <details className="portfolio-editor-advanced">
              <summary>Link destinations</summary>
              {Object.entries(activeSection.links).map(([key, link]) =>
                <TextField key={key} label={link.label} value={form.links?.[section]?.[key]} fallback={link.value}
                  update={(next) => change(["links", section, key], next)} />
              )}
            </details>}
          </section>
        </div> : tab === "seo" ? <section className="portfolio-editor-panel portfolio-editor-seo">
          <h3>SEO · Search and sharing settings</h3>
          <p>Edit the page title, description, canonical URL, and social sharing details.</p>
          <CanonicalField page={page} draft={form.seo?.canonical} published={record?.published?.seo?.canonical}
            update={(next) => change(["seo", "canonical"], next)} />
          {Object.entries(seoFields).filter(([key]) => !["canonical", "socialImageAlt", "robots", "snippet", "structuredData"].includes(key)).map(([key, label]) =>
            <TextField key={key} label={label} value={form.seo?.[key]} fallback={page.seo[key]}
              multiline={key.toLowerCase().includes("description")} update={(next) => change(["seo", key], next)} />
          )}
          <ImageField maxSizeMB={hosted ? 3 : 5} label="Sharing image" source={form.seo?.socialImage} alt={form.seo?.socialImageAlt}
            fallback={page.key === "index" ? { src: "/assets/adil-share-card.jpg", alt: "Mohammed Adil KP, Performance Marketing Specialist" } : {}}
            updateSource={(next) => change(["seo", "socialImage"], next)} updateAlt={(next) => change(["seo", "socialImageAlt"], next)}
            onBusy={(delta) => setUploads((count) => count + delta)} />
          <details className="portfolio-editor-advanced"><summary>Advanced SEO</summary>
            <label className="portfolio-editor-field"><span className="portfolio-editor-label">Search indexing</span>
              <select value={form.seo?.robots ?? ""} onChange={(event) => change(["seo", "robots"], event.target.value || undefined)}>
                <option value="">Site default</option><option value="index, follow">Index and follow links</option>
                <option value="noindex, follow">Do not index, follow links</option><option value="noindex, nofollow">Do not index or follow links</option>
              </select>
            </label>
            <TextField label="Structured data (JSON-LD)" value={form.seo?.structuredData} multiline update={(next) => change(["seo", "structuredData"], next)} />
          </details>
        </section> : tab === "aio" ?
          <AiOverview page={page} form={form} published={record?.published} change={change} openSection={openSection} openSeo={() => setTab("seo")} /> :
          <AnswerAndEvidence key={tab} mode={tab} page={page} form={form} published={record?.published} change={change} openSection={openSection} showOnPage={showOnPage} />}
      </div>
      {preview && <section className="admin-site-preview"><h3>Published page preview</h3><p>This shows the last published page. Click content to find its field. Draft previews appear beside your edits.</p>
        <iframe ref={frame} title={`Preview of ${page.title}`} src={`${page.path}?editPreview=1&v=${previewVersion}`} />
      </section>}
    </div>
    <div className="admin-savebar">
      <div role={feedback?.error ? "alert" : "status"}>{feedback?.text || (dirty ? "Unsaved edits" : "Edits go live when you publish.")}</div>
      <div className="site-admin-header-actions">
        <button className="site-admin-button" disabled={!dirty || busy || uploads > 0} onClick={() => save("draft")}>Save draft</button>
        <button className="site-admin-button site-admin-primary" disabled={!hasContent || busy || uploads > 0} onClick={() => save("publish")}>{busy ? "Saving…" : "Publish"}</button>
      </div>
    </div>
  </div>;
}

const themePreference = "portfolio-admin-theme";

function ThemeButton({ theme, onClick }) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${nextTheme} theme`;
  return <button type="button" className="site-admin-theme" aria-label={label} title={label} onClick={onClick}>
    {theme === "dark" ?
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
      </svg> :
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M21 13.1A9 9 0 1 1 10.9 3 7.1 7.1 0 0 0 21 13.1Z" />
      </svg>}
  </button>;
}

function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function signIn(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      if (response.ok) {
        window.location.replace("/site-admin");
        return;
      }
      setError((await response.json()).error);
    } catch {
      setError("Sign-in is temporarily unavailable.");
    }
    setPending(false);
  }

  return <>
    <Head>
      <title>Admin sign-in | Adil KP</title>
      <meta name="robots" content="noindex, nofollow" />
    </Head>
    <main className="admin-login">
      <a className="admin-login-brand" href="/">
        <img src="/assets/admin-favicon.svg" width="32" height="32" alt="" />
        <span>Adil KP</span>
      </a>
      <section className="admin-login-card" aria-labelledby="admin-login-title">
        <header className="admin-login-heading">
          <span className="admin-login-mark" aria-hidden="true">↳</span>
          <h1 id="admin-login-title">Portfolio admin</h1>
          <p>Sign in to edit and publish your portfolio.</p>
        </header>
        <form className="admin-login-form" onSubmit={signIn}>
          <label htmlFor="admin-email">Email address</label>
          <input id="admin-email" name="email" type="email" autoComplete="username" autoCapitalize="none" required />
          <label htmlFor="admin-password">Password</label>
          <div className="admin-login-password">
            <input id="admin-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required />
            <button type="button" aria-controls="admin-password" onClick={() => setShowPassword((shown) => !shown)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {error && <p className="admin-login-error" role="alert">{error}</p>}
          <button className="admin-login-submit" type="submit" disabled={pending}>
            {pending ? "Signing in…" : "Sign in"} <span aria-hidden="true">→</span>
          </button>
        </form>
      </section>
    </main>
  </>;
}

export default function Admin({ initialRecords, hosted }) {
  return initialRecords ? <AdminDashboard initialRecords={initialRecords} hosted={hosted} /> : <AdminLogin />;
}

function AdminDashboard({ initialRecords, hosted }) {
  const [records, setRecords] = useState(initialRecords);
  const [view, setView] = useState("overview");
  const [key, setKey] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [theme, setTheme] = useState("light");
  const [health, setHealth] = useState(null);
  const [checkRun, setCheckRun] = useState(0);

  function recheck() {
    setHealth(null);
    setCheckRun((run) => run + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    Promise.all(managedPages.map(async ({ key, path }) => [key, await checkPage(path, controller.signal)])).then((results) => {
      if (!controller.signal.aborted) setHealth(Object.fromEntries(results));
    });
    return () => controller.abort();
  }, [checkRun]);


  useEffect(() => {
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    try {
      const saved = localStorage.getItem(themePreference);
      setTheme(saved === "dark" || saved === "light" ? saved : preferred);
    } catch {
      setTheme(preferred);
    }
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem(themePreference, next); } catch {}
  }

  const page = managedPages.find((item) => item.key === key);
  const open = (next) => { setKey(next); setView("editor"); };
  const navigate = (next) => {
    if (view === "editor" && dirty && !window.confirm("Leave this editor? Any unsaved edits will be lost.")) return;
    setDirty(false);
    setView(next);
  };
  return <>
    <Head>
      <title>Portfolio admin | Adil KP</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="icon" href="/assets/admin-favicon.svg" type="image/svg+xml" />
    </Head>
    <main className="site-admin site-admin-standalone" data-theme={theme}>
      <div className="site-admin-banner">
        <div className="site-admin-topbar">
          <button type="button" className="site-admin-brand" onClick={() => navigate("overview")} aria-label="Adil KP admin overview">
            <img src="/assets/favicon.svg#hero" width="31" height="31" alt="" />
            <span>Adil KP</span>
          </button>
          <nav className="site-admin-nav" aria-label="Website admin">
            {[["overview", "Overview"], ["pages", "Pages"], ["drafts", "Drafts"]].map(([id, label]) =>
              <button key={id} aria-current={view === id || (id === "pages" && view === "editor") ? "page" : undefined} onClick={() => navigate(id)}>{label}</button>
            )}
          </nav>
          <div className="site-admin-topbar-actions">
            <ThemeButton theme={theme} onClick={toggleTheme} />
            {hosted && <form action="/api/admin/session" method="post" onSubmit={(event) => {
              if (dirty && !window.confirm("Sign out? Any unsaved edits will be lost.")) event.preventDefault();
            }}>
              <input type="hidden" name="action" value="logout" />
              <button type="submit" className="site-admin-hero-button">Sign out</button>
            </form>}
          </div>
        </div>
        <header className="site-admin-header">
          <div>
            <h1>{view === "overview" ? "Website dashboard" : view === "editor" ? "Edit page" : view === "pages" ? "Website pages" : "Drafts"}</h1>
          </div>
          <div className="site-admin-header-actions">
            {view === "overview" && <button type="button" className="site-admin-hero-button" onClick={() => navigate("pages")}>Manage pages</button>}
            <a className="site-admin-hero-button" href="/" target="_blank" rel="noreferrer">View site ↗</a>
          </div>
        </header>
      </div>
      <div className="site-admin-shell">
        {view === "overview" && <Overview records={records} open={open} setView={setView} health={health} recheck={recheck} />}
        {(view === "pages" || view === "drafts") && <PageList records={records} open={open} draftsOnly={view === "drafts"} health={health} recheck={recheck} />}
        {view === "editor" && <Editor hosted={hosted} key={page.key} page={page} record={records[page.key]} onDirty={setDirty}
          saved={(record, action) => {
            setRecords((previous) => ({ ...previous, [page.key]: record }));
            if (action === "publish") recheck();
          }} />}
      </div>
    </main>
  </>;
}
