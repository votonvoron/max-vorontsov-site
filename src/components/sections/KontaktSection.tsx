"use client";

import SectionStub from "./SectionStub";

export default function KontaktSection() {
  return (
    <SectionStub
      id="kontakt"
      title="Контакт"
      description="Напишіть мені для обговорення проєкту."
      variant="default"
    >
      <div className="card max-w-md">
        <p className="p-muted small">Форма контакту з’явиться тут.</p>
      </div>
    </SectionStub>
  );
}
