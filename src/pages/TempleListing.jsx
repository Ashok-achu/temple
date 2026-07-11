// src/pages/TempleListing.jsx
import { Link, useSearchParams } from "react-router-dom";
import { useMemo, useState, useEffect, useRef } from "react";
import {
  Grid,
  List,
  MapPin,
  SlidersHorizontal,
  X,
  Search,
  ChevronDown,
  Sparkles,
  Filter,
  ArrowUpDown,
} from "lucide-react";
import { sivanTemples } from "../data/sivanTemples";

// ─── Deity config ────────────────────────────────────────────────────────────
const DEITY_META = {
  "Lord Shiva":     { color: "#6366f1", bg: "#eef2ff", symbol: "🔱" },
  "Lord Vishnu":    { color: "#0284c7", bg: "#e0f2fe", symbol: "🪷" },
  "Lord Murugan":   { color: "#d97706", bg: "#fef3c7", symbol: "🌟" },
  "Lord Vinayagar": { color: "#16a34a", bg: "#dcfce7", symbol: "🐘" },
  "Goddess Amman":  { color: "#db2777", bg: "#fce7f3", symbol: "🌸" },
  "Lord Hanuman":   { color: "#ea580c", bg: "#ffedd5", symbol: "🌀" },
  "Sai Baba":       { color: "#7c3aed", bg: "#ede9fe", symbol: "✨" },
  "Krishna":        { color: "#1d4ed8", bg: "#dbeafe", symbol: "🪈" },
  "Rama":           { color: "#047857", bg: "#d1fae5", symbol: "🏹" },
};
const DEFAULT_DEITY_META = { color: "#b45309", bg: "#fef3c7", symbol: "🛕" };

function getDeityMeta(deity) {
  if (!deity) return DEFAULT_DEITY_META;
  for (const key of Object.keys(DEITY_META)) {
    if (deity.toLowerCase().includes(key.toLowerCase().replace("lord ", "").replace("goddess ", "")))
      return DEITY_META[key];
  }
  return DEFAULT_DEITY_META;
}

// ─── Sort options ─────────────────────────────────────────────────────────────
const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "name_asc", label: "Name A–Z" },
  { value: "name_desc", label: "Name Z–A" },
  { value: "district_asc", label: "District A–Z" },
];

// ─── Placeholder temple image ─────────────────────────────────────────────────
function TemplePlaceholder({ deity, name }) {
  const meta = getDeityMeta(deity);
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-3"
      style={{
        background: `linear-gradient(135deg, ${meta.bg} 0%, #fffbf0 60%, #fef9ec 100%)`,
      }}
    >
      <div
        className="text-5xl select-none drop-shadow-sm"
        style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.10))" }}
      >
        {meta.symbol}
      </div>
      <div
        className="text-xs font-semibold tracking-widest uppercase opacity-50"
        style={{ color: meta.color, letterSpacing: "0.18em" }}
      >
        {deity || "Temple"}
      </div>
    </div>
  );
}

// ─── Deity badge ──────────────────────────────────────────────────────────────
function DeityBadge({ deity }) {
  const meta = getDeityMeta(deity);
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide"
      style={{ background: meta.bg, color: meta.color }}
    >
      <span>{meta.symbol}</span>
      {deity || "Temple"}
    </span>
  );
}

