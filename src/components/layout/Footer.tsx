import Link from "next/link";
import {
  Globe,
  Home,
  Link2,
  Mail,
  MapPin,
  Phone,
  Share2,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-footer text-white/80 mt-auto">
      <div className="container-resido py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <Home className="text-white" size={20} />
              </div>
              <span className="text-white font-bold text-xl">Resido</span>
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              Resido is a premium real estate listing & directory platform helping you find
              accessible homes to rent and buy worldwide.
            </p>
            <div className="flex items-center gap-3">
              {[Share2, Globe, Link2, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <Icon size={16} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-5">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                4789 Melrose Avenue, Los Angeles, CA 90029
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary shrink-0" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary shrink-0" />
                info@resido.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-5">Property Types</h4>
            <ul className="space-y-2.5 text-sm">
              {["Apartment", "Condos", "Villas", "House", "Studios", "Offices"].map(
                (type) => (
                  <li key={type}>
                    <Link
                      href={`/listings?type=${type.toLowerCase()}`}
                      className="hover:text-primary transition-colors"
                    >
                      {type}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About Us", href: "/contact" },
                { label: "Listings", href: "/listings" },
                { label: "Agents", href: "/agents" },
                { label: "Pricing", href: "/pricing" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-resido py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p>© {new Date().getFullYear()} Resido. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
