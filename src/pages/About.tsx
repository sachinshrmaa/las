import { Quote } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/layout/Section";
import CtaBand from "@/components/layout/CtaBand";
import LeaderPortrait from "@/components/LeaderPortrait";
import { founder, principal, type Leader } from "@/data/leaders";
import { school } from "@/data/site";

const mission = [
  "To provide affordable and accessible English-medium education in a rural setting.",
  "To uphold the founding principle that financial limitations should never hinder learning.",
  "To deliver quality education up to Senior Secondary level, including Science streams.",
  "To support first-generation learners with care, discipline, and academic guidance.",
  "To create a learning environment grounded in values, responsibility, and respect.",
  "To carry forward the Founder's vision through committed and ethical leadership.",
];

const staffGroups = [
  { title: "Pre-Primary & Primary", text: "Caring class teachers trained in activity-based early learning." },
  { title: "Secondary & Senior Secondary", text: "Subject specialists in Science, Mathematics, Languages and Social Science." },
  { title: "Co-curricular", text: "Teachers for physical education, art, music and computer education." },
  { title: "Administration & Support", text: "Office, accounts, hostel wardens and support staff who keep the campus running." },
];

const MessageBlock = ({ leader, tone }: { leader: Leader; tone: "white" | "muted" }) => (
  <Section id={leader.id} tone={tone}>
    <div className="grid gap-10 md:grid-cols-[240px_1fr] lg:gap-14">
      <div>
        <LeaderPortrait leader={leader} className="max-w-[240px]" />
        <p className="mt-4 font-medium">{leader.name}</p>
        <p className="text-sm text-muted-foreground">{leader.role}</p>
      </div>
      <div>
        <p className="eyebrow">{leader.role}'s Message</p>
        <h2 className="mt-2 text-3xl font-semibold">Message from the {leader.role}</h2>
        <div className="mt-6 flex gap-4">
          <Quote className="h-8 w-8 shrink-0 text-primary/30" aria-hidden />
          <p className="font-serif text-xl leading-snug">{leader.excerpt}</p>
        </div>
        <div className="prose-school mt-6 max-w-3xl leading-relaxed text-muted-foreground">
          {leader.message.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  </Section>
);

const About = () => (
  <SiteLayout>
    <PageHeader
      title="About the School"
      breadcrumb="About"
      intro={`Since ${school.founded}, Little Angel Senior Secondary School has worked to make quality English-medium education accessible, affordable and meaningful for rural families.`}
      sections={[
        { label: "About the School", id: "about-school" },
        { label: "Legacy", id: "legacy" },
        { label: "Vision & Mission", id: "vision-mission" },
        { label: "Philosophy", id: "philosophy" },
        { label: "Founder's Message", id: "founders-message" },
        { label: "Principal's Message", id: "principals-message" },
        { label: "Faculty & Staff", id: "faculty" },
      ]}
    />

    <Section id="about-school">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-2 text-3xl font-semibold">About the School</h2>
          <img
            src="/la.jpeg"
            alt="School building"
            className="mt-6 aspect-[4/3] w-full rounded-lg object-cover"
            loading="lazy"
          />
        </div>
        <div className="prose-school leading-relaxed text-muted-foreground">
          <p>
            Little Angel Senior Secondary School was founded in 1997 in the quiet
            rural village of Nandok, at a time when access to quality education
            was limited not by ability, but by geography and circumstance. The
            village had no proper road connectivity, few educational options, and
            no English-medium private school. For many families dependent on
            agriculture, education beyond the basics felt distant and uncertain.
          </p>
          <p>
            The school began with a clear purpose: to bring quality English-medium
            education to the doorstep of a rural community, making learning
            accessible, affordable, and meaningful. What started as a modest
            initiative gradually grew with the trust of parents, the commitment
            of teachers, and the aspirations of students.
          </p>
          <p>
            Over the years, the institution has evolved into a Senior Secondary
            School, now offering Science education at the Senior Secondary level
            (PCM/PCB). Students from different states have also chosen this
            school as a place to learn, grow, and complete their education,
            adding diversity to a campus deeply rooted in rural values.
          </p>
          <p>
            Despite this growth, the school has never moved away from its
            founding belief: education must remain inclusive. Supporting students
            from economically weaker sections through fee concessions, including
            full fee waivers in deserving cases, continues to be an integral part
            of the school's identity.
          </p>
        </div>
      </div>
    </Section>

    <Section id="legacy" tone="muted">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow">Since {school.founded}</p>
          <h2 className="mt-2 text-3xl font-semibold">Our Legacy</h2>
          <p className="mt-6 border-l-2 border-primary pl-5 font-serif text-xl leading-snug">
            The legacy lives on, not as memory, but as purpose.
          </p>
        </div>
        <div className="prose-school leading-relaxed text-muted-foreground">
          <p>
            Our legacy is not defined by buildings or numbers. It is defined by
            access, belief, and continuity.
          </p>
          <p>
            The Founder of the school belonged to this very village and
            experienced firsthand the struggle of seeking good education from a
            rural background. That lived experience shaped a lifelong conviction:
            no child should be limited by where they are born or what they can
            afford. From this belief emerged a school that dared to imagine
            first-generation English-medium learners rising from a remote village.
          </p>
          <p>
            For years, the institution quietly carried this responsibility:
            educating children, supporting families, and offering opportunities
            where none existed before. Many students studied here with dignity and
            support, some with complete fee concessions, not as beneficiaries of
            charity but as rightful learners.
          </p>
          <p>
            With the passing of the Founder, the responsibility of carrying this
            vision forward has passed to the next generation. The school continues
            under the stewardship of the Founder's family, with an unwavering
            commitment to preserve the original values while guiding the
            institution through changing educational needs.
          </p>
        </div>
      </div>
    </Section>

    <Section id="vision-mission">
      <SectionHeading eyebrow="Purpose" title="Vision & Mission" />
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-lg border border-border p-7">
          <h3 className="text-2xl font-semibold">Our Vision</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            To nurture confident, capable, and compassionate learners by providing
            quality education rooted in equity, integrity, and opportunity,
            ensuring that students from rural backgrounds can stand equal in a
            wider world.
          </p>
        </article>
        <article className="rounded-lg border border-border p-7">
          <h3 className="text-2xl font-semibold">Our Mission</h3>
          <ol className="mt-4 space-y-3 text-muted-foreground">
            {mission.map((m, i) => (
              <li key={m} className="flex gap-3 leading-relaxed">
                <span className="font-serif font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
                {m}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </Section>

    <Section id="philosophy" tone="muted">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow">How we teach</p>
          <h2 className="mt-2 text-3xl font-semibold">Our Philosophy</h2>
        </div>
        <div className="prose-school leading-relaxed text-muted-foreground">
          <p>
            We believe that education is not merely the delivery of curriculum,
            but the steady building of confidence, character, and clarity of
            thought, especially for children coming from rural and
            first-generation learning backgrounds.
          </p>
          <p>
            In a community where many students are the first in their families to
            experience English-medium education, we recognise that learning is as
            much emotional as it is academic. Our approach therefore emphasises
            patience, encouragement, and discipline, allowing students to grow at
            a pace that strengthens understanding rather than pressure.
          </p>
          <p>
            We believe that affordability and quality must coexist, and that
            access to education should never depend on economic privilege. Every
            child who walks into our classrooms carries potential, and it is our
            responsibility to create an environment where that potential is
            recognised, guided, and nurtured.
          </p>
          <p>
            Above all, we believe education should prepare students not only for
            examinations, but for life, with values that foster responsibility,
            resilience, and respect for society.
          </p>
        </div>
      </div>
    </Section>

    <MessageBlock leader={founder} tone="white" />
    <MessageBlock leader={principal} tone="muted" />

    <Section id="faculty">
      <SectionHeading
        eyebrow="Our people"
        title="Faculty & Staff"
        intro="Qualified, caring teachers and staff who know every student by name. The full staff list is available in the CBSE Disclosure section."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {staffGroups.map((g) => (
          <div key={g.title} className="rounded-lg border border-border p-6">
            <h3 className="font-sans text-base font-semibold">{g.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.text}</p>
          </div>
        ))}
      </div>
    </Section>

    <CtaBand />
  </SiteLayout>
);

export default About;
