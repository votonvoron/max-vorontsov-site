import Link from "next/link";
import PageShell from "@/components/PageShell";
import Button from "@/components/ui/Button";

export default function StylePreviewPage() {
  return (
    <>
      <PageShell
        title="Apple-like UI Pack"
        subtitle="Система дизайну: фонова чергування, типографіка, картки, кнопки. Контент у .page-inner з боковим padding."
        variant="default"
      >
        <p className="small">
          <Link href="/" className="link">
            ← На головну
          </Link>
        </p>
        <div className="divider" />
        <div className="stack-4 flex flex-wrap items-center gap-4">
          <Button variant="primary">Primary button</Button>
          <Button variant="ghost">Ghost button</Button>
          <Button variant="primary" className="btn-wrap">
            Ця кнопка з довгим текстом не виглядає стиснутою
          </Button>
          <Link href="/" className="link">
            Link (hover for underline)
          </Link>
        </div>
      </PageShell>

      <PageShell
        title="Секція .bg-alt"
        subtitle="Біла картка на сірому фоні. border 1px + subtle shadow. Горизонтальний padding від .page-inner."
        variant="alt"
      >
        <div className="card" style={{ maxWidth: "400px" }}>
          <h3 className="h3">Картка</h3>
          <p className="p-muted small">
            .card всередині .bg-alt. min-height кнопок 44px, контент у контейнері.
          </p>
          <Link href="/" className="link">
            Детальніше →
          </Link>
        </div>
      </PageShell>
    </>
  );
}
