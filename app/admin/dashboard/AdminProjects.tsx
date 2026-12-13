"use client";

import { useState } from "react";

export default function AdminProjects() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const slug = String(form.get("title")).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const technologies = String(form.get("technologies")).split(",").map((item) => item.trim()).filter(Boolean);
    const response = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: String(form.get("title")),
        slug,
        subtitle: String(form.get("subtitle")),
        short_description: String(form.get("description")),
        technologies,
        category: String(form.get("category")),
        status: String(form.get("status")),
        published: form.get("published") === "on",
      }),
    });
    const result = await response.json();
    setMessage(result.error || "Project saved.");
    setLoading(false);
    if (!result.error) event.currentTarget.reset();
  }

  return (
    <div className="admin-table" id="projects">
      <h2>Add project</h2>
      <form className="admin-form" onSubmit={submit}>
        <input name="title" required placeholder="Project title" value={title} onChange={(event) => setTitle(event.target.value)} />
        <input name="subtitle" required placeholder="Subtitle" />
        <input name="category" required placeholder="Category" />
        <input name="status" defaultValue="Completed" placeholder="Status" />
        <input name="technologies" placeholder="Technologies (comma separated)" />
        <textarea name="description" required placeholder="Short description" />
        <label><input name="published" type="checkbox" /> Published</label>
        <button type="submit" disabled={loading}>{loading ? "Saving..." : "Save project"}</button>
      </form>
      {message && <p className="admin-message" role="status">{message}</p>}
    </div>
  );
}
