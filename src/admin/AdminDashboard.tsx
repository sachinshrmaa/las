import { useRef, useState, type ReactNode } from "react";
import { Link, Navigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  CalendarDays,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Loader2,
  LogOut,
  Megaphone,
  Plus,
  Trash2,
} from "lucide-react";
import AdminShell from "./AdminShell";
import { signOut, useAdminSession } from "./useAdminSession";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { formatDate, useContent } from "@/hooks/use-content";
import {
  createDocument,
  createEventItem,
  createGalleryItem,
  createNewsItem,
  deleteDocument,
  deleteEventItem,
  deleteGalleryItem,
  deleteNewsItem,
  uploadDisclosurePdf,
  uploadEventImage,
  uploadGalleryImage,
  uploadNoticePdf,
} from "@/lib/contentStore";
import {
  DISCLOSURE_PATH,
  disclosureCategories,
  generalInfoSubcategories,
  type DisclosureCategoryId,
} from "@/data/site";

const MAX_PDF_MB = 10;
const MAX_IMAGE_MB = 5;
const today = () => new Date().toISOString().slice(0, 10);

const selectClass =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function checkFile(file: File | null, kind: "pdf" | "image") {
  if (!file) return;
  const maxMb = kind === "pdf" ? MAX_PDF_MB : MAX_IMAGE_MB;
  if (kind === "pdf" && file.type !== "application/pdf") throw new Error("Please choose a PDF file.");
  if (kind === "image" && !file.type.startsWith("image/")) throw new Error("Please choose an image file.");
  if (file.size > maxMb * 1024 * 1024) throw new Error(`File is larger than ${maxMb} MB.`);
}

/** Runs an admin action with a busy flag, toasts, and a content refresh. */
function useAction() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<unknown>, success: string) => {
    setBusy(true);
    try {
      await fn();
      await queryClient.invalidateQueries({ queryKey: ["content"] });
      toast({ title: success });
      return true;
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: err instanceof Error ? err.message : String(err),
        variant: "destructive",
      });
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { busy, run };
}

const Panel = ({ form, list }: { form: ReactNode; list: ReactNode }) => (
  <div className="grid items-start gap-6 lg:grid-cols-[380px_1fr]">
    <div className="rounded-lg border border-border bg-white p-5 lg:sticky lg:top-6">{form}</div>
    <div className="rounded-lg border border-border bg-white">{list}</div>
  </div>
);

const FormTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-4 font-sans text-base font-semibold">{children}</h2>
);

const ListHeader = ({ title, count }: { title: string; count: number }) => (
  <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
    <h2 className="font-sans text-base font-semibold">{title}</h2>
    <span className="text-sm text-muted-foreground">{count} total</span>
  </div>
);

const Empty = ({ children }: { children: ReactNode }) => (
  <p className="px-5 py-10 text-center text-sm text-muted-foreground">{children}</p>
);

const DeleteButton = ({ label, onConfirm, disabled }: { label: string; onConfirm: () => void; disabled?: boolean }) => (
  <Button
    type="button"
    variant="ghost"
    size="icon"
    disabled={disabled}
    aria-label={`Delete ${label}`}
    className="shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
    onClick={() => {
      if (window.confirm(`Delete “${label}”? This cannot be undone.`)) onConfirm();
    }}
  >
    <Trash2 className="h-4 w-4" />
  </Button>
);

