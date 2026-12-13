import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminProjects from "./AdminProjects";

async function DashboardContent() {
  await connection();
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    redirect("/admin/login");
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.email !== "rahulkumardayscame@gmail.com") redirect("/admin/login");

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-logo"><i>RK</i> Rahul Kumar</div>
        <nav className="admin-nav" aria-label="Admin navigation">
          <a href="/admin/dashboard">Overview</a><a href="#projects">Projects</a><a href="#certificates">Certificates</a><a href="#skills">Skills</a><a href="#achievements">Achievements</a><a href="#simulations">Job Simulations</a><a href="#profile">Profile Settings</a><a href="#contact">Contact Settings</a><a href="/admin/login">Logout</a>
        </nav>
      </aside>
      <section className="admin-main">
        <div className="admin-top"><div><span>ADMIN / OVERVIEW</span><h1>Welcome back, Rahul</h1></div><span>Portfolio live</span></div>
        <div className="stats">
          <article className="stat"><span>Total Projects</span><strong>5</strong></article>
          <article className="stat"><span>Published</span><strong>5</strong></article>
          <article className="stat"><span>Drafts</span><strong>0</strong></article>
          <article className="stat"><span>Certificates</span><strong>12</strong></article>
        </div>
        <div className="admin-table" id="projects">
          <h2>Recent projects</h2>
          {["NEXORA","RAG Bot","Research Agent","Bibliographia","She Can Foundation"].map((name)=><div className="admin-row" key={name}><strong>{name}</strong><span>Completed</span><span>Published</span><span className="badge">Edit</span></div>)}
        </div>
        <AdminProjects />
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
