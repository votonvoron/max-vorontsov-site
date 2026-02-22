"use client";

import SectionStub from "./SectionStub";
import ProjectsGrid from "@/components/gallery/ProjectsGrid";
import { projects } from "@/data/projects";

export default function ProektySection() {
  return (
    <SectionStub
      id="proekty"
      title="Проєкти"
      description="Портфоліо робіт: брендинг, візуалізація, wrap-дизайн, рекламні матеріали."
      variant="default"
    >
      <ProjectsGrid projects={projects} />
    </SectionStub>
  );
}
