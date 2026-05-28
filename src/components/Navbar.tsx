import { motion } from 'motion/react';
import { Menu, X, Hexagon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ecosystem', href: '#features' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'Tokenomics', href: '#tokenomics' },
    { name: 'Investors', href: '#investors' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-neo-bg/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="relative group flex items-center justify-center">
               <div className="absolute inset-0 bg-neo-cyan blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
               <div className="relative w-12 h-12 rounded-full overflow-hidden p-[2px] bg-gradient-to-br from-neo-cyan to-neo-purple shadow-[0_0_15px_rgba(0,245,212,0.5)]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-transparent flex items-center justify-center">
                    <img src="/logo.png" alt="Neomine Logo" className="w-[85%] h-[85%] object-contain drop-shadow-[0_0_8px_rgba(0,245,212,0.8)]" />
                  </div>
               </div>
            </div>
            <span className="font-space font-bold text-2xl tracking-tight text-white uppercase tracking-widest hidden sm:block">Neomine</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-gray-300 hover:text-neo-cyan transition-colors">
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="hidden md:block">
            <button onClick={() => toast.info('Neomine Mainnet App is launching soon. Join the waitlist for early access.')} className="relative group overflow-hidden px-8 py-3 rounded-full bg-white text-neo-bg font-space font-bold text-sm tracking-widest uppercase transition-transform hover:scale-105">
               <div className="absolute inset-0 bg-gradient-to-r from-neo-cyan to-neo-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
               <span className="relative z-10 group-hover:text-white transition-colors duration-300">Launch App</span>
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass-card-premium border-t-0 p-6 absolute top-full left-4 right-4 rounded-b-3xl mt-4"
        >
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-neo-cyan font-space font-medium text-lg uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <button onClick={() => toast.info('Neomine Mainnet App is launching soon. Join the waitlist for early access.')} className="bg-gradient-to-r from-neo-cyan to-neo-purple text-white px-6 py-4 rounded-2xl font-space font-bold tracking-widest uppercase w-full mt-4 shadow-[0_0_20px_rgba(0,245,212,0.3)]">
              Launch App
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
