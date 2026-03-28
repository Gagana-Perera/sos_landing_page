
import { motion } from 'framer-motion';
import { Zap, MapPin, Users, MessageSquare, Hospital, Flame, ShieldCheck, Cloud } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-card group p-8 flex flex-col items-start text-left transition-all duration-300 hover:border-sos-cyan/50 hover:shadow-[0_0_30px_rgba(0,224,255,0.15)]"
    >
      <div className="w-14 h-14 rounded-xl bg-sos-cyan/10 flex items-center justify-center mb-6 group-hover:bg-sos-cyan/20 transition-colors duration-300">
        <Icon className="w-8 h-8 text-sos-cyan" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-white/50 group-hover:text-white/70 transition-colors duration-300">
        {description}
      </p>
    </motion.div>
  );
};

export const Features = () => {
  const features = [
    { icon: Zap, title: "One-Tap SOS", description: "Trigger a critical alert with a single tap. Designed for instant action where every second counts." },
    { icon: MapPin, title: "Real-Time Tracking", description: "Continuous GPS updates ensure guardians know exactly where you are as you move." },
    { icon: Users, title: "Guardian Network", description: "Add up to 5 trusted contacts who receive instant alerts and access to your live tracking." },
    { icon: MessageSquare, title: "Multi-Channel Alerts", description: "Automatic delivery via WhatsApp (Meta API) and SMS (Twilio) for maximum reach." },
    { icon: Hospital, title: "Nearby Emergency", description: "Instantly find and route to nearest hospitals, police stations, and local pharmacies." },
    { icon: Flame, title: "Safety Heatmaps", description: "Visualize risk and community safety trends with real-time location intelligence." },
    { icon: ShieldCheck, title: "Secure Authentication", description: "Military-grade data protection and Supabase-backed secure profile management." },
    { icon: Cloud, title: "Scalable Infrastructure", description: "Enterprise-level cloud backend built for reliability and global availability." },
  ];

  return (
    <section id="features" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sos-cyan/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sos-navy/30 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-sos-cyan text-sm font-bold tracking-[0.2em] uppercase mb-4 block">
            Powerful Platform
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Everything your safety <br /> ecosystem needs.
          </h2>
          <div className="w-20 h-1 bg-sos-cyan mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={i} {...feature} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};
