import { Link } from "react-router-dom";
import { GraduationCap, HeartHandshake, Mail } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { school } from "@/data/site";

const Alumni = () => (
  <SiteLayout>
    <PageHeader
      title="Alumni"
      intro="Since 1997, generations of students have passed through our classrooms. We are proud of every one of them and would love to stay in touch."
    />
    <Section>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { icon: GraduationCap, title: "Stay connected", text: "Share where life has taken you — higher studies, careers and achievements." },
          { icon: HeartHandshake, title: "Give back", text: "Mentor current students, speak at school events or support a deserving child." },
          { icon: Mail, title: "Update your details", text: "Write to the school office with your name, batch year and contact details." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-lg border border-border p-6">
            <Icon className="h-6 w-6 text-primary" aria-hidden />
            <h2 className="mt-4 font-sans text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-col gap-4 rounded-lg bg-secondary p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <h2 className="text-2xl font-semibold">Are you a Little Angel alumnus?</h2>
          <p className="mt-1 text-muted-foreground">
            Email us at{" "}
            <a href={`mailto:${school.email}?subject=Alumni%20registration`} className="font-medium text-primary">
              {school.email}
            </a>
          </p>
        </div>
        <Link to="/contact" className="btn-primary">
          Contact the school
        </Link>
      </div>
    </Section>
  </SiteLayout>
);

export default Alumni;
