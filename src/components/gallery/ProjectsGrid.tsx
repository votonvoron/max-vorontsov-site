"use client";

import GalleryCard from "@/components/GalleryCard";
import type { Project } from "@/data/projects";

interface ProjectsGridProps {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <div className="w-full">
      <div className="columns-2 md:columns-3 lg:columns-4 2xl:columns-5 masonry">
        {projects.map((project) => (
          <div key={project.id} className="break-inside-avoid masonry-item">
            <GalleryCard
              href={`/projects/${project.id}`}
              cover={project.cover}
              title={project.title}
              sub={project.desc}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
