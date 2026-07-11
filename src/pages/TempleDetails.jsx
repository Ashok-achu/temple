// src/pages/TempleDetails.jsx
import { useParams, Link, useSearchParams } from "react-router-dom";
import { useState, useMemo } from "react";
import {
  MapPin, Clock, Star, Tag, ArrowLeft,
  Calendar, Shirt, Ticket, Navigation,
} from "lucide-react";
import { templeBySlug, temples } from "../data/temples";
import { getNearbyTemples } from "../utils/haversine";

const RADIUS_OPTIONS = [10, 25, 50];

function TempleDetails() {
  const { slug } = useParams();
  const temple = templeBySlug[slug];

  // Radius selector state — default 50km
  const [radius, setRadius] = useState(50);

  // ✅ Automatically compute nearby temples using Haversine — no API needed
  const nearbyTemples = useMemo(() => {
    if (!temple) return [];
    return getNearbyTemples(temple, temples, radius);
  }, [temple, radius]);

  if (!temple) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 pt-24 bg-[#f7f5f2]">
        <h1 className="text-4xl font-bold">Temple not found</h1>
        <Link to="/temples" className="text-orange-500 underline text-lg">Browse all temples</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">

      {/* ─── HERO ─── */}
      <div className="relative h-[70vh] min-h-[500px]">
        <img
          src={temple.image}
          alt={temple.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        {/* Back */}
        <Link
          to={`/temples?deity=${encodeURIComponent(temple.deity)}`}
          className="absolute top-24 left-6 flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition border border-white/20"
        >
          <ArrowLeft size={16} />
          Back to {temple.deity} temples
        </Link>

        {/* Hero text */}
        <div className="absolute bottom-0 left-0 w-full px-8 pb-12 md:px-16">
          <div className="max-w-5xl">
            <span className="inline-block bg-yellow-400 text-yellow-900 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
              {temple.deity}
            </span>
            <h1 className="text-white text-4xl md:text-6xl font-black leading-tight">{temple.name}</h1>
            <div className="flex items-center gap-3 mt-4">
              <MapPin size={18} className="text-yellow-400" />
              <span className="text-gray-200 text-lg">{temple.location}</span>
              <span className="text-gray-400">·</span>
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="text-white font-semibold">{temple.rating}</span>
              <span className="text-gray-400 text-sm">({temple.reviewCount.toLocaleString()} reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── BODY ─── */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-12">

          {/* MAIN */}
          <div className="md:col-span-2 space-y-10">

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {temple.tags.map((tag) => (
                <span key={tag} className="flex items-center gap-1.5 bg-white text-gray-600 border border-gray-200 px-4 py-1.5 rounded-full text-sm">
                  <Tag size={12} /> {tag}
                </span>
              ))}
            </div>

            {/* About */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Temple</h2>
              <p className="text-gray-600 leading-8 text-lg">{temple.description}</p>
            </div>

            {/* History */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">History</h2>
              <p className="text-gray-700 leading-8">{temple.history}</p>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Clock size={20} />, label: "Timings",          value: temple.timings },
                { icon: <Calendar size={20} />, label: "Best Time",     value: temple.bestTimeToVisit },
                { icon: <Shirt size={20} />, label: "Dress Code",       value: temple.dressCode },
                { icon: <Ticket size={20} />, label: "Entry Fee",       value: temple.entryFee },
              ].map(({ icon, label, value }) => (
                <div key={label} className="bg-white border border-gray-100 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-orange-500 mb-2">{icon}<span className="text-xs font-bold uppercase tracking-wider text-gray-400">{label}</span></div>
                  <p className="text-gray-800 font-medium leading-6">{value}</p>
                </div>
              ))}
            </div>

          </div>

          {/* STICKY SIDEBAR */}
          <aside>
            <div className="sticky top-24 bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Quick Info</h3>
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <MapPin className="text-orange-500 shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Location</p>
                    <p className="text-gray-800 font-medium">{temple.location}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Navigation className="text-orange-500 shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Coordinates</p>
                    <p className="text-gray-800 font-medium">{temple.lat.toFixed(4)}°N, {temple.lng.toFixed(4)}°E</p>
                  </div>
                </div>
              </div>

              
               <a
  href={`https://www.google.com/maps/dir/?api=1&destination=${temple.lat},${temple.lng}`}
  target="_blank"
  rel="noopener noreferrer"
  className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3.5 rounded-xl text-center font-semibold block transition"
>
  Get Directions
</a>

              <button className="mt-3 w-full bg-amber-50 hover:bg-amber-100 text-amber-800 py-3.5 rounded-xl font-semibold transition">
                Donate Now
              </button>

              <Link
                to={`/temples?state=${encodeURIComponent(temple.state)}`}
                className="block text-center mt-4 text-sm text-orange-500 hover:text-orange-700"
              >
                More temples in {temple.state} →
              </Link>
            </div>
          </aside>

        </div>

        {/* ─── NEARBY TEMPLES ─── */}
        <section className="mt-20">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">Nearby Temples</h2>
              <p className="text-gray-400 mt-1">
                {nearbyTemples.length === 0
                  ? "No temples found in this radius."
                  : `${nearbyTemples.length} temple${nearbyTemples.length > 1 ? "s" : ""} within ${radius} km`}
              </p>
            </div>

            {/* ✅ Radius selector — changes filter instantly, no API call */}
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full p-1.5">
              {RADIUS_OPTIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRadius(r)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition
                    ${radius === r
                      ? "bg-orange-500 text-white"
                      : "text-gray-500 hover:text-orange-500"}`}
                >
                  {r} km
                </button>
              ))}
            </div>
          </div>

          {nearbyTemples.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyTemples.map((t) => (
                <Link
                  key={t.id}
                  to={`/temple/${t.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 block"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="h-[180px] w-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* ✅ Distance badge — calculated by Haversine */}
                    <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                      <Navigation size={11} />
                      {t.distanceKm.toFixed(1)} km away
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gray-400">{t.deity}</p>
                    <h3 className="text-base font-bold text-gray-900 mt-0.5 group-hover:text-orange-500 transition leading-snug">
                      {t.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <MapPin size={11} /> {t.location}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center text-gray-400">
              <MapPin size={40} className="mx-auto mb-4 opacity-30" />
              <p>No temples within {radius} km. Try expanding the radius.</p>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

export default TempleDetails;