import { motion } from 'motion/react';
import { Shield, Sparkles, Globe, Coins } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: Globe,
      title: "Decentralized Infrastructure",
      desc: "Built on a custom hybrid blockchain, ensuring lightning-fast finality without compromising layer-1 security.",
      color: "text-neo-cyan"
    },
    {
      icon: Shield,
      title: "Quantum-Resistant",
      desc: "Future-proofing the entire ecosystem with post-quantum cryptographic primitives.",
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Deflationary Mechanics",
      desc: "Algorithmic token burns tied directly to network usage and transaction volume.",
      color: "text-neo-purple"
    },
    {
      icon: Coins,
      title: "Interoperable Assets",
      desc: "Native cross-chain bridging enabling seamless movement of $NMX across major networks.",
      color: "text-pink-400"
    }
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-neo-bg">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
             initial={{ opacity: 0, y: -20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="inline-flex justify-center mb-4"
          >
             <span className="text-neo-purple font-space tracking-widest text-sm uppercase px-4 py-1.5 rounded-full border border-neo-purple/30 bg-neo-purple/10">The Core Engine</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-space font-bold mb-8 leading-tight text-white"
          >
            Engineering the <br/> <span className="text-gradient">Financial Singularity</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 font-light"
          >
            Neomine is not just an application; it is a foundational protocol. We are democratizing institutional-level crypto mining by routing complex hashing algorithms through an optimized, decentralized mobile fleet.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx, type: "spring", stiffness: 50 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-neo-cyan/20 to-neo-purple/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative p-10 rounded-3xl bg-neo-light/80 border border-white/5 hover:border-white/10 backdrop-blur-xl h-full transition-colors duration-300">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 relative overflow-hidden group-hover:scale-110 transition-transform duration-500">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Icon className={`w-8 h-8 ${pillar.color}`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-space text-white mb-3 tracking-wide">{pillar.title}</h3>
                      <p className="text-gray-400 leading-relaxed font-light">{pillar.desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
