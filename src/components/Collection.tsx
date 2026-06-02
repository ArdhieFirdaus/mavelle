import { motion } from "motion/react";
import { useCart } from "../context/CartContext";

const easing = [0.25, 1, 0.5, 1];

export default function Collection() {
  const { addItem } = useCart();
  const items = [
    {
      id: 1,
      title: "Tailored Wool Coat / Fine Merino",
      category: "Outerwear / Fine Merino",
      image:
        "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=800&auto=format&fit=crop&grayscale=true",
      marginTop: "md:mt-0",
    },
    {
      id: 2,
      title: "Draped Blouse / Heavy Silk",
      category: "Tops / Heavy Silk",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop&grayscale=true",
      marginTop: "sm:mt-12 lg:mt-24",
    },
    {
      id: 3,
      title: "Architectural Blazer / Virgin Wool",
      category: "Outerwear / Virgin Wool",
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop&grayscale=true",
      marginTop: "lg:mt-12",
    },
    {
      id: 4,
      title: "Fluid Trousers / Crepe",
      category: "Bottoms / Crepe",
      image:
        "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=800&auto=format&fit=crop&grayscale=true",
      marginTop: "sm:mt-12 lg:mt-32",
    },
  ];

  return (
    <section
      id="collection"
      className="py-32 px-6 md:px-16 bg-surface overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: easing }}
        className="flex justify-between items-end mb-16 border-b border-primary pb-4"
      >
        <h3 className="text-5xl md:text-[80px] font-display leading-[0.9] tracking-tight">
          SILHOUETTES
        </h3>
        <span className="text-xs uppercase hidden md:block font-medium tracking-[0.2em] text-on-surface-variant">
          01 — 04
        </span>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: index * 0.15, ease: easing }}
            className={`group cursor-pointer relative overflow-hidden ${item.marginTop}`}
          >
            <div className="aspect-[2/3] w-full relative overflow-hidden bg-black/5">
              <img
                alt={item.title}
                className="object-cover w-full h-full grayscale contrast-[1.1] transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
                src={item.image}
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out flex flex-col justify-end p-6 gap-4 z-10">
                <p className="text-[11px] uppercase tracking-wider text-on-primary font-medium leading-tight">
                  {item.title}
                </p>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    addItem({
                      id: item.id,
                      title: item.title,
                      category: item.category,
                      image: item.image,
                    });
                  }}
                  className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity text-[10px] uppercase tracking-[0.3em] border border-on-primary/80 text-on-primary px-4 py-2 w-fit hover:bg-on-primary hover:text-primary"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
