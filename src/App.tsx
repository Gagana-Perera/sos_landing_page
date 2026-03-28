import { Header } from './components/Header'
import { SOSGlobe } from './components/hero/SOSGlobe'
import { HeroOverlay } from './components/hero/HeroOverlay'
import { Features } from './sections/Features'
import { HowItWorks } from './sections/HowItWorks'
import { NearbyServices } from './sections/NearbyServices'
import { AppPreview } from './sections/AppPreview'
import { Footer } from './components/Footer'
import { motion, useScroll, useSpring } from 'framer-motion'

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen bg-black text-white selection:bg-sos-cyan/30 selection:text-sos-cyan custom-scrollbar">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-sos-cyan z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <Header />
      
      <section id="hero" className="relative h-screen overflow-hidden">
        <SOSGlobe />
        <HeroOverlay />
      </section>

      <Features />
      
      <HowItWorks />
      
      <AppPreview />
      
      <NearbyServices />

      <section className="py-32 px-6 text-center bg-gradient-to-b from-black to-sos-dark/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient opacity-30" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black mb-10 tracking-tighter"
          >
            Stay Safe. <br /> <span className="text-sos-cyan">Stay Connected.</span>
          </motion.h2>
          <p className="text-white/60 text-xl mb-12 max-w-2xl mx-auto">
            Join the community of proactive safety. Download SOS today and secure your peace of mind.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="btn-primary shadow-[0_0_30px_rgba(0,224,255,0.4)]">
              Download App Store
            </button>
            <button className="btn-secondary">
              Get Started Web
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default App
