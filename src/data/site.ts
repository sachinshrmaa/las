export const school = {
  name: "Little Angel Senior Secondary School",
  shortName: "Little Angel",
  tagline: "Senior Secondary School",
  founded: 1997,
  board: "CBSE",
  address: "Village Nandok, District Office Road, India",
  phone: "+91 98765 43210",
  email: "office@littleangel.edu.in",
  officeHours: "Mon – Sat, 8:30 AM – 3:30 PM",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
};

export type NavChild = { label: string; href: string; children?: NavChild[] };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const DISCLOSURE_PATH = "/cbse-disclosure";

export const disclosureCategories = [
  { id: "general", label: "General Information" },
  { id: "results", label: "Results & Academics" },
  { id: "staff", label: "Staff" },
  { id: "infrastructure", label: "School Infrastructure" },
  { id: "fees", label: "Fee Structure" },
  { id: "calendar", label: "Academic Calendar" },
] as const;

export type DisclosureCategoryId = (typeof disclosureCategories)[number]["id"];

export const generalInfoSubcategories = [
  "Affiliation",
  "School Management",
  "State Department NOC",
  "Fire Safety Certificate",
  "Sanitation Certificate",
] as const;

const disclosureHref = (id: DisclosureCategoryId) =>
  `${DISCLOSURE_PATH}?category=${id}`;

export const navItems: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About the School", href: "/about#about-school" },
      { label: "Our Legacy", href: "/about#legacy" },
      { label: "Vision & Mission", href: "/about#vision-mission" },
      { label: "Our Philosophy", href: "/about#philosophy" },
      { label: "Founder's Message", href: "/about#founders-message" },
      { label: "Principal's Message", href: "/about#principals-message" },
      { label: "Faculty & Staff", href: "/about#faculty" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Pre-Primary", href: "/academics#pre-primary" },
      { label: "Primary", href: "/academics#primary" },
      { label: "Secondary", href: "/academics#secondary" },
      { label: "Senior Secondary", href: "/academics#senior-secondary" },
      { label: "Academic Calendar", href: "/academics#calendar" },
      { label: "Results", href: "/academics#results" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      { label: "Admission Process", href: "/admissions#process" },
      { label: "Eligibility Criteria", href: "/admissions#eligibility" },
      { label: "Fee Structure", href: "/admissions#fees" },
      { label: "Scholarships", href: "/admissions#scholarships" },
    ],
  },
  {
    label: "Campus Life",
    href: "/campus-life",
    children: [
      { label: "Events", href: "/campus-life#events" },
      { label: "Hostel", href: "/campus-life#hostel" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    label: "Infrastructure",
    href: "/infrastructure",
    children: [
      { label: "Classrooms", href: "/infrastructure#classrooms" },
      { label: "Composite Labs", href: "/infrastructure#labs" },
      { label: "Multipurpose Hall", href: "/infrastructure#hall" },
      { label: "Playground", href: "/infrastructure#playground" },
      { label: "Library", href: "/infrastructure#library" },
      { label: "Hostel", href: "/infrastructure#hostel" },
    ],
  },
  { label: "Alumni", href: "/alumni" },
  {
    label: "CBSE Disclosure",
    href: DISCLOSURE_PATH,
    children: [
      {
        label: "General Information",
        href: disclosureHref("general"),
        children: generalInfoSubcategories.map((sub) => ({
          label: sub,
          href: `${disclosureHref("general")}&doc=${encodeURIComponent(sub)}`,
        })),
      },
      { label: "Results & Academics", href: disclosureHref("results") },
      { label: "Staff", href: disclosureHref("staff") },
      { label: "School Infrastructure", href: disclosureHref("infrastructure") },
      { label: "Fee Structure", href: disclosureHref("fees") },
      { label: "Academic Calendar", href: disclosureHref("calendar") },
    ],
  },
];
