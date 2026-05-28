import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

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
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'Tokenomics', href: '#tokenomics' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-neomine-bg/80 backdrop-blur-lg border-b border-neomine-light' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neomine-teal to-blue-500 flex items-center justify-center">
              <span className="font-poppins font-bold text-white text-lg">N</span>
            </div>
            <span className="font-poppins font-bold text-xl tracking-tight text-white">Neomine</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-gray-300 hover:text-neomine-teal transition-colors">
                {link.name}
              </a>
            ))}
            <button className="bg-neomine-teal/10 border border-neomine-teal text-neomine-teal px-5 py-2.5 rounded-full text-sm font-medium hover:bg-neomine-teal hover:text-neomine-bg transition-all duration-300 shadow-[0_0_15px_rgba(0,201,167,0.3)] hover:shadow-[0_0_25px_rgba(0,201,167,0.6)]">
              App Beta
            </button>
          </nav>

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
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-card border-t-0 p-4 absolute top-20 left-4 right-4 rounded-b-2xl pb-6"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-neomine-teal font-medium px-4 py-2"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-neomine-teal text-neomine-bg px-4 py-3 rounded-xl font-medium w-full mt-2">
              App Beta
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
