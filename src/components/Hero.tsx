import { motion } from 'motion/react';
import ParticlesBackground from './ParticlesBackground';
import { ArrowRight, FileText } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <ParticlesBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-neomine-teal/30 text-neomine-teal text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-neomine-teal animate-pulse" />
          The Next Generation Web3 Ecosystem
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl font-poppins font-bold tracking-tight mb-6"
        >
          <span className="block text-white">Mine. Earn.</span>
          <span className="block text-gradient">Grow.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed mb-12"
        >
          Neomine is a next-generation Web3 social mining ecosystem designed for global adoption. Start building your digital wealth today directly from your device.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-neomine-teal text-neomine-bg px-8 py-4 rounded-full font-semibold text-lg hover:bg-white transition-all shadow-[0_0_30px_rgba(0,201,167,0.4)] group">
            Start Mining
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 glass-card hover:bg-white/5 border border-white/10 px-8 py-4 rounded-full font-semibold text-lg transition-all text-white">
            <FileText className="w-5 h-5" />
            Read Whitepaper
          </button>
        </motion.div>
      </div>
    </section>
  );
}
