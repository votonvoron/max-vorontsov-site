"use client";

import SectionStub from "./SectionStub";

export default function ProMeneSection() {
  return (
    <SectionStub
      id="pro-mene"
      title="Про мене"
      description="3000+ годин у дизайні, 139 проєктів, готово до виробництва. Мислення засновника та фокус на результаті."
      variant="alt"
    >
      <div className="card max-w-md">
        <div className="grid grid-2 text-center">
          <div>
            <p className="h3">3000+</p>
            <p className="small">годин</p>
          </div>
          <div>
            <p className="h3">139</p>
            <p className="small">проєктів</p>
          </div>
        </div>
      </div>
    </SectionStub>
  );
}
