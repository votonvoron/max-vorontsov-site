"use client";

import ServiceConfigurator from "../ServiceConfigurator";

export default function PaketySection() {
  return (
    <section
      id="pakety"
      className="section bg min-h-[60vh] flex flex-col items-center justify-center"
    >
      {/* Той самий layout і відступи, що в «Як я працюю»: .container.stack-6 + .a-work-head */}
      <div className="container w-full stack-6">
        <div className="a-work-head">
          <h2 className="h2">Пакети та послуги</h2>
          <p className="lead max-w-reading mt-1">
            Оберіть напрямок і зберіть свій варіант послуги — ціна та терміни оновляться автоматично.
          </p>
        </div>

        {/* Breakout rail: лівий край = section start line, правий край = viewport */}
        <div className="pakety-rail-wrap w-full">
          <ServiceConfigurator />
        </div>
      </div>
    </section>
  );
}
