import { motion } from 'motion/react';

const timeline = [
  {
    phase: "Phase 1",
    date: "Q4 2026",
    title: "App & Website Launch",
    status: "active"
  },
  {
    phase: "Phase 2",
    date: "Q1 2027",
    title: "Token Launch & Listing",
    status: "upcoming"
  },
  {
    phase: "Phase 3",
    date: "Q2 2027",
    title: "Web3 Wallet Release",
    status: "upcoming"
  },
  {
    phase: "Phase 4",
    date: "Q3 2028",
    title: "NFT & Staking Ecosystem",
    status: "upcoming"
  },
  {
    phase: "Phase 5",
    date: "Q4 2028",
    title: "Global Expansion & DAO",
    status: "upcoming"
  }
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            The <span className="text-gradient">Roadmap</span>
          </h2>
          <p className="text-gray-400">Our strategic path to mass adoption and ecosystem maturity.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2" />

          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 * idx }}
              className={`relative flex items-center mb-12 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} pl-12 md:pl-0`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[20px] md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 bg-neomine-bg border-2 border-neomine-teal z-10">
                {item.status === 'active' && (
                  <div className="absolute inset-0 bg-neomine-teal rounded-full animate-ping opacity-50" />
                )}
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 text-left md:text-right' : 'md:pl-12 text-left'}`}>
                <div className="glass-card p-6 rounded-2xl inline-block w-full max-w-sm hover:border-neomine-teal/50 transition-colors">
                  <span className="text-neomine-teal text-sm font-bold tracking-wider uppercase mb-1 block">
                    {item.phase} • {item.date}
                  </span>
                  <h3 className="text-xl font-poppins font-bold text-white">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
