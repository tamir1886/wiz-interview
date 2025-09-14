import { ReactNode } from "react";
import { cn } from "../utils/cn";


export default function Container({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div className={cn("container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
            {children}
        </div>
    );
}