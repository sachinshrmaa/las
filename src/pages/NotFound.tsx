import { Link } from "react-router-dom";
import SiteLayout from "@/components/layout/SiteLayout";

const NotFound = () => (
  <SiteLayout>
    <div className="container py-24 text-center md:py-32">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">Go to home</Link>
        <Link to="/contact" className="btn-outline">Contact the office</Link>
      </div>
    </div>
  </SiteLayout>
);

export default NotFound;
