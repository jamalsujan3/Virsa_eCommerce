import React from 'react';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { useWishlist } from '../lib/wishlist';
import SEO from './SEO';
import { formatPrice } from '../lib/formatters';
import { EmptyState } from './EmptyState';

interface WishlistPageProps {
  products: Product[];
  onNavigate: (view: string, extra?: any) => void;
  onAddToCart: (product: Product, size: string, color: any) => void;
}

export default function WishlistPage({ products, onNavigate, onAddToCart }: WishlistPageProps) {
  const { wishlist, toggle } = useWishlist();

  // Find all products that are in the wishlist
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    // Use first available variant that is in stock
    const availableVariant = product.variants.find((v) => v.stock > 0);
    if (availableVariant) {
      onAddToCart(product, availableVariant.size, availableVariant.color);
      alert(`Added ${product.name} (Size: ${availableVariant.size}) to your cart.`);
    } else {
      alert(`${product.name} is currently out of stock.`);
    }
  };

  return (
    <div id="wishlist-page-root" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SEO
        title="Saved Masterworks & Wishlist | VIRSA"
        description="View your saved VIRSA Panjabis, Kotis, and luxury menswear creations. Save your favorites for festive occasions and upcoming celebrations."
        canonical="/wishlist"
        noindex={true}
      />
      
      {/* Header Info */}
      <div className="text-center mb-16">
        <span className="text-sm font-garamond font-medium tracking-[0.3em] text-[#C9A84C] uppercase block mb-1">
          Your Curated Collection
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-white tracking-wider uppercase mt-1">
          Saved Masterworks
        </h1>
        <p className="text-xs font-sans tracking-widest text-gray-300 uppercase mt-2">
          {wishlistedProducts.length} {wishlistedProducts.length === 1 ? 'garment' : 'garments'} reserved in your wishlist
        </p>
        <div className="w-12 h-[1px] bg-[#C9A84C] mx-auto mt-4" />
      </div>

      <AnimatePresence mode="popLayout">
        {wishlistedProducts.length === 0 ? (
          <EmptyState
            type="wishlist"
            primaryAction={{
              label: 'Explore Collections',
              onClick: () => onNavigate('category', { category: 'all' })
            }}
            suggestedTags={[
              {
                label: 'Silk Panjabi',
                onClick: () => onNavigate('category', { category: 'panjabi' })
              },
              {
                label: 'Royal Sherwani',
                onClick: () => onNavigate('category', { category: 'sherwani' })
              },
              {
                label: 'Imperial Kabli',
                onClick: () => onNavigate('category', { category: 'kabli' })
              },
              {
                label: 'Velvet Koti',
                onClick: () => onNavigate('category', { category: 'koti' })
              }
            ]}
          />
        ) : (
          <motion.div
            key="wishlist-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {wishlistedProducts.map((prod) => (
              <motion.div
                layout
                key={prod.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onClick={() => onNavigate('product-detail', { productId: prod.id })}
                className="group bg-white/5 border border-white/5 rounded overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:border-[#C9A84C]/30 transition-all duration-500 cursor-pointer flex flex-col h-full"
              >
                {/* Image Area with toggles */}
                <div className="relative aspect-[3/4] bg-white/5 overflow-hidden">
                  <img
                    src={prod.images[0].url}
                    alt={prod.images[0].alt}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-in-out group-hover:opacity-0"
                    referrerPolicy="no-referrer"
                  />
                  {prod.images[1] && (
                    <img
                      src={prod.images[1].url}
                      alt={prod.images[1].alt}
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {/* Heart button inside card */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(prod.id);
                    }}
                    className="absolute top-3 right-3 z-20 p-2.5 rounded-full bg-[#121212]/80 hover:bg-[#121212] backdrop-blur-md border border-white/10 text-[#C9A84C] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                    title="Remove from Wishlist"
                  >
                    <Heart className="h-4 w-4 fill-[#C9A84C] text-[#C9A84C]" />
                  </button>

                  {/* Quick view available sizes panel */}
                  <div className="absolute inset-x-0 bottom-0 bg-[#121212]/95 backdrop-blur-md border-t border-white/5 py-4 px-3 flex flex-col items-center justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button
                      onClick={(e) => handleQuickAdd(e, prod)}
                      className="w-full bg-[#C9A84C] text-[#121212] py-2 text-[10px] font-mono font-bold rounded hover:bg-white hover:shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center space-x-1"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Quick Add Garment</span>
                    </button>
                  </div>
                </div>

                {/* Card Meta Info */}
                <div className="p-4 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <span className="text-xs font-garamond tracking-widest text-[#E8D5B7] uppercase mb-1 block font-medium">
                      {prod.category}
                    </span>
                    <h3 className="font-serif text-sm text-white group-hover:text-[#C9A84C] transition-colors font-semibold line-clamp-1 mb-2">
                      {prod.name}
                    </h3>
                  </div>

                  <div className="flex items-baseline justify-between pt-3 border-t border-white/5 mt-3">
                    <span className="text-[10px] font-mono font-medium text-gray-400">Atelier Price</span>
                    <div className="flex items-center space-x-1.5">
                      {prod.compareAtPrice && (
                        <span className="text-[10px] text-gray-400 line-through font-mono">
                          {formatPrice(prod.compareAtPrice)}
                        </span>
                      )}
                      <span className="text-xs font-semibold text-[#E8D5B7] font-mono">
                        {formatPrice(prod.price)}
                      </span>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
