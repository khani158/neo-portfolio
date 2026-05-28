import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, FileText, ChevronRight, Play, X } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-neo-bg">
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          >
            <div className="relative w-full max-w-[400px] aspect-[9/16] bg-black rounded-2xl overflow-hidden border border-neo-cyan/20 shadow-[0_0_50px_rgba(0,245,212,0.2)]">
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/PhOb8S7jvFE?autoplay=1" 
                title="Neomine Vision" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
         <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neo-purple/20 rounded-full blur-[150px] mix-blend-screen" />
         <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-neo-cyan/10 rounded-full blur-[150px] mix-blend-screen" />
         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neo-bg/80 to-neo-bg" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-neo-cyan/30 bg-neo-cyan/5 text-neo-cyan text-sm font-space font-medium tracking-wide mb-8 backdrop-blur-md"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neo-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-neo-cyan"></span>
            </span>
            Neomine Mainnet is Live
            <ChevronRight className="w-4 h-4" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-7xl lg:text-8xl font-space font-bold tracking-tight mb-8 leading-[1.1]"
          >
            <span className="block text-white">Mine. Earn.</span>
            <span className="block text-gradient">Grow.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-xl font-light leading-relaxed mb-12"
          >
            The Future of Mobile Mining & Web3 Ecosystems. Institutional-grade yield generation, accessible directly from your smartphone.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-5"
          >
            <button onClick={() => toast.success('Connecting to nearest mining node... Please wait for Mainnet authentication.')} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-neo-cyan to-[#00c2a8] text-neo-bg px-8 py-5 rounded-full font-space font-bold text-lg hover:shadow-[0_0_40px_rgba(0,245,212,0.6)] transition-all duration-300 scale-100 hover:scale-105 active:scale-95 group">
              Start Mining Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
            <button onClick={() => setIsVideoOpen(true)} className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-5 rounded-full font-space font-bold text-lg transition-all text-white backdrop-blur-md hover:border-white/20">
              <div className="w-8 h-8 rounded-full bg-white text-neo-bg flex items-center justify-center pl-1">
                 <Play className="w-4 h-4" />
              </div>
              Watch Vision
            </button>
          </motion.div>
        </div>

        {/* Right 3D Mockup Area */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.2, delay: 0.2, type: "spring" }}
           className="relative h-[600px] w-full hidden lg:flex items-center justify-center perspective-1000"
        >
            {/* Holographic Glowing Orbs behind phone */}
            <div className="absolute w-[400px] h-[400px] bg-neo-cyan/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="absolute w-[300px] h-[300px] bg-neo-purple/30 rounded-full blur-[80px] translate-x-32 translate-y-20 animate-pulse" style={{ animationDuration: '6s' }} />

            {/* Floating tokens */}
            <motion.div 
              animate={{ y: [-15, 15, -15], x: [-5, 5, -5], rotate: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute top-8 right-16 w-20 h-20 rounded-full glass-card border border-neo-cyan/40 flex items-center justify-center shadow-[0_0_30px_rgba(0,245,212,0.4)] z-20 backdrop-blur-xl bg-gradient-to-br from-neo-cyan/30 to-transparent p-1"
            >
               <div className="w-full h-full rounded-full overflow-hidden bg-transparent flex items-center justify-center">
                  <img src="/logo.png" alt="NMX" className="w-[85%] h-[85%] object-contain drop-shadow-[0_0_15px_rgba(0,245,212,0.8)]" />
               </div>
            </motion.div>

            <motion.div 
              animate={{ y: [15, -15, 15], x: [5, -5, 5], rotate: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-16 left-8 w-24 h-24 rounded-full glass-card border border-neo-purple/40 flex items-center justify-center shadow-[0_0_30px_rgba(123,47,247,0.4)] z-20 backdrop-blur-xl bg-gradient-to-br from-neo-purple/30 to-transparent p-1"
            >
               <div className="w-full h-full rounded-full overflow-hidden bg-transparent flex items-center justify-center">
                  <img src="/logo.png" alt="NMX" className="w-[85%] h-[85%] object-contain drop-shadow-[0_0_15px_rgba(123,47,247,0.8)]" />
               </div>
            </motion.div>
            
            {/* Extra ambient floating particles */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [-20, 20, -20],
                  opacity: [0.2, 0.6, 0.2]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + i,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
                className={`absolute w-2 h-2 rounded-full ${i % 2 === 0 ? 'bg-neo-cyan shadow-[0_0_10px_#00F5D4]' : 'bg-neo-purple shadow-[0_0_10px_#7B2FF7]'} z-20`}
                style={{
                  top: `${20 + i * 15}%`,
                  left: `${10 + i * 20}%`,
                }}
              />
            ))}

            {/* Phone Mockup Frame */}
            <motion.div 
               animate={{ y: [-20, 20, -20], rotateX: [8, -8, 8], rotateY: [-18, -8, -18] }}
               transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
               className="relative w-[300px] h-[600px] rounded-[3.5rem] border-[1px] border-white/30 bg-gradient-to-b from-gray-800 via-gray-900 to-black shadow-[30px_30px_60px_rgba(0,0,0,0.9),_0_0_50px_rgba(0,245,212,0.15)] p-2 z-10 style-preserve-3d"
            >
                {/* Screen glass reflection */}
                <div className="absolute top-0 right-0 w-full h-[150px] bg-gradient-to-tr from-transparent to-white/20 rounded-tr-[3rem] rounded-bl-[100%] pointer-events-none z-30 opacity-60" />
                
                {/* Notch */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-36 h-7 bg-black rounded-full z-30 flex items-center justify-center gap-2 px-3 shadow-inner">
                   <div className="w-2 h-2 rounded-full bg-neo-cyan/50 shadow-[0_0_5px_#00F5D4]" />
                   <div className="w-16 h-1 rounded-full bg-white/10" />
                </div>
                
                {/* Screen Content */}
                <div className="w-full h-full rounded-[3rem] overflow-hidden bg-[#050B14] relative border border-white/5">
                   {/* Deep screen glow */}
                   <div className="absolute inset-0 bg-gradient-to-b from-neo-cyan/20 via-transparent to-neo-purple/20" />
                   <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-neo-cyan/10 to-transparent blur-xl" />
                   
                   {/* App Header */}
                   <div className="pt-16 px-6 relative z-10">
                      <div className="flex justify-between items-center mb-8">
                         <div className="w-10 h-10 rounded-full border border-neo-cyan/30 p-[1px] shadow-[0_0_10px_rgba(0,245,212,0.2)] bg-black/40">
                            <div className="w-full h-full rounded-full overflow-hidden bg-transparent flex items-center justify-center p-1">
                               <img src="/logo.png" alt="Logo" className="w-full h-full object-contain drop-shadow-[0_0_5px_rgba(0,245,212,0.8)]" />
                            </div>
                         </div>
                         <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                            <div className="w-1 h-1 rounded-full bg-white/80 shadow-[0_0_5px_white]" />
                         </div>
                      </div>
                      <div className="text-neo-cyan/70 text-xs font-semibold tracking-wider uppercase mb-2 drop-shadow-md">Active Balance</div>
                      <div className="text-4xl font-space font-bold text-white mb-8 tracking-tight drop-shadow-lg">14,208 <span className="text-neo-cyan text-2xl font-light">NMX</span></div>
                   </div>

                   {/* Holographic Mining Interface */}
                   <div className="flex justify-center items-center h-56 mb-8 relative">
                      {/* Grid background for mining area */}
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
                      
                      {/* Mining data streams (particles) */}
                      {[...Array(3)].map((_, i) => (
                         <motion.div
                            key={`stream-${i}`}
                            animate={{ y: [-20, 80], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2, delay: i * 0.6, ease: "linear" }}
                            className="absolute w-[1px] h-12 bg-gradient-to-b from-transparent via-neo-cyan to-transparent z-0"
                            style={{ left: `${30 + i * 20}%` }}
                         />
                      ))}

                      {/* Pulse rings */}
                      <motion.div 
                        animate={{ scale: [1, 1.6, 2.2], opacity: [0.6, 0.2, 0] }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut" }}
                        className="absolute w-32 h-32 rounded-full border-2 border-neo-cyan/60" 
                      />
                      <motion.div 
                        animate={{ scale: [1, 1.4, 1.8], opacity: [0.4, 0.1, 0] }}
                        transition={{ repeat: Infinity, duration: 2.5, delay: 0.8, ease: "easeOut" }}
                        className="absolute w-40 h-40 rounded-full border-2 border-neo-purple/50" 
                      />
                      
                      {/* Spinning dashed ring */}
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                        className="absolute w-48 h-48 rounded-full border-[1.5px] border-dashed border-neo-cyan/40"
                      />
                      <motion.div 
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                        className="absolute w-52 h-52 rounded-full border border-dotted border-neo-purple/40"
                      />
                      
                      {/* Glowing center orb */}
                      <div className="absolute w-28 h-28 rounded-full bg-neo-cyan/30 blur-2xl animate-pulse" />
                      
                      {/* Main Mining Button */}
                      <button className="w-28 h-28 rounded-full bg-gradient-to-br from-neo-cyan to-[#7B2FF7] shadow-[0_0_40px_rgba(0,245,212,0.8),_inset_0_0_20px_rgba(255,255,255,0.6)] flex flex-col items-center justify-center text-white relative z-10 group overflow-hidden">
                          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <span className="font-space font-bold text-xl tracking-widest relative z-10 group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_white]">MINING</span>
                          <span className="text-[10px] font-mono text-white/90 mt-1 relative z-10 animate-pulse bg-black/20 px-2 py-0.5 rounded-full">ACTIVE</span>
                      </button>
                   </div>

                   {/* Glassmorphic Stats */}
                   <div className="px-5 space-y-3 relative z-10">
                      <div className="bg-gradient-to-r from-white/10 to-white/5 border border-white/10 rounded-2xl p-4 flex justify-between items-center backdrop-blur-md shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
                         <div className="flex flex-col">
                            <span className="text-xs text-gray-400 mb-1 uppercase tracking-wider">Current Rate</span>
                            <span className="font-space font-bold text-lg text-white">+2.45 NMX/hr</span>
                         </div>
                         <div className="w-8 h-8 rounded-full bg-neo-cyan/20 flex items-center justify-center animate-pulse">
                            <div className="w-2 h-2 rounded-full bg-neo-cyan" />
                         </div>
                      </div>
                      <div className="bg-gradient-to-r from-white/10 to-white/5 border border-white/10 rounded-2xl p-4 flex justify-between items-center backdrop-blur-md shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
                         <div className="flex flex-col">
                            <span className="text-xs text-gray-400 mb-1 uppercase tracking-wider">Uptime</span>
                            <span className="font-space font-bold text-lg text-neo-purple">14:22:05</span>
                         </div>
                         <svg className="w-6 h-6 text-neo-purple/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                         </svg>
                      </div>
                   </div>
                   
                   {/* Bottom Home Indicator */}
                   <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full bg-white/30 z-30" />
                </div>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