const SubmitButton = ({ busy, children }: { busy: boolean; children: ReactNode }) => (
  <Button type="submit" disabled={busy} className="h-10 w-full gap-2">
    {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
    {children}
  </Button>
);

const Field = ({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) => (
  <div className="space-y-1.5">
    <Label htmlFor={id}>{label}</Label>
    {children}
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

// ---------------------------------------------------------------------------

const NoticesTab = () => {
  const { content } = useContent();
  const { busy, run } = useAction();
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today());
  const notices = [...content.news].sort((a, b) => b.date.localeCompare(a.date));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0] ?? null;
    const ok = await run(async () => {
      checkFile(file, "pdf");
      const link = file ? await uploadNoticePdf(file) : null;
      await createNewsItem({ title: title.trim(), date, link });
    }, "Notice published");
    if (ok) {
      setTitle("");
      setDate(today());
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <Panel
      form={
        <form onSubmit={submit} className="space-y-4">
          <FormTitle>Add a notice</FormTitle>
          <Field id="n-title" label="Notice text *">
            <Textarea id="n-title" required maxLength={300} rows={3} value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field id="n-date" label="Date *">
            <Input id="n-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field id="n-file" label="Attachment (optional)" hint={`PDF, up to ${MAX_PDF_MB} MB`}>
            <Input id="n-file" ref={fileRef} type="file" accept="application/pdf" />
          </Field>
          <SubmitButton busy={busy}>Publish notice</SubmitButton>
        </form>
      }
      list={
        <>
          <ListHeader title="Notices" count={notices.length} />
          {notices.length === 0 ? (
            <Empty>No notices yet.</Empty>
          ) : (
            <ul className="divide-y divide-border">
              {notices.map((n) => (
                <li key={n.id} className="flex items-start gap-4 px-5 py-3.5">
                  <time className="w-24 shrink-0 pt-0.5 text-sm text-muted-foreground">{formatDate(n.date)}</time>
                  <div className="flex-1 text-sm">
                    <p>{n.title}</p>
                    {n.link && (
                      <a href={n.link} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary">
                        <FileText className="h-3.5 w-3.5" aria-hidden /> Attachment
                      </a>
                    )}
                  </div>
                  <DeleteButton
                    label={n.title}
                    disabled={busy}
                    onConfirm={() => run(() => deleteNewsItem(n.id, n.link), "Notice deleted")}
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      }
    />
  );
};

const EventsTab = () => {
  const { content } = useContent();
  const { busy, run } = useAction();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ title: "", date: today(), location: "", description: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const events = [...content.events].sort((a, b) => b.date.localeCompare(a.date));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0] ?? null;
    const ok = await run(async () => {
      checkFile(file, "image");
      const image = file ? await uploadEventImage(file) : null;
      await createEventItem({
        title: form.title.trim(),
        date: form.date,
        location: form.location.trim() || "School Campus",
        description: form.description.trim() || null,
        image,
      });
    }, "Event added");
    if (ok) {
      setForm({ title: "", date: today(), location: "", description: "" });
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <Panel
      form={
        <form onSubmit={submit} className="space-y-4">
          <FormTitle>Add an event</FormTitle>
          <Field id="e-title" label="Event name *">
            <Input id="e-title" required maxLength={150} value={form.title} onChange={set("title")} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field id="e-date" label="Date *">
              <Input id="e-date" type="date" required value={form.date} onChange={set("date")} />
            </Field>
            <Field id="e-loc" label="Venue">
              <Input id="e-loc" maxLength={100} placeholder="School Campus" value={form.location} onChange={set("location")} />
            </Field>
          </div>
          <Field id="e-desc" label="Short description">
            <Textarea id="e-desc" rows={3} maxLength={400} value={form.description} onChange={set("description")} />
          </Field>
          <Field id="e-img" label="Photo (optional)" hint={`JPG or PNG, up to ${MAX_IMAGE_MB} MB`}>
            <Input id="e-img" ref={fileRef} type="file" accept="image/*" />
          </Field>
          <SubmitButton busy={busy}>Add event</SubmitButton>
        </form>
      }
      list={
        <>
          <ListHeader title="Events" count={events.length} />
          {events.length === 0 ? (
            <Empty>No events yet.</Empty>
          ) : (
            <ul className="divide-y divide-border">
              {events.map((ev) => (
                <li key={ev.id} className="flex items-start gap-4 px-5 py-3.5">
                  {ev.image ? (
                    <img src={ev.image} alt="" className="h-12 w-16 shrink-0 rounded object-cover" />
                  ) : (
                    <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded bg-muted text-muted-foreground">
                      <CalendarDays className="h-5 w-5" aria-hidden />
                    </span>
                  )}
                  <div className="flex-1 text-sm">
                    <p className="font-medium">{ev.title}</p>
                    <p className="text-muted-foreground">
                      {formatDate(ev.date)} · {ev.location}
                    </p>
                  </div>
                  <DeleteButton
                    label={ev.title}
                    disabled={busy}
                    onConfirm={() => run(() => deleteEventItem(ev.id, ev.image), "Event deleted")}
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      }
    />
  );
};

const GalleryTab = () => {
  const { content } = useContent();
  const { busy, run } = useAction();
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0] ?? null;
    const ok = await run(async () => {
      if (!file) throw new Error("Please choose a photo.");
      checkFile(file, "image");
      const src = await uploadGalleryImage(file);
      await createGalleryItem({ title: title.trim(), desc: desc.trim(), src });
    }, "Photo uploaded");
    if (ok) {
      setTitle("");
      setDesc("");
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <Panel
      form={
        <form onSubmit={submit} className="space-y-4">
          <FormTitle>Upload a photo</FormTitle>
          <Field id="g-file" label="Photo *" hint={`JPG or PNG, up to ${MAX_IMAGE_MB} MB`}>
            <Input id="g-file" ref={fileRef} type="file" accept="image/*" required />
          </Field>
          <Field id="g-title" label="Caption *">
            <Input id="g-title" required maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field id="g-desc" label="Description">
            <Textarea id="g-desc" rows={2} maxLength={300} value={desc} onChange={(e) => setDesc(e.target.value)} />
          </Field>
          <SubmitButton busy={busy}>Upload photo</SubmitButton>
        </form>
      }
      list={
        <>
          <ListHeader title="Gallery" count={content.gallery.length} />
          {content.gallery.length === 0 ? (
            <Empty>No photos yet. The public gallery shows campus photos until you upload some.</Empty>
          ) : (
            <ul className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
              {content.gallery.map((g) => (
                <li key={g.id} className="overflow-hidden rounded-md border border-border">
                  <img src={g.src} alt={g.title} className="aspect-[4/3] w-full object-cover" />
                  <div className="flex items-start gap-2 p-3">
                    <div className="flex-1 text-sm">
                      <p className="font-medium">{g.title}</p>
                      {g.desc && <p className="line-clamp-2 text-muted-foreground">{g.desc}</p>}
                    </div>
                    <DeleteButton
                      label={g.title}
                      disabled={busy}
                      onConfirm={() => run(() => deleteGalleryItem(g.id, g.src), "Photo deleted")}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      }
    />
  );
};

const DocumentsTab = () => {
  const { content } = useContent();
  const { busy, run } = useAction();
  const fileRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<DisclosureCategoryId>("general");
  const [subcategory, setSubcategory] = useState<string>(generalInfoSubcategories[0]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0] ?? null;
    const ok = await run(async () => {
      if (!file) throw new Error("Please choose a PDF.");
      checkFile(file, "pdf");
      const pdfUrl = await uploadDisclosurePdf(file, category);
      await createDocument({
        title: title.trim(),
        description: description.trim(),
        category,
        subcategory: category === "general" ? subcategory : null,
        pdfUrl,
      });
    }, "Document uploaded");
    if (ok) {
      setTitle("");
      setDescription("");
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <Panel
      form={
        <form onSubmit={submit} className="space-y-4">
          <FormTitle>Upload a CBSE disclosure document</FormTitle>
          <Field id="d-cat" label="Category *">
            <select
              id="d-cat"
              className={selectClass}
              value={category}
              onChange={(e) => setCategory(e.target.value as DisclosureCategoryId)}
            >
              {disclosureCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>
          {category === "general" && (
            <Field id="d-sub" label="Document type *">
              <select id="d-sub" className={selectClass} value={subcategory} onChange={(e) => setSubcategory(e.target.value)}>
                {generalInfoSubcategories.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>
          )}
          <Field id="d-title" label="Title *">
            <Input id="d-title" required maxLength={150} value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field id="d-desc" label="Short description">
            <Textarea id="d-desc" rows={2} maxLength={300} value={description} onChange={(e) => setDescription(e.target.value)} />
          </Field>
          <Field id="d-file" label="PDF file *" hint={`PDF, up to ${MAX_PDF_MB} MB`}>
            <Input id="d-file" ref={fileRef} type="file" accept="application/pdf" required />
          </Field>
          <SubmitButton busy={busy}>Upload document</SubmitButton>
        </form>
      }
      list={
        <>
          <ListHeader title="Documents" count={content.documents.length} />
          {disclosureCategories.map((c) => {
            const docs = content.documents.filter((d) => d.category === c.id);
            return (
              <div key={c.id} className="border-b border-border last:border-b-0">
                <h3 className="bg-secondary px-5 py-2 font-sans text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {c.label} <span className="font-normal">({docs.length})</span>
                </h3>
                {docs.length === 0 ? (
                  <p className="px-5 py-3 text-sm text-muted-foreground">No documents.</p>
                ) : (
                  <ul className="divide-y divide-border">
                    {docs.map((d) => (
                      <li key={d.id} className="flex items-start gap-3 px-5 py-3">
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                        <div className="flex-1 text-sm">
                          <p className="font-medium">{d.title}</p>
                          {d.subcategory && <p className="text-xs text-muted-foreground">{d.subcategory}</p>}
                        </div>
                        <a
                          href={d.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${d.title}`}
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-primary"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        <DeleteButton
                          label={d.title}
                          disabled={busy}
                          onConfirm={() => run(() => deleteDocument(d.id, d.pdfUrl), "Document deleted")}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </>
      }
    />
  );
};

// ---------------------------------------------------------------------------

const tabs = [
  { id: "notices", label: "Notices", icon: Megaphone, Component: NoticesTab },
  { id: "events", label: "Events", icon: CalendarDays, Component: EventsTab },
  { id: "gallery", label: "Gallery", icon: ImageIcon, Component: GalleryTab },
  { id: "documents", label: "CBSE Documents", icon: FileText, Component: DocumentsTab },
] as const;

const AdminDashboard = () => {
  const session = useAdminSession();
  const { content, isLoading } = useContent();

  if (session.status === "loading") {
    return (
      <AdminShell>
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" aria-label="Loading" />
        </div>
      </AdminShell>
    );
  }
  if (session.status === "signed-out" || session.status === "unconfigured") {
    return <Navigate to="/admin" replace />;
  }

  const counts: Record<(typeof tabs)[number]["id"], number> = {
    notices: content.news.length,
    events: content.events.length,
    gallery: content.gallery.length,
    documents: content.documents.length,
  };

  return (
    <AdminShell>
      <header className="border-b border-border bg-white">
        <div className="container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/logo.jpeg" alt="" className="h-9 w-9 rounded-full object-cover" />
            <div className="leading-tight">
              <p className="font-serif text-base font-semibold">Little Angel</p>
              <p className="text-xs text-muted-foreground">Admin panel</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" target="_blank" className="btn-outline hidden h-9 px-3 sm:inline-flex">
              <ExternalLink className="h-4 w-4" aria-hidden /> View site
            </Link>
            {session.status === "signed-in" && (
              <>
                <span className="hidden text-sm text-muted-foreground md:inline">{session.email}</span>
                <Button variant="outline" size="sm" className="h-9 gap-2" onClick={() => signOut()}>
                  <LogOut className="h-4 w-4" aria-hidden /> Sign out
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {session.status === "local" && (
        <div className="border-b border-amber-200 bg-amber-50">
          <p className="container py-2.5 text-sm text-amber-900">
            Local preview mode: Supabase is not configured, so changes are saved only in this browser.
          </p>
        </div>
      )}

      <main className="container py-8">
        <h1 className="text-3xl font-semibold">Manage website content</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Changes appear on the website immediately. Disclosure documents show on the{" "}
          <Link to={DISCLOSURE_PATH} target="_blank" className="text-primary hover:underline">
            CBSE Disclosure
          </Link>{" "}
          page.
        </p>

        <Tabs defaultValue="notices" className="mt-6">
          <TabsList className="h-auto flex-wrap justify-start gap-1 bg-white p-1 ring-1 ring-border">
            {tabs.map(({ id, label, icon: Icon }) => (
              <TabsTrigger
                key={id}
                value={id}
                className="gap-2 px-3 py-2 data-[state=active]:bg-primary data-[state=active]:text-white"
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
                <span className="rounded-full bg-black/5 px-1.5 text-xs tabular-nums">
                  {isLoading ? "…" : counts[id]}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map(({ id, Component }) => (
            <TabsContent key={id} value={id} className="mt-6">
              <Component />
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </AdminShell>
  );
};

export default AdminDashboard;
