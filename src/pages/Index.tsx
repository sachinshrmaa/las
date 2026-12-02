import { Link } from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  BookOpen,
  CalendarDays,
  FileCheck2,
  FlaskConical,
  IndianRupee,
  Megaphone,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import { Section, SectionHeading } from "@/components/layout/Section";
import CtaBand from "@/components/layout/CtaBand";
import LeaderPortrait from "@/components/LeaderPortrait";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DISCLOSURE_PATH, school } from "@/data/site";
import { founder, principal } from "@/data/leaders";
import { faqs } from "@/data/faqs";
import { formatDate, useContent } from "@/hooks/use-content";
import { stages } from "@/data/academics";
import campusImg from "@/assets/gallery-campus.jpg";
import classroomImg from "@/assets/gallery-classroom.jpg";
import labImg from "@/assets/gallery-lab.jpg";
import libraryImg from "@/assets/gallery-library.jpg";
import sportsImg from "@/assets/gallery-sports.jpg";

const quickLinks = [
  { label: "Admissions", href: "/admissions", icon: Users },
  { label: "Fee Structure", href: "/admissions#fees", icon: IndianRupee },
  { label: "Academic Calendar", href: "/academics#calendar", icon: CalendarDays },
  { label: "Notice Board", href: "/notices", icon: Megaphone },
  { label: "CBSE Disclosure", href: DISCLOSURE_PATH, icon: FileCheck2 },
  { label: "Contact Office", href: "/contact", icon: Phone },
];

const facts = [
  { value: String(school.founded), label: "Established" },
  { value: "Nursery – XII", label: "Classes offered" },
  { value: "PCM · PCB", label: "Senior Secondary Science" },
  { value: "CBSE", label: "Affiliated board" },
];

const facilities = [
  { title: "Classrooms", href: "/infrastructure#classrooms", img: classroomImg },
  { title: "Composite Labs", href: "/infrastructure#labs", img: labImg },
  { title: "Library", href: "/infrastructure#library", img: libraryImg },
  { title: "Playground", href: "/infrastructure#playground", img: sportsImg },
];

const CornerAccent = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden
    className={className}
  >
    {/* Burgundy corner wedge */}
    <path
      d="M7 4H35L44 13V41L7 4Z"
      fill="#7C222B"
      stroke="#D4BA7F"
      strokeOpacity="0.85"
      strokeWidth="1.2"
    />
    {/* Outer thin gold hairline */}
    <path
      d="M4 1H36L47 12V44"
      stroke="#D4BA7F"
      strokeOpacity="0.5"
      strokeWidth="1"
    />
    {/* Inner chamfer border */}
    <path
      d="M0 8L40 48"
      stroke="#D4BA7F"
      strokeOpacity="0.9"
      strokeWidth="1.5"
    />
  </svg>
);

