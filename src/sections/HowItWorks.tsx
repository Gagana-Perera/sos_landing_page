import { motion } from 'framer-motion';
import { Smartphone, Bell, Users, Map } from 'lucide-react';

const Step = ({ number, icon: Icon, title, description, isLast, delay }: { number: string, icon: any, title: string, description: string, isLast: boolean, delay: number }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="relative flex flex-col items-center text-center group"
    >
      <div className="relative z-10 w-24 h-24 mb-6 rounded-full glass-card flex items-center justify-center border-2 border-sos-cyan/20 group-hover:border-sos-cyan/50 transition-all duration-300 shadow-[0_0_20px_rgba(0,224,255,0.1)]">
        <Icon className="w-10 h-10 text-sos-cyan" />
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-sos-cyan text-black font-black flex items-center justify-center text-sm">
          {number}
        </div>
      </div>
      <h3 className="text-xl font-bold mb-3 text-white tracking-tight">
        {title}
      </h3>
      <p className="max-w-[250px] text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
        {description}
      </p>
      
      {!isLast && (
        <div className="hidden lg:block absolute top-12 left-[calc(50%+4rem)] w-[calc(100%-8rem)] h-px bg-gradient-to-r from-sos-cyan/50 to-transparent" />
      )}
    </motion.div>
  );
};

export const HowItWorks = () => {
  const steps = [
    { number: "01", icon: Smartphone, title: "Tap SOS", description: "One tap starts a Quick SOS. Three taps inside 1200ms triggers Emergency mode." },
    { number: "02", icon: Bell, title: "Location Captured", description: "System instantly records GPS and starts a live SOS session." },
    { number: "03", icon: Users, title: "Guardians Alerted", description: "Automated WhatsApp and SMS alerts sent to your pre-verified safety network." },
    { number: "04", icon: Map, title: "Live Tracking", description: "Continuous position updates shared until you mark yourself as safe." },
  ];

  return (
    <section id="how-it-works" className="py-32 px-6 bg-sos-dark/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            In emergencies, <br /> <span className="text-sos-cyan italic tracking-tighter">seconds matter.</span>
          </h2>
          <div className="w-20 h-1 bg-sos-cyan mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {steps.map((step, i) => (
            <Step key={i} {...step} isLast={i === steps.length - 1} delay={i * 0.2} />
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 glass-card border-sos-cyan/10 flex flex-col lg:flex-row items-center justify-between gap-12 bg-gradient-to-br from-sos-navy/40 to-black/60"
        >
          <div className="max-w-xl text-center lg:text-left">
            <h3 className="text-3xl font-black mb-4">
              Real-time platform awareness.
            </h3>
            <p className="text-white/50 text-lg leading-relaxed">
              Unlike legacy apps, SOS maintains a persistent websocket connection to stream your coordinates directly to responders and family, even when your device is locked.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="px-6 py-4 glass-card border-sos-cyan/20 flex flex-col items-center">
              <span className="text-sos-cyan text-2xl font-black">&lt; 3s</span>
              <span className="text-white/40 text-xs uppercase font-bold tracking-widest mt-1">Alert Delivery</span>
            </div>
            <div className="px-6 py-4 glass-card border-sos-cyan/20 flex flex-col items-center">
              <span className="text-sos-cyan text-2xl font-black">99.9%</span>
              <span className="text-white/40 text-xs uppercase font-bold tracking-widest mt-1">Uptime Reliability</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
