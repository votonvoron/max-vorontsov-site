"use client";

import SectionStub from "./SectionStub";

export default function YakPracyuyuSection() {
  return (
    <SectionStub
      id="yak-pratsyuyu"
      title="Як я працюю"
      description="Етапи співпраці від брифу до здачі готового матеріалу."
      variant="alt"
    >
      <div className="card max-w-md">
        <ul className="stack-3 p-muted small">
          <li>1. Бриф і уточнення</li>
          <li>2. Концепція і скетчі</li>
          <li>3. Розробка та правки</li>
          <li>4. Здача у виробництво</li>
        </ul>
      </div>
    </SectionStub>
  );
}
