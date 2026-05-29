import { motion } from 'motion/react';

const easing = [0.25, 1, 0.5, 1];

export default function Hero() {
  const title = "THE NEW FORM";
  const titleWords = title.split(" ");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: easing } }
  };

  return (
    <section className="relative h-screen w-full flex flex-col justify-end pb-32 pt-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover grayscale contrast-125"
          alt="MAVELLE Hero Campaign" 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop&bg=FFFFFF&grayscale=true" 
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Background Text Watermark */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[20vw] font-display tracking-tighter leading-none text-outline-dark opacity-10 select-none">
          MAVELLE
        </h1>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 px-6 md:px-16 w-full flex flex-col items-center text-center">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easing }}
          className="text-xs text-on-primary mb-4 uppercase tracking-[0.3em] font-medium"
        >
          MAVELLE — SS26 COLLECTION
        </motion.p>
        
        <motion.h1 
          variants={container}
          initial="hidden"
          animate="show"
          className="text-6xl md:text-[160px] font-display text-on-primary tracking-tighter mix-blend-difference w-full max-w-[90%] flex flex-wrap justify-center gap-4 leading-none"
        >
          {titleWords.map((word, i) => (
             <span key={i} className="overflow-hidden">
                <motion.span variants={item} className="inline-block">{word}</motion.span>
             </span>
          ))}
        </motion.h1>
      </div>
    </section>
  );
}
