import { FileText } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { formatDate, useContent } from "@/hooks/use-content";

const Notices = () => {
  const { content } = useContent();
  const notices = [...content.news].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <SiteLayout>
      <PageHeader
        title="Notice Board"
        intro="Circulars, announcements and important dates for parents and students."
      />
      <Section>
        <ul className="divide-y divide-border rounded-lg border border-border">
          {notices.length === 0 && (
            <li className="p-6 text-sm text-muted-foreground">There are no notices at the moment.</li>
          )}
          {notices.map((n) => (
            <li key={n.id} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:gap-6">
              <time dateTime={n.date} className="w-32 shrink-0 text-sm font-medium text-primary">
                {formatDate(n.date)}
              </time>
              <p className="flex-1">{n.title}</p>
              {n.link && (
                <a
                  href={n.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  <FileText className="h-4 w-4" aria-hidden /> View
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </SiteLayout>
  );
};

export default Notices;
