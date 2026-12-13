import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminManager from "./AdminManager";

async function DashboardContent() {
  await connection();
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    redirect("/admin/login");
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.email !== "rahulkumardayscame@gmail.com") redirect("/admin/login");
  const [projects, publishedProjects, draftProjects, certificates] = await Promise.all([
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase.from("projects").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("projects").select("id", { count: "exact", head: true }).eq("published", false),
    supabase.from("certificates").select("id", { count: "exact", head: true }),
  ]);
  const countError = projects.error || publishedProjects.error || draftProjects.error || certificates.error;

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-logo"><i>RK</i> Rahul Kumar</div>
        <nav className="admin-nav" aria-label="Admin navigation">
          <a href="#overview">Overview</a><a href="#projects">Projects</a><a href="#certificates">Certificates</a><a href="#skills">Skills</a><a href="#achievements">Achievements</a><a href="#job_simulations">Job Simulations</a><a href="#profiles">Profile Settings</a><a href="#social_links">Contact Settings</a><a href="/admin/logout">Logout</a>
        </nav>
      </aside>
      <section className="admin-main" id="overview">
        <div className="admin-top"><div><span>ADMIN / OVERVIEW</span><h1>Welcome back, Rahul</h1></div><span>Portfolio live</span></div>
        {countError && <p className="admin-message" role="alert">Could not load dashboard statistics: {countError.message}</p>}
        <div className="stats">
          <article className="stat"><span>Total Projects</span><strong>{projects.count ?? "—"}</strong></article>
          <article className="stat"><span>Published</span><strong>{publishedProjects.count ?? "—"}</strong></article>
          <article className="stat"><span>Drafts</span><strong>{draftProjects.count ?? "—"}</strong></article>
          <article className="stat"><span>Certificates</span><strong>{certificates.count ?? "—"}</strong></article>
        </div>
        <AdminManager />
      </section>
    </main>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense fallback={<main className="login-page"><div className="login-card"><p>Loading dashboard...</p></div></main>}>
      <DashboardContent />
    </Suspense>
  );
}
