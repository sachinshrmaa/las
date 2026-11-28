import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  tone?: "white" | "muted";
  className?: string;
  children: ReactNode;
};

export const Section = ({ id, tone = "white", className, children }: SectionProps) => (
  <section
    id={id}
    className={cn(
      "scroll-mt-28 py-16 md:py-20",
      tone === "muted" && "bg-secondary",
      className,
    )}
  >
    <div className="container">{children}</div>
  </section>
);

type HeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
};

export const SectionHeading = ({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  action,
}: HeadingProps) => (
  <div
    className={cn(
      "mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
      align === "center" && "items-center text-center md:flex-col md:items-center",
      className,
    )}
  >
    <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-semibold md:text-4xl">{title}</h2>
      {intro && (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {intro}
        </p>
      )}
    </div>
    {action}
  </div>
);
