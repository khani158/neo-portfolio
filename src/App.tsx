import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Roadmap from './components/Roadmap';
import Tokenomics from './components/Tokenomics';
import Investors from './components/Investors';
import Community from './components/Community';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-neomine-bg selection:bg-neomine-teal/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Roadmap />
        <Tokenomics />
        <Investors />
        <Community />
      </main>
      <Footer />
    </div>
  );
}

