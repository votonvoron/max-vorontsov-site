"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Button from "./ui/Button";
import {
  FOOTER_NAV,
  FOOTER_SERVICES,
  FOOTER_QUICK_START,
  FOOTER_SOCIAL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_LOCATION,
  CONTACT_WORK_MODE,
  CONTACT_HOURS,
  CTA_TITLE,
  CTA_SUBTITLE,
  CTA_BTN_MESSENGER,
  CTA_BTN_QUOTE,
  QR_TITLE,
  QR_SUBTITLE,
  QR_VCARD_LABEL,
  TRUST_LINES,
  COPYRIGHT,
  LINK_PRIVACY,
  LINK_TERMS,
  LINK_SITEMAP,
} from "@/data/footerData";

function IconTelegram({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}
function IconWhatsApp({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}
function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
function IconBehance({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.94 2.69-5.92 5.466-5.92 3.018 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zM3.504 2v20h7.294c3.238 0 5.202-1.35 5.202-4.958 0-2.377-1.195-3.877-3.122-4.31 1.911-.528 3.187-1.822 3.187-3.986C16.065 3.708 13.792 2 10.298 2H3.504z" />
    </svg>
  );
}
function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
function IconArrowUp({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  telegram: IconTelegram,
  whatsapp: IconWhatsApp,
  instagram: IconInstagram,
  facebook: IconFacebook,
  behance: IconBehance,
};

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (href.startsWith("#") && href.length > 1) {
    e.preventDefault();
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function FooterColumn({
  title,
  children,
  open,
  onToggle,
  isMobile,
}: {
  title: string;
  children: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  isMobile: boolean;
}) {
  if (!isMobile) {
    return (
      <div className="footer-col">
        <h3 className="footer-col-title">{title}</h3>
        <div className="footer-col-body">{children}</div>
      </div>
    );
  }
  return (
    <div className="footer-accordion">
      <button
        type="button"
        className="footer-accordion-trigger"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span>{title}</span>
        <IconChevronDown className={cn("footer-accordion-icon", open && "is-open")} />
      </button>
      {open && <div className="footer-col-body">{children}</div>}
    </div>
  );
}

/** QR placeholder: сіра сітка, потім можна замінити на реальний QR */
function QRPlaceholder() {
  return (
    <div className="footer-qr-placeholder" aria-hidden>
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="var(--a-card)" stroke="var(--border)" strokeWidth="1" rx="8" />
        <path d="M30 30h20v20H30zM70 30h20v20H70zM30 70h20v20H30zM55 55h10v10H55zM70 70h10v10H70zM80 55h10v10H80z" fill="var(--a-muted)" opacity="0.6" />
      </svg>
    </div>
  );
}

export default function Footer() {
  const [openCol, setOpenCol] = useState<Record<string, boolean>>({ nav: true });
  const [isMobile, setIsMobile] = useState(false);

  const toggleCol = useCallback((key: string) => {
    setOpenCol((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  React.useEffect(() => {
    const MOBILE_BP = 768;
    let rafId = 0;
    const check = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        setIsMobile((prev) => {
          const next = window.innerWidth < MOBILE_BP;
          return next !== prev ? next : prev;
        });
      });
    };
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => {
      window.removeEventListener("resize", check);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <footer className="site-footer" role="contentinfo">
      {/* A. CTA-панель */}
      <div className="footer-cta-wrap">
        <div className="footer-cta-inner container">
          <div className="footer-cta-content">
            <h2 className="footer-cta-title">{CTA_TITLE}</h2>
            <p className="footer-cta-subtitle">{CTA_SUBTITLE}</p>
            <div className="footer-cta-buttons">
              <Button asChild>
                <a href="https://t.me/" target="_blank" rel="noopener noreferrer" className="footer-cta-btn">
                  {CTA_BTN_MESSENGER}
                </a>
              </Button>
              <Button asChild variant="ghost">
                <a href="#contact" className="footer-cta-btn" onClick={(e) => scrollToSection(e, "#contact")}>
                  {CTA_BTN_QUOTE}
                </a>
              </Button>
            </div>
          </div>
          <div className="footer-cta-qr-wrap">
            <div className="footer-qr-card footer-card-hover">
              <h3 className="footer-qr-card-title">{QR_TITLE}</h3>
              <p className="footer-qr-card-subtitle">{QR_SUBTITLE}</p>
              <QRPlaceholder />
              <Link href="#contact" className="link footer-qr-vcard" onClick={(e) => scrollToSection(e, "#contact")}>
                {QR_VCARD_LABEL}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* B. Многоколонная часть */}
      <div className="footer-main">
        <div className="footer-main-inner container">
          <div className="footer-grid">
            <FooterColumn
              title="Навігація"
              open={!!openCol.nav}
              onToggle={() => toggleCol("nav")}
              isMobile={isMobile}
            >
              <ul className="footer-list">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="footer-link" onClick={(e) => scrollToSection(e, item.href)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            <FooterColumn
              title="Послуги"
              open={!!openCol.services}
              onToggle={() => toggleCol("services")}
              isMobile={isMobile}
            >
              <ul className="footer-list">
                {FOOTER_SERVICES.map((item) => (
                  <li key={item.href + item.label}>
                    <a href={item.href} className="footer-link" onClick={(e) => scrollToSection(e, item.href)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            <FooterColumn
              title="Швидкий старт"
              open={!!openCol.quick}
              onToggle={() => toggleCol("quick")}
              isMobile={isMobile}
            >
              <ul className="footer-list">
                {FOOTER_QUICK_START.map((item) => (
                  <li key={item.href + item.label}>
                    <a href={item.href} className="footer-link" onClick={item.href === "#" ? undefined : (e) => scrollToSection(e, item.href)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            <FooterColumn
              title="Контакти"
              open={!!openCol.contact}
              onToggle={() => toggleCol("contact")}
              isMobile={isMobile}
            >
              <ul className="footer-list footer-list-plain">
                <li><a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="footer-link">{CONTACT_PHONE}</a></li>
                <li><a href={`mailto:${CONTACT_EMAIL}`} className="footer-link">{CONTACT_EMAIL}</a></li>
                <li><span className="footer-muted">{CONTACT_LOCATION}</span></li>
                <li><span className="footer-muted">{CONTACT_WORK_MODE}</span></li>
                <li><span className="footer-muted">{CONTACT_HOURS}</span></li>
              </ul>
            </FooterColumn>

            <FooterColumn
              title="Соцмережі"
              open={!!openCol.social}
              onToggle={() => toggleCol("social")}
              isMobile={isMobile}
            >
              <div className="footer-social-grid">
                {FOOTER_SOCIAL.map((item) => {
                  const Icon = SOCIAL_ICONS[item.icon] ?? IconTelegram;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-social-btn footer-card-hover"
                      aria-label={item.label}
                    >
                      <Icon className="footer-social-icon" />
                    </a>
                  );
                })}
              </div>
            </FooterColumn>

            <FooterColumn
              title="Довіра"
              open={!!openCol.trust}
              onToggle={() => toggleCol("trust")}
              isMobile={isMobile}
            >
              <ul className="footer-list footer-list-plain">
                {TRUST_LINES.map((line) => (
                  <li key={line}><span className="footer-muted">{line}</span></li>
                ))}
              </ul>
              <Button asChild size="sm">
                <a href="/CV-Maxim-November-icons.pdf" download="CV-Maxim-Vorontsov.pdf" className="footer-cv-btn">
                  Завантажити CV
                </a>
              </Button>
            </FooterColumn>
          </div>
        </div>
      </div>

      {/* C. Нижняя служебная строка */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner container">
          <div className="footer-bottom-left">
            <span className="footer-copyright">{COPYRIGHT}</span>
            <Link href={LINK_PRIVACY} className="footer-legal-link">Privacy Policy</Link>
            <Link href={LINK_TERMS} className="footer-legal-link">Terms</Link>
            <Link href={LINK_SITEMAP} className="footer-legal-link">Sitemap</Link>
          </div>
          <div className="footer-bottom-right">
            <Link href="/style-preview" className="footer-legal-link">UI Preview</Link>
            <button type="button" className="footer-back-top" onClick={scrollToTop} aria-label="Вгору">
              <IconArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
