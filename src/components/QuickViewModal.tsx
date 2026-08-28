/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Star, Plus, Minus, X, Check, Eye, Ruler } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, ColorSwatch } from '../types';
import SizeGuideModal from './SizeGuideModal';
import { formatPrice } from '../lib/formatters';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: ColorSwatch, quantity: number) => void;
  onNavigate: (view: string, extra?: any) => void;
}

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onNavigate
}: QuickViewModalProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<ColorSwatch>({ name: '', hex: '' });
  const [quantity, setQuantity] = useState<number>(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [selectionError, setSelectionError] = useState(false);

  // Initialize selected color with first available variant, but require explicit size choice
  useEffect(() => {
    if (product && product.variants.length > 0) {
      const inStock = product.variants.find((v) => v.stock > 0) || product.variants[0];
      setSelectedSize(''); // Explicitly reset size so user must choose
      setSelectedColor(inStock.color);
    }
    setActiveImgIndex(0);
    setQuantity(1);
    setSelectionError(false);
  }, [product]);

  if (!product) return null;

  const selectedVariant = selectedSize
    ? product.variants.find(
        (v) => v.size === selectedSize && v.color.name === selectedColor.name
      )
    : null;

  const currentVariantStock = selectedSize ? (selectedVariant?.stock || 0) : 1;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSelectionError(true);
      return;
    }

    const stock = selectedVariant?.stock || 0;
    if (stock === 0) return;

    onAddToCart(product, selectedSize, selectedColor, quantity);
    onClose();
  };

  const colors = product.variants.reduce((acc: ColorSwatch[], cur) => {
    if (!acc.some((c) => c.name === cur.color.name)) acc.push(cur.color);
    return acc;
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-4xl bg-[#161616] border border-white/10 rounded-lg overflow-hidden shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 text-gray-400 hover:text-white bg-black/40 hover:bg-white/5 rounded-full transition-all duration-200"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8">
              
              {/* Left Side: Images (5 cols) */}
              <div className="md:col-span-5 flex flex-col space-y-4">
                {/* Primary Image Viewport */}
                <div className="relative aspect-[3/4] bg-white/5 rounded overflow-hidden border border-white/5">
                  <img
                    src={product.images[activeImgIndex].url}
                    alt={product.images[activeImgIndex].alt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {product.compareAtPrice && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#C9A84C] text-[#121212] text-[9px] font-sans font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                        Special Offer
                      </span>
                    </div>
                  )}
                </div>

                {/* Thumbnails strip */}
                <div className="flex gap-2 overflow-x-auto pb-1 justify-start">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIndex(idx)}
                      className={`relative w-14 h-18 bg-white/5 overflow-hidden border transition-all rounded flex-shrink-0 ${
                        activeImgIndex === idx ? 'border-[#C9A84C] ring-1 ring-[#C9A84C]' : 'border-white/10 hover:border-white'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Side: Product Configuration (7 cols) */}
              <div className="md:col-span-7 text-left flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-garamond tracking-[0.25em] text-[#C9A84C] uppercase font-bold">
                      {product.category} Collection
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-wider text-white mt-1">
                      {product.name}
                    </h2>
                    <p className="text-[11px] font-mono text-gray-400 mt-0.5">SKU: {product.sku}</p>
                  </div>

                  {/* Reviews Star count */}
                  <div className="flex items-center space-x-2">
                    <div className="flex text-[#C9A84C]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3.5 w-3.5 ${i < Math.floor(product.ratings.average) ? 'fill-[#C9A84C]' : ''}`} />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-semibold text-white">
                      {product.ratings.average}
                    </span>
                    <span className="text-xs text-gray-500 font-sans">({product.ratings.count} verified reviews)</span>
                  </div>

                  {/* Pricing Row */}
                  <div className="flex items-center space-x-3 pt-1">
                    <span className="text-2xl font-bold text-[#C9A84C] font-mono tracking-tight">
                      {formatPrice(product.price)}
                    </span>
                    {product.compareAtPrice && (
                      <span className="text-sm text-gray-400 line-through font-mono">
                        {formatPrice(product.compareAtPrice)}
                      </span>
                    )}
                  </div>

                  {/* Description Snippet */}
                  <p className="text-xs text-gray-300 font-sans leading-relaxed line-clamp-3">
                    {product.description}
                  </p>

                  <div className="border-t border-white/5 my-2" />

                  {/* Colors Section */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-sans font-bold tracking-wider text-white uppercase block">
                      Color: <span className="font-normal text-gray-400 font-mono text-[10px]">{selectedColor.name}</span>
                    </span>
                    <div className="flex items-center space-x-2">
                      {colors.map((col) => {
                        const active = selectedColor.name === col.name;
                        return (
                          <button
                            key={col.name}
                            onClick={() => setSelectedColor(col)}
                            className={`h-8 w-8 rounded-full border border-white/10 flex items-center justify-center transition-transform ${
                              active ? 'ring-2 ring-offset-2 ring-[#C9A84C] scale-105' : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: col.hex }}
                            title={col.name}
                          >
                            {active && (
                              <Check className={`h-3.5 w-3.5 ${col.hex === '#F9F6F0' || col.hex === '#FFFFF0' ? 'text-black' : 'text-white'}`} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sizes Section */}
                  <div className={`space-y-2.5 p-3 rounded-lg transition-all duration-300 ${
                    selectionError
                      ? 'bg-rose-500/10 border border-rose-500/50 ring-2 ring-rose-500/30'
                      : 'bg-white/[0.02] border border-white/5'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-[11px] font-sans font-bold tracking-wider text-white uppercase block">
                          Size:
                        </span>
                        {selectedSize ? (
                          <span className="font-mono text-xs text-[#C9A84C] font-bold bg-[#C9A84C]/10 border border-[#C9A84C]/30 px-2.5 py-0.5 rounded">
                            {selectedSize}
                          </span>
                        ) : (
                          <span className="text-[10px] text-amber-400 font-sans font-medium">
                            (Please select a size)
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsSizeGuideOpen(true)}
                        className="text-[11px] font-sans text-[#C9A84C] hover:text-white uppercase tracking-wider font-semibold flex items-center space-x-1 transition-colors cursor-pointer"
                      >
                        <Ruler className="h-3.5 w-3.5" />
                        <span>Size Guide</span>
                      </button>
                    </div>

                    {/* Interactive Size Grid */}
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {Array.from(new Set(product.variants.map((v) => v.size)))
                        .sort((a, b) => {
                          const numA = parseInt(a, 10);
                          const numB = parseInt(b, 10);
                          if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
                          return a.localeCompare(b);
                        })
                        .map((sz) => {
                          const variant = product.variants.find((v) => v.size === sz && v.color.name === selectedColor.name);
                          const hasStock = variant ? variant.stock > 0 : product.variants.some((v) => v.size === sz && v.stock > 0);
                          const active = selectedSize === sz;

                          return (
                            <button
                              key={sz}
                              type="button"
                              disabled={!hasStock}
                              onClick={() => {
                                setSelectedSize(sz);
                                setSelectionError(false);
                              }}
                              className={`relative h-10 text-xs font-mono font-bold border rounded flex items-center justify-center transition-all duration-200 cursor-pointer ${
                                active
                                  ? 'bg-[#C9A84C] text-[#121212] border-[#C9A84C] shadow-[0_0_12px_rgba(201,168,76,0.4)] scale-[1.03] ring-2 ring-[#C9A84C]'
                                  : hasStock
                                  ? 'bg-white/5 text-gray-200 border-white/15 hover:border-[#C9A84C] hover:text-white hover:bg-white/10'
                                  : 'bg-white/5 text-gray-600 border-white/5 cursor-not-allowed line-through opacity-50'
                              }`}
                            >
                              {sz}
                              {active && (
                                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#121212] border border-[#C9A84C] shadow">
                                  <Check className="h-2.5 w-2.5 text-[#C9A84C]" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                    </div>
                    {selectionError && (
                      <p className="text-[10px] text-rose-400 font-sans font-medium pt-1">
                        Please choose a size above before adding this item to your cart.
                      </p>
                    )}
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center space-x-3 pt-1">
                    <span className="text-[11px] font-sans font-bold tracking-wider text-white uppercase">Quantity:</span>
                    <div className="flex items-center border border-white/10 rounded overflow-hidden">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="px-2.5 py-1.5 hover:bg-white/5 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3 text-white" />
                      </button>
                      <span className="px-4 text-xs font-mono font-semibold text-white">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => Math.min(currentVariantStock, q + 1))}
                        className="px-2.5 py-1.5 hover:bg-white/5 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3 text-white" />
                      </button>
                    </div>
                    {selectedSize && currentVariantStock > 0 && currentVariantStock < 5 && (
                      <span className="text-[10px] text-[#E57373] font-sans font-medium">
                        Only {currentVariantStock} left!
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Actions Row */}
                <div className="pt-4 space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={!selectedSize || (selectedSize ? currentVariantStock === 0 : false)}
                      className={`flex-1 py-3 text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 rounded ${
                        !selectedSize
                          ? 'bg-gray-800/80 text-gray-400 border border-white/10 cursor-not-allowed opacity-80'
                          : currentVariantStock === 0
                          ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                          : 'bg-[#C9A84C] hover:bg-white text-[#121212] cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                      }`}
                    >
                      {!selectedSize
                        ? 'Select Size to Add'
                        : currentVariantStock === 0
                        ? 'Out of Stock'
                        : 'Add to Cart'}
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        onNavigate('product-detail', { productId: product.id });
                      }}
                      className="py-3 px-4 border border-white/10 text-white hover:text-[#C9A84C] hover:border-[#C9A84C] text-xs font-sans font-semibold tracking-widest uppercase transition-all duration-300 rounded flex items-center justify-center space-x-1.5"
                    >
                      <Eye className="h-4 w-4" />
                      <span>Full Details</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
          
          <SizeGuideModal
            isOpen={isSizeGuideOpen}
            onClose={() => setIsSizeGuideOpen(false)}
            defaultCategory={product.category}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
