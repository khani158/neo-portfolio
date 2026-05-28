import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Mining Rewards', value: 40, color: '#00F5D4' }, // Cyan
  { name: 'Liquidity', value: 20, color: '#7B2FF7' }, // Purple
  { name: 'Staking', value: 15, color: '#3B82F6' }, // Blue
  { name: 'Marketing', value: 10, color: '#EC4899' }, // Pink
  { name: 'Team', value: 10, color: '#F59E0B' }, // Yellow
  { name: 'Reserve', value: 5, color: '#F5F5F5' }, // White
];

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="py-32 relative bg-[#030510]">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neo-purple/5 to-transparent border-t border-b border-white/5" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
           <motion.div
             initial={{ opacity: 0, y: -20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="inline-flex items-center gap-2 mb-4"
          >
             <div className="w-1.5 h-1.5 rounded-full bg-neo-cyan shadow-[0_0_10px_#00F5D4]" />
             <span className="text-neo-cyan font-space tracking-widest text-sm uppercase">Economics Requirements</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-space font-bold mb-6 text-white">
            <span className="text-gradient">Tokenomics</span> Architecture
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
            A rigorously audited distribution model designed to incentivize network growth while ensuring absolute anti-inflationary protection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="h-[450px] w-full relative"
          >
            {/* Center glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-neo-cyan/20 blur-[50px] rounded-full pointer-events-none" />
            
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={110}
                  outerRadius={160}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={8}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} className="drop-shadow-[0_0_10px_rgba(0,0,0,0.5)] outline-none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151030', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '16px', backdropFilter: 'blur(10px)' }}
                  itemStyle={{ color: '#fff', fontFamily: 'Space Grotesk', fontWeight: 'bold' }}
                  formatter={(value: number) => [`${value}%`, 'Allocation']}
                  cursor={false}
                />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <span className="block text-sm text-gray-400 tracking-widest uppercase mb-1">Total Supply</span>
              <span className="block text-4xl font-space font-bold text-white">10B</span>
            </div>
          </motion.div>

          <div className="space-y-4">
            {data.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx, type: "spring" }}
                className="glass-card-premium p-6 rounded-2xl flex items-center justify-between group hover:scale-[1.02] transition-transform duration-300 cursor-default"
              >
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full shadow-lg" style={{ backgroundColor: item.color, boxShadow: `0 0 15px ${item.color}` }} />
                  <div>
                      <h4 className="font-space font-bold text-white text-lg">{item.name}</h4>
                  </div>
                </div>
                <div className="text-right">
                    <span className="font-space font-bold text-2xl text-white block">{item.value}%</span>
                    <span className="text-xs text-gray-500 uppercase tracking-widest mt-1 block">{(item.value * 100).toLocaleString()}M NMX</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
