"use client";

import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";

type ListingsClientProps = {
  view?: string;
  count: number;
};

export default function ListingsClient({ view, count }: ListingsClientProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      <p className="text-body">
        Showing <span className="text-heading font-semibold">{count}</span> properties
      </p>
      <div className="flex items-center gap-2">
        <Link
          href="/listings?view=grid"
          className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-colors ${
            view !== "list"
              ? "bg-primary text-white"
              : "bg-white text-body border border-border hover:border-primary"
          }`}
        >
          <LayoutGrid size={16} />
          Grid
        </Link>
        <Link
          href="/listings?view=list"
          className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-colors ${
            view === "list"
              ? "bg-primary text-white"
              : "bg-white text-body border border-border hover:border-primary"
          }`}
        >
          <List size={16} />
          List
        </Link>
      </div>
    </div>
  );
}
