import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-padding bg-section flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h1 className="text-[120px] font-bold text-primary/20 leading-none mb-4">404</h1>
        <h2 className="text-heading text-2xl font-semibold mb-3">Page Not Found</h2>
        <p className="text-body mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed or is temporarily unavailable.
        </p>
        <Link href="/" className="btn-theme inline-flex">
          <Home size={18} />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
