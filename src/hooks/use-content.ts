import { useQuery } from "@tanstack/react-query";
import { defaultContent, fetchContentStore } from "@/lib/contentStore";

/** Notices, events, gallery and disclosure documents (admin-managed). */
export function useContent() {
  const query = useQuery({
    queryKey: ["content"],
    queryFn: fetchContentStore,
    staleTime: 5 * 60 * 1000,
  });
  return { ...query, content: query.data ?? defaultContent };
}

export function formatDate(iso: string, opts?: Intl.DateTimeFormatOptions) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(
    "en-IN",
    opts ?? { day: "numeric", month: "short", year: "numeric" },
  );
}
