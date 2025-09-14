import Link from "next/link";

export default function AuthActions() {
  return (
    <div className="flex items-center gap-2">
      <Link
        href="#"
        className="text-sm text-ink hover:text-ink/80 transition-colors font-medium"
      >
        Log in
      </Link>
      <span className="h-4 w-px bg-ink/30" aria-hidden />
      <Link
        href="#"
        className="text-sm text-ink hover:text-ink/80 transition-colors font-medium"
      >
        Sign up
      </Link>
      <Link
        href="#"
        className="
          ml-3 inline-flex items-center justify-center
          rounded-md bg-accent-800 px-4 py-2
          text-sm font-semibold text-white
          hover:bg-accent-700
          transition-colors
        "
      >
        Book a demo
      </Link>
    </div>
  );
}
