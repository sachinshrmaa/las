import { hasSupabaseConfig, supabase } from "@/lib/supabaseClient";
import type { DisclosureCategoryId } from "@/data/site";

/**
 * Content that will be managed from the admin panel (notices, events,
 * gallery photos and CBSE disclosure documents).
 *
 * When Supabase is configured the site reads from the tables in
 * supabase/schema.sql. Otherwise it falls back to localStorage, and then to
 * the defaults below, so the site always renders.
 */

const GALLERY_BUCKET = "gallery";
const DOCUMENTS_BUCKET = "documents";

export type NewsItem = {
  id: string;
  title: string;
  date: string;
  /** Optional link to a PDF or page with the full notice. */
  link?: string | null;
};

export type EventItem = {
  id: string;
  title: string;
  date: string;
  location: string;
  description?: string | null;
  image?: string | null;
};

export type GalleryItem = {
  id: string;
  title: string;
  desc: string;
  src: string;
};

export type DisclosureDoc = {
  id: string;
  title: string;
  description: string;
  category: DisclosureCategoryId;
  /** For "general" documents: Affiliation, School Management, etc. */
  subcategory?: string | null;
  pdfUrl: string;
};

export type ContentStore = {
  news: NewsItem[];
  events: EventItem[];
  gallery: GalleryItem[];
  documents: DisclosureDoc[];
};

export const CONTENT_STORAGE_KEY = "lasss_admin_content_v1";

export const defaultContent: ContentStore = {
  news: [
    {
      id: "n1",
      title: "Admissions open for Nursery to Class XII (Session 2026-27).",
      date: "2026-04-07",
    },
    {
      id: "n2",
      title: "Scholarship test for Classes VI-IX on 20 April 2026.",
      date: "2026-04-06",
    },
    {
      id: "n3",
      title: "Parent-Teacher interaction week starts from 25 April 2026.",
      date: "2026-04-05",
    },
    {
      id: "n4",
      title: "Summer enrichment camp registrations now available.",
      date: "2026-04-04",
    },
  ],
  events: [
    {
      id: "e1",
      title: "Inter-house Quiz Competition",
      date: "2026-04-18",
      location: "Multipurpose Hall",
    },
    {
      id: "e2",
      title: "Annual Sports Meet",
      date: "2026-05-02",
      location: "School Playground",
    },
  ],
  gallery: [],
  documents: [
    {
      id: "d1",
      title: "CBSE Affiliation Letter",
      description:
        "Official affiliation letter issued by the Central Board of Secondary Education.",
      category: "general",
      subcategory: "Affiliation",
      pdfUrl: "/pdfs/affiliation-letter.pdf",
    },
    {
      id: "d2",
      title: "Sanitation Certificate",
      description:
        "Health and sanitation compliance certificate issued by the Block Development Office.",
      category: "general",
      subcategory: "Sanitation Certificate",
      pdfUrl: "/pdfs/SANITATION-CERTIFICATE.pdf",
    },
  ],
};

function canUseStorage() {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false;
  }
}

function normalizeContent(content: Partial<ContentStore>): ContentStore {
  return {
    news: Array.isArray(content.news) ? content.news : defaultContent.news,
    events: Array.isArray(content.events)
      ? content.events
      : defaultContent.events,
    gallery: Array.isArray(content.gallery)
      ? content.gallery
      : defaultContent.gallery,
    documents: Array.isArray(content.documents)
      ? content.documents
      : defaultContent.documents,
  };
}

export function getContentStore(): ContentStore {
  if (!canUseStorage()) return defaultContent;
  try {
    const raw = window.localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return defaultContent;
    return normalizeContent(JSON.parse(raw) as Partial<ContentStore>);
  } catch {
    return defaultContent;
  }
}

export function saveContentStore(content: ContentStore) {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Storage can be full or blocked; nothing else to do on the public site.
  }
}

export function newId(prefix: "n" | "e" | "g" | "d") {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

type DocumentRow = Omit<DisclosureDoc, "pdfUrl"> & { pdf_url: string };

export async function fetchContentStore(): Promise<ContentStore> {
  if (!hasSupabaseConfig || !supabase) {
    return getContentStore();
  }

  const [newsRes, eventsRes, galleryRes, docsRes] = await Promise.all([
    supabase.from("news_items").select("*").order("date", { ascending: false }),
    supabase.from("event_items").select("*").order("date", { ascending: true }),
    supabase
      .from("gallery_items")
      .select("id,title,desc,src")
      .order("created_at", { ascending: false }),
    supabase
      .from("disclosure_documents")
      .select("*")
      .order("created_at", { ascending: true }),
  ]);

  if (newsRes.error || eventsRes.error || galleryRes.error) {
    return getContentStore();
  }

  return normalizeContent({
    news: (newsRes.data ?? []) as NewsItem[],
    events: (eventsRes.data ?? []) as EventItem[],
    gallery: (galleryRes.data ?? []) as GalleryItem[],
    // The documents table may not exist yet on older databases.
    documents: docsRes.error
      ? defaultContent.documents
      : ((docsRes.data ?? []) as DocumentRow[]).map(({ pdf_url, ...d }) => ({
          ...d,
          pdfUrl: pdf_url,
        })),
  });
}

// ---------------------------------------------------------------------------
// Write helpers — used by the upcoming admin panel.
// ---------------------------------------------------------------------------

function fileNameSafe(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9._-]/g, "-");
}

