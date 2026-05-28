import { motion } from 'motion/react';
import { Network, Lock, Zap, Target } from 'lucide-react';
import { useEffect, useState } from 'react';

const stats = [
  { label: "Active Nodes", target: 45000, suffix: "+" },
  { label: "TPS Capacity", target: 100000, suffix: "" },
  { label: "Staked Value", target: 250, suffix: "M", prefix: "$" },
  { label: "Global Users", target: 2, suffix: "M+", prefix: "" }
];

function Counter({ target, suffix = "", prefix = "" }: { target: number, suffix?: string, prefix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 2000;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing out function
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [target]);

  // Format large numbers with commas
  const formattedCount = count >= 1000 ? count.toLocaleString() : count;

  return <span>{prefix}{formattedCount}{suffix}</span>;
}

export default function Statistics() {
  return (
    <section className="py-20 relative z-10 -mt-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card-premium rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Light effects */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neo-cyan to-transparent opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-neo-purple/10 blur-[100px] pointer-events-none" />

          {stats.map((stat, idx) => (
            <div key={idx} className="text-center w-full md:w-1/4 relative z-10">
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="text-4xl md:text-5xl font-space font-bold text-white mb-2"
              >
                <Counter target={stat.target} suffix={stat.suffix} prefix={stat.prefix} />
              </motion.div>
              <div className="text-neo-cyan font-medium uppercase tracking-widest text-sm text-gradient">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
