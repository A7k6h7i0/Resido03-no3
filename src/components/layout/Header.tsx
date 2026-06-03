"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Home,
  Menu,
  PlusCircle,
  User,
  X,
} from "lucide-react";

const navItems = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Home Layout 1", href: "/" },
      { label: "Home Layout 2", href: "/home-2" },
      { label: "Home Layout 3", href: "/home-3" },
    ],
  },
  {
    label: "Listings",
    href: "/listings",
    children: [
      { label: "Grid With Sidebar", href: "/listings" },
      { label: "Grid Full Width", href: "/listings?view=grid" },
      { label: "List View", href: "/listings?view=list" },
    ],
  },
  {
    label: "Features",
    href: "#",
    children: [
      { label: "Single Property", href: "/listings/resort-valley-ocs" },
      { label: "Agents List", href: "/agents" },
      { label: "Single Agent", href: "/agents/adam-d-okraar" },
      { label: "Agencies List", href: "/agencies" },
      { label: "Compare Listings", href: "/compare" },
    ],
  },
  {
    label: "Pages",
    href: "#",
    children: [
      { label: "Blog List", href: "/blog" },
      { label: "Pricing", href: "/pricing" },
      { label: "Locations", href: "/locations" },
      { label: "Contacts", href: "/contact" },
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,0.08)] py-2" : "shadow-[0_2px_10px_rgba(0,0,0,0.04)] py-3"
      }`}
    >
      <div className="container-resido">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Home className="text-white" size={20} />
            </div>
            <span className="text-heading font-bold text-xl tracking-tight">Resido</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-4 py-2 text-[15px] font-medium rounded transition-colors ${
                    pathname === item.href
                      ? "text-primary"
                      : "text-heading hover:text-primary"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown size={14} />}
                </Link>

                <AnimatePresence>
                  {item.children && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 min-w-[220px] bg-white rounded-md shadow-[0_10px_40px_rgba(0,0,0,0.12)] border border-border/50 py-2 mt-1"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-2.5 text-sm text-body hover:text-primary hover:bg-primary-light/50 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/listings"
              className="flex items-center gap-2 text-primary font-semibold text-sm hover:opacity-80 transition-opacity"
            >
              <PlusCircle size={18} />
              Add Property
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 text-heading font-medium text-sm hover:text-primary transition-colors"
            >
              <User size={16} />
              Sign In
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 text-heading"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border/50 bg-white overflow-hidden"
          >
            <div className="container-resido py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className="flex items-center justify-between w-full px-3 py-3 text-heading font-medium"
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}
                      />
                    )}
                  </button>
                  {item.children && openDropdown === item.label && (
                    <div className="pl-4 pb-2 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-2 text-sm text-body hover:text-primary"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 flex flex-col gap-2 border-t border-border/50">
                <Link href="/listings" className="btn-theme text-center">
                  Add Property
                </Link>
                <Link href="/contact" className="btn-outline text-center">
                  Sign In
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
