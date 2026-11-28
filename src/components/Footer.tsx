import { Link } from "react-router-dom";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { DISCLOSURE_PATH, school } from "@/data/site";

const columns = [
  {
    heading: "About",
    links: [
      { label: "About the School", href: "/about" },
      { label: "Founder's Message", href: "/about#founders-message" },
      { label: "Principal's Message", href: "/about#principals-message" },
      { label: "Faculty & Staff", href: "/about#faculty" },
      { label: "Alumni", href: "/alumni" },
    ],
  },
  {
    heading: "For Parents",
    links: [
      { label: "Admissions", href: "/admissions" },
      { label: "Fee Structure", href: "/admissions#fees" },
      { label: "Academic Calendar", href: "/academics#calendar" },
      { label: "Notice Board", href: "/notices" },
      { label: "CBSE Disclosure", href: DISCLOSURE_PATH },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Academics", href: "/academics" },
      { label: "Campus Life", href: "/campus-life" },
      { label: "Infrastructure", href: "/infrastructure" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

const Footer = () => (
  <footer className="bg-[hsl(222_30%_12%)] text-[13.5px] text-slate-400">
    <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
      <div>
        <div className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="" className="h-11 w-11 rounded-full object-cover" />
          <div className="leading-tight">
            <p className="font-serif text-lg font-semibold text-white">{school.shortName}</p>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              {school.tagline}
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-xs leading-relaxed">
          Quality English-medium education for rural families since {school.founded}.
          Affiliated to {school.board}, New Delhi.
        </p>
        <div className="mt-5 flex gap-2">
          {[
            { label: "Facebook", href: school.social.facebook, Icon: Facebook },
            { label: "Instagram", href: school.social.instagram, Icon: Instagram },
            { label: "YouTube", href: school.social.youtube, Icon: Youtube },
          ].map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 hover:border-white/30 hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {columns.map((col) => (
        <div key={col.heading}>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white">
            {col.heading}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {col.links.map((l) => (
              <li key={l.label}>
                <Link to={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white">
          Contact
        </h2>
        <ul className="mt-4 space-y-3">
          <li className="flex gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {school.address}
          </li>
          <li className="flex gap-2.5">
            <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="hover:text-white">
              {school.phone}
            </a>
          </li>
          <li className="flex gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <a href={`mailto:${school.email}`} className="break-all hover:text-white">
              {school.email}
            </a>
          </li>
          <li className="flex gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {school.officeHours}
          </li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="container flex flex-col gap-2 py-5 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} {school.name}. All rights reserved.
        </span>
        <span>
          Designed and developed by{" "}
          <a
            href="https://stipill.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 underline-offset-2 hover:text-white hover:underline"
          >
            Stipill Solutions and Services
          </a>
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
