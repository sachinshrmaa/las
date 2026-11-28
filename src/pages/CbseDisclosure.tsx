import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Download, ExternalLink, FileText, Search } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import {
  disclosureCategories,
  generalInfoSubcategories,
  type DisclosureCategoryId,
} from "@/data/site";
import { useContent } from "@/hooks/use-content";
import type { DisclosureDoc } from "@/lib/contentStore";
import { cn } from "@/lib/utils";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const DocRow = ({ doc }: { doc: DisclosureDoc }) => (
  <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between md:px-5">
    <div className="flex gap-3">
      <FileText className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
      <div>
        <p className="font-medium">{doc.title}</p>
        {doc.description && (
          <p className="mt-0.5 text-sm text-muted-foreground">{doc.description}</p>
        )}
      </div>
    </div>
    <div className="flex shrink-0 gap-2 pl-8 sm:pl-0">
      <a href={doc.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-outline h-9 px-3">
        <ExternalLink className="h-4 w-4" aria-hidden /> View
      </a>
      <a
        href={doc.pdfUrl}
        download
        className="btn-outline h-9 px-3"
        aria-label={`Download ${doc.title}`}
      >
        <Download className="h-4 w-4" aria-hidden />
      </a>
    </div>
  </li>
);

const Pending = ({ label }: { label?: string }) => (
  <li className="p-4 text-sm text-muted-foreground md:px-5">
    {label ? `${label}: ` : ""}Document will be uploaded soon.
  </li>
);

const CbseDisclosure = () => {
  const { content } = useContent();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");

  const requested = params.get("category") as DisclosureCategoryId | null;
  const active: DisclosureCategoryId = disclosureCategories.some((c) => c.id === requested)
    ? (requested as DisclosureCategoryId)
    : "general";
  const focusDoc = params.get("doc");

  useEffect(() => {
    if (!focusDoc) return;
    const raf = requestAnimationFrame(() =>
      document.getElementById(`doc-${slug(focusDoc)}`)?.scrollIntoView({ block: "center" }),
    );
    return () => cancelAnimationFrame(raf);
  }, [focusDoc, active]);

  const q = query.trim().toLowerCase();
  const matches = (d: DisclosureDoc) =>
    !q || d.title.toLowerCase().includes(q) || d.description.toLowerCase().includes(q);

  const searchResults = q ? content.documents.filter(matches) : [];

  const categoryDocs = content.documents.filter((d) => d.category === active);
  const activeLabel = disclosureCategories.find((c) => c.id === active)!.label;

  return (
    <SiteLayout>
      <PageHeader
        title="CBSE Mandatory Public Disclosure"
        breadcrumb="CBSE Disclosure"
        intro="Affiliation certificates, government approvals and other documents published as required by the Central Board of Secondary Education."
      />

      <section className="py-12 md:py-16">
        <div className="container grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documents"
                aria-label="Search documents"
                className="h-10 w-full rounded-md border border-input bg-white pl-9 pr-3 text-sm outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10"
              />
            </div>
            <nav aria-label="Disclosure categories" className="mt-4">
              <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
                {disclosureCategories.map((c) => (
                  <li key={c.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setParams({ category: c.id });
                      }}
                      aria-current={!q && active === c.id ? "true" : undefined}
                      className={cn(
                        "w-full rounded-md px-3 py-2 text-left text-sm font-medium transition-colors",
                        !q && active === c.id
                          ? "bg-primary text-white"
                          : "text-foreground/80 hover:bg-accent hover:text-primary",
                      )}
                    >
                      {c.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div>
            {q ? (
              <>
                <h2 className="text-2xl font-semibold">Search results</h2>
                <ul className="mt-5 divide-y divide-border rounded-lg border border-border">
                  {searchResults.length === 0 ? (
                    <li className="p-5 text-sm text-muted-foreground">No documents match “{query}”.</li>
                  ) : (
                    searchResults.map((d) => <DocRow key={d.id} doc={d} />)
                  )}
                </ul>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-semibold">{activeLabel}</h2>
                {active === "general" ? (
                  <div className="mt-5 space-y-6">
                    {generalInfoSubcategories.map((sub) => {
                      const docs = categoryDocs.filter((d) => d.subcategory === sub);
                      return (
                        <div
                          key={sub}
                          id={`doc-${slug(sub)}`}
                          className={cn(
                            "scroll-mt-32 rounded-lg border border-border",
                            focusDoc === sub && "ring-2 ring-primary/30",
                          )}
                        >
                          <h3 className="border-b border-border bg-secondary px-4 py-3 font-sans text-sm font-semibold md:px-5">
                            {sub}
                          </h3>
                          <ul className="divide-y divide-border">
                            {docs.length === 0 ? <Pending /> : docs.map((d) => <DocRow key={d.id} doc={d} />)}
                          </ul>
                        </div>
                      );
                    })}
                    {categoryDocs.some((d) => !generalInfoSubcategories.includes(d.subcategory as never)) && (
                      <div className="rounded-lg border border-border">
                        <h3 className="border-b border-border bg-secondary px-4 py-3 font-sans text-sm font-semibold md:px-5">
                          Other documents
                        </h3>
                        <ul className="divide-y divide-border">
                          {categoryDocs
                            .filter((d) => !generalInfoSubcategories.includes(d.subcategory as never))
                            .map((d) => (
                              <DocRow key={d.id} doc={d} />
                            ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <ul className="mt-5 divide-y divide-border rounded-lg border border-border">
                    {categoryDocs.length === 0 ? <Pending /> : categoryDocs.map((d) => <DocRow key={d.id} doc={d} />)}
                  </ul>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default CbseDisclosure;
