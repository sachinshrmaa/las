import { CheckCircle2 } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import CtaBand from "@/components/layout/CtaBand";
import { facilities } from "@/data/infrastructure";
import { cn } from "@/lib/utils";

const Infrastructure = () => (
  <SiteLayout>
    <PageHeader
      title="Infrastructure"
      intro="A safe, well-maintained campus with the facilities our students need to learn, play and grow."
      sections={facilities.map((f) => ({ label: f.title, id: f.id }))}
    />
    {facilities.map((f, i) => (
      <Section key={f.id} id={f.id} tone={i % 2 === 1 ? "muted" : "white"}>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <img
            src={f.img}
            alt={f.title}
            loading="lazy"
            className={cn("aspect-[4/3] w-full rounded-lg object-cover", i % 2 === 1 && "lg:order-2")}
          />
          <div>
            <p className="eyebrow">Facility</p>
            <h2 className="mt-2 text-3xl font-semibold">{f.title}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{f.text}</p>
            <ul className="mt-6 space-y-2.5">
              {f.points.map((p) => (
                <li key={p} className="flex gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    ))}
    <CtaBand title="See the campus for yourself" text="Parents are welcome to visit the school during office hours. Call ahead to schedule a guided tour." />
  </SiteLayout>
);

export default Infrastructure;
