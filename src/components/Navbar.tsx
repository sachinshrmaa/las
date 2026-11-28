import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Facebook,
  Instagram,
  Mail,
  Menu,
  Phone,
  X,
  Youtube,
} from "lucide-react";
import { navItems, school, type NavItem } from "@/data/site";
import { cn } from "@/lib/utils";

const socials = [
  { label: "Facebook", href: school.social.facebook, icon: Facebook },
  { label: "Instagram", href: school.social.instagram, icon: Instagram },
  { label: "YouTube", href: school.social.youtube, icon: Youtube },
];

const telHref = `tel:${school.phone.replace(/\s/g, "")}`;

const isActive = (pathname: string, item: NavItem) =>
  pathname === item.href || pathname.startsWith(`${item.href}/`);

const TopBar = () => (
  <div className="hidden border-b border-border bg-secondary text-xs text-muted-foreground md:block">
    <div className="container flex h-9 items-center justify-between">
      <div className="flex items-center gap-5">
        <a href={telHref} className="inline-flex items-center gap-1.5 hover:text-primary">
          <Phone className="h-3.5 w-3.5" aria-hidden /> {school.phone}
        </a>
        <a
          href={`mailto:${school.email}`}
          className="inline-flex items-center gap-1.5 hover:text-primary"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden /> {school.email}
        </a>
      </div>
      <div className="flex items-center gap-4">
        <Link to="/notices" className="hover:text-primary">
          Notice Board
        </Link>
        <Link to="/gallery" className="hover:text-primary">
          Gallery
        </Link>
        <Link to="/contact" className="hover:text-primary">
          Contact
        </Link>
        <span className="h-3.5 w-px bg-border" aria-hidden />
        <div className="flex items-center gap-1">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex h-6 w-6 items-center justify-center rounded hover:text-primary"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Brand = () => (
  <Link to="/" className="flex shrink-0 items-center gap-3" aria-label={`${school.name} home`}>
    <img
      src="/logo.jpeg"
      alt=""
      className="h-11 w-11 rounded-full object-cover ring-1 ring-border md:h-12 md:w-12"
    />
    <span className="leading-tight">
      <span className="block font-serif text-lg font-semibold text-foreground md:text-xl">
        {school.shortName}
      </span>
      <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {school.tagline}
      </span>
    </span>
  </Link>
);

const DesktopItem = ({
  item,
  active,
  alignRight,
}: {
  item: NavItem;
  active: boolean;
  alignRight: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.search, location.hash]);

  const linkClass = cn(
    "inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-[14px] font-medium transition-colors",
    active ? "text-primary" : "text-foreground/80 hover:text-primary",
  );

  if (!item.children) {
    return (
      <li>
        <Link to={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        className={linkClass}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}
        <ChevronDown
          className={cn("h-3.5 w-3.5 opacity-60 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {active && (
        <span className="pointer-events-none absolute inset-x-2.5 -bottom-[14px] h-0.5 bg-primary" aria-hidden />
      )}
      {open && (
        <div
          className={cn(
            "absolute top-full z-50 pt-3",
            alignRight ? "right-0" : "left-0",
          )}
        >
          <ul className="min-w-[240px] rounded-lg border border-border bg-white p-2 shadow-lg shadow-black/5">
            <li>
              <Link
                to={item.href}
                className="block rounded-md px-3 py-2 text-sm font-semibold text-primary hover:bg-accent"
              >
                {item.label} overview
              </Link>
            </li>
            <li className="my-1 h-px bg-border" aria-hidden />
            {item.children.map((child) => (
              <li key={child.label}>
                <Link
                  to={child.href}
                  className="block rounded-md px-3 py-2 text-sm text-foreground/80 hover:bg-accent hover:text-primary"
                >
                  {child.label}
                </Link>
                {child.children && (
                  <ul className="mb-1 ml-3 border-l border-border pl-2">
                    {child.children.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          to={sub.href}
                          className="block rounded-md px-3 py-1.5 text-[13px] text-muted-foreground hover:bg-accent hover:text-primary"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};

const MobileMenu = ({ onClose }: { onClose: () => void }) => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-border bg-white xl:hidden">
      <ul className="container space-y-1 py-4">
        <li>
          <Link to="/" onClick={onClose} className="block rounded-md px-3 py-3 font-medium">
            Home
          </Link>
        </li>
        {navItems.map((item) => (
          <li key={item.label} className="border-t border-border/60">
            {item.children ? (
              <>
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-md px-3 py-3 text-left font-medium"
                  aria-expanded={expanded === item.label}
                  onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-muted-foreground transition-transform",
                      expanded === item.label && "rotate-180",
                    )}
                    aria-hidden
                  />
                </button>
                {expanded === item.label && (
                  <ul className="mb-2 ml-3 space-y-0.5 border-l border-border pl-3">
                    <li>
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className="block py-2 text-sm font-semibold text-primary"
                      >
                        {item.label} overview
                      </Link>
                    </li>
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          to={child.href}
                          onClick={onClose}
                          className="block py-2 text-sm text-foreground/80"
                        >
                          {child.label}
                        </Link>
                        {child.children && (
                          <ul className="ml-3 border-l border-border pl-3">
                            {child.children.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  to={sub.href}
                                  onClick={onClose}
                                  className="block py-1.5 text-[13px] text-muted-foreground"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <Link to={item.href} onClick={onClose} className="block rounded-md px-3 py-3 font-medium">
                {item.label}
              </Link>
            )}
          </li>
        ))}
        <li className="border-t border-border/60">
          <Link to="/notices" onClick={onClose} className="block rounded-md px-3 py-3 font-medium">
            Notice Board
          </Link>
        </li>
        <li className="border-t border-border/60">
          <Link to="/contact" onClick={onClose} className="block rounded-md px-3 py-3 font-medium">
            Contact
          </Link>
        </li>
        <li className="grid grid-cols-2 gap-3 pt-4">
          <a href={telHref} className="btn-outline">
            <Phone className="h-4 w-4" aria-hidden /> Call
          </a>
          <Link to="/admissions" onClick={onClose} className="btn-primary">
            Apply Now
          </Link>
        </li>
      </ul>
    </div>
  );
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container flex h-[72px] items-center justify-between gap-4">
          <Brand />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center">
              {navItems.map((item, i) => (
                <DesktopItem
                  key={item.label}
                  item={item}
                  active={isActive(pathname, item)}
                  alignRight={i >= navItems.length - 2}
                />
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/admissions" className="btn-primary hidden h-10 whitespace-nowrap px-4 sm:inline-flex">
              Apply Now
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border xl:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      </header>
    </>
  );
};

export default Navbar;
