import { motion } from 'motion/react';
import { Send, Twitter, Shield } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

function DiscordIcon(props: any) {
  return (
     <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 127.14 96.36">
        <path fill="currentColor" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.31,60,73.31,53s5-12.74,11.43-12.74S96.1,46,96,53,91,65.69,84.69,65.69Z"/>
     </svg>
  )
}

export default function Community() {
  const [email, setEmail] = useState('');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter an email address');
      return;
    }
    toast.success('Waitlist request open! Sending to khani79zc@gmail.com');
    window.location.href = `mailto:khani79zc@gmail.com?subject=Neomine Waitlist Request&body=Please add me to the waitlist: ${email}`;
    setEmail('');
  };

  const socials = [
    { name: 'X / Twitter', icon: Twitter, href: '#', bg: 'hover:bg-[#1DA1F2]' },
    { name: 'Telegram', icon: Send, href: '#', bg: 'hover:bg-[#0088cc]' },
    { name: 'Discord', icon: DiscordIcon, href: '#', bg: 'hover:bg-[#5865F2]' },
  ];

  return (
    <section className="py-32 relative text-center bg-[#030510]">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative"
        >
          {/* Futuristic Border Frame */}
          <div className="absolute inset-0 bg-gradient-to-r from-neo-cyan to-neo-purple rounded-[3rem] p-[2px]">
             <div className="absolute inset-0 bg-neo-bg rounded-[3rem]" />
          </div>

          <div className="relative glass-card-premium rounded-[3rem] p-12 md:p-24 overflow-hidden border-none shadow-[0_0_50px_rgba(0,245,212,0.1)]">
            {/* Glows */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-neo-purple/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-neo-cyan/20 rounded-full blur-[100px]" />

            <div className="relative z-10">
              <Shield className="w-16 h-16 text-white mx-auto mb-8 opacity-50" />
              <h2 className="text-5xl md:text-7xl font-space font-bold mb-6 text-white">
                Global <span className="text-gradient">Syndicate</span>
              </h2>
              <p className="text-gray-400 text-lg md:text-xl xl:text-2xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                Join over 2 million nodes worldwide. Shape the future protocol and get early access to mainnet rewards.
              </p>

              {/* Newsletter */}
              <div className="max-w-md mx-auto mb-16 relative">
                 <div className="absolute -inset-1 bg-gradient-to-r from-neo-cyan to-neo-purple rounded-full blur opacity-30"></div>
                 <form onSubmit={handleJoin} className="relative flex items-center bg-neo-bg border border-white/10 rounded-full p-2">
                    <input 
                       type="email" 
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       placeholder="Enter your email address" 
                       className="bg-transparent border-none outline-none text-white px-6 w-full font-light"
                    />
                    <button type="submit" className="bg-white text-neo-bg px-6 py-3 rounded-full font-space font-bold whitespace-nowrap hover:bg-neo-cyan transition-colors">
                       Join Waitlist
                    </button>
                 </form>
              </div>

              <div className="flex flex-wrap justify-center gap-6">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-3 px-8 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md text-white font-space font-bold uppercase tracking-wide transition-all duration-300 ${social.bg} hover:border-transparent cursor-pointer`}
                    >
                      <Icon className="w-5 h-5 fill-current" />
                      {social.name}
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
