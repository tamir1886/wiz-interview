import Link from "next/link";

const links = [
  "Home",
  "News",
  "Tutorials",
  "Engineering",
  "Product updates",
  "Inside Tines",
  "Tines@Tines",
  "Series",
  "Guides",
  "All articles",
];

export default function SubNav() {
  return (
    <main className="flex justify-center">
      <div className="flex flex-col items-center w-full max-w-6xl">
        <div className="flex w-full items-center">
          <span className="rounded-full bg-accent-800 px-3 py-1 text-sm font-semibold text-white mr-auto">
            Blog
          </span>
          <div className="flex flex-row gap-6 border-gray-200 pb-2">
            {links.map((label, i) => (
              <Link
                key={label}
                href="#"
                className={[
                  "text-sm transition-colors font-medium",
                  i === 0
                    ? "text-accent-600 font-medium"
                    : "text-ink hover:text-accent-600",
                ].join(" ")}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
