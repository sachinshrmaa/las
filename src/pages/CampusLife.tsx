import { Link } from "react-router-dom";
import { CalendarDays, CheckCircle2, MapPin } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/layout/Section";
import CtaBand from "@/components/layout/CtaBand";
import { facilities } from "@/data/infrastructure";
import { formatDate, useContent } from "@/hooks/use-content";

const hostel = facilities.find((f) => f.id === "hostel")!;

const hostelLife = [
  "Separate hostels for boys and girls with resident wardens",
  "Fixed daily routine with supervised study hours",
  "Nutritious meals prepared on campus",
  "Regular communication with parents",
  "Weekend recreation, games and cultural activities",
  "Basic medical care and first aid",
];

const CampusLife = () => {
  const { content } = useContent();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = content.events.filter((e) => e.date >= today);
  const past = content.events.filter((e) => e.date < today).reverse();

  return (
    <SiteLayout>
      <PageHeader
        title="Campus Life"
        intro="Learning at Little Angel goes beyond the classroom — through celebrations, competitions, sports and life in the hostel."
        sections={[
          { label: "Events", id: "events" },
          { label: "Hostel", id: "hostel" },
        ]}
      />

      <Section id="events">
        <SectionHeading
          eyebrow="What's happening"
          title="Events"
          action={
            <Link to="/gallery" className="btn-outline">
              Photo gallery
            </Link>
          }
        />
        {content.events.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
            Events will be listed here soon.
          </p>
        ) : (
          <div className="space-y-10">
            {[
              { label: "Upcoming", items: upcoming },
              { label: "Past events", items: past },
            ]
              .filter((g) => g.items.length > 0)
              .map((group) => (
                <div key={group.label}>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.label}
                  </h3>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((e) => (
                      <li key={e.id} className="overflow-hidden rounded-lg border border-border">
                        {e.image && (
                          <img src={e.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                        )}
                        <div className="p-5">
                          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                            {formatDate(e.date, { day: "numeric", month: "long", year: "numeric" })}
                          </p>
                          <p className="mt-2 text-lg font-medium leading-snug">{e.title}</p>
                          {e.description && (
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{e.description}</p>
                          )}
                          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5" aria-hidden /> {e.location}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        )}
      </Section>

      <Section id="hostel" tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <img src={hostel.img} alt="Hostel" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
          <div>
            <p className="eyebrow">Boarding</p>
            <h2 className="mt-2 text-3xl font-semibold">Hostel</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Students from distant villages and other states live on campus in a
              safe, disciplined and caring environment. The hostel routine balances
              study, rest, meals and recreation.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {hostelLife.map((p) => (
                <li key={p} className="flex gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden /> {p}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary mt-7">
              Ask about hostel admission
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand />
    </SiteLayout>
  );
};

export default CampusLife;
