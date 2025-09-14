"use client";
import Link from "next/link";

const items = [
  { label: "Platform", href: "#", hasMenu: false },
  { label: "Solutions", href: "#", hasMenu: true },
  { label: "Resources", href: "#", hasMenu: true },
  { label: "Company", href: "#", hasMenu: true },
  { label: "Pricing", href: "#", hasMenu: false },
];

export default function TopNav() {
  return (
    <div className="flex justify-center">
      <nav
        aria-label="Main"
        className="
          inline-flex items-center
          rounded-full bg-accent-100
          px-4 py-2
          text-ink shadow-sm
        "
      >
        {/* Left items */}
        <ul className="flex items-center gap-1">
          {items.map((item, i) => {
            const isActive = i === 0; 
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={[
                    "inline-flex items-center font-medium gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors",
                    "hover:bg-accent-50 hover:text-ink",
                    isActive ? "font-semibold text-ink" : "text-ink/90",
                  ].join(" ")}
                >
                  <span>{item.label}</span>
                  {item.hasMenu && (
                    <svg
                      aria-hidden
                      viewBox="0 0 20 20"
                      className="h-4 w-4 text-ink/70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <span className="mx-2 h-5 w-px bg-ink/20" aria-hidden />
        <button
          type="button"
          aria-label="Search"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink/80 hover:bg-accent-50"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="h-[18px] w-[18px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="11" cy="11" r="6" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
    </div>
  );
}
