
import { motion } from 'framer-motion';
import { Smartphone, ShieldCheck, Zap } from 'lucide-react';

export const HeroOverlay = () => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <div className="flex items-center justify-center mb-6 space-x-2">
          <div className="px-3 py-1 text-xs font-bold tracking-widest uppercase border rounded-full border-sos-cyan/30 bg-sos-cyan/10 text-sos-cyan">
            Investor Preview 2026
          </div>
        </div>
        
        <h1 className="mb-6 text-6xl font-extrabold leading-tight tracking-tighter md:text-8xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
          Your Safety. <br />
          <span className="text-sos-cyan drop-shadow-[0_0_20px_rgba(0,224,255,0.4)]">One Tap Away.</span>
        </h1>
        
        <p className="max-w-2xl mx-auto mb-10 text-lg md:text-xl text-white/60">
          Instantly alert your guardians, share your live location, and stay connected in emergencies with the world's fastest real-time safety ecosystem.
        </p>
        
        <div className="flex flex-col items-center justify-center space-y-4 md:flex-row md:space-y-0 md:space-x-6 pointer-events-auto">
          <button className="w-full btn-primary md:w-auto">
            Download App
          </button>
          <button className="w-full btn-secondary md:w-auto">
            View Live Demo
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-0 right-0 flex justify-center space-x-12 px-6"
      >
        {[
          { icon: Zap, label: "Instant SOS" },
          { icon: ShieldCheck, label: "Verified Guardians" },
          { icon: Smartphone, label: "Live Tracking" }
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center text-white/40">
            <item.icon className="w-6 h-6 mb-2" />
            <span className="text-xs font-medium tracking-wider uppercase">{item.label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
