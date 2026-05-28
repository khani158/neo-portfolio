import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Mining Rewards', value: 40, color: '#00C9A7' },
  { name: 'Liquidity', value: 20, color: '#3B82F6' },
  { name: 'Staking', value: 15, color: '#8B5CF6' },
  { name: 'Marketing', value: 10, color: '#EC4899' },
  { name: 'Team', value: 10, color: '#F59E0B' },
  { name: 'Reserve', value: 5, color: '#64748B' },
];

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            Sustainable <span className="text-gradient">Tokenomics</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A carefully balanced distribution model designed to reward community participation and ensure long-term ecosystem health.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[400px] w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={100}
                  outerRadius={140}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#112240', border: '1px solid rgba(0, 201, 167, 0.2)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => [`${value}%`, 'Allocation']}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          <div className="space-y-4">
            {data.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="glass-card p-4 rounded-xl flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="font-medium text-white">{item.name}</span>
                </div>
                <span className="font-bold text-lg">{item.value}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