const Hero = () => (
  <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-slate-950 lg:min-h-[min(56.25vw,calc(100vh-108px))]">
    <img
      src="/Little-Angel-School.png"
      alt="Little Angel Senior Secondary School campus in Nandok, East Sikkim"
      className="absolute inset-0 -z-10 h-full w-full object-cover object-[75%_center] md:object-center"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
    <div className="w-full px-5 py-12 sm:px-10 sm:py-14 lg:px-[5%] lg:py-[6%]">
      <div className="relative w-full max-w-[650px] lg:max-w-[54%]">
        {/* Outer gold hairline edges */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-[7px] -left-[7px] right-[36px] h-px bg-[#D4BA7F]/50"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -top-[7px] -left-[7px] bottom-[36px] w-px bg-[#D4BA7F]/50"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-[36px] -right-[7px] -bottom-[7px] w-px bg-[#D4BA7F]/50"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-[7px] left-[36px] -right-[7px] h-px bg-[#D4BA7F]/50"
        />

        {/* Chamfered dark translucent glass box */}
        <div
          className="bg-[#111D27]/70 px-6 py-7 shadow-2xl shadow-black/35 backdrop-blur-[2px] sm:px-10 sm:py-9"
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 40px 100%, 0 calc(100% - 40px))",
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC78E]">
            CBSE affiliated · Since {school.founded}
          </p>
          <div className="mt-3 h-[1.5px] w-12 bg-[#DFC78E]" aria-hidden />
          <h1 className="mt-5 text-3xl font-semibold leading-[1.12] text-[#F8F6F1] sm:text-5xl lg:text-[3.25rem]">
            Where dreams take root,
            <span className="mt-1 block font-semibold italic text-[#DFC78E]">
              and futures take shape.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E6E9ED] sm:text-[17px]">
            Nestled in the serene hills of Nandok, Sikkim, we believe quality
            education should be within every child&apos;s reach — nurturing
            knowledge, character and limitless possibilities.
          </p>
          <div className="mt-6 border-t border-[#D4BA7F]/30 pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC78E]/90 sm:text-xs">
              English Medium · Nursery to XII · Science Stream at +2
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="btn border border-[#A43A45]/60 bg-[#7C222B] text-white hover:bg-[#8E2832]"
              >
                Explore Our School <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/admissions"
                className="btn border border-[#D4BA7F]/80 bg-black/25 text-white hover:border-[#DFC78E] hover:bg-[#D4BA7F]/15"
              >
                Admissions 2026–27
              </Link>
            </div>
          </div>
        </div>

        {/* Inner gold border straight edges */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 right-[40px] h-[1.5px] bg-[#D4BA7F]/90"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-[40px] right-0 bottom-0 w-[1.5px] bg-[#D4BA7F]/90"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-[40px] right-0 h-[1.5px] bg-[#D4BA7F]/90"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 bottom-[40px] left-0 w-[1.5px] bg-[#D4BA7F]/90"
        />

        {/* Chamfered corner frames & burgundy wedges */}
        <CornerAccent className="pointer-events-none absolute -top-[8px] -right-[8px] h-12 w-12" />
        <CornerAccent className="pointer-events-none absolute -bottom-[8px] -left-[8px] h-12 w-12 rotate-180" />
      </div>
    </div>
  </section>
);

const NoticeTicker = () => {
  const { content } = useContent();
  const items = content.news.slice(0, 6);
  if (items.length === 0) return null;

  return (
    <div className="border-b border-border bg-white">
      <div className="container flex items-stretch">
        <Link
          to="/notices"
          className="flex shrink-0 items-center gap-2 bg-primary px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white"
        >
          <Megaphone className="h-4 w-4" aria-hidden /> Latest
        </Link>
        <div className="relative flex-1 overflow-hidden">
          <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
            {[...items, ...items].map((n, i) => (
              <Link
                key={`${n.id}-${i}`}
                to="/notices"
                aria-hidden={i >= items.length}
                tabIndex={i >= items.length ? -1 : undefined}
                className="flex items-center gap-2 whitespace-nowrap px-6 py-3 text-sm text-foreground/80 hover:text-primary"
              >
                <span className="text-xs font-medium text-muted-foreground">
                  {formatDate(n.date, { day: "numeric", month: "short" })}
                </span>
                {n.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const QuickLinks = () => (
  <div className="container mt-10">
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
      {quickLinks.map(({ label, href, icon: Icon }) => (
        <li key={label} className="bg-white">
          <Link
            to={href}
            className="group flex h-full items-center gap-3 px-4 py-4 text-sm font-medium hover:bg-accent"
          >
            <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            <span className="group-hover:text-primary">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Welcome = () => (
  <Section>
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <p className="eyebrow">Welcome</p>
        <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
          A school built for the children of its community
        </h2>
        <div className="prose-school mt-5 text-base leading-relaxed text-muted-foreground">
          <p>
            Little Angel Senior Secondary School was founded in {school.founded} in the
            village of Nandok to bring quality English-medium education to the
            doorstep of rural families.
          </p>
          <p>
            Today we teach students from Nursery to Class XII, including Science
            at the Senior Secondary level, while staying true to our founding
            belief: financial limitations should never stand in the way of
            learning.
          </p>
        </div>
        <Link to="/about" className="btn-outline mt-7">
          Read our story <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <img
          src={campusImg}
          alt="School campus"
          className="col-span-2 aspect-[16/9] w-full rounded-lg object-cover"
          loading="lazy"
        />
        {facts.map((f) => (
          <div key={f.label} className="rounded-lg border border-border p-4">
            <p className="font-serif text-2xl font-semibold text-primary">{f.value}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {f.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

const NoticesAndEvents = () => {
  const { content } = useContent();
  const notices = content.news.slice(0, 5);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = content.events.filter((e) => e.date >= today);
  const events = (upcoming.length > 0 ? upcoming : content.events).slice(0, 3);

  return (
    <Section id="notices" tone="muted">
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <SectionHeading
            eyebrow="Notice Board"
            title="Latest notices"
            className="mb-6"
            action={
              <Link to="/notices" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                View all <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <ul className="divide-y divide-border rounded-lg border border-border bg-white">
            {notices.length === 0 && (
              <li className="p-5 text-sm text-muted-foreground">No notices at the moment.</li>
            )}
            {notices.map((n) => (
              <li key={n.id} className="flex gap-4 p-4 md:p-5">
                <time
                  dateTime={n.date}
                  className="flex w-14 shrink-0 flex-col items-center rounded-md border border-border py-1.5 text-center leading-none"
                >
                  <span className="font-serif text-xl font-semibold text-primary">
                    {formatDate(n.date, { day: "2-digit" })}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {formatDate(n.date, { month: "short" })}
                  </span>
                </time>
                <div className="flex-1 self-center text-[15px] leading-snug">
                  {n.link ? (
                    <a href={n.link} target="_blank" rel="noreferrer" className="hover:text-primary">
                      {n.title}
                    </a>
                  ) : (
                    n.title
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <SectionHeading
            eyebrow="Calendar"
            title="Upcoming events"
            className="mb-6"
            action={
              <Link to="/campus-life#events" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                All events <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <ul className="space-y-3">
            {events.length === 0 && (
              <li className="rounded-lg border border-border bg-white p-5 text-sm text-muted-foreground">
                No upcoming events.
              </li>
            )}
            {events.map((e) => (
              <li key={e.id} className="rounded-lg border border-border bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {formatDate(e.date, { weekday: "short", day: "numeric", month: "long" })}
                </p>
                <p className="mt-1.5 font-medium">{e.title}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" aria-hidden /> {e.location}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};

const Messages = () => (
  <Section>
    <SectionHeading eyebrow="Leadership" title="Messages from our leadership" />
    <div className="grid gap-6 md:grid-cols-2">
      {[founder, principal].map((leader) => (
        <article
          key={leader.id}
          className="grid gap-5 rounded-lg border border-border p-5 sm:grid-cols-[140px_1fr] md:p-6"
        >
          <LeaderPortrait leader={leader} className="max-w-[140px]" />
          <div className="flex flex-col">
            <p className="eyebrow">{leader.role}'s Message</p>
            <blockquote className="mt-3 font-serif text-xl leading-snug text-foreground">
              “{leader.excerpt}”
            </blockquote>
            <p className="mt-3 text-sm text-muted-foreground">
              {leader.name}, {leader.role}
            </p>
            <Link
              to={`/about#${leader.id}`}
              className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary"
            >
              Read full message <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

const AcademicsPreview = () => (
  <Section tone="muted">
    <SectionHeading
      eyebrow="Academics"
      title="Learning at every stage"
      intro="A CBSE curriculum that grows with your child, from play-based early years to board examination preparation."
      action={
        <Link to="/academics" className="btn-outline">
          Explore academics
        </Link>
      }
    />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stages.map((s) => (
        <Link
          key={s.id}
          to={`/academics#${s.id}`}
          className="group rounded-lg border border-border bg-white p-6 transition-colors hover:border-primary/40"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {s.classes}
          </p>
          <h3 className="mt-2 text-xl font-semibold group-hover:text-primary">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
        </Link>
      ))}
    </div>
  </Section>
);

const Facilities = () => (
  <Section>
    <SectionHeading
      eyebrow="Campus"
      title="Facilities for learning and growth"
      action={
        <Link to="/infrastructure" className="btn-outline">
          View infrastructure
        </Link>
      }
    />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {facilities.map((f) => (
        <Link key={f.title} to={f.href} className="group block">
          <div className="overflow-hidden rounded-lg">
            <img
              src={f.img}
              alt=""
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <p className="mt-3 flex items-center justify-between font-medium group-hover:text-primary">
            {f.title} <ArrowRight className="h-4 w-4 opacity-50" aria-hidden />
          </p>
        </Link>
      ))}
    </div>
    <div className="mt-10 grid gap-4 md:grid-cols-3">
      {[
        { icon: BedDouble, title: "Supervised hostel", text: "Separate, safe boarding with resident wardens.", href: "/campus-life#hostel" },
        { icon: FlaskConical, title: "Science stream", text: "PCM and PCB at Senior Secondary level.", href: "/academics#senior-secondary" },
        { icon: ShieldCheck, title: "Inclusive by design", text: "Fee concessions for deserving students.", href: "/admissions#scholarships" },
      ].map(({ icon: Icon, title, text, href }) => (
        <Link key={title} to={href} className="flex gap-4 rounded-lg bg-secondary p-5 hover:bg-accent">
          <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <span>
            <span className="block font-medium">{title}</span>
            <span className="mt-0.5 block text-sm text-muted-foreground">{text}</span>
          </span>
        </Link>
      ))}
    </div>
  </Section>
);

const Faq = () => (
  <Section id="faq" tone="muted">
    <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Frequently asked questions</h2>
        <p className="mt-3 text-muted-foreground">
          Answers to common questions from parents. Can't find what you need?
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            Contact the office
          </Link>
          <Link to="/admissions" className="btn-outline">
            <BookOpen className="h-4 w-4" aria-hidden /> Admissions
          </Link>
        </div>
      </div>
      <Accordion type="single" collapsible className="rounded-lg border border-border bg-white px-5">
        {faqs.map((f, i) => (
          <AccordionItem key={f.q} value={`faq-${i}`} className="last:border-b-0">
            <AccordionTrigger className="text-left text-[15px] font-medium hover:no-underline hover:text-primary">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </Section>
);

export default function Index() {
  return (
    <SiteLayout>
      <Hero />
      <NoticeTicker />
      <QuickLinks />
      <Welcome />
      <NoticesAndEvents />
      <Messages />
      <AcademicsPreview />
      <Facilities />
      <Faq />
      <CtaBand />
    </SiteLayout>
  );
}
