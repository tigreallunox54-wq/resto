import { useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import HalalStrip from "./components/HalalStrip";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <div className={loading ? "hidden" : ""}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <HalalStrip />
          <Menu />
          <Gallery />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
