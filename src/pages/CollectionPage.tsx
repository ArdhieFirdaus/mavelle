import { motion } from "motion/react";
import { useCart } from "../context/CartContext";

const easing = [0.25, 1, 0.5, 1];

export default function CollectionPage() {
  const { addItem } = useCart();
  const collectionItems = [
    {
      id: 1,
      title: "Tailored Wool Coat",
      category: "Outerwear / Fine Merino",
      image:
        "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
    {
      id: 2,
      title: "Draped Blouse",
      category: "Tops / Heavy Silk",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
    {
      id: 3,
      title: "Architectural Blazer",
      category: "Outerwear / Virgin Wool",
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
    {
      id: 4,
      title: "Fluid Trousers",
      category: "Bottoms / Crepe",
      image:
        "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
    {
      id: 5,
      title: "Structured Overcoat",
      category: "Outerwear / Cashmere Blend",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
    {
      id: 6,
      title: "Articulated Midi",
      category: "Dresses / Silk Satin",
      image:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
    {
      id: 7,
      title: "Knife Pleat Skirt",
      category: "Bottoms / Gabardine",
      image:
        "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
    {
      id: 8,
      title: "Mock Neck Knit",
      category: "Tops / Pure Cashmere",
      image:
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
    {
      id: 9,
      title: "Sculpted Vest",
      category: "Tops / Wool Voile",
      image:
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop&grayscale=true",
    },
  ];

  return (
    <main className="flex-grow pt-32 pb-32">
      <section className="px-6 md:px-16 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: easing }}
          className="border-b border-primary pb-8"
        >
          <p className="text-xs text-on-surface-variant mb-4 uppercase tracking-[0.3em] font-medium">
            FULL CATALOG
          </p>
          <h1 className="text-6xl md:text-[120px] font-display text-primary leading-[0.9] tracking-tighter w-full max-w-[90%]">
            THE COLLECTION
          </h1>
        </motion.div>
      </section>

      <section className="px-6 md:px-16 bg-surface overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-x-8 md:gap-y-16">
          {collectionItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 1,
                delay: (index % 3) * 0.15,
                ease: easing,
              }}
              className="group cursor-pointer relative overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/4] w-full relative overflow-hidden bg-black/5 mb-4">
                <img
                  alt={item.title}
                  className="object-cover w-full h-full grayscale contrast-[1.1] transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
                  src={item.image}
                />
              </div>
              <div className="flex flex-col justify-between items-start">
                <p className="text-[11px] uppercase tracking-widest text-on-surface-variant font-medium mb-1">
                  {item.category}
                </p>
                <h3 className="text-sm font-medium uppercase tracking-widest text-primary">
                  {item.title}
                </h3>
                <button
                  onClick={() =>
                    addItem({
                      id: item.id,
                      title: item.title,
                      category: item.category,
                      image: item.image,
                    })
                  }
                  className="mt-4 text-[10px] uppercase tracking-[0.3em] border border-primary px-4 py-2 hover:bg-primary hover:text-on-primary transition-colors"
                >
                  Add to Bag
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
