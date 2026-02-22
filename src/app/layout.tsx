import type { Metadata } from "next";
import "./globals.css";
import "../../apple-like-ui-pack/styles/global.css";
import "../../apple-like-ui-pack/styles/utilities.css";
import "./hero-overrides.css";
import "./ref-gradient-bg.css";
import "./hero-silhouette.css";
import "./hero-flat.css";
import "./theme-switch.css";
import "./theme-overrides.css";
import { LocaleProvider } from "@/lib/locale";
import ThemeProviderClient from "@/components/ThemeProviderClient";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Maxim Vorontsov",
  description: "Дизайн, брендинг, WRAP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className="overflow-x-hidden">
      <body
        className={`antialiased overflow-x-hidden${process.env.NODE_ENV === "development" ? " dev-perf" : ""}`}
        style={{ margin: 0, minHeight: "100%" }}
      >
        <ThemeProviderClient>
          <LocaleProvider>
            {children}
            <Footer />
          </LocaleProvider>
        </ThemeProviderClient>
      </body>
    </html>
  );
}
