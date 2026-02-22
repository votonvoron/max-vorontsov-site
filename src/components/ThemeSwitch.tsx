"use client";

import { useTheme } from "@/lib/theme";

/* thumbTravel задаётся в CSS (--thumb-travel) по режиму: trackWidth - thumbSize - PAD*2 */

function SunIcon() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className="theme-switch-wrap"
      role="group"
      aria-label="Тема: день або вечір"
    >
      <button
        type="button"
        className="theme-switch-icon"
        onClick={() => setTheme("light")}
        title="День (світла тема)"
        aria-label="Світла тема"
        aria-pressed={!isDark}
      >
        <SunIcon />
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? "Вечір (темна тема)" : "День (світла тема)"}
        title={isDark ? "Вечір" : "День"}
        className="theme-switch-track"
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        <span
          className="theme-switch-thumb"
          style={{
            transform: isDark
              ? "translateY(-50%) translateX(var(--thumb-travel))"
              : "translateY(-50%) translateX(0)",
          }}
        />
      </button>
      <button
        type="button"
        className="theme-switch-icon"
        onClick={() => setTheme("dark")}
        title="Вечір (темна тема)"
        aria-label="Темна тема"
        aria-pressed={isDark}
      >
        <MoonIcon />
      </button>
    </div>
  );
}
