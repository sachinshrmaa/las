import { useState } from "react";
import { Link } from "react-router-dom";
import { Info, Send } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/layout/Section";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { DISCLOSURE_PATH, school } from "@/data/site";

const classOptions = [
  "Nursery", "LKG", "UKG", "Class I", "Class II", "Class III", "Class IV",
  "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X",
  "Class XI (PCM)", "Class XI (PCB)", "Class XII (PCM)", "Class XII (PCB)",
];

const steps = [
  { title: "Enquiry", desc: "Submit the enquiry form below or visit the school office." },
  { title: "Application form", desc: "Collect and submit the form with the required documents." },
  { title: "Interaction / test", desc: "An age-appropriate interaction or assessment for the student." },
  { title: "Confirmation", desc: "Pay the admission fee to confirm the seat." },
];

const eligibility = [
  { cls: "Nursery", age: "3+ years", note: "As on 31 March of the admission year" },
  { cls: "LKG", age: "4+ years", note: "As on 31 March of the admission year" },
  { cls: "UKG", age: "5+ years", note: "As on 31 March of the admission year" },
  { cls: "Class I", age: "6+ years", note: "As per NEP 2020 guidelines" },
  { cls: "Classes II – IX", age: "Age-appropriate", note: "Report card and Transfer Certificate of previous class" },
  { cls: "Class XI (Science)", age: "—", note: "Class X pass; eligibility based on Science and Mathematics marks" },
];

const documents = [
  "Birth certificate",
  "Aadhaar card of the student and parents",
  "Previous school report card",
  "Transfer Certificate (Class II onwards)",
  "4 recent passport-size photographs",
  "Caste / income certificate (if applicable)",
];

/** Update these amounts once the 2026–27 fee structure is final. */
const fees = [
  { cls: "Nursery – UKG", admission: "TBA", tuition: "TBA", annual: "TBA" },
  { cls: "Classes I – V", admission: "TBA", tuition: "TBA", annual: "TBA" },
  { cls: "Classes VI – VIII", admission: "TBA", tuition: "TBA", annual: "TBA" },
  { cls: "Classes IX – X", admission: "TBA", tuition: "TBA", annual: "TBA" },
  { cls: "Classes XI – XII (Science)", admission: "TBA", tuition: "TBA", annual: "TBA" },
  { cls: "Hostel (optional)", admission: "TBA", tuition: "TBA", annual: "TBA" },
];

const EnquiryForm = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    // TODO: send to Supabase / email once the admin panel is in place.
    setTimeout(() => {
      setSubmitting(false);
      toast({
        title: "Enquiry submitted",
        description: "Thank you. The admissions office will contact you shortly.",
      });
      form.reset();
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-border bg-white p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="parentName">Parent / guardian name *</Label>
          <Input id="parentName" name="parentName" required maxLength={100} autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone number *</Label>
          <Input id="phone" name="phone" type="tel" required maxLength={15} autoComplete="tel" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email address</Label>
        <Input id="email" name="email" type="email" maxLength={255} autoComplete="email" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="studentName">Student name *</Label>
          <Input id="studentName" name="studentName" required maxLength={100} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="classApplied">Class applied for *</Label>
          <select
            id="classApplied"
            name="classApplied"
            required
            defaultValue=""
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="" disabled>
              Select class
            </option>
            {classOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" maxLength={1000} rows={4} />
      </div>
      <Button type="submit" disabled={submitting} className="h-11 w-full gap-2">
        <Send className="h-4 w-4" aria-hidden />
        {submitting ? "Submitting…" : "Submit enquiry"}
      </Button>
    </form>
  );
};

const Admissions = () => (
  <SiteLayout>
    <PageHeader
      title="Admissions"
      intro="Admissions for Session 2026–27 are open from Nursery to Class XII. Here you will find the process, eligibility, fees and scholarship information."
      sections={[
        { label: "Admission Process", id: "process" },
        { label: "Eligibility Criteria", id: "eligibility" },
        { label: "Fee Structure", id: "fees" },
        { label: "Scholarships", id: "scholarships" },
        { label: "Enquiry Form", id: "enquiry" },
      ]}
    />

    <Section id="process">
      <SectionHeading eyebrow="Step by step" title="Admission process" />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-lg border border-border p-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-serif text-sm font-semibold text-white">
              {i + 1}
            </span>
            <h3 className="mt-4 font-sans text-base font-semibold">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </li>
        ))}
      </ol>
    </Section>

    <Section id="eligibility" tone="muted">
      <SectionHeading eyebrow="Who can apply" title="Eligibility criteria" />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="overflow-x-auto rounded-lg border border-border bg-white">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Class</th>
                <th scope="col" className="px-5 py-3 font-semibold">Minimum age</th>
                <th scope="col" className="px-5 py-3 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {eligibility.map((r) => (
                <tr key={r.cls}>
                  <td className="whitespace-nowrap px-5 py-3.5 font-medium">{r.cls}</td>
                  <td className="whitespace-nowrap px-5 py-3.5">{r.age}</td>
                  <td className="px-5 py-3.5 text-muted-foreground">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-lg border border-border bg-white p-6">
          <h3 className="font-sans text-base font-semibold">Documents required</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {documents.map((d) => (
              <li key={d} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>

    <Section id="fees">
      <SectionHeading
        eyebrow="Session 2026–27"
        title="Fee structure"
        intro="All amounts are in Indian Rupees (₹). Tuition fee is charged monthly; annual charges are paid once per session."
      />
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Class</th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">Admission fee (one time)</th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">Tuition fee (monthly)</th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">Annual charges</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {fees.map((f) => (
              <tr key={f.cls}>
                <td className="px-5 py-3.5 font-medium">{f.cls}</td>
                <td className="px-5 py-3.5 text-right tabular-nums">{f.admission}</td>
                <td className="px-5 py-3.5 text-right tabular-nums">{f.tuition}</td>
                <td className="px-5 py-3.5 text-right tabular-nums">{f.annual}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 flex gap-2 text-sm text-muted-foreground">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span>
          Fees for 2026–27 will be updated soon. The official fee document is also available in the{" "}
          <Link to={`${DISCLOSURE_PATH}?category=fees`} className="font-medium text-primary underline-offset-2 hover:underline">
            CBSE Disclosure
          </Link>{" "}
          section.
        </span>
      </p>
    </Section>

    <Section id="scholarships" tone="muted">
      <div className="rounded-lg border-l-4 border-primary bg-white p-6 md:p-8">
        <p className="eyebrow">Scholarships</p>
        <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Scholarships & fee concessions</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          True to our founding belief that no child should be held back by
          finances, the school offers fee concessions for deserving students and
          families from economically weaker sections. Details of the 2026–27
          scholarship scheme will be announced shortly. Please contact the school
          office for more information.
        </p>
      </div>
    </Section>

    <Section id="enquiry">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow">Get started</p>
          <h2 className="mt-2 text-3xl font-semibold">Admission enquiry</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Share a few details and our admissions team will call you back. You
            can also visit the school office during working hours.
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Phone</dt>
              <dd className="font-medium">
                <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="hover:text-primary">{school.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Office hours</dt>
              <dd className="font-medium">{school.officeHours}</dd>
            </div>
          </dl>
        </div>
        <EnquiryForm />
      </div>
    </Section>
  </SiteLayout>
);

export default Admissions;