// ─── Animated card wrapper ────────────────────────────────────────────────────
function FadeCard({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(22px)",
        transition: `opacity 0.48s ease ${delay}ms, transform 0.48s cubic-bezier(.22,.97,.58,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Temple Card (Grid) ───────────────────────────────────────────────────────
function TempleCard({ temple, index }) {
  const [imgError, setImgError] = useState(false);

  return (
    <FadeCard delay={Math.min(index * 45, 300)}>
      <Link
        to={`/temple/${temple.slug || temple.id}`}
        className="group block bg-white rounded-3xl overflow-hidden border border-amber-100 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-400"
        style={{ transition: "box-shadow 0.35s ease, transform 0.35s cubic-bezier(.22,.97,.58,1)" }}
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden bg-amber-50">
          {!imgError ? (
            <img
              src={temple.image || "/images/Shiva.png"}
              alt={temple.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImgError(true)}
            />
          ) : (
            <TemplePlaceholder deity={temple.deity} name={temple.name} />
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

          {/* Badges */}
          <div className="absolute top-3.5 left-3.5 flex gap-2 flex-wrap">
            <DeityBadge deity={temple.deity} />
            {temple.category && (
              <span className="bg-white/90 backdrop-blur-sm text-amber-700 px-2.5 py-1 rounded-full text-xs font-semibold border border-amber-200">
                {temple.category}
              </span>
            )}
          </div>

          {/* Region top-right */}
          {temple.region && (
            <div className="absolute top-3.5 right-3.5">
              <span className="bg-black/40 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-xs font-medium">
                {temple.region}
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-5">
          <h2
            className="text-xl font-bold text-gray-900 leading-tight group-hover:text-amber-700 transition-colors duration-200"
            style={{ fontFamily: "'Lora', Georgia, serif" }}
          >
            {temple.tamilName || temple.name}
          </h2>

          {temple.tamilName && temple.name !== temple.tamilName && (
            <p className="text-sm text-gray-500 mt-0.5 font-medium">{temple.name}</p>
          )}

          <div className="flex items-center gap-1.5 mt-3 text-gray-500 text-sm">
            <MapPin size={14} className="text-amber-500 flex-shrink-0" />
            <span>{[temple.city, temple.district].filter(Boolean).join(", ")}</span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-amber-600 font-semibold uppercase tracking-wider">
              {temple.state || "Tamil Nadu"}
            </span>
            <span className="text-xs text-white bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0">
              View Temple →
            </span>
          </div>
        </div>
      </Link>
    </FadeCard>
  );
}

// ─── Temple Row (List) ────────────────────────────────────────────────────────
function TempleRow({ temple, index }) {
  const [imgError, setImgError] = useState(false);

  return (
    <FadeCard delay={Math.min(index * 35, 250)}>
      <Link
        to={`/temple/${temple.slug || temple.id}`}
        className="group flex items-stretch bg-white rounded-2xl border border-amber-100 shadow-sm hover:shadow-xl hover:-translate-y-0.5 overflow-hidden transition-all duration-300"
      >
        {/* Thumbnail */}
        <div className="relative w-36 sm:w-48 flex-shrink-0 bg-amber-50">
          {!imgError ? (
            <img
              src={temple.image || "/images/Shiva.png"}
              alt={temple.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImgError(true)}
            />
          ) : (
            <TemplePlaceholder deity={temple.deity} name={temple.name} />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start gap-2 flex-wrap mb-2">
              <DeityBadge deity={temple.deity} />
              {temple.region && (
                <span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full text-xs font-medium border border-amber-200">
                  {temple.region}
                </span>
              )}
            </div>

            <h2
              className="text-lg font-bold text-gray-900 leading-snug group-hover:text-amber-700 transition-colors"
              style={{ fontFamily: "'Lora', Georgia, serif" }}
            >
              {temple.tamilName || temple.name}
            </h2>

            {temple.tamilName && temple.name !== temple.tamilName && (
              <p className="text-sm text-gray-500 mt-0.5">{temple.name}</p>
            )}
          </div>

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1.5 text-gray-500 text-sm">
              <MapPin size={13} className="text-amber-500 flex-shrink-0" />
              <span>{[temple.city, temple.district, temple.state].filter(Boolean).join(", ")}</span>
            </div>

            {temple.category && (
              <span className="hidden sm:block text-xs text-gray-400 font-medium">{temple.category}</span>
            )}
          </div>
        </div>

        {/* Arrow */}
        <div className="hidden sm:flex items-center pr-5 text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
          <span className="text-lg">→</span>
        </div>
      </Link>
    </FadeCard>
  );
}

// ─── Filter Section Component ─────────────────────────────────────────────────
function FilterSection({ title, icon, children }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-amber-500">{icon}</span>
        <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">{title}</h3>
      </div>
      {children}
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function FilterSidebar({ params, onUpdate, onClear, allRegions, allDistricts, allDeities }) {
  const searchQuery = params.get("search") || "";
  const activeRegion = params.get("region") || "";
  const activeDistrict = params.get("district") || "";
  const activeDeity = params.get("deity") || "";

  const hasFilters = searchQuery || activeRegion || activeDistrict || activeDeity;

  return (
    <div className="bg-white rounded-3xl border border-amber-100 shadow-sm p-6 sticky top-24 h-fit max-h-[calc(100vh-7rem)] overflow-y-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-7">
        <div className="flex items-center gap-2">
          <Filter size={17} className="text-amber-500" />
          <h2 className="font-bold text-xl text-gray-900">Filters</h2>
        </div>
        {hasFilters && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-semibold bg-red-50 hover:bg-red-100 px-2.5 py-1.5 rounded-lg transition-colors"
          >
            <X size={12} />
            Clear All
          </button>
        )}
      </div>

      {/* Search */}
      <FilterSection title="Search" icon={<Search size={14} />}>
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={searchQuery}
            onChange={(e) => onUpdate("search", e.target.value)}
            placeholder="Temple name, city..."
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
          />
          {searchQuery && (
            <button
              onClick={() => onUpdate("search", "")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </FilterSection>

      {/* Deity */}
      <FilterSection title="Deity" icon={<span className="text-sm">🛕</span>}>
        <div className="relative">
          <select
            value={activeDeity}
            onChange={(e) => onUpdate("deity", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
          >
            <option value="">All Deities</option>
            {allDeities.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        {/* Quick deity chips */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {allDeities.slice(0, 6).map((d) => {
            const meta = getDeityMeta(d);
            const active = activeDeity === d;
            return (
              <button
                key={d}
                onClick={() => onUpdate("deity", active ? "" : d)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all duration-200"
                style={
                  active
                    ? { background: meta.color, color: "#fff", borderColor: meta.color }
                    : { background: meta.bg, color: meta.color, borderColor: "transparent" }
                }
              >
                {meta.symbol} {d.replace("Lord ", "").replace("Goddess ", "")}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Region */}
      <FilterSection title="Region" icon={<Sparkles size={14} />}>
        <div className="relative">
          <select
            value={activeRegion}
            onChange={(e) => onUpdate("region", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
          >
            <option value="">All Regions</option>
            {allRegions.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </FilterSection>

      {/* District */}
      <FilterSection title="District" icon={<MapPin size={14} />}>
        <div className="relative">
          <select
            value={activeDistrict}
            onChange={(e) => onUpdate("district", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
          >
            <option value="">All Districts</option>
            {allDistricts.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </FilterSection>

      {/* Active filters summary */}
      {hasFilters && (
        <div className="mt-2 pt-5 border-t border-dashed border-amber-100">
          <p className="text-xs text-gray-500 font-medium mb-2">Active Filters:</p>
          <div className="flex flex-wrap gap-2">
            {searchQuery && (
              <span className="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1">
                "{searchQuery}" <button onClick={() => onUpdate("search", "")}><X size={10} /></button>
              </span>
            )}
            {activeDeity && (
              <span className="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1">
                {activeDeity} <button onClick={() => onUpdate("deity", "")}><X size={10} /></button>
              </span>
            )}
            {activeRegion && (
              <span className="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1">
                {activeRegion} <button onClick={() => onUpdate("region", "")}><X size={10} /></button>
              </span>
            )}
            {activeDistrict && (
              <span className="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1">
                {activeDistrict} <button onClick={() => onUpdate("district", "")}><X size={10} /></button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Mobile drawer ────────────────────────────────────────────────────────────
function MobileDrawer({ open, onClose, children }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
        onClick={onClose}
      />
      {/* Drawer */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white rounded-t-3xl shadow-2xl transition-transform duration-400"
        style={{
          transform: open ? "translateY(0)" : "translateY(100%)",
          maxHeight: "88vh",
          overflowY: "auto",
          transition: "transform 0.38s cubic-bezier(.22,.97,.58,1)",
        }}
      >
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mt-3 mb-1" />
        <div className="p-5 pb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Filters</h3>
            <button onClick={onClose} className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200">
              <X size={16} />
            </button>
          </div>
          {children}
        </div>
      </div>
    </>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function TempleListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState("grid");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sort, setSort] = useState("default");

  const searchQuery  = searchParams.get("search")   || "";
  const activeRegion = searchParams.get("region")   || "";
  const activeDistrict = searchParams.get("district") || "";
  const activeDeity  = searchParams.get("deity")    || "";

  const allRegions  = useMemo(() => [...new Set(sivanTemples.map((t) => t.region).filter(Boolean))].sort(), []);
  const allDistricts = useMemo(() => [...new Set(sivanTemples.map((t) => t.district).filter(Boolean))].sort(), []);
  const allDeities  = useMemo(() => [...new Set(sivanTemples.map((t) => t.deity).filter(Boolean))].sort(), []);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    let results = sivanTemples.filter((t) => {
      const matchesSearch =
        !searchQuery ||
        t.name?.toLowerCase().includes(q) ||
        t.tamilName?.includes(searchQuery) ||
        t.city?.toLowerCase().includes(q) ||
        t.district?.toLowerCase().includes(q);
      const matchesRegion   = !activeRegion   || t.region   === activeRegion;
      const matchesDistrict = !activeDistrict || t.district === activeDistrict;
      const matchesDeity    = !activeDeity    || t.deity    === activeDeity;
      return matchesSearch && matchesRegion && matchesDistrict && matchesDeity;
    });

    if (sort === "name_asc")     results = [...results].sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    if (sort === "name_desc")    results = [...results].sort((a, b) => (b.name || "").localeCompare(a.name || ""));
    if (sort === "district_asc") results = [...results].sort((a, b) => (a.district || "").localeCompare(b.district || ""));

    return results;
  }, [searchQuery, activeRegion, activeDistrict, activeDeity, sort]);

  const updateFilter = (key, value) => {
    const p = new URLSearchParams(searchParams);
    if (!value) p.delete(key);
    else p.set(key, value);
    setSearchParams(p);
  };

  const clearAll = () => setSearchParams({});

  const filterProps = {
    params: searchParams,
    onUpdate: updateFilter,
    onClear: clearAll,
    allRegions,
    allDistricts,
    allDeities,
  };

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        body { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <div className="min-h-screen" style={{ background: "#faf8f4" }}>

        {/* ── Top bar ────────────────────────────────────────── */}
        <div
          className="sticky top-0 z-30 border-b border-amber-100"
          style={{ background: "rgba(255,252,245,0.92)", backdropFilter: "blur(12px)" }}
        >
          <div className="max-w-[1600px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🛕</span>
              <span
                className="font-bold text-lg text-gray-900 hidden sm:block"
                style={{ fontFamily: "'Lora', Georgia, serif" }}
              >
                Temple Directory
              </span>
            </div>

            <div className="flex-1 max-w-sm hidden md:block">
              <div className="relative">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => updateFilter("search", e.target.value)}
                  placeholder="Search any temple..."
                  className="w-full bg-white border border-amber-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-semibold shadow-sm"
                onClick={() => setDrawerOpen(true)}
              >
                <SlidersHorizontal size={15} />
                Filters
              </button>
            </div>
          </div>
        </div>

        {/* ── Hero strip ─────────────────────────────────────── */}
        <div
          className="relative overflow-hidden py-10 px-5 sm:px-8"
          style={{
            background: "linear-gradient(110deg, #78350f 0%, #b45309 45%, #d97706 100%)",
          }}
        >
          {/* Decorative circles */}
          <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #fef3c7, transparent)" }} />
          <div className="absolute -left-8 -bottom-10 w-48 h-48 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #fef3c7, transparent)" }} />

          <div className="max-w-[1600px] mx-auto relative">
            <p className="text-amber-200 text-xs font-semibold uppercase tracking-widest mb-1">Sacred Pilgrimage Guide</p>
            <h1
              className="text-3xl sm:text-4xl font-bold text-white leading-tight"
              style={{ fontFamily: "'Lora', Georgia, serif" }}
            >
              Discover Sacred Temples
            </h1>
            <p className="text-amber-100 mt-2 text-sm sm:text-base max-w-lg">
              Explore {sivanTemples.length}+ ancient temples across India — filter by deity, region, and district.
            </p>

            {/* Deity quick links */}
            <div className="flex flex-wrap gap-2 mt-5">
              {allDeities.slice(0, 7).map((d) => {
                const meta = getDeityMeta(d);
                const active = activeDeity === d;
                return (
                  <button
                    key={d}
                    onClick={() => updateFilter("deity", active ? "" : d)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200"
                    style={
                      active
                        ? { background: "#fff", color: meta.color, borderColor: "#fff" }
                        : { background: "rgba(255,255,255,0.15)", color: "#fff", borderColor: "rgba(255,255,255,0.3)" }
                    }
                  >
                    {meta.symbol} {d}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Main grid ──────────────────────────────────────── */}
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 py-8 grid lg:grid-cols-[300px_1fr] gap-8">

          {/* Sidebar – desktop only */}
          <aside className="hidden lg:block">
            <FilterSidebar {...filterProps} />
          </aside>

          {/* Results */}
          <main>
            {/* Results header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
              <div>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-gray-900"
                  style={{ fontFamily: "'Lora', Georgia, serif" }}
                >
                  {filtered.length}{" "}
                  <span className="text-amber-600">
                    {filtered.length === 1 ? "Temple" : "Temples"}
                  </span>{" "}
                  Found
                </h2>
                <p className="text-gray-500 text-sm mt-0.5">
                  Discover sacred temples across{" "}
                  {activeRegion || "all regions of India"}
                </p>
              </div>

              <div className="flex items-center gap-2.5 flex-shrink-0">
                {/* Sort */}
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="appearance-none bg-white border border-gray-200 rounded-xl pl-9 pr-8 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <ArrowUpDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* View toggle */}
                <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className="p-2.5 transition-colors"
                    style={viewMode === "grid" ? { background: "#f59e0b", color: "#fff" } : { color: "#9ca3af" }}
                  >
                    <Grid size={17} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className="p-2.5 transition-colors"
                    style={viewMode === "list" ? { background: "#f59e0b", color: "#fff" } : { color: "#9ca3af" }}
                  >
                    <List size={17} />
                  </button>
                </div>
              </div>
            </div>

            {/* Empty state */}
            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">No Temples Found</h3>
                <p className="text-gray-400 text-sm max-w-sm">
                  Try adjusting your filters or search term to find the temple you're looking for.
                </p>
                <button
                  onClick={clearAll}
                  className="mt-5 bg-amber-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-amber-600 transition"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Grid */}
            {viewMode === "grid" && filtered.length > 0 && (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((temple, i) => (
                  <TempleCard key={temple.id} temple={temple} index={i} />
                ))}
              </div>
            )}

            {/* List */}
            {viewMode === "list" && filtered.length > 0 && (
              <div className="space-y-4">
                {filtered.map((temple, i) => (
                  <TempleRow key={temple.id} temple={temple} index={i} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ── Mobile drawer ─────────────────────────────────── */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <FilterSidebar {...filterProps} />
      </MobileDrawer>
    </>
  );
}