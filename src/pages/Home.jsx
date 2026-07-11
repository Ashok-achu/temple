import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import TempleGrid from "../../components/TempleGrid";
import NearbyTemples from "../../components/NearbyTemples";
import Footer from "../../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <NearbyTemples />

      <TempleGrid />

      <Footer />
    </>
  );
}

export default Home;