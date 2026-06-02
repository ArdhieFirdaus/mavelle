import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();
  const { items, totalItems, updateQuantity, removeItem, clearCart } =
    useCart();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  useEffect(() => {
    const shouldLock = isMenuOpen || isCartOpen;
    document.body.style.overflow = shouldLock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isCartOpen]);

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
    return location.pathname === "/" ? hash : `/${hash}`;
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) => {
    if (location.pathname === "/") {
      e.preventDefault();
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        // Update URL without jumping
        window.history.pushState(null, "", hash);
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-16 py-6 transition-colors duration-500 ease-in-out border-b ${
          isScrolled
            ? "bg-surface/90 backdrop-blur-md shadow-sm border-outline/20"
            : "bg-transparent border-transparent"
        }`}
      >
        {/* Navigation Links (Left) */}
        <div className="hidden md:flex space-x-8">
          <Link
            to={getLinkTo("#about")}
            onClick={(e) => handleNavClick(e, "#about")}
            className="text-xs uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            ABOUT
          </Link>
          <Link
            to={getLinkTo("#campaign")}
            onClick={(e) => handleNavClick(e, "#campaign")}
            className="text-xs uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            CAMPAIGN
          </Link>
          <Link
            to="/collection"
            className={`text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${location.pathname === "/collection" ? "text-primary border-b border-primary pb-1" : "text-on-surface-variant hover:text-primary"}`}
          >
            COLLECTION
          </Link>
        </div>

        {/* Mobile Menu Icon (Left) */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => {
              setIsMenuOpen(true);
              setIsCartOpen(false);
            }}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            className="text-primary hover:opacity-70 transition-opacity duration-300"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Brand Logo (Center) */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-sm tracking-[0.3em] font-bold text-primary"
          >
            MAVELLE
          </Link>
        </div>

        {/* Trailing Actions (Right) */}
        <div className="flex items-center space-x-6">
          <Link
            to={getLinkTo("#contact")}
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden md:block text-xs uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            CONTACT
          </Link>
          <button
            aria-label="Shopping Bag"
            onClick={() => {
              setIsCartOpen((current) => !current);
              setIsMenuOpen(false);
            }}
            className="relative text-primary hover:opacity-70 transition-opacity duration-300"
          >
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 text-[10px] bg-primary text-on-primary rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </motion.nav>

      <div
        className={`fixed inset-0 z-[60] transition-opacity ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        <button
          onClick={() => setIsMenuOpen(false)}
          aria-label="Close menu"
          className="absolute inset-0 bg-black/40"
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[80%] max-w-sm bg-surface border-r border-outline/30 transform transition-transform duration-300 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between px-6 py-6 border-b border-outline/30">
            <span className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">
              Menu
            </span>
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-col gap-6 px-6 py-8">
            <Link
              to={getLinkTo("#about")}
              onClick={(e) => handleNavClick(e, "#about")}
              className="text-xs uppercase tracking-[0.2em] text-primary"
            >
              About
            </Link>
            <Link
              to={getLinkTo("#campaign")}
              onClick={(e) => handleNavClick(e, "#campaign")}
              className="text-xs uppercase tracking-[0.2em] text-primary"
            >
              Campaign
            </Link>
            <Link
              to="/collection"
              onClick={() => setIsMenuOpen(false)}
              className="text-xs uppercase tracking-[0.2em] text-primary"
            >
              Collection
            </Link>
            <Link
              to={getLinkTo("#contact")}
              onClick={(e) => handleNavClick(e, "#contact")}
              className="text-xs uppercase tracking-[0.2em] text-primary"
            >
              Contact
            </Link>
          </nav>
        </aside>
      </div>

      <div
        className={`fixed inset-0 z-[60] transition-opacity ${isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        <button
          onClick={() => setIsCartOpen(false)}
          aria-label="Close bag"
          className="absolute inset-0 bg-black/40"
        />
        <aside
          className={`absolute right-0 top-0 h-full w-[85%] max-w-md bg-surface border-l border-outline/30 transform transition-transform duration-300 ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between px-6 py-6 border-b border-outline/30">
            <span className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">
              Your Bag
            </span>
            <button onClick={() => setIsCartOpen(false)} aria-label="Close bag">
              <X size={18} />
            </button>
          </div>
          <div className="px-6 py-8 flex flex-col h-full">
            {items.length === 0 ? (
              <p className="text-xs uppercase tracking-[0.2em] text-on-surface-variant">
                Your bag is empty.
              </p>
            ) : (
              <>
                <div className="space-y-6 flex-1 overflow-auto">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-outline/30 pb-4"
                    >
                      <div className="w-16 h-20 bg-black/5 overflow-hidden">
                        <img
                          alt={item.title}
                          src={item.image}
                          className="w-full h-full object-cover grayscale"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-[11px] uppercase tracking-widest text-on-surface-variant font-medium">
                          {item.category ?? "MAVELLE ESSENTIAL"}
                        </p>
                        <p className="text-xs uppercase tracking-widest text-primary mb-3">
                          {item.title}
                        </p>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="border border-outline/60 px-2 py-1 text-xs"
                            aria-label={`Decrease quantity for ${item.title}`}
                          >
                            -
                          </button>
                          <span className="text-xs uppercase tracking-widest text-on-surface-variant">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="border border-outline/60 px-2 py-1 text-xs"
                            aria-label={`Increase quantity for ${item.title}`}
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto text-[10px] uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-6 border-t border-outline/30 mt-6">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs uppercase tracking-[0.2em] text-on-surface-variant">
                      Items
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-primary">
                      {totalItems}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Link
                      to="/checkout"
                      onClick={() => setIsCartOpen(false)}
                      className="text-center text-xs uppercase tracking-[0.2em] border border-primary px-6 py-3 hover:bg-primary hover:text-on-primary transition-colors"
                    >
                      Checkout
                    </Link>
                    <button
                      onClick={clearCart}
                      className="text-center text-xs uppercase tracking-[0.2em] border border-outline/60 px-6 py-3 hover:border-primary hover:text-primary transition-colors"
                    >
                      Clear Bag
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
