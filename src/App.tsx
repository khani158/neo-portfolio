import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Statistics from './components/Statistics';
import About from './components/About';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import Roadmap from './components/Roadmap';
import Tokenomics from './components/Tokenomics';
import Investors from './components/Investors';
import Community from './components/Community';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-neo-bg selection:bg-neo-cyan/30 selection:text-white pb-0">
      <Navbar />
      <main>
        <Hero />
        <Statistics />
        <About />
        <Features />
        <DashboardPreview />
        <Roadmap />
        <Tokenomics />
        <Investors />
        <Community />
      </main>
      <Footer />
    </div>
  );
}

