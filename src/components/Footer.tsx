import { toast } from 'sonner';

export default function Footer() {
  const handleSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.info('This page will be available soon in the next update.');
  };

  return (
    <footer className="border-t border-white/10 py-16 relative overflow-hidden bg-[#030510]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-neo-cyan to-transparent shadow-[0_0_15px_#00F5D4]" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden p-[2px] bg-gradient-to-br from-neo-cyan to-neo-purple shadow-[0_0_15px_rgba(0,245,212,0.3)]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-transparent flex items-center justify-center">
                    <img src="/logo.png" alt="Neomine Logo" className="w-[85%] h-[85%] object-contain drop-shadow-[0_0_8px_rgba(0,245,212,0.8)]" />
                  </div>
              </div>
              <span className="font-space font-bold text-2xl tracking-tight text-white uppercase tracking-widest">Neomine</span>
            </div>
            <p className="text-gray-400 max-w-md font-light leading-relaxed">
              Architecting the future of decentralized infrastructure. Empowering the globe with mobile-first mining and next-generation Web3 tools capable of immense scalability.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-space font-bold uppercase tracking-widest text-sm mb-6">Protocol</h4>
            <ul className="space-y-4">
              <li><a href="#" onClick={handleSoon} className="text-gray-400 hover:text-neo-cyan transition-colors font-light">Mainnet Explorer</a></li>
              <li><a href="#" onClick={handleSoon} className="text-gray-400 hover:text-neo-cyan transition-colors font-light">Ecosystem Hub</a></li>
              <li><a href="#" onClick={handleSoon} className="text-gray-400 hover:text-neo-cyan transition-colors font-light">Staking Dashboard</a></li>
              <li><a href="#" onClick={handleSoon} className="text-gray-400 hover:text-neo-cyan transition-colors font-light">Governance DAO</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-space font-bold uppercase tracking-widest text-sm mb-6">Developers</h4>
            <ul className="space-y-4">
              <li><a href="#" onClick={handleSoon} className="text-gray-400 hover:text-neo-cyan transition-colors font-light">Whitepaper</a></li>
              <li><a href="#" onClick={handleSoon} className="text-gray-400 hover:text-neo-cyan transition-colors font-light">Documentation</a></li>
              <li><a href="#" onClick={handleSoon} className="text-gray-400 hover:text-neo-cyan transition-colors font-light">Github Directory</a></li>
              <li><a href="#" onClick={handleSoon} className="text-gray-400 hover:text-neo-cyan transition-colors font-light">Security Audits</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm font-space">© {new Date().getFullYear()} Neomine Ecosystem. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" onClick={handleSoon} className="text-gray-500 hover:text-white transition-colors text-sm font-space">Privacy Policy</a>
            <a href="#" onClick={handleSoon} className="text-gray-500 hover:text-white transition-colors text-sm font-space">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
