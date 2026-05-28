import { motion } from 'motion/react';
import { Network, Lock, Zap, Target, ShieldCheck, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const metrics = [
  { icon: Lock, title: "CertiK Audited", desc: "Highest tiers of security validation passed with 98% score." },
  { icon: Network, title: "L1 Architecture", desc: "Proprietary scalable blockchain capable of 100k TPS." },
  { icon: Target, title: "Fully Compliant", desc: "Adhering to major regulatory frameworks globally." },
  { icon: ShieldCheck, title: "Multi-Sig Treasury", desc: "Founds protected by gnosis safe and multiple institutional signatures." }
];

export default function Investors() {
  return (
    <section id="investors" className="py-32 relative overflow-hidden bg-neo-bg border-b border-white/5">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-neo-cyan/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-neo-purple/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="h-[1px] w-8 bg-neo-cyan" />
              <span className="text-neo-cyan font-space tracking-widest text-sm uppercase">Trust & Security</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-space font-bold mb-8 text-white leading-tight">
              Built for <br/><span className="text-gradient">Institutional Trust</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light pr-8">
              Neomine bridges the gap between everyday users and institutional finance. We prioritize rigorous security, transparent governance, and sustainable tokenomics to engineer a protocol capable of managing billions in total value locked.
            </p>
            
            <div className="flex gap-4">
              <button onClick={() => toast.info('Pitch Deck PDF will be available publicly soon.')} className="bg-white text-neo-bg px-8 py-4 rounded-full font-space font-bold hover:bg-neo-cyan transition-colors duration-300 flex items-center gap-2">
                Download Pitch Deck
                <ChevronRight className="w-5 h-5" />
              </button>
              <button onClick={() => toast.info('CertiK Audit Reports are currently under final review.')} className="glass-card text-white px-8 py-4 rounded-full font-space font-bold hover:bg-white/10 transition-colors duration-300 border-white/20">
                Audit Reports
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
             <div className="absolute inset-0 bg-gradient-to-br from-neo-cyan/20 to-neo-purple/20 blur-[80px] -z-10" />
            {metrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx }}
                  className="glass-card-premium p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner">
                      <Icon className="w-6 h-6 text-neo-cyan group-hover:text-neo-purple transition-colors" />
                  </div>
                  <h3 className="text-white font-space font-bold text-xl mb-3">{metric.title}</h3>
                  <p className="text-gray-400 font-light text-sm leading-relaxed">{metric.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
