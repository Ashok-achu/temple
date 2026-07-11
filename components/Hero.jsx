// src/components/Hero.jsx
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Search, MapPin, ChevronRight } from "lucide-react";
import { useState } from "react";

const deities = [
  { name: "Lord Shiva",    count: 127, image: "https://i.ibb.co/Gt1g4V5/shiva.png" },
  { name: "Lord Vishnu",   count: 20,  image: "https://i.ibb.co/J2nM7kM/vishnu.png" },
  { name: "Lord Vinayaka", count: 43,  image: "https://i.ibb.co/7gWw0d4/ganesha.png" },
  { name: "Lord Hanuman",  count: 76,  image: "https://i.ibb.co/Vv7s0Rn/hanuman.png" },
  { name: "Sai Baba",      count: 52,  image: "https://i.ibb.co/3kM3m5R/saibaba.png" },
  { name: "Krishna",       count: 28,  image: "https://i.ibb.co/7gHjZ0Q/krishna.png" },
  { name: "Murugan",       count: 63,  image: "https://i.ibb.co/5L2Wv4T/venkateswara.png" },
  { name: "Sriram",        count: 44,  image: "https://i.ibb.co/fN9s4wQ/ram.png" },
];

const states = [
  { name: "Tamil Nadu",  places: 126, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800" },
  { name: "Gujarat",     places: 35,  image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=800" },
  { name: "Karnataka",   places: 80,  image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=800" },
  { name: "Kerala",      places: 45,  image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800" },
  { name: "Maharashtra", places: 110, image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800" },
  { name: "Rajasthan",   places: 12,  image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=800" },
  { name: "Delhi",       places: 10,  image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=800" },
  { name: "Andhra Pradesh", places: 126, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800" },
];

function Hero() {
  const navigate   = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      // Pass search term as query param — TempleListing reads it
      navigate(`/temples?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen overflow-hidden bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1920')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-900/20 via-transparent to-black" />

        <div className="relative z-20 min-h-screen flex items-center justify-center px-6">
          <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-20 items-center">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="text-yellow-400 uppercase tracking-[0.4em] text-sm mb-8">
                Discover Divine India
              </p>
              <h1 className="text-white text-6xl md:text-8xl font-black leading-none">
                Sacred<br />
                <span className="text-yellow-400">Temple</span><br />
                Journeys
              </h1>
              <p className="text-gray-300 text-lg md:text-2xl mt-10 leading-relaxed max-w-2xl">
                Explore ancient temples, sacred pilgrimages, and divine traditions across India.
              </p>

              {/* SEARCH — navigates to /temples?search=... */}
              <form
                onSubmit={handleSearch}
                className="mt-12 bg-white/10 border border-white/20 backdrop-blur-xl rounded-full h-20 flex items-center px-8 shadow-[0_20px_80px_rgba(0,0,0,0.5)]"
              >
                <Search className="text-yellow-400" size={28} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search temples, states, deities..."
                  className="flex-1 h-full bg-transparent outline-none px-5 text-white text-lg placeholder:text-gray-300"
                />
                <button
                  type="submit"
                  className="w-14 h-14 rounded-full bg-yellow-400 text-black flex items-center justify-center hover:scale-110 transition"
                >
                  <ChevronRight />
                </button>
              </form>
            </motion.div>

            {/* RIGHT — featured temple card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative hidden lg:flex justify-center"
            >
              {/* Link to the actual temple details */}
              <Link
                to="/temple/meenakshi-amman-temple-madurai"
                className="relative w-[500px] h-[650px] rounded-[40px] overflow-hidden border border-yellow-500/20 shadow-[0_30px_120px_rgba(0,0,0,0.7)] block"
              >
                <img
                  src="https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=1200"
                  alt="Meenakshi Temple"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-8">
                  <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-6 border border-yellow-500/20">
                    <p className="text-yellow-400">Featured Temple</p>
                    <h2 className="text-white text-3xl font-bold mt-2">Meenakshi Amman Temple</h2>
                    <div className="flex items-center gap-2 text-gray-300 mt-4">
                      <MapPin size={18} />
                      <span>Madurai, Tamil Nadu</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── DEITY GRID ─── */}
      <section className="py-24 bg-[#eef2f5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-5xl font-bold text-black">Explore Temples by Deity</h2>
            <div className="w-24 h-[2px] bg-black mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-y-20 gap-x-10 mt-24 place-items-center">
            {deities.map((deity, index) => (
              <Link
                key={index}
                // ✅ Query param — not a path segment
                to={`/temples?deity=${encodeURIComponent(deity.name)}`}
                className="group text-center"
              >
                <div className="w-[150px] h-[150px] flex items-center justify-center transition duration-500 group-hover:scale-110">
                  <img
                    src={deity.image}
                    alt={deity.name}
                    className="max-h-full object-contain drop-shadow-xl"
                  />
                </div>
                <h3 className="text-[26px] font-semibold text-black mt-5 leading-tight">
                  {deity.name}
                </h3>
                <p className="text-[20px] text-gray-700 mt-2">({deity.count})</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SCROLLING STRIP ─── */}
      <section className="relative h-[140px] bg-[#f5f1e8] overflow-hidden flex items-center">
        <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#f5f1e8] to-transparent z-10" />
        <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#f5f1e8] to-transparent z-10" />
        <div className="flex whitespace-nowrap animate-[scroll_25s_linear_infinite]">
          {Array(8).fill("Sacred Temples ✦ Divine Journeys ✦ Spiritual India ✦ Pilgrimages ✦").map((text, i) => (
            <span key={i} className="text-[#8b5e34] text-4xl font-black tracking-[0.15em] mx-10 uppercase">
              {text}
            </span>
          ))}
        </div>
      </section>

      {/* ─── STATES SECTION ─── */}
      <section className="relative py-32 bg-gradient-to-b from-[#140b05] via-[#241208] to-[#120904] overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 blur-[120px] rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center">
            <p className="text-[#fbbf24] uppercase tracking-[0.4em] text-sm">Spiritual Destinations</p>
            <h2 className="text-white text-5xl md:text-6xl font-black mt-6">
              Explore Temples<br />
              <span className="text-[#fbbf24]">In India</span>
            </h2>
            <div className="w-32 h-[3px] bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent mx-auto mt-8" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-24">
            {states.map((state, index) => (
              <motion.div key={index} whileHover={{ y: -10 }}>
                {/* ✅ Link to /temples?state=Tamil+Nadu */}
                <Link
                  to={`/temples?state=${encodeURIComponent(state.name)}`}
                  className="relative h-[500px] rounded-[35px] overflow-hidden group cursor-pointer border border-[#fbbf24]/10 block"
                >
                  <img
                    src={state.image}
                    alt={state.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full p-8">
                    <h3 className="text-white text-4xl font-black leading-tight">{state.name}</h3>
                    <p className="text-[#fbbf24] text-lg mt-3">{state.places} Temples</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;