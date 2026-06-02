import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const { items, totalItems, clearCart } = useCart();

  const handlePlaceOrder = () => {
    window.alert("Order placed. We will contact you shortly.");
    clearCart();
  };

  return (
    <main className="flex-grow pt-32 pb-24 px-6 md:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="border-b border-primary pb-6 mb-10">
          <p className="text-xs text-on-surface-variant mb-4 uppercase tracking-[0.3em] font-medium">
            CHECKOUT
          </p>
          <h1 className="text-5xl md:text-[80px] font-display text-primary leading-[0.9] tracking-tighter">
            YOUR BAG
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="border border-outline/40 p-8 text-center">
            <p className="text-sm uppercase tracking-widest text-on-surface-variant mb-6">
              Your bag is empty.
            </p>
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] border border-primary px-6 py-3 hover:bg-primary hover:text-on-primary transition-colors"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-outline/30 pb-6"
                >
                  <div className="w-24 h-32 bg-black/5 overflow-hidden">
                    <img
                      alt={item.title}
                      src={item.image}
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-on-surface-variant font-medium">
                        {item.category ?? "MAVELLE ESSENTIAL"}
                      </p>
                      <h2 className="text-sm uppercase tracking-widest text-primary">
                        {item.title}
                      </h2>
                    </div>
                    <p className="text-xs uppercase tracking-widest text-on-surface-variant">
                      Qty {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <aside className="border border-outline/40 p-6 h-fit">
              <p className="text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4">
                Order Summary
              </p>
              <div className="flex justify-between text-sm uppercase tracking-widest mb-2">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between text-sm uppercase tracking-widest mb-6">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <button
                onClick={handlePlaceOrder}
                className="w-full text-xs uppercase tracking-[0.2em] border border-primary px-6 py-3 hover:bg-primary hover:text-on-primary transition-colors"
              >
                Place Order
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
