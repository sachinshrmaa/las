import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to top on page change, or to the #section in the URL. */
const ScrollManager = () => {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    // Wait a frame so the new page has rendered its sections.
    const raf = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash, search]);

  return null;
};

export default ScrollManager;
