import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const getLinkTo = (hash: string) => {
    return location.pathname === '/' ? hash : `/${hash}`;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update URL without jumping
        window.history.pushState(null, '', hash);
      }
    }
  };

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-16 py-6 transition-colors duration-500 ease-in-out border-b ${
        isScrolled ? 'bg-surface/90 backdrop-blur-md shadow-sm border-outline/20' : 'bg-transparent border-transparent'
      }`}
    >
      {/* Navigation Links (Left) */}
      <div className="hidden md:flex space-x-8">
        <Link 
          to={getLinkTo('#about')} 
          onClick={(e) => handleNavClick(e, '#about')}
          className="text-xs uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors duration-300"
        >ABOUT</Link>
        <Link 
          to={getLinkTo('#campaign')} 
          onClick={(e) => handleNavClick(e, '#campaign')}
          className="text-xs uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors duration-300"
        >CAMPAIGN</Link>
        <Link to="/collection" className={`text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${location.pathname === '/collection' ? 'text-primary border-b border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>COLLECTION</Link>
      </div>

      {/* Mobile Menu Icon (Left) */}
      <div className="md:hidden flex items-center">
        <button className="text-primary hover:opacity-70 transition-opacity duration-300">
          <Menu size={24} />
        </button>
      </div>

      {/* Brand Logo (Center) */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm tracking-[0.3em] font-bold text-primary">MAVELLE</Link>
      </div>

      {/* Trailing Actions (Right) */}
      <div className="flex items-center space-x-6">
        <Link 
          to={getLinkTo('#contact')} 
          onClick={(e) => handleNavClick(e, '#contact')}
          className="hidden md:block text-xs uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors duration-300"
        >CONTACT</Link>
        <button aria-label="Shopping Bag" className="text-primary hover:opacity-70 transition-opacity duration-300">
          <ShoppingBag size={20} />
        </button>
      </div>
    </motion.nav>
  );
}
