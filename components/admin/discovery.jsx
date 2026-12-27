import { TextField } from "./content-fields";

const focus = {
  index: { answers: ["faq", "services"], evidence: ["proof", "featuredProjects", "about"] },
  services: { answers: ["faq", "framework"], evidence: ["framework", "projectTimelinesTitle"] },
  work: { answers: ["general", "startProject"], evidence: ["metaAds", "videoEditing", "videos"] },
  blog: { answers: ["upcomingBlogs"], evidence: ["upcomingBlogs"] },
  contact: { answers: ["contactFaq", "enquiry"], evidence: ["businessAudit", "enquiry"] },
};

function SectionLinks({ page, sections, openSection }) {
  return <ul className="admin-discovery-links">
    {sections.map((key) => <li key={key}>
      <button type="button" className="site-admin-text-button" onClick={() => openSection(key)}>
        {page.sections[key].title} →
      </button>
    </li>)}
  </ul>;
}

function effectiveCopy(page, content, section, key) {
  return content?.copy?.[section]?.[key]?.trim() || page.defaults.sections[section].text[key].value.trim();
}

export function AnswerAndEvidence({ mode, page, form, published, change, openSection, showOnPage }) {
  const answer = mode === "aeo";
  const sections = focus[page.key][answer ? "answers" : "evidence"];
  const primary = sections[0];
  const fields = Object.entries(page.defaults.sections[primary].text);
  const firstQuestion = fields.findIndex(([, field]) => field.label === "Expandable heading" && field.value.includes("?"));
  const pair = answer && firstQuestion >= 0;
  const selected = pair
    ? fields.slice(firstQuestion, firstQuestion + 2)
    : mode === "geo" && page.key === "index"
      ? fields.filter(([key]) => ["text3", "text4", "text5"].includes(key))
      : fields.filter(([, field]) => ["Body text", "Highlighted text"].includes(field.label) && field.value.trim().length > 75).slice(0, 2);
  const hasDraftChanges = selected.some(([key]) => effectiveCopy(page, form, primary, key) !== effectiveCopy(page, published, primary, key));
  const groupName = page.sections[primary].title;

  return <section className="portfolio-editor-panel portfolio-editor-seo">
    <h3>{answer ? "AEO · Direct answers" : "GEO · Sources and evidence"}</h3>
    <p>{answer
      ? "Make it easy for someone to get a direct answer from your page. For an FAQ, put the question first and answer it in the first sentence."
      : "Make your work easy to verify and cite. Describe the project, your role, the results, and the timeframe behind any numbers."}</p>
    <div className="admin-discovery-status">
      <strong>Changes appear on {page.title} → {groupName}</strong>
      <span>Publishing updates the visible page text in this section.</span>
      {selected.length > 0 && <button type="button" className="site-admin-text-button admin-discovery-action"
        onClick={() => showOnPage(`${primary}.${selected[0][0]}`)}>Show on page preview →</button>}
    </div>
    {selected.length > 0 && <>
      <h4>Edit the page text</h4>
      {selected.map(([key, field], index) => <TextField key={`${mode}-${primary}-${key}`}
        label={pair ? index === 0 ? "Question" : "Answer" : mode === "geo" && page.key === "index" ? ["Reported result", "Metric label", "Supporting context"][index] : field.label}
        fallback={field.value} value={form.copy?.[primary]?.[key]} multiline={field.value.length > 80}
        update={(next) => change(["copy", primary, key], next)} />)}
      <div className="admin-discovery-preview" aria-label="Text preview">
        <h4>{hasDraftChanges ? "Draft text preview" : "Current text preview"}</h4>
        {selected.map(([key], index) => index === 0 && (pair || !answer)
          ? <strong key={key}>{effectiveCopy(page, form, primary, key)}</strong>
          : <p key={key}>{effectiveCopy(page, form, primary, key)}</p>)}
        {hasDraftChanges && <details><summary>Compare with published text</summary>
          {selected.map(([key]) => <p key={key}>{effectiveCopy(page, published, primary, key)}</p>)}
        </details>}
      </div>
    </>}
    <h4>{answer ? "Open full answer sections" : "Sections with supporting details"}</h4>
    <SectionLinks page={page} sections={sections} openSection={openSection} />
  </section>;
}

const snippetOptions = [
  ["", "Site default"],
  ["nosnippet", "Hide text snippets"],
  ["max-snippet:160", "Limit snippets to 160 characters"],
  ["max-snippet:300", "Limit snippets to 300 characters"],
];

export function AiOverview({ page, form, published, change, openSection, openSeo }) {
  const robots = form.seo?.robots || "index, follow";
  const snippet = form.seo?.snippet || "";
  const originalSnippet = published?.seo?.snippet || "";
  const describeSnippet = (value) => snippetOptions.find(([key]) => key === value)?.[1] || "Site default";
  return <section className="portfolio-editor-panel portfolio-editor-seo">
    <h3>AIO · Google AI features</h3>
    <p>This tab controls how much of this page Google may use in snippets, including in AI features.</p>
    <div className="admin-discovery-preview">
      <h4>Where publishing changes the page</h4>
      <p><strong>{page.path}</strong> · Page metadata read by Google. The visible page stays the same.</p>
      <p>Published setting: {describeSnippet(originalSnippet)}</p>
      {snippet !== originalSnippet && <p><strong>Draft setting:</strong> {describeSnippet(snippet)}</p>}
      {snippet && <code>{`<meta name="googlebot" content="${snippet}">`}</code>}
    </div>
    <div className="admin-discovery-status">
      <strong>{robots.includes("noindex") ? "Page requests no indexing" : "Page does not request noindex"}</strong>
      <span>{snippet === "nosnippet" ? "Text snippets are disabled." : "Text snippets are allowed by this page’s settings."}</span>
    </div>
    <label className="portfolio-editor-field"><span className="portfolio-editor-label">Google snippet setting</span>
      <select value={snippet} onChange={(event) => change(["seo", "snippet"], event.target.value || undefined)}>
        {snippetOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
    </label>
    <p>Snippet limits can reduce what Google shows from this page, including in AI features.</p>
    <button type="button" className="site-admin-text-button admin-discovery-action" onClick={openSeo}>Edit indexing in SEO →</button>
    <h4>Review text Google can read on the page</h4>
    <SectionLinks page={page} sections={[page.defaults.firstSection]} openSection={openSection} />
    <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noreferrer">Google’s AI features guidance ↗</a>
  </section>;
}
