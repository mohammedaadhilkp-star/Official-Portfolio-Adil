import { useState } from "react";

export function TextField({ id, label, value, fallback = "", update, multiline = false, type = "text", selected, focus }) {
  const changed = value !== undefined;
  const props = {
    value: value ?? fallback.trim(),
    onChange: (event) => update(event.target.value),
    onFocus: focus,
  };
  return (
    <div id={id} className={`portfolio-editor-field${selected ? " admin-field-selected" : ""}`}>
      <label><span className="portfolio-editor-label">{label}</span>
        {multiline ? <textarea {...props} rows={fallback.length > 150 ? 4 : 3} /> : <input {...props} type={type} />}
      </label>
      {changed && <button type="button" className="portfolio-editor-reset" onClick={() => update(undefined)}>Restore site default</button>}
    </div>
  );
}

export function ImageField({ id, label, source, alt, fallback = {}, updateSource, updateAlt, selected, focus, onBusy, maxSizeMB = 5 }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function upload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Choose an image up to ${maxSizeMB} MB.`);
      return;
    }
    setError("");
    setUploading(true);
    onBusy(1);
    try {
      const encoded = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(",")[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: encoded }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      updateSource(result.url);
    } catch (error) {
      setError(error.message || "Couldn’t upload this image.");
    } finally {
      setUploading(false);
      onBusy(-1);
    }
  }

  const original = fallback.src && `/${fallback.src.replace(/^\//, "")}`;
  return (
    <div id={id} className={`portfolio-editor-media${selected ? " admin-field-selected" : ""}`}>
      <div className="portfolio-editor-media-preview">
        {source || original ? <img src={source || original} alt={alt ?? fallback.alt ?? ""} loading="lazy" /> : <span>No image selected</span>}
      </div>
      <div className="portfolio-editor-media-body">
        <strong>{label}</strong>
        <div className="portfolio-editor-media-actions">
          <label className="portfolio-editor-upload" onFocus={focus}>
            <span>{uploading ? "Uploading…" : source || original ? "Replace image" : "Upload image"}</span>
            <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={upload} disabled={uploading} />
          </label>
          {source && <button type="button" className="portfolio-editor-reset" onClick={() => updateSource(undefined)}>Restore site image</button>}
        </div>
        {error && <p role="alert">{error}</p>}
        <TextField label="Alt text" value={alt} fallback={fallback.alt} update={updateAlt} />
      </div>
    </div>
  );
}
