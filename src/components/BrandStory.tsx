import { motion } from 'motion/react';

const easing = [0.25, 1, 0.5, 1];

export default function BrandStory() {
  return (
    <section className="py-32 px-6 md:px-16 bg-surface border-t border-outline/30 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: easing }}
          className="md:col-start-2 md:col-span-4 mb-12 md:mb-0"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface-variant mb-6">THE STORY BEHIND BRAND</p>
          <div className="w-8 h-[1px] bg-primary mb-6" />
          <p className="text-base font-light text-primary leading-relaxed">
            Mavelle was founded on a singular vision: to create a wardrobe that serves as a quiet uniform for modern life. We believe in the power of restraint. By eliminating the unnecessary, we elevate the essential. Our design process is rooted in architectural principles, prioritizing structure, material integrity, and timeless relevance over fleeting trends. This is fashion designed to integrate seamlessly into a life lived with purpose.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2, ease: easing }}
          className="md:col-start-7 md:col-span-6 aspect-square md:aspect-[4/3] overflow-hidden group"
        >
          <img 
            alt="Brand Architecture Inspiration" 
            className="w-full h-full object-cover grayscale contrast-[1.1] transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop&grayscale=true" 
          />
        </motion.div>
      </div>
    </section>
  );
}
