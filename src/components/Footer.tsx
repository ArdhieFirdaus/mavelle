import { motion } from 'motion/react';

const easing = [0.25, 1, 0.5, 1];

export default function Footer() {
  return (
    <motion.footer 
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, ease: easing }}
      className="bg-tertiary text-on-tertiary relative pb-12 pt-24 px-6 md:px-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-32 tex-on-tertiary">
        <div className="md:col-span-3">
          <p className="text-[11px] font-medium uppercase mb-4 tracking-widest text-on-tertiary/70">JOIN OUR NEWSLETTER</p>
          <div className="flex border-b border-on-tertiary/30 pb-2">
            <input 
              className="bg-transparent border-none outline-none text-[11px] text-on-tertiary focus:ring-0 w-full placeholder-on-tertiary/50 p-0 shadow-none appearance-none" 
              placeholder="EMAIL ADDRESS" 
              type="email" 
            />
            <button className="text-[11px] font-medium uppercase hover:text-on-tertiary/70 transition-colors cursor-pointer">SUBSCRIBE</button>
          </div>
        </div>

        <div className="md:col-start-7 md:col-span-6 grid grid-cols-2 gap-8 md:gap-4 mt-12 md:mt-0">
          <div className="flex flex-col space-y-4 text-outline">
            <a className="text-[11px] font-medium uppercase hover:text-on-tertiary transition-all" href="#">PRIVACY POLICY</a>
            <a className="text-[11px] font-medium uppercase hover:text-on-tertiary transition-all" href="#">TERMS OF SERVICE</a>
          </div>
          <div className="flex flex-col space-y-4 text-outline">
            <a className="text-[11px] font-medium uppercase hover:text-on-tertiary transition-all" href="#">SHIPPING & RETURNS</a>
            <a className="text-[11px] font-medium uppercase hover:text-on-tertiary transition-all" href="#">INSTAGRAM</a>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end relative w-full overflow-hidden">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: easing }}
          className="text-6xl md:text-[180px] font-display uppercase tracking-tighter leading-[0.8] m-0 p-0 transform -translate-x-1 md:-translate-x-2 select-none"
        >
          MAVELLE
        </motion.h2>

        <div className="hidden md:flex flex-col justify-between w-24 h-24 border border-on-tertiary p-2 mb-2 ml-4 flex-shrink-0">
          <div className="w-full h-[1px] bg-on-tertiary"></div>
          <div className="flex justify-between h-full py-2">
            <div className="w-[1px] h-full bg-on-tertiary"></div>
            <div className="w-[1px] h-3/4 bg-on-tertiary self-center"></div>
            <div className="w-[1px] h-full bg-on-tertiary"></div>
          </div>
          <div className="w-full h-[1px] bg-on-tertiary"></div>
        </div>
      </div>

      <div className="mt-8 text-left">
        <p className="text-[11px] font-medium text-on-tertiary/50 uppercase tracking-widest">© 2024 MAVELLE. ALL RIGHTS RESERVED.</p>
      </div>
    </motion.footer>
  );
}
