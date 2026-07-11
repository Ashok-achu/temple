// src/components/Navbar.jsx

import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  ChevronDown,
  MapPin,
  Search,
  Home,
  Landmark,
  Route,
  Sparkles,
  Tv2,
  BookOpen,
  Image,
  Info,
  Phone,
  ArrowRight,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

// ─── Navigation config ─────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home",         path: "/" },
  { label: "Temples",      path: "/temples" },
  { label: "Pilgrimages",  path: "/pilgrimages" },
  { label: "Festivals",    path: "/festivals" },
  { label: "Live Darshan", path: "/live-darshan" },
];

const MOBILE_LINKS = [
  { label: "Home",           path: "/",            icon: Home },
  { label: "Temples",        path: "/temples",     icon: Landmark },
  { label: "Temple States",  path: "/states",      icon: MapPin },
  { label: "Pilgrimages",    path: "/pilgrimages", icon: Route },
  { label: "Festivals",      path: "/festivals",   icon: Sparkles },
  { label: "Live Darshan",   path: "/live-darshan",icon: Tv2 },
  { label: "Spiritual Blogs",path: "/blogs",       icon: BookOpen },
  { label: "360° Gallery",   path: "/gallery",     icon: Image },
  { label: "About",          path: "/about",       icon: Info },
  { label: "Contact",        path: "/contact",     icon: Phone },
];

const DESTINATIONS = [
  { name: "Tamil Nadu",      count: 126 },
  { name: "Kerala",          count: 45 },
  { name: "Karnataka",       count: 80 },
  { name: "Andhra Pradesh",  count: 126 },
  { name: "Telangana",       count: 62 },
  { name: "Maharashtra",     count: 110 },
  { name: "Odisha",          count: 38 },
  { name: "Gujarat",         count: 35 },
  { name: "Uttarakhand",     count: 54 },
  { name: "Varanasi",        count: 29 },
];

