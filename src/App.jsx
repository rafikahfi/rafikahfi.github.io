import Navbar from "./components/Navbar";
import Hero from "./modules/hero/Hero";
import Projects from "./modules/projects/Projects";
import About from "./modules/about/About";
import Footer from "./components/Footer";
import Toolkit from "./modules/toolkit/Toolkit";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <Projects />
        <Toolkit />
        <About />
      </main>
      <Footer />
    </div>
  );
}
