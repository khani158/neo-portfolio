import { motion } from 'motion/react';
import { Network, Shield, Cpu, Activity, Coins, Server } from 'lucide-react';

export default function DashboardPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-neo-purple/10 to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4"
          >
             <div className="w-1.5 h-1.5 rounded-full bg-neo-cyan shadow-[0_0_10px_#00F5D4]" />
             <span className="text-neo-cyan font-space tracking-widest text-sm uppercase">Live Infrastructure</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-7xl font-space font-bold mb-6"
          >
            Institutional-Grade <br/><span className="text-gradient">Visibility</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto rounded-3xl p-1 bg-gradient-to-b from-white/10 to-transparent"
        >
           <div className="absolute top-0 right-[20%] w-32 h-[1px] bg-gradient-to-r from-transparent via-neo-cyan to-transparent shadow-[0_0_15px_#00F5D4]" />
           
           <div className="glass-card-premium rounded-[1.4rem] p-6 lg:p-8 relative overflow-hidden">
             
             {/* Header */}
             <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                   <div className="flex gap-1.5">
                     <div className="w-3 h-3 rounded-full bg-red-500" />
                     <div className="w-3 h-3 rounded-full bg-yellow-500" />
                     <div className="w-3 h-3 rounded-full bg-green-500" />
                   </div>
                   <div className="h-6 w-px bg-white/10" />
                   <span className="font-space text-white/50 text-sm">network_monitor.exe</span>
                </div>
                <div className="flex items-center gap-2 text-neo-cyan text-sm border border-neo-cyan/20 bg-neo-cyan/10 px-3 py-1.5 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-neo-cyan animate-pulse" />
                  System Online
                </div>
             </div>

             {/* UI Grid System */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Graph Card */}
                <div className="lg:col-span-2 glass-card rounded-2xl p-6 border-white/5">
                   <div className="flex justify-between items-start mb-6">
                      <div>
                        <div className="text-gray-400 text-sm mb-1">Total Network Hashrate</div>
                        <div className="text-3xl font-space font-bold text-white">45.82 EH/s</div>
                      </div>
                      <Activity className="text-neo-cyan w-6 h-6" />
                   </div>
                   {/* Simulated Graph Line */}
                   <div className="h-32 w-full mt-4 flex items-end gap-1">
                      {[40, 45, 30, 60, 55, 70, 65, 80, 75, 90, 85, 100].map((h, i) => (
                        <motion.div 
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${h}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05, duration: 0.5 }}
                          className="flex-1 bg-gradient-to-t from-neo-cyan/10 to-neo-cyan/80 rounded-t-sm"
                        />
                      ))}
                   </div>
                </div>

                {/* Side Stats */}
                <div className="space-y-6">
                   <div className="glass-card rounded-2xl p-6 border-white/5 relative overflow-hidden">
                     <div className="absolute right-0 top-0 w-24 h-24 bg-neo-purple/20 blur-2xl rounded-full" />
                     <div className="text-gray-400 text-sm mb-1">Current Block</div>
                     <div className="text-2xl font-space font-bold text-white font-mono"># 1,482,901</div>
                     <div className="mt-4 flex items-center justify-between text-xs text-white/50 border-t border-white/5 pt-3">
                        <span>Latest: 12s ago</span>
                        <div className="spinner-glow w-3 h-3 border-2 border-neo-purple border-t-transparent rounded-full animate-spin" />
                     </div>
                   </div>
                   <div className="glass-card rounded-2xl p-6 border-white/5">
                     <div className="text-gray-400 text-sm mb-1">Active Miners</div>
                     <div className="text-2xl font-space font-bold text-white border-l-2 border-neo-cyan pl-3">2,148,093</div>
                   </div>
                </div>
             </div>

             {/* Bottom Track */}
             <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                 {[
                   { label: "Network Load", val: "34%", icon: Server },
                   { label: "Token Price", val: "$0.045", icon: Coins },
                   { label: "Security Status", val: "Optimal", icon: Shield },
                   { label: "Consensus", val: "PoW/PoS", icon: Cpu }
                 ].map((stat, idx) => {
                   const Icon = stat.icon;
                   return (
                     <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-black/50 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-gray-400" />
                        </div>
                        <div>
                           <div className="text-xs text-gray-400">{stat.label}</div>
                           <div className="font-space font-bold text-white">{stat.val}</div>
                        </div>
                     </div>
                   )
                 })}
             </div>

           </div>
        </motion.div>
      </div>
    </section>
  );
}
