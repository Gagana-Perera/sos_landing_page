import { motion } from 'framer-motion';
import { ShieldCheck, MapPin, Phone, MessageSquare, AlertCircle } from 'lucide-react';

const DeviceMockup = ({ src, alt, label, icon: Icon, color = 'sos-cyan', delay = 0 }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95, y: 30 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="relative group w-full max-w-[300px]"
  >
    <div className={`absolute -inset-4 bg-${color}/10 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
    <div className="relative glass-card p-2 border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden">
      <img 
        src={src} 
        alt={alt} 
        className="w-full rounded-[2rem] shadow-2xl transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
    </div>
    <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 glass-card px-4 py-2 border-${color}/30 text-${color} font-bold flex items-center space-x-2 shadow-xl whitespace-nowrap z-20`}>
      <Icon className="w-4 h-4" />
      <span className="text-xs uppercase tracking-tighter">{label}</span>
    </div>
  </motion.div>
);

export const AppPreview = () => {
  const screens = [
    {
      src: "/screenshots/control_center.jpg",
      alt: "SOS Control Center",
      label: "Instant SOS Control",
      icon: ShieldCheck,
      color: "sos-cyan",
      delay: 0
    },
    {
      src: "/screenshots/map_heatmap.jpg",
      alt: "Safety Heatmap",
      label: "Map Intelligence",
      icon: MapPin,
      color: "sos-cyan",
      delay: 0.1
    },
    {
      src: "/screenshots/active_tracking.jpg",
      alt: "SOS Active Tracking",
      label: "Live-Tracking Active",
      icon: AlertCircle,
      color: "sos-red",
      delay: 0.2
    },
    {
      src: "/screenshots/emergency_services.jpg",
      alt: "Emergency Services",
      label: "Direct Dial Assist",
      icon: Phone,
      color: "sos-cyan",
      delay: 0.3
    },
    {
      src: "/screenshots/safety_tips.jpg",
      alt: "Safety Tips",
      label: "Safety Intelligence",
      icon: MessageSquare,
      color: "sos-cyan",
      delay: 0.4
    }
  ];

  return (
    <section id="app-preview" className="py-32 px-6 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-sos-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-sos-cyan text-sm font-bold tracking-[0.2em] uppercase mb-4 block">
            Interface Preview
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Designed for <span className="text-sos-cyan">Critical</span> Moments.
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            Experience the actual SOS mobile suite: intuitive controls, real-time map intelligence, and instant emergency connectivity.
          </p>
        </motion.div>

        {/* Desktop Grid Layout */}
        <div className="hidden lg:grid grid-cols-5 gap-8 items-end">
          {screens.map((screen, i) => (
            <div key={i} className={i % 2 === 0 ? "mb-12" : "mb-0"}>
              <DeviceMockup {...screen} />
            </div>
          ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="lg:hidden flex overflow-x-auto gap-8 pb-12 w-full px-4 scrollbar-hide snap-x">
          {screens.map((screen, i) => (
            <div key={i} className="flex-none snap-center">
              <DeviceMockup {...screen} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
