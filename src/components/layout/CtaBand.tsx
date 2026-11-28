import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { school } from "@/data/site";

const CtaBand = ({
  title = "Begin your child's journey with us",
  text = "Admissions are open for Nursery to Class XII. Visit the campus or speak to our admissions office.",
}: {
  title?: string;
  text?: string;
}) => (
  <section className="bg-primary text-primary-foreground">
    <div className="container flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-14">
      <div className="max-w-xl">
        <h2 className="text-2xl font-semibold text-white md:text-3xl">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/80 md:text-base">{text}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/admissions" className="btn-light">
          Apply for Admission
        </Link>
        <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="btn-ghost-light">
          <Phone className="h-4 w-4" aria-hidden /> Call the Office
        </a>
      </div>
    </div>
  </section>
);

export default CtaBand;
