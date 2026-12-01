import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { Reveal } from "@/components/Motion";
import { getAllProjects, getSettings } from "@/sanity/data";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: "All Work",
    description: `Every project by ${settings?.name ?? ""}, with the story behind each one.`,
  };
}

export default async function AllWorkPage() {
  const projects = await getAllProjects();

  const categories = Array.from(
    new Set(projects.flatMap((p) => p.categories ?? [])),
  ).sort((a, b) => a.localeCompare(b));

  return (
    <section className="mx-auto max-w-[1400px] px-6 pt-20 md:px-10 md:pt-32 lg:px-16">
      <Reveal>
        <div className="flex items-baseline justify-between border-b border-line pb-5">
          <h1 className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] font-medium tracking-tight">
            All <span className="text-muted">Work</span>
          </h1>
          <span className="font-sans text-[11px] tracking-[0.2em] text-muted uppercase">
            {projects.length} projects
          </span>
        </div>
      </Reveal>

      {categories.length > 0 && (
        <Reveal delay={0.1} className="mt-10">
          <ul className="flex flex-wrap gap-x-3 gap-y-2">
            {categories.map((c) => (
              <li
                key={c}
                className="rounded-full border border-line px-4 py-1.5 font-sans text-[12px] text-muted"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <div className="mt-12 grid gap-x-8 gap-y-16 md:mt-16 md:grid-cols-2 md:gap-y-24">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.08}>
            <ProjectCard project={project} priority={i < 2} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
