import { ShieldAlert, Mail, Phone, MapPin, Globe, MessageSquare, ShieldCheck } from 'lucide-react';

const TeamMember = ({ name }: { name: string }) => (
  <span className="text-white/40 text-xs font-bold uppercase tracking-widest hover:text-sos-cyan transition-colors duration-300">
    {name}
  </span>
);

export const Footer = () => {
  const team = [
    "Gagana Perera", "Chamethya Yasodie", "Nimsara Karunaratne",
    "Shenal Arosha", "Amaya Pitawela", "Rivindu Sanjula"
  ];

  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-black overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sos-navy/20 blur-[150px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="w-full flex flex-col lg:flex-row justify-between items-start gap-16 mb-20">
          <div className="max-w-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-sos-cyan rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,224,255,0.4)]">
                <ShieldAlert className="text-black w-8 h-8" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white uppercase italic">
                Safety <br /> <span className="text-sos-cyan">On Speed</span>
              </span>
            </div>
            <p className="text-white/40 leading-relaxed mb-8">
              Empowering personal safety through real-time location intelligence and instant emergency connectivity.
            </p>
            <div className="flex space-x-5">
              {[Globe, ShieldCheck, MessageSquare].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-sos-cyan hover:text-black hover:border-sos-cyan transition-all duration-300 group">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 lg:gap-20">
            <div className="flex flex-col space-y-4">
              <span className="text-white font-black uppercase tracking-[0.2em] text-sm mb-2">Platform</span>
              {['Features', 'How it Works', 'Live Demo', 'Safety Map'].map((item, i) => (
                <a key={i} href="#" className="text-white/40 hover:text-sos-cyan transition-colors text-sm">{item}</a>
              ))}
            </div>
            <div className="flex flex-col space-y-4">
              <span className="text-white font-black uppercase tracking-[0.2em] text-sm mb-2">Support</span>
              {['About Us', 'Contact', 'Privacy', 'Legal'].map((item, i) => (
                <a key={i} href="#" className="text-white/40 hover:text-sos-cyan transition-colors text-sm">{item}</a>
              ))}
            </div>
            <div className="col-span-2 sm:col-span-1 flex flex-col space-y-6">
              <span className="text-white font-black uppercase tracking-[0.2em] text-sm mb-2">Contact</span>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-white/40 hover:text-sos-cyan transition-colors group">
                  <Mail className="w-5 h-5 text-sos-cyan/50" />
                  <span className="text-sm">grsacn2025@gmail.com</span>
                </div>
                <div className="flex items-center space-x-4 text-white/40 hover:text-sos-cyan transition-colors group">
                  <Phone className="w-5 h-5 text-sos-cyan/50" />
                  <span className="text-sm">+94 74 341 7006</span>
                </div>
                <div className="flex items-center space-x-4 text-white/40 hover:text-sos-cyan transition-colors group">
                  <MapPin className="w-5 h-5 text-sos-cyan/50" />
                  <span className="text-sm">Informatics Institute of Technology, Sri Lanka</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {team.map((name, i) => <TeamMember key={i} name={name} />)}
          </div>
          <span className="text-white/20 text-[10px] uppercase font-bold tracking-[0.3em]">
            © 2026 Safety On Speed. All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};
