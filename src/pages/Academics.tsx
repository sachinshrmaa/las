import { Link } from "react-router-dom";
import { CheckCircle2, FileText } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/layout/Section";
import CtaBand from "@/components/layout/CtaBand";
import { stages } from "@/data/academics";
import { DISCLOSURE_PATH } from "@/data/site";
import { useContent } from "@/hooks/use-content";
import type { DisclosureCategoryId } from "@/data/site";

const calendar = [
  { period: "April", activity: "New session begins · Orientation for parents" },
  { period: "May – June", activity: "Summer vacation" },
  { period: "September", activity: "Half-yearly examinations" },
  { period: "October – November", activity: "Autumn break · Annual sports meet" },
  { period: "December – January", activity: "Winter vacation" },
  { period: "February – March", activity: "Annual examinations · CBSE board exams" },
];

const DocLinks = ({ category, empty }: { category: DisclosureCategoryId; empty: string }) => {
  const { content } = useContent();
  const docs = content.documents.filter((d) => d.category === category);

  if (docs.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border p-5 text-sm text-muted-foreground">
        {empty}
      </p>
    );
  }
  return (
    <ul className="divide-y divide-border rounded-lg border border-border">
      {docs.map((d) => (
        <li key={d.id}>
          <a
            href={d.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-4 text-sm font-medium hover:bg-accent hover:text-primary"
          >
            <FileText className="h-4 w-4 text-primary" aria-hidden /> {d.title}
          </a>
        </li>
      ))}
    </ul>
  );
};

const Academics = () => (
  <SiteLayout>
    <PageHeader
      title="Academics"
      intro="A CBSE curriculum delivered in English medium, from Nursery to Class XII, with the Science stream at the Senior Secondary level."
      sections={[
        ...stages.map((s) => ({ label: s.title, id: s.id })),
        { label: "Academic Calendar", id: "calendar" },
        { label: "Results", id: "results" },
      ]}
    />

    {stages.map((s, i) => (
      <Section key={s.id} id={s.id} tone={i % 2 === 1 ? "muted" : "white"}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">{s.classes}</p>
            <h2 className="mt-2 text-3xl font-semibold">{s.title}</h2>
            <p className="mt-3 text-muted-foreground">{s.summary}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {s.points.map((p) => (
              <li key={p} className="flex gap-3 rounded-lg border border-border bg-white p-4 text-sm leading-relaxed">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    ))}

    <Section id="calendar">
      <SectionHeading
        eyebrow="Session 2026–27"
        title="Academic calendar"
        intro="An overview of the school year. Exact dates are shared in the detailed calendar and on the notice board."
      />
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Month</th>
                <th scope="col" className="px-5 py-3 font-semibold">Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {calendar.map((row) => (
                <tr key={row.period}>
                  <td className="whitespace-nowrap px-5 py-3.5 font-medium">{row.period}</td>
                  <td className="px-5 py-3.5 text-muted-foreground">{row.activity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold">Detailed calendar</h3>
          <div className="mt-3">
            <DocLinks category="calendar" empty="The detailed academic calendar PDF will be published here soon." />
          </div>
        </div>
      </div>
    </Section>

    <Section id="results" tone="muted">
      <SectionHeading
        eyebrow="Board results"
        title="Results"
        intro="Class X and Class XII CBSE board results are published here and in the CBSE Disclosure section."
        action={
          <Link to={`${DISCLOSURE_PATH}?category=results`} className="btn-outline bg-white">
            View in CBSE Disclosure
          </Link>
        }
      />
      <DocLinks category="results" empty="Result documents will be published here after the board results are declared." />
    </Section>

    <CtaBand />
  </SiteLayout>
);

export default Academics;