// ─── Component ─────────────────────────────────────────────────────────────
function Navbar() {
  const location  = useLocation();
  const navigate  = useNavigate();

  const [menuOpen,          setMenuOpen]          = useState(false);
  const [destinationsOpen,  setDestinationsOpen]  = useState(false);
  const [searchOpen,        setSearchOpen]        = useState(false);
  const [searchQuery,       setSearchQuery]       = useState("");
  const [scrolled,          setScrolled]          = useState(false);

  const dropdownRef = useRef(null);
  const searchRef   = useRef(null);

  // Close sidebar on route change
  useEffect(() => {
    setMenuOpen(false);
    setDestinationsOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Scroll detection for subtle navbar shift
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDestinationsOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target))
        setSearchOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Lock body scroll when sidebar open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/temples?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* ═══════════════════════════════════════════ */}
      {/* NAVBAR */}
      {/* ═══════════════════════════════════════════ */}

      <header className="fixed top-0 left-0 w-full z-[999]">
        <div
          className={`
            mx-3 mt-3 rounded-[28px] border
            bg-[#1a120b]/80 backdrop-blur-2xl
            border-[#d4a017]/25
            shadow-[0_8px_60px_rgba(0,0,0,0.7)]
            transition-all duration-500
            ${scrolled ? "shadow-[0_16px_80px_rgba(0,0,0,0.85)]" : ""}
          `}
        >
          <div className="h-[76px] px-4 lg:px-8 flex items-center justify-between gap-4">

            {/* ── LEFT: mobile toggle + logo ── */}
            <div className="flex items-center gap-4">

              {/* Mobile menu button */}
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden w-10 h-10 rounded-full bg-[#2d1b12] border border-[#d4a017]/20 flex items-center justify-center text-[#fbbf24] hover:bg-[#3b2417] transition"
              >
                <Menu size={20} />
              </button>

              {/* Logo */}
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-[18px] bg-gradient-to-br from-[#fbbf24] via-[#d97706] to-[#92400e] flex items-center justify-center text-[#1a120b] text-2xl font-bold shadow-[0_0_24px_rgba(251,191,36,0.4)] group-hover:shadow-[0_0_36px_rgba(251,191,36,0.6)] transition-shadow duration-500">
                  ॐ
                </div>
                <div className="hidden sm:block">
                  <p className="text-[#fff8ee] text-xl font-black tracking-wide leading-none">
                    TempleVerse
                  </p>
                  <p className="text-[#fbbf24] text-[9px] tracking-[0.45em] uppercase mt-1">
                    Sacred India
                  </p>
                </div>
              </Link>
            </div>

            {/* ── CENTER: desktop nav ── */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(({ label, path }) => {
                const active = isActive(path);
                return (
                  <Link
                    key={path}
                    to={path}
                    className={`
                      relative px-4 py-2 rounded-full text-sm font-medium
                      transition-all duration-300
                      ${active
                        ? "text-[#fbbf24] bg-[#fbbf24]/10"
                        : "text-[#e8d5b7] hover:text-[#fbbf24] hover:bg-[#fbbf24]/8"}
                    `}
                  >
                    {label}
                    {/* Active indicator dot */}
                    {active && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#fbbf24]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* ── RIGHT: search + destinations ── */}
            <div className="flex items-center gap-2">

              {/* Search */}
              <div ref={searchRef} className="relative">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  aria-label="Search"
                  className="w-10 h-10 rounded-full bg-[#2d1b12] border border-[#d4a017]/20 flex items-center justify-center text-[#fbbf24] hover:bg-[#3b2417] hover:scale-105 transition-all duration-300"
                >
                  <Search size={18} />
                </button>

                <AnimatePresence>
                  {searchOpen && (
                    <motion.form
                      onSubmit={handleSearch}
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-14 w-[280px] rounded-2xl border border-[#d4a017]/20 bg-[#1a120b]/98 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.8)] overflow-hidden"
                    >
                      <div className="flex items-center px-4 py-3 gap-3">
                        <Search size={16} className="text-[#fbbf24] shrink-0" />
                        <input
                          autoFocus
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search temples, deities..."
                          className="flex-1 bg-transparent outline-none text-[#fff8ee] text-sm placeholder:text-[#5a4030]"
                        />
                        <button type="submit" className="text-[#fbbf24] hover:text-yellow-300 transition">
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Destinations dropdown */}
              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setDestinationsOpen(!destinationsOpen)}
                  className={`
                    flex items-center gap-2 h-10 px-4 rounded-full border
                    text-sm font-medium transition-all duration-300
                    ${destinationsOpen
                      ? "bg-[#fbbf24]/15 border-[#fbbf24]/40 text-[#fbbf24]"
                      : "bg-[#2d1b12] border-[#d4a017]/20 text-[#e8d5b7] hover:bg-[#3b2417] hover:text-[#fbbf24]"}
                  `}
                >
                  <MapPin size={15} className="text-[#fbbf24]" />
                  <span className="hidden md:block">Destinations</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${destinationsOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {destinationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.96 }}
                      transition={{ duration: 0.22 }}
                      className="absolute right-0 top-14 w-[260px] rounded-[24px] border border-[#d4a017]/20 bg-[#1a120b]/97 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden"
                    >
                      {/* Dropdown header */}
                      <div className="px-5 py-4 border-b border-[#d4a017]/10">
                        <p className="text-[#fbbf24] text-[10px] uppercase tracking-[0.35em] font-semibold">
                          Explore by State
                        </p>
                      </div>

                      <div className="max-h-[300px] overflow-y-auto scrollbar-none">
                        {DESTINATIONS.map(({ name, count }) => (
                          <Link
                            key={name}
                            to={`/temples?state=${encodeURIComponent(name)}`}
                            className="flex items-center justify-between px-5 py-3.5 text-[#e8d5b7] border-b border-[#d4a017]/8 hover:bg-[#fbbf24]/8 hover:text-[#fbbf24] transition-all group"
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#d4a017]/40 group-hover:bg-[#fbbf24] transition-colors" />
                              <span className="text-sm">{name}</span>
                            </div>
                            <span className="text-[10px] text-[#5a4030] group-hover:text-[#fbbf24]/60 transition-colors">
                              {count}
                            </span>
                          </Link>
                        ))}
                      </div>

                      {/* Footer CTA */}
                      <Link
                        to="/temples"
                        className="flex items-center justify-between px-5 py-4 text-[#fbbf24] text-sm font-medium hover:bg-[#fbbf24]/8 transition group"
                      >
                        <span>View all temples</span>
                        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════ */}
      {/* MOBILE SIDEBAR */}
      {/* ═══════════════════════════════════════════ */}

      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[998]"
            />

            {/* Sidebar panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 left-0 w-[320px] max-w-[88vw] h-screen z-[999] bg-[#110b07] border-r border-[#d4a017]/15 shadow-[4px_0_80px_rgba(0,0,0,0.9)] flex flex-col"
            >

              {/* Sidebar header */}
              <div className="h-[72px] px-6 flex items-center justify-between border-b border-[#d4a017]/10 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[14px] bg-gradient-to-br from-[#fbbf24] to-[#92400e] flex items-center justify-center text-[#1a120b] font-bold text-lg">
                    ॐ
                  </div>
                  <div>
                    <p className="text-[#fff8ee] font-black text-lg leading-none">TempleVerse</p>
                    <p className="text-[#fbbf24] text-[9px] tracking-[0.4em] uppercase mt-1">Divine Journeys</p>
                  </div>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-[#2d1b12] border border-[#d4a017]/15 flex items-center justify-center text-[#e8d5b7] hover:text-[#fbbf24] hover:bg-[#3b2417] transition"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Search bar inside sidebar */}
              <form
                onSubmit={handleSearch}
                className="px-5 py-4 border-b border-[#d4a017]/8 shrink-0"
              >
                <div className="flex items-center gap-3 bg-[#2d1b12] border border-[#d4a017]/15 rounded-full px-4 h-11">
                  <Search size={15} className="text-[#fbbf24] shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search temples..."
                    className="flex-1 bg-transparent outline-none text-[#fff8ee] text-sm placeholder:text-[#4a3020]"
                  />
                </div>
              </form>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto py-3 px-3">
                {MOBILE_LINKS.map(({ label, path, icon: Icon }, index) => {
                  const active = isActive(path);
                  return (
                    <motion.div
                      key={path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04, duration: 0.25 }}
                    >
                      <Link
                        to={path}
                        // closing happens via the useEffect watching location.pathname
                        className={`
                          flex items-center gap-4 px-4 py-3.5 rounded-2xl mb-1
                          text-sm font-medium transition-all duration-200 group
                          ${active
                            ? "bg-[#fbbf24]/12 text-[#fbbf24] border border-[#fbbf24]/20"
                            : "text-[#c8a87a] hover:bg-[#2d1b12] hover:text-[#fbbf24] border border-transparent"}
                        `}
                      >
                        <span className={`
                          w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition
                          ${active
                            ? "bg-[#fbbf24]/15 text-[#fbbf24]"
                            : "bg-[#2d1b12] text-[#8a6040] group-hover:text-[#fbbf24] group-hover:bg-[#3b2417]"}
                        `}>
                          <Icon size={16} />
                        </span>
                        {label}
                        {active && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#fbbf24]" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Sidebar footer */}
              <div className="shrink-0 p-5 border-t border-[#d4a017]/10">
                <div className="bg-gradient-to-r from-[#fbbf24]/10 to-[#d97706]/10 border border-[#d4a017]/20 rounded-2xl p-4 text-center">
                  <p className="text-[#fbbf24] text-xs uppercase tracking-widest font-semibold mb-1">
                    Plan your pilgrimage
                  </p>
                  <p className="text-[#8a6040] text-xs leading-5">
                    Discover sacred temples across India
                  </p>
                  <Link
                    to="/temples"
                    className="mt-3 inline-flex items-center gap-2 bg-[#fbbf24] hover:bg-[#f59e0b] text-[#1a120b] text-xs font-bold px-5 py-2 rounded-full transition-colors"
                  >
                    Explore All <ArrowRight size={12} />
                  </Link>
                </div>
              </div>

            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;