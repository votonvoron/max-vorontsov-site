"use client";

import SectionStub from "./SectionStub";
import { LogoCarousel } from "@/components/LogoCarousel";
import { clientLogos } from "@/data/clientLogos";

export default function KliyentySection() {
  return (
    <SectionStub
      id="kliyenty"
      title="Мої клієнти"
      description="Компанії та бренди, з якими працював."
      variant="alt"
    >
      <LogoCarousel logos={clientLogos} />
    </SectionStub>
  );
}
