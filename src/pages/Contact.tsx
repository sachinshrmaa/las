import { useState } from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { school } from "@/data/site";

const details = [
  { icon: MapPin, label: "Address", value: school.address },
  { icon: Phone, label: "Phone", value: school.phone, href: `tel:${school.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: school.email, href: `mailto:${school.email}` },
  { icon: Clock, label: "Office hours", value: school.officeHours },
];

const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    // TODO: send to Supabase / email once the admin panel is in place.
    setTimeout(() => {
      setSubmitting(false);
      toast({ title: "Message sent", description: "Thank you. We will respond as soon as possible." });
      form.reset();
    }, 800);
  };

  return (
    <SiteLayout>
      <PageHeader
        title="Contact Us"
        intro="Questions about admissions, academics, fees or a campus visit? We are happy to help."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-semibold">School office</h2>
            <ul className="mt-6 space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="break-all font-medium hover:text-primary">{value}</a>
                    ) : (
                      <p className="font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-border p-6 md:p-8">
            <h2 className="text-2xl font-semibold">Send a message</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Your name *</Label>
                <Input id="name" name="name" required maxLength={100} autoComplete="name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone number</Label>
                <Input id="phone" name="phone" type="tel" maxLength={15} autoComplete="tel" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email address *</Label>
              <Input id="email" name="email" type="email" required maxLength={255} autoComplete="email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" maxLength={200} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea id="message" name="message" required maxLength={2000} rows={5} />
            </div>
            <Button type="submit" disabled={submitting} className="h-11 w-full gap-2">
              <Send className="h-4 w-4" aria-hidden />
              {submitting ? "Sending…" : "Send message"}
            </Button>
          </form>
        </div>
      </Section>
    </SiteLayout>
  );
};

export default Contact;
