import { motion } from 'motion/react';

const easing = [0.25, 1, 0.5, 1];

export default function Icons() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-16 bg-surface">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: easing }}
        className="relative max-w-[1440px] mx-auto border border-primary p-4 md:p-8"
      >
        <div className="absolute top-8 left-8 z-20 bg-primary text-on-primary p-6 md:p-12 max-w-sm hidden md:block">
          <h4 className="text-4xl font-display leading-[0.9] tracking-tight mb-4">ICONS OF THE WARDROBE</h4>
          <p className="text-[11px] tracking-widest leading-relaxed text-on-primary/80 uppercase font-medium">
            TIMELESS PIECES THAT DEFINE THE MAVELLE WARDROBE. SELECTED FOR UNCOMPROMISING MATERIAL, ARCHITECTURAL VERSATILITY, AND SEASONLESS RELEVANCE.
          </p>
        </div>
        
        <div className="relative aspect-[4/5] md:aspect-[21/9] w-full overflow-hidden group">
          <img 
            alt="Hero Garment Icon" 
            className="w-full h-full object-cover grayscale contrast-[1.1] transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2000&auto=format&fit=crop&grayscale=true" 
          />
        </div>

        <div className="text-center mt-12 md:mt-24">
          <h2 className="text-4xl md:text-7xl font-display leading-[0.9] tracking-tighter mx-auto max-w-4xl">
            TIMELESS STYLE CRAFTED FOR MODERN EXPRESSION
          </h2>
        </div>
      </motion.div>
    </section>
  );
}
