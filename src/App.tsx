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
import { Toaster } from 'sonner';

export default function App() {
  return (
    <div className="min-h-screen bg-neo-bg selection:bg-neo-cyan/30 selection:text-white pb-0">
      <Toaster theme="dark" position="top-center" toastOptions={{ style: { background: '#030510', border: '1px solid rgba(0,245,212,0.2)', color: 'white' } }} />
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

