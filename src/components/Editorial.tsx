import { motion } from 'motion/react';

const easing = [0.25, 1, 0.5, 1];

export default function Editorial() {
  return (
    <section id="campaign" className="py-32 md:py-48 px-6 md:px-16 relative bg-surface overflow-hidden">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none opacity-5">
        <span className="text-[20vw] font-display tracking-tighter leading-none select-none text-primary whitespace-nowrap">CAMPAIGN</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: easing }}
          className="md:col-span-7 bg-surface overflow-hidden aspect-[3/4] md:aspect-auto h-[60vh] md:h-[80vh] relative group"
        >
          <img 
            alt="Campaign Editorial Look" 
            className="object-cover w-full h-full grayscale contrast-[1.1] transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]" 
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop&grayscale=true" 
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2, ease: easing }}
          className="md:col-start-9 md:col-span-4 flex flex-col justify-center pt-16 md:pt-0"
        >
          <h2 className="text-5xl md:text-[64px] font-display leading-[0.95] mb-8 tracking-tight">A STUDY IN RESTRAINT</h2>
          <div className="w-8 h-[1px] bg-primary mb-8" />
          <p className="text-base font-light text-on-surface-variant max-w-sm leading-relaxed">
            The Fall/Winter collection explores the tension between architectural rigidity and fluid movement. Every garment is stripped back to its essential architecture, relying on exceptional materials and exacting proportions rather than superfluous detail. It is a wardrobe conceived for quiet confidence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
