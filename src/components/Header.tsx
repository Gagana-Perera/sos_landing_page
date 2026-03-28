import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShieldAlert } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2"
        >
          <div className="w-10 h-10 bg-sos-cyan rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,224,255,0.4)]">
            <ShieldAlert className="text-black w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Safety On Speed <span className="text-sos-cyan italic font-black uppercase text-xs ml-1">SOS</span>
          </span>
        </motion.div>

        <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-white/70 tracking-wide uppercase">
          {['Features', 'How it Works', 'Live Demo', 'Safety Platform'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="hover:text-sos-cyan transition-colors">
              {item}
            </a>
          ))}
          <button className="px-6 py-2 bg-white/10 rounded-full border border-white/20 hover:bg-sos-cyan hover:text-black hover:border-sos-cyan transition-all duration-300">
            Get App
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-sos-dark/95 backdrop-blur-xl border-b border-white/10 py-8 px-6 flex flex-col items-center space-y-6 md:hidden shadow-2xl"
          >
            {['Features', 'How it Works', 'Live Demo', 'Safety Platform'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="text-lg font-medium hover:text-sos-cyan transition-colors" onClick={() => setIsMenuOpen(false)}>
                {item}
              </a>
            ))}
            <button className="w-full btn-primary py-4">
              Download Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