function extractStoragePath(bucket: string, publicUrl: string) {
  const marker = `/storage/v1/object/public/${bucket}/`;
  const markerIndex = publicUrl.indexOf(marker);
  if (markerIndex === -1) return null;
  return decodeURIComponent(publicUrl.slice(markerIndex + marker.length));
}

/** Removes a file from Supabase Storage if the URL points at one of our buckets. */
async function removeStoredFile(url: string | null | undefined) {
  if (!url || !supabase) return;
  for (const bucket of [GALLERY_BUCKET, DOCUMENTS_BUCKET]) {
    const path = extractStoragePath(bucket, url);
    if (path) {
      await supabase.storage.from(bucket).remove([path]);
      return;
    }
  }
}

function readAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

async function uploadToBucket(bucket: string, folder: string, file: File) {
  // Local preview mode (no Supabase): keep the file inline.
  if (!hasSupabaseConfig || !supabase) return readAsDataUrl(file);

  const extension = file.name.split(".").pop()?.toLowerCase() || "bin";
  const safeName = fileNameSafe(file.name.replace(/\.[^.]+$/, "")).slice(0, 60);
  const filePath = `${folder}/${Date.now()}-${safeName}.${extension}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, { upsert: false, contentType: file.type || undefined });
  if (error) throw error;

  return supabase.storage.from(bucket).getPublicUrl(filePath).data.publicUrl;
}

export const uploadGalleryImage = (file: File) => uploadToBucket(GALLERY_BUCKET, "photos", file);
export const uploadEventImage = (file: File) => uploadToBucket(GALLERY_BUCKET, "events", file);
export const uploadNoticePdf = (file: File) => uploadToBucket(DOCUMENTS_BUCKET, "notices", file);
export const uploadDisclosurePdf = (file: File, category: string) =>
  uploadToBucket(DOCUMENTS_BUCKET, `disclosure/${category}`, file);

export async function createNewsItem(input: Omit<NewsItem, "id">) {
  const item: NewsItem = { id: newId("n"), ...input };
  if (hasSupabaseConfig && supabase) {
    const { error } = await supabase.from("news_items").insert(item);
    if (error) throw error;
    return item;
  }
  const store = getContentStore();
  saveContentStore({ ...store, news: [item, ...store.news] });
  return item;
}

export async function deleteNewsItem(id: string, link?: string | null) {
  if (hasSupabaseConfig && supabase) {
    const { error } = await supabase.from("news_items").delete().eq("id", id);
    if (error) throw error;
    await removeStoredFile(link);
    return;
  }
  const store = getContentStore();
  saveContentStore({ ...store, news: store.news.filter((n) => n.id !== id) });
}

export async function createEventItem(input: Omit<EventItem, "id">) {
  const item: EventItem = { id: newId("e"), ...input };
  if (hasSupabaseConfig && supabase) {
    const { error } = await supabase.from("event_items").insert(item);
    if (error) throw error;
    return item;
  }
  const store = getContentStore();
  saveContentStore({ ...store, events: [item, ...store.events] });
  return item;
}

export async function deleteEventItem(id: string, image?: string | null) {
  if (hasSupabaseConfig && supabase) {
    const { error } = await supabase.from("event_items").delete().eq("id", id);
    if (error) throw error;
    await removeStoredFile(image);
    return;
  }
  const store = getContentStore();
  saveContentStore({
    ...store,
    events: store.events.filter((event) => event.id !== id),
  });
}

export async function createGalleryItem(input: Omit<GalleryItem, "id">) {
  const item: GalleryItem = { id: newId("g"), ...input };
  if (hasSupabaseConfig && supabase) {
    const { error } = await supabase.from("gallery_items").insert(item);
    if (error) throw error;
    return item;
  }
  const store = getContentStore();
  saveContentStore({ ...store, gallery: [item, ...store.gallery] });
  return item;
}

export async function deleteGalleryItem(id: string, src?: string | null) {
  if (hasSupabaseConfig && supabase) {
    const { error } = await supabase.from("gallery_items").delete().eq("id", id);
    if (error) throw error;
    await removeStoredFile(src);
    return;
  }
  const store = getContentStore();
  saveContentStore({
    ...store,
    gallery: store.gallery.filter((g) => g.id !== id),
  });
}

export async function createDocument(input: Omit<DisclosureDoc, "id">) {
  const item: DisclosureDoc = { id: newId("d"), ...input };
  if (hasSupabaseConfig && supabase) {
    const { pdfUrl, ...rest } = item;
    const { error } = await supabase
      .from("disclosure_documents")
      .insert({ ...rest, pdf_url: pdfUrl });
    if (error) throw error;
    return item;
  }
  const store = getContentStore();
  saveContentStore({ ...store, documents: [...store.documents, item] });
  return item;
}

export async function deleteDocument(id: string, pdfUrl?: string | null) {
  if (hasSupabaseConfig && supabase) {
    const { error } = await supabase.from("disclosure_documents").delete().eq("id", id);
    if (error) throw error;
    await removeStoredFile(pdfUrl);
    return;
  }
  const store = getContentStore();
  saveContentStore({ ...store, documents: store.documents.filter((d) => d.id !== id) });
}
