import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  intro?: ReactNode;
  breadcrumb?: string;
  /** In-page section links shown under the header. */
  sections?: { label: string; id: string }[];
};

const PageHeader = ({ title, intro, breadcrumb, sections }: PageHeaderProps) => (
  <header className="border-b border-border bg-secondary">
    <div className="container py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground">{breadcrumb ?? title}</span>
      </nav>
      <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{title}</h1>
      {intro && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {intro}
        </p>
      )}
    </div>
    {sections && sections.length > 0 && (
      <div className="border-t border-border bg-white">
        <div className="container">
          <ul className="-mx-1 flex gap-1 overflow-x-auto py-2 text-sm [scrollbar-width:none]">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="block rounded-md px-3 py-1.5 font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )}
  </header>
);

export default PageHeader;
