"use client";

import { useState } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";
import ProjectPreview from "@/components/ui/ProjectPreview";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

const filters: { label: string; value: "all" | ProjectCategory }[] = [
  { label: "All Projects", value: "all" },
  { label: "AI / ML", value: "AI / Machine Learning" },
  { label: "Software Development", value: "Software Development" },
];

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.video) return null;

  return (
    <div className="project-links">
      {project.liveUrl ? (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open demo <ArrowIcon diagonal /><span className="sr-only"> {project.title}, opens in a new tab</span></a>
      ) : project.video ? (
        <a href={project.video.src} target="_blank" rel="noopener noreferrer">Open video <ArrowIcon diagonal /><span className="sr-only"> {project.title}, opens in a new tab</span></a>
      ) : null}
    </div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");
  const visibleProjects = projects.filter((project) => activeFilter === "all" || project.categories.includes(activeFilter));
  const featured = visibleProjects.find((project) => project.id === "marketlens");
  const supporting = visibleProjects.filter((project) => project.id !== "marketlens");
  return (
    <section className="projects-section container-main" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <div><p className="eyebrow">01 / Selected projects</p><h2 id="projects-title">Selected projects.</h2></div>
        <p>{projects.length} projects across AI / Machine Learning and Software Development.</p>
      </div>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {filters.map((filter) => (
          <button key={filter.value} type="button" aria-pressed={activeFilter === filter.value} aria-controls="project-results" onClick={() => setActiveFilter(filter.value)}>
            {filter.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        Showing {visibleProjects.length} of {projects.length} projects. {filters.find((filter) => filter.value === activeFilter)?.label} selected.
      </p>
      <div id="project-results">
      {featured?.video && (
        <article className="featured-project" aria-labelledby="marketlens-title" data-project-id={featured.id}>
          <div className="featured-heading"><h3 id="marketlens-title">{featured.title}</h3><p>{featured.categories.join(" / ")}</p><span className="eyebrow">01<span> / Featured project</span></span></div>
          <figure className="featured-video">
            <div className="video-frame">
              <video id="marketlens-video" controls playsInline preload="none" poster={featured.video.poster} width="1920" height="1080"
                aria-label="MarketLens demo: Profile, Discovery, My Assets, Comparison, and supporting evidence and sources" aria-describedby="marketlens-description">
                <source src={featured.video.src} type="video/mp4" />
                Your browser does not support video playback. <a href={featured.video.src}>Open video MarketLens.</a>
              </video>
            </div>
            <figcaption><span>Product demo · original video</span><span>{featured.video.duration} / MarketLens</span></figcaption>
          </figure>
          <div className="featured-description"><p id="marketlens-description">{featured.description}</p><p className="feature-index">Profile / Discovery / My Assets / Comparison</p></div>
        <ProjectLinks project={featured} />
        </article>
      )}
      <div className={`supporting-projects${featured ? "" : " supporting-projects-filtered"}`}>
        {supporting.map((project, index) => (
          <article className="supporting-project" key={project.id} aria-labelledby={`${project.id}-title`} data-project-id={project.id}>
            <p className="project-index">{String(index + (featured ? 2 : 1)).padStart(2, "0")} / {project.categories.map((category) => category === "AI / Machine Learning" ? "AI / ML" : category).join(" · ")}</p>
            {project.image ? <ProjectPreview image={project.image} /> : project.preview && project.preview !== "marketlens" ? <ProjectPreview variant={project.preview} /> : null}
            <div className="project-title-group"><h3 id={`${project.id}-title`}>{project.title}</h3>{project.role && <p className="project-role">{project.role}</p>}{project.originalTitle && <p className="original-title">{project.originalTitle}</p>}</div>
            <p className="project-description">{project.description}</p>
            {project.tech.length > 0 && <p className="project-stack"><span className="sr-only">Technologies: </span>{project.tech.join(" / ")}</p>}
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
