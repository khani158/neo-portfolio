import { motion, useMotionValue, useTransform } from 'motion/react';
import { Smartphone, Wallet, Vote, Sparkles, Activity, Eye, ShieldCheck, Cpu } from 'lucide-react';
import React from 'react';

const features = [
  {
    title: "One-Tap Mining",
    desc: "Start mining with a single tap every 24 hours. No complex setup, no hardware degradation. Powered by advanced energy-efficient consensus.",
    icon: Activity,
    color: "from-neo-cyan to-blue-500"
  },
  {
    title: "Referral Engine",
    desc: "Multi-tier affiliate smart contracts. Build your mining fleet and passively scale your rewards with enterprise-grade tracking.",
    icon: Network,
    color: "from-blue-500 to-neo-purple"
  },
  {
    title: "Neo-Wallet Integration",
    desc: "Military-grade non-custodial storage. Seamlessly swap, stake, and bridge assets natively within the mobile application.",
    icon: Wallet,
    color: "from-neo-purple to-pink-500"
  },
  {
    title: "NFT Ascendancy",
    desc: "Dynamic utility NFTs that provide permanent multiplier boosts to your base mining rate and unlock governance voting rights.",
    icon: Sparkles,
    color: "from-pink-500 to-red-500"
  },
  {
    title: "Liquid Staking",
    desc: "Lock your $NMX tokens in audited smart contracts to earn auto-compounding yields while maintaining ecosystem liquidity.",
    icon: Cpu,
    color: "from-red-500 to-orange-500"
  },
  {
    title: "DAO Governance",
    desc: "True decentralization. Every token holder shapes the future protocol upgrades through a transparent on-chain voting mechanism.",
    icon: Vote,
    color: "from-orange-500 to-yellow-500"
  }
];

function Network(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
    </svg>
  );
}

function FeatureCard({ feature, index }: { feature: typeof features[0], index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const Icon = feature.icon;

  return (
    <motion.div
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="relative z-10"
    >
      <motion.div
        onMouseMove={handleMouse}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="glass-card-premium h-full p-8 rounded-3xl relative overflow-hidden group cursor-pointer border-white/5 hover:border-neo-cyan/30 transition-colors duration-500"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Glow effect that follows mouse simulated by background gradient */}
        <div className={`absolute -right-20 -top-20 w-40 h-40 bg-gradient-to-br ${feature.color} rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
        
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} p-[1px] mb-6 shadow-lg shadow-neo-cyan/10`}>
          <div className="w-full h-full bg-neo-bg rounded-2xl flex items-center justify-center">
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>

        <h3 className="text-2xl font-space font-bold mb-4 text-white group-hover:text-neo-cyan transition-colors">{feature.title}</h3>
        <p className="text-gray-400 leading-relaxed font-light">{feature.desc}</p>
        
        <div className="absolute bottom-6 right-6 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
             <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                 <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                 </svg>
             </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="py-32 relative">
      <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-neo-purple/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-neo-cyan/10 blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 mb-4"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-neo-cyan shadow-[0_0_10px_#00F5D4]" />
                <span className="text-neo-cyan font-space tracking-widest text-sm uppercase">Ecosystem</span>
              </motion.div>
              <motion.h2 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="text-4xl md:text-5xl lg:text-7xl font-space font-bold text-white mb-6 leading-tight"
              >
                Architecting the <br/><span className="text-gradient">Next Generation</span>
              </motion.h2>
            </div>
            <motion.p 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-gray-400 max-w-md text-lg leading-relaxed pb-4"
            >
              Beyond simple mobile mining. Neomine provides a comprehensive suite of Web3 tools engineered for scale, security, and exponential growth.
            </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} feature={feature} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
