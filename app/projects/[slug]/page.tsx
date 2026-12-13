import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { projects } from "../../data";
import { createClient } from "../../../lib/supabase/server";

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let project = projects.find(item => item.slug === slug);
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();
    if (data) {
      project = {
        slug: data.slug,
        title: data.title,
        subtitle: data.subtitle || "",
        category: data.category || "Project",
        status: data.status || "Completed",
        description: data.full_description || data.short_description || "",
        technologies: data.technologies || [],
        accent: "#9cff57",
      };
    } else if (!projects.find(item => item.slug === slug)) {
      project = undefined;
    }
  }
  if (!project) return <main className="project-detail"><h1>Project not found</h1><Link href="/#projects">Back to projects</Link></main>;

  return (
    <main className="project-detail">
      <Link className="back-link" href="/#projects"><ArrowLeft size={16} /> All projects</Link>
      <p className="detail-category">{project.category}</p>
      <h1>{project.title}</h1>
      <p className="detail-lead">{project.description}</p>
      <div className="detail-actions">
        <button type="button">GitHub repository</button>
        <button type="button"><ExternalLink size={17} /> Live demo</button>
      </div>
      <div className="detail-panel">
        <div className="detail-status"><span>Status</span><strong>{project.status}</strong></div>
        <div><span>Technologies</span><strong>{project.technologies.join(" · ")}</strong></div>
      </div>
    </main>
  );
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<main className="loading-page" aria-label="Loading project" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
