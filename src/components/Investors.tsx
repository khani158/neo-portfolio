import { motion } from 'motion/react';
import { Network, Lock, Zap, Target } from 'lucide-react';

const metrics = [
  { icon: Lock, title: "Audited Security", desc: "Rigorous smart contract audits by tier-1 firms." },
  { icon: Network, title: "Scalable Infra", desc: "Built on high-throughput, low-fee architecture." },
  { icon: Target, title: "Clear Roadmap", desc: "Committed to delivering milestones on schedule." },
  { icon: Zap, title: "Sustainable Yield", desc: "Real revenue mechanisms, not inflationary tokens." }
];

export default function Investors() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-neomine-teal/5" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neomine-teal/20 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neomine-teal/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-neomine-teal font-bold tracking-wider uppercase mb-4 block">Investor Relations</span>
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
              Built for <span className="text-gradient">Long-Term Value</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Neomine approaches Web3 with an institutional mindset. We prioritize rigorous security, transparent governance, and sustainable tokenomics to create a protocol capable of managing billions in value.
            </p>
            <button className="bg-white text-neomine-bg px-8 py-4 rounded-full font-bold hover:bg-neomine-teal transition-colors duration-300">
              View Deck & Audit Reports
            </button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {metrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx }}
                  className="bg-neomine-bg/80 border border-white/5 p-6 rounded-2xl hover:border-neomine-teal/30 transition-colors"
                >
                  <Icon className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-white font-bold mb-2">{metric.title}</h3>
                  <p className="text-gray-400 text-sm">{metric.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
