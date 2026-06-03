import { CITIES, PRICES, PROPERTY_TYPES } from "@/data/constants";
import { MapPin, Search } from "lucide-react";

export default function HeroSearchInline() {
  return (
    <form
      action="/listings"
      className="bg-white/95 backdrop-blur-sm rounded-lg p-5 grid md:grid-cols-5 gap-3"
    >
      <div className="md:col-span-2 relative">
        <input
          type="text"
          name="s"
          placeholder="Keywords..."
          className="w-full border border-border rounded px-4 py-3 pr-10 text-sm focus:outline-none focus:border-primary"
        />
        <MapPin size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-primary" />
      </div>
      <select
        name="type"
        className="border border-border rounded px-3 py-3 text-sm focus:outline-none focus:border-primary bg-white"
        defaultValue=""
      >
        <option value="">Property Type</option>
        {PROPERTY_TYPES.map((t) => (
          <option key={t} value={t.toLowerCase()}>
            {t}
          </option>
        ))}
      </select>
      <select
        name="minprice"
        className="border border-border rounded px-3 py-3 text-sm focus:outline-none focus:border-primary bg-white"
        defaultValue=""
      >
        <option value="">Min Price</option>
        {PRICES.slice(0, 8).map((p) => (
          <option key={p} value={p}>
            ${p}
          </option>
        ))}
      </select>
      <button type="submit" className="btn-theme">
        <Search size={18} />
        Search
      </button>
      <select
        name="city"
        className="md:col-span-5 border border-border rounded px-3 py-3 text-sm focus:outline-none focus:border-primary bg-white"
        defaultValue=""
      >
        <option value="">All Cities</option>
        {CITIES.map((c) => (
          <option key={c} value={c.toLowerCase().replace(/\s+/g, "-")}>
            {c}
          </option>
        ))}
      </select>
    </form>
  );
}
