import { ReactNode } from "react";
import { cn } from "../utils/cn";


type Props = {
    title: string;
    eyebrow?: ReactNode;
    className?: string;
    rightSlot?: ReactNode;
};

export default function SectionHeading({ title, eyebrow, className, rightSlot }: Props) {
    return (
        <div className={cn("mb-6 flex items-end justify-between gap-4", className)}>
            <div>
                {eyebrow && (
                    <div className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-500">{eyebrow}</div>
                )}
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-900">{title}</h2>
            </div>
            {rightSlot}
        </div>
    );
}