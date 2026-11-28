import { useEffect, type ReactNode } from "react";

/** Minimal wrapper for admin screens; keeps them out of search engines. */
const AdminShell = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const prevTitle = document.title;
    document.title = "Admin · Little Angel";
    return () => {
      meta.remove();
      document.title = prevTitle;
    };
  }, []);

  return <div className="min-h-screen bg-secondary">{children}</div>;
};

export default AdminShell;
