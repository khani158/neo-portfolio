import { motion } from 'motion/react';
import { Smartphone, Wallet, Vote, Image as ImageIcon } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: <Smartphone className="w-6 h-6 text-neomine-teal" />,
      title: "Mobile Mining",
      desc: "Eco-friendly, battery-efficient mining algorithm that lets anyone participate."
    },
    {
      icon: <Wallet className="w-6 h-6 text-blue-400" />,
      title: "Future Wallet & Staking",
      desc: "Non-custodial storage with built-in yield generation mechanisms."
    },
    {
      icon: <ImageIcon className="w-6 h-6 text-purple-400" />,
      title: "NFT Ecosystem",
      desc: "Exclusive digital assets granting boosting multipliers and platform perks."
    },
    {
      icon: <Vote className="w-6 h-6 text-pink-400" />,
      title: "Community Governance",
      desc: "True decentralization where token holders vote on key protocol upgrades."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-poppins font-bold mb-6"
          >
            A Vision for <span className="text-gradient">True Decentralization</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Neomine democratizes access to cryptocurrency. By leveraging everyday devices securely, we're building the most inclusive and distributed network on the planet.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold font-poppins mb-3">{pillar.title}</h3>
              <p className="text-gray-400 leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
