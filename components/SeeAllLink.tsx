import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SeeAllLink() {
  return (
    <Link
      href="#"
      className="inline-flex items-center gap-2 text-ink font-semibold cursor-pointer hover:text-accent-600 transition"
    >
      See all
      <ArrowRight className="w-4 h-4" />
    </Link>
  );
}
