import { motion } from 'motion/react';

const easing = [0.25, 1, 0.5, 1];

export default function Philosophy() {
  return (
    <section id="about" className="py-32 md:py-48 px-6 md:px-16 bg-surface text-center flex justify-center items-center border-b border-outline/30 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: easing }}
        className="max-w-4xl"
      >
        <p className="text-4xl md:text-7xl font-display text-primary leading-[1.1] tracking-tight">
          Mavelle creates refined essentials defined by silence, material integrity, and timeless proportion.
        </p>
      </motion.div>
    </section>
  );
}
