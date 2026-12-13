import { createClient } from "./supabase/server";
import { certificates, profile, projects, skillGroups } from "../app/data";

export async function getPortfolioData() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { profile, projects, skillGroups, certificates };
  }

  try {
    const supabase = await createClient();
    const [profileResult, projectsResult, skillsResult, certResult] = await Promise.all([
      supabase.from("profiles").select("*").limit(1).maybeSingle(),
      supabase.from("projects").select("*").eq("published", true).order("display_order"),
      supabase.from("skills").select("*").order("display_order"),
      supabase.from("certificates").select("*").eq("published", true).order("issue_date", { ascending: false }),
    ]);

    const dbProfile = profileResult.data;
    const dbProjects = projectsResult.data?.map((item) => ({
      slug: item.slug,
      title: item.title,
      subtitle: item.subtitle || "",
      category: item.category || "Project",
      status: item.status || "Completed",
      description: item.short_description || "",
      technologies: item.technologies || [],
      accent: "#9cff57",
    })) ?? [];
    const dbSkills = skillsResult.data?.reduce<Array<{ title: string; items: string[] }>>((groups, item) => {
      const existing = groups.find((group) => group.title === item.category);
      if (existing) existing.items.push(item.name);
      else groups.push({ title: item.category, items: [item.name] });
      return groups;
    }, []) ?? [];

    return {
      profile: dbProfile ? {
        name: dbProfile.name,
        headline: dbProfile.headline || profile.headline,
        email: dbProfile.email || profile.email,
        phone: dbProfile.phone || profile.phone,
        location: dbProfile.location || profile.location,
        intro: dbProfile.about || profile.intro,
        about: dbProfile.about || profile.about,
      } : profile,
      projects: dbProjects.length ? dbProjects : projects,
      skillGroups: dbSkills.length ? dbSkills : skillGroups,
      certificates: certResult.data?.map((item) => item.title) ?? certificates,
    };
  } catch {
    return { profile, projects, skillGroups, certificates };
  }
}
