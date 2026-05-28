export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 relative overflow-hidden bg-neomine-bg">
      <div className="absolute inset-0 bg-gradient-to-t from-neomine-teal/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neomine-teal to-blue-500 flex items-center justify-center">
                <span className="font-poppins font-bold text-white text-lg">N</span>
              </div>
              <span className="font-poppins font-bold text-xl tracking-tight text-white">Neomine</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              The Future of Mobile Mining.<br/>
              Empowering individuals globally through decentralized hardware utilization.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Ecosystem</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-neomine-teal transition-colors">Mining App</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neomine-teal transition-colors">Explorer</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neomine-teal transition-colors">Wallet (Beta)</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neomine-teal transition-colors">Staking</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-neomine-teal transition-colors">Whitepaper</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neomine-teal transition-colors">Github</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neomine-teal transition-colors">Audits</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neomine-teal transition-colors">Brand Kit</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Neomine Network. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
