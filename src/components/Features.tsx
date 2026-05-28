import { motion } from 'motion/react';
import { Fingerprint, Users, ShieldCheck, Wallet, Coins, Image as ImageIcon } from 'lucide-react';

const featuresList = [
  {
    icon: Fingerprint,
    title: "One-Tap Mining",
    desc: "Start mining with a single tap every 24 hours. No complex setup or hardware needed."
  },
  {
    icon: Users,
    title: "Referral Rewards",
    desc: "Build your team and increase your base mining rate by inviting active users."
  },
  {
    icon: ShieldCheck,
    title: "Secure Ecosystem",
    desc: "Enterprise-grade security protocols ensuring your data and assets are strictly protected."
  },
  {
    icon: Wallet,
    title: "Future Wallet",
    desc: "A seamless, secure non-custodial Web3 wallet integrated directly into the app."
  },
  {
    icon: Coins,
    title: "Staking Rewards",
    desc: "Lock your mined tokens to earn passive yields and contribute to network security."
  },
  {
    icon: ImageIcon,
    title: "NFT Integration",
    desc: "Mint exclusive NFTs that unlock premium platform features and governance voting."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            Ecosystem <span className="text-gradient">Features</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Everything you need to thrive in the new decentralized economy, built with Apple-level simplicity and Binance-grade security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="relative group p-1 rounded-3xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neomine-teal/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative glass-card h-full p-8 rounded-3xl bg-neomine-bg/90 m-[1px]">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neomine-teal/20 to-blue-500/20 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-neomine-teal" />
                  </div>
                  <h3 className="text-xl font-bold font-poppins mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
