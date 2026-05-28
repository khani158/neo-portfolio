import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const timeline = [
  {
    phase: "01",
    date: "Q4 2026",
    title: "Protocol Genesis",
    desc: "Deployment of core smart contracts and launch of the beta mobile mining application.",
    status: "active"
  },
  {
    phase: "02",
    date: "Q1 2027",
    title: "Token Generation & Liquidity",
    desc: "Public TGE, tier-1 CEX listings, and initialization of decentralized liquidity pools.",
    status: "upcoming"
  },
  {
    phase: "03",
    date: "Q2 2027",
    title: "Neo-Wallet Integration",
    desc: "Release of the native non-custodial wallet with cross-chain atomic swap capabilities.",
    status: "upcoming"
  },
  {
    phase: "04",
    date: "Q4 2027",
    title: "Mainnet V2 & Staking",
    desc: "Launch of dedicated layer-1 infrastructure with delegator staking frameworks.",
    status: "upcoming"
  },
  {
    phase: "05",
    date: "2028",
    title: "DAO Autonomy",
    desc: "Full transition to community governance and institutional enterprise partnerships.",
    status: "upcoming"
  }
];

export default function Roadmap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="roadmap" className="py-32 relative overflow-hidden bg-neo-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-5xl md:text-7xl font-space font-bold mb-6 text-white"
          >
            Evolution <span className="text-gradient">Timeline</span>
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            A meticulously structured architectural plan designed to ensure long-term sustainability and exponential market capture.
          </motion.p>
        </div>

        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Animated Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2" />
          <motion.div 
            style={{ height: lineHeight }}
            className="absolute left-[28px] md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-neo-cyan to-neo-purple -translate-x-1/2 origin-top shadow-[0_0_10px_#00F5D4]" 
          />

          {timeline.map((item, idx) => (
            <div key={idx} className={`relative flex items-center mb-24 last:mb-0 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} pl-20 md:pl-0`}>
              
              {/* Dot Center */}
              <div className="absolute left-[28px] md:left-1/2 w-14 h-14 rounded-full -translate-x-1/2 bg-neo-bg border border-white/10 z-10 p-2">
                 <div className={`w-full h-full rounded-full flex items-center justify-center font-space font-bold text-sm ${item.status === 'active' ? 'bg-neo-cyan text-neo-bg shadow-[0_0_20px_#00F5D4]' : 'bg-white/5 text-gray-500'}`}>
                    {item.phase}
                 </div>
              </div>

              {/* Card content */}
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}
              >
                <div className="glass-card-premium p-8 rounded-3xl inline-block w-full hover:border-neo-cyan/30 transition-colors group">
                  <div className={`text-sm font-space tracking-widest uppercase mb-3 ${item.status === 'active' ? 'text-neo-cyan' : 'text-neo-purple'}`}>
                    {item.date}
                  </div>
                  <h3 className="text-3xl font-space font-bold text-white mb-4 group-hover:text-neo-cyan transition-colors">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
