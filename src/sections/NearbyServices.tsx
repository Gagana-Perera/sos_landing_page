import { motion } from 'framer-motion';
import { Shield, Truck, Flame, Heart, Plus, MapPin, Phone } from 'lucide-react';

const ServiceCard = ({ number, label, icon: Icon, type = "hotline" }: any) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="flex items-center justify-between p-6 glass-card border-white/5 bg-white/2 hover:bg-white/5 transition-all duration-300 group"
  >
    <div className="flex items-center space-x-5">
      <div className="w-14 h-14 rounded-2xl bg-sos-navy/40 flex items-center justify-center border border-white/10 group-hover:border-sos-cyan/50 transition-colors">
        <Icon className="w-7 h-7 text-sos-cyan" />
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-black text-white tracking-tight">{number || label}</span>
        {number && <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">{label}</span>}
      </div>
    </div>
    
    <div className="flex flex-col gap-2">
      <button className="flex items-center space-x-2 px-4 py-1.5 rounded-full border border-sos-cyan/30 text-sos-cyan text-[10px] font-bold hover:bg-sos-cyan hover:text-black transition-all">
        <Phone className="w-3 h-3" />
        <span>CALL</span>
      </button>
      {type === "place" && (
        <button className="flex items-center space-x-2 px-4 py-1.5 rounded-full border border-white/10 text-white/40 text-[10px] font-bold hover:bg-white/10 transition-all">
          <MapPin className="w-3 h-3" />
          <span>MAP</span>
        </button>
      )}
    </div>
  </motion.div>
);

export const NearbyServices = () => {
  const hotlines = [
    { number: "119", label: "Police Emergency", icon: Shield },
    { number: "1990", label: "Ambulance Service", icon: Truck },
    { number: "110", label: "Fire & Rescue", icon: Flame },
    { number: "1938", label: "Women & Child Bureau", icon: Heart },
  ];

  const safePlaces = [
    { label: "Hospital", icon: Plus, type: "place" },
    { label: "Police Station", icon: Shield, type: "place" },
  ];

  return (
    <section id="safety-platform" className="py-32 px-6 relative overflow-hidden bg-gradient-to-tr from-sos-dark via-black to-sos-navy/20">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-sos-cyan/20 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sos-cyan font-bold tracking-[0.3em] uppercase mb-4 block">
            Emergency Services
          </span>
          <h2 className="text-5xl font-black mb-10 leading-tight">
            Built for <span className="text-sos-cyan">Real-World</span> <br /> Sri Lankan Support.
          </h2>
          <p className="text-white/50 text-xl leading-relaxed mb-12 max-w-lg">
            Safety On Speed is more than just an app—it's a critical infrastructure layer. We've integrated directly with national emergency protocols to ensure you're never disconnected when you're most vulnerable.
          </p>

          <div className="space-y-4">
             <span className="text-white/20 font-black uppercase tracking-[0.2em] text-[10px] block mb-2">Emergency Hotlines</span>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {hotlines.map((h, i) => <ServiceCard key={i} {...h} />)}
             </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:mt-16"
        >
           <div className="space-y-4">
             <span className="text-white/20 font-black uppercase tracking-[0.2em] text-[10px] block mb-2">Nearby Safe Places</span>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {safePlaces.map((h, i) => <ServiceCard key={i} {...h} />)}
             </div>
          </div>
          
          <div className="mt-12 glass-card p-10 border-sos-cyan/10 bg-black/60 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Shield className="w-40 h-40 text-sos-cyan -rotate-12" />
            </div>
            
            <h3 className="text-2xl font-black mb-6">
              Platform Infrastructure <br /> <span className="text-sos-cyan">Mapping & Analytics</span>
            </h3>
            
            <p className="text-white/40 mb-10 text-sm leading-relaxed">
              Our backend monitors active SOS sessions across Sri Lanka, providing anonymized safety heatmaps and routing to the nearest secure facility within seconds.
            </p>

            <div className="flex flex-wrap gap-10">
              {[
                { count: "800+", label: "Hospitals" },
                { count: "400+", label: "Police Stations" },
                { count: "Live", label: "Safety Map" },
              ].map((c, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-3xl font-black text-white">{c.count}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-sos-cyan/50 mt-1">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
