import { motion } from 'motion/react';
import { Send, MessageSquare, Twitter } from 'lucide-react';

export default function Community() {
  const socials = [
    { name: 'Twitter (X)', icon: Twitter, href: '#', color: 'hover:bg-[#1DA1F2]' },
    { name: 'Telegram', icon: Send, href: '#', color: 'hover:bg-[#0088cc]' },
    { name: 'Discord', icon: MessageSquare, href: '#', color: 'hover:bg-[#5865F2]' },
  ];

  return (
    <section className="py-24 relative text-center">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-[3rem] p-12 md:p-20 relative overflow-hidden"
        >
          {/* Internal Glows */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neomine-teal/20 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-poppins font-bold mb-6">
              Join the <span className="text-gradient">Movement</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              Become an early adopter. Connect with thousands of miners worldwide and shape the future of decentralized networks.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white font-medium transition-all duration-300 ${social.color}`}
                  >
                    <Icon className="w-5 h-5" />
                    {social.name}
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
