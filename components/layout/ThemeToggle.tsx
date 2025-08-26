"use client";
export default function ThemeToggle() {
  return (
    <button
      onClick={() => {
        const el = document.documentElement;
        const isDark = el.classList.toggle("dark");
        try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch {}
      }}
      aria-label="Toggle theme"
      style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid var(--border-color)", background: "var(--card-bg)", color: "var(--text-primary)" }}
    >
      Toggle theme
    </button>
  );
}
