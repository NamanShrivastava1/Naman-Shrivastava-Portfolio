import { RetroGrid } from "./components/RetroGrid.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./pages/Hero.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-dusk text-gray-200 font-pixel">
      <RetroGrid />
      <Navbar />
      <main className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Hero />
        <div className="hr-8bit my-12" />
        <About />
        <div className="hr-8bit my-12" />
        <Projects />
        <div className="hr-8bit my-12" />
        <Skills />
        <div className="hr-8bit my-12" />
        <Services />
        <div className="hr-8bit my-12" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
