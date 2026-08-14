import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { AppShowcase } from "./components/AppShowcase";
import { Testimonials } from "./components/Testimonials";
import { Faq } from "./components/Faq";
import { CtaDownload } from "./components/CtaDownload";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <AppShowcase />
        <Testimonials />
        <Faq />
        <CtaDownload />
      </main>
      <Footer />
    </div>
  );
}

export default App;
