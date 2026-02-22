import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4"
      style={{ background: "#0b0d10" }}
    >
      <p className="text-[#94a3b8]">
        <span className="font-semibold text-white">404</span>
        <span className="mx-2 opacity-50">|</span>
        This page could not be found.
      </p>
      <Link
        href="/"
        className="rounded-full bg-[#0071e3] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#005bb5]"
      >
        На головну
      </Link>
    </div>
  );
}
