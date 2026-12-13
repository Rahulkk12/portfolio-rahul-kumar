"use client";

import { useEffect, useState } from "react";

type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "date" | "number" | "checkbox";
};

type Resource = {
  table: string;
  title: string;
  fields: Field[];
  display: string[];
};

const resources: Resource[] = [
  {
    table: "projects",
    title: "Projects",
    fields: [
      { name: "title", label: "Project title" },
      { name: "subtitle", label: "Subtitle" },
      { name: "short_description", label: "Short description", type: "textarea" },
      { name: "category", label: "Category" },
      { name: "technologies", label: "Technologies (comma-separated)" },
      { name: "github_url", label: "GitHub URL" },
      { name: "live_url", label: "Live demo URL" },
      { name: "status", label: "Status" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
    display: ["title", "category", "status", "published"],
  },
  {
    table: "certificates",
    title: "Certificates",
    fields: [
      { name: "title", label: "Certificate title" },
      { name: "issuer", label: "Issuing organization" },
      { name: "issue_date", label: "Issue date", type: "date" },
      { name: "category", label: "Category" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "file_url", label: "Certificate file URL" },
      { name: "verification_url", label: "Verification URL" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
    display: ["title", "issuer", "issue_date", "published"],
  },
  {
    table: "skills",
    title: "Skills",
    fields: [
      { name: "category", label: "Skill category" },
      { name: "name", label: "Skill name" },
      { name: "display_order", label: "Display order", type: "number" },
    ],
    display: ["category", "name", "display_order"],
  },
  {
    table: "achievements",
    title: "Achievements",
    fields: [
      { name: "title", label: "Achievement" },
      { name: "organization", label: "Organization" },
      { name: "date", label: "Date", type: "date" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "document_url", label: "Supporting document URL" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
    display: ["title", "organization", "date", "published"],
  },
  {
    table: "job_simulations",
    title: "Job simulations",
    fields: [
      { name: "title", label: "Simulation title" },
      { name: "organization", label: "Organization" },
      { name: "date", label: "Date", type: "date" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "credential_url", label: "Credential URL" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
    display: ["title", "organization", "date", "published"],
  },
  {
    table: "profiles",
    title: "Profile settings",
    fields: [
      { name: "name", label: "Name" },
      { name: "headline", label: "Professional headline" },
      { name: "about", label: "About", type: "textarea" },
      { name: "email", label: "Email" },
      { name: "phone", label: "Phone" },
      { name: "location", label: "Location" },
      { name: "photo_url", label: "Photo URL" },
      { name: "resume_url", label: "Resume URL" },
    ],
    display: ["name", "headline", "email"],
  },
  {
    table: "social_links",
    title: "Contact & social links",
    fields: [
      { name: "platform", label: "Platform" },
      { name: "url", label: "Profile URL" },
    ],
    display: ["platform", "url"],
  },
];

type Row = Record<string, unknown> & { id: string };

function displayValue(value: unknown) {
  if (typeof value === "boolean") return value ? "Published" : "Draft";
  if (Array.isArray(value)) return value.join(", ");
  return value == null || value === "" ? "—" : String(value);
}

export default function AdminManager() {
  const [records, setRecords] = useState<Record<string, Row[]>>({});
  const [values, setValues] = useState<Record<string, Record<string, unknown>>>({});
  const [editing, setEditing] = useState<Record<string, string | null>>({});
  const [messages, setMessages] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  async function fetchRecords() {
    const results = await Promise.all(resources.map(async (resource) => {
      const response = await fetch(`/api/admin/${resource.table}`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || `Unable to load ${resource.title}.`);
      return [resource.table, result.data as Row[]] as const;
    }));
    return Object.fromEntries(results);
  }

  async function load() {
    setRecords(await fetchRecords());
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    fetchRecords().then((result) => {
      if (active) {
        setRecords(result);
        const profile = result.profiles?.[0] as Row | undefined;
        if (profile) {
          setEditing((current) => ({ ...current, profiles: profile.id }));
          setValues((current) => ({
            ...current,
            profiles: Object.fromEntries(resources.find((resource) => resource.table === "profiles")!.fields.map((field) => [
              field.name,
              profile[field.name] ?? "",
            ])),
          }));
        }
        setLoading(false);
      }
    }).catch((error: unknown) => {
      if (active) {
        setLoading(false);
        setMessages({ projects: error instanceof Error ? error.message : "Unable to load admin content." });
      }
    });
    return () => { active = false; };
  }, []);

  function setField(table: string, field: string, value: unknown) {
    setValues((current) => ({ ...current, [table]: { ...current[table], [field]: value } }));
  }

  function beginEdit(resource: Resource, row: Row) {
    setEditing((current) => ({ ...current, [resource.table]: row.id }));
    setValues((current) => ({
      ...current,
      [resource.table]: Object.fromEntries(resource.fields.map((field) => {
        const value = row[field.name];
        return [field.name, Array.isArray(value) ? value.join(", ") : value ?? ""];
      })),
    }));
    document.getElementById(resource.table)?.scrollIntoView({ behavior: "smooth" });
  }

  function reset(resource: Resource) {
    setEditing((current) => ({ ...current, [resource.table]: null }));
    setValues((current) => ({ ...current, [resource.table]: {} }));
  }

  async function save(resource: Resource, event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload: Record<string, unknown> = {};
    for (const field of resource.fields) {
      const value = formData.get(field.name);
      if (field.type === "checkbox") {
        payload[field.name] = value === "on";
      } else if (field.type === "number") {
        payload[field.name] = value ? Number(value) : 0;
      } else if (value) {
        payload[field.name] = field.name === "technologies"
          ? String(value).split(",").map((item) => item.trim()).filter(Boolean)
          : value;
      }
    }

    if (resource.table === "projects" && typeof payload.title === "string") {
      payload.slug = payload.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }

    const id = editing[resource.table];
    try {
      const response = await fetch(`/api/admin/${resource.table}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, ...(id ? { id } : {}) }),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessages((current) => ({ ...current, [resource.table]: result.error || "Save failed." }));
        return;
      }
      setMessages((current) => ({ ...current, [resource.table]: "Saved successfully." }));
      reset(resource);
      await load();
    } catch (error) {
      setMessages((current) => ({
        ...current,
        [resource.table]: error instanceof Error ? error.message : "Save failed. Check your connection and try again.",
      }));
    }
  }

  async function remove(resource: Resource, id: string) {
    if (!window.confirm("Delete this item? This cannot be undone.")) return;
    try {
      const response = await fetch(`/api/admin/${resource.table}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) {
        setMessages((current) => ({ ...current, [resource.table]: result.error || "Delete failed." }));
        return;
      }
      setMessages((current) => ({ ...current, [resource.table]: "Deleted." }));
      await load();
    } catch (error) {
      setMessages((current) => ({
        ...current,
        [resource.table]: error instanceof Error ? error.message : "Delete failed. Check your connection and try again.",
      }));
    }
  }

  return (
    <>
      <nav className="admin-mobile-nav" aria-label="Admin sections">
        <a href="#overview">Overview</a>
        {resources.map((resource) => <a key={resource.table} href={`#${resource.table}`}>{resource.title}</a>)}
      </nav>
      {resources.map((resource) => (
        <section className="admin-table manager-section" id={resource.table} key={resource.table}>
          <h2>{resource.title}</h2>
          <form className="admin-form" onSubmit={(event) => save(resource, event)}>
            {resource.fields.map((field) => (
              field.type === "checkbox"
                ? <label className="admin-check" key={field.name}><input name={field.name} type="checkbox" checked={Boolean(values[resource.table]?.[field.name])} onChange={(event) => setField(resource.table, field.name, event.target.checked)} />{field.label}</label>
                : field.type === "textarea"
                  ? <textarea key={field.name} name={field.name} required={["title", "name", "category", "issuer", "platform", "url", "short_description"].includes(field.name)} placeholder={field.label} value={String(values[resource.table]?.[field.name] ?? "")} onChange={(event) => setField(resource.table, field.name, event.target.value)} />
                  : <input key={field.name} name={field.name} type={field.type || "text"} required={["title", "name", "category", "issuer", "platform", "url"].includes(field.name)} placeholder={field.label} value={String(values[resource.table]?.[field.name] ?? "")} onChange={(event) => setField(resource.table, field.name, event.target.value)} />
            ))}
            <div className="admin-form-actions">
              <button type="submit">{editing[resource.table] ? "Save changes" : `Add ${resource.title.toLowerCase()}`}</button>
              {editing[resource.table] && <button type="button" className="button-muted" onClick={() => reset(resource)}>Cancel edit</button>}
            </div>
          </form>
          {messages[resource.table] && <p className="admin-message" role="status">{messages[resource.table]}</p>}
          {loading ? <p className="admin-message">Loading…</p> : (records[resource.table] || []).length === 0
            ? <p className="admin-message">No records yet. Add the first item above.</p>
            : (records[resource.table] || []).map((row) => (
            <article className="admin-record" key={row.id}>
              <div>{resource.display.map((key) => <span key={key}><b>{key.replaceAll("_", " ")}:</b> {displayValue(row[key])}</span>)}</div>
              <button type="button" onClick={() => beginEdit(resource, row)}>Edit</button>
              <button type="button" className="danger-button" onClick={() => remove(resource, row.id)}>Delete</button>
            </article>
          ))}
        </section>
      ))}
    </>
  );
}
