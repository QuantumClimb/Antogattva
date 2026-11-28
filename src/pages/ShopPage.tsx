import { useState } from 'react';
import { ShoppingBag, Plus, Minus, Check } from 'lucide-react';
import {
  SHOP_PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  formatINR,
} from '../data/ngoData';
import { useCart } from '../context/CartContext';
import { SmartImage } from '../components/SmartImage';

export function ShopPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>('All');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const {
    addToCart,
    updateQuantity,
    getItemQuantity,
    totalItems,
    grandTotal,
    openDrawer,
  } = useCart();

  const filteredProducts =
    selectedCategory === 'All'
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleAdd = (product: (typeof SHOP_PRODUCTS)[number]) => {
    addToCart(product);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((current) => (current === product.id ? null : current));
    }, 1100);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Shop Intro Banner */}
      <section className="bg-[#F7F7F7] border-b border-neutral-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#49B675]">
              LIVELIHOOD MARKETPLACE · DIRECT FROM ARTISANS
            </p>
            <h1 className="mt-2.5 font-display text-3xl sm:text-4xl font-extrabold text-[#333333] leading-tight">
              Crafted With Dignity. Purchased With Purpose.
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#555555]">
              Every product is handcrafted or organically harvested by women’s self-help groups, rural artisans, smallholder farmers, and veterans’ families. Order seamlessly via WhatsApp with direct coordinator support.
            </p>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center justify-center gap-3 px-5 py-3 rounded-md bg-white border border-neutral-300 hover:border-[#49B675] text-[#333333] font-display text-sm font-bold transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
          >
            <ShoppingBag className="w-4 h-4 text-[#EA6A54]" aria-hidden="true" />
            <span>View Cart</span>
            <span className="text-neutral-300" aria-hidden="true">|</span>
            <span className="tabular-nums text-[#49B675]">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
              {grandTotal > 0 ? ` · ${formatINR(grandTotal)}` : ''}
            </span>
          </button>
        </div>
      </section>

      {/* Filter Bar & Product Grid */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-neutral-200">
            <div
              role="group"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-2"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-md font-display text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#EA6A54] text-white'
                        : 'bg-[#F7F7F7] text-[#444444] hover:bg-neutral-200/80'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-neutral-500 tabular-nums shrink-0">
              Showing {filteredProducts.length} of {SHOP_PRODUCTS.length} items
            </p>
          </div>

          {/* Uniform 4-Column Product Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {filteredProducts.map((product) => {
              const qtyInCart = getItemQuantity(product.id);
              const isJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group bg-white border border-neutral-200/90 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* 4:3 Studio Product Image */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F7F7]">
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card Details — Uniform Field Order & Baseline Alignment */}
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                      {product.category}
                    </p>
                    <h2 className="mt-1.5 font-display text-base font-bold text-[#333333] leading-snug">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-xs text-neutral-500">
                      {product.unit}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#49B675] font-medium flex-1">
                      {product.makerNote}
                    </p>

                    <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                      <span className="font-display text-lg font-bold text-[#333333] tabular-nums">
                        {formatINR(product.price)}
                      </span>

                      {qtyInCart > 0 ? (
                        <div className="inline-flex items-center border border-[#49B675] rounded-md overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label={`Remove one ${product.name}`}
                            className="w-8 h-9 flex items-center justify-center text-[#3A9C61] hover:bg-[#49B675]/10 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-[#333333] tabular-nums">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label={`Add one more ${product.name}`}
                            className="w-8 h-9 flex items-center justify-center text-[#3A9C61] hover:bg-[#49B675]/10 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md font-display text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                            isJustAdded
                              ? 'bg-[#49B675] text-white'
                              : 'bg-[#EA6A54] hover:bg-[#D55540] text-white'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              Added
                            </>
                          ) : (
                            'Add to Cart'
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Direct WhatsApp Checkout Explanation Strip */}
          <div className="mt-14 rounded-lg bg-[#F7F7F7] border border-neutral-200/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-lg font-bold text-[#333333]">
                How WhatsApp Checkout Works
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                Add your favourite artisan goods to the cart, enter your delivery address in the slide-over cart drawer, and tap <strong>Order via WhatsApp</strong>. Your itemised order opens directly with our livelihood coordinator for quick UPI/COD confirmation and pan-India dispatch.
              </p>
            </div>
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#49B675] hover:bg-[#3A9C61] text-white font-display text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              Open Cart Drawer ({totalItems})
            </button>
          </div>
        </div>
      </section>

      {/* Floating Cart Pill Button on Shop Page when items > 0 */}
      {totalItems > 0 && (
        <button
          type="button"
          onClick={openDrawer}
          aria-label={`Open cart with ${totalItems} items totalling ${formatINR(grandTotal)}`}
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#49B675] hover:bg-[#3A9C61] text-white shadow-lg font-display text-sm font-bold transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span className="tabular-nums">
            {totalItems} {totalItems === 1 ? 'Item' : 'Items'} · {formatINR(grandTotal)}
          </span>
        </button>
      )}
    </div>
  );
}
