/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, ChevronLeft, ChevronRight, Mail, Phone, Clock, MapPin, Instagram, Facebook, Linkedin, Sparkles, ShoppingBag, Check, ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, ColorSwatch, Showroom } from '../types';
import { SHOWROOMS as STATIC_SHOWROOMS } from '../data';
import QuickViewModal from './QuickViewModal';
import { useWishlist } from '../lib/wishlist';
import TrackOrderModal from './TrackOrderModal';
import CustomerFAQs from './CustomerFAQs';
import SEO from './SEO';
import { getOrganizationSchema } from '../lib/seoSchemas';
import { formatPrice } from '../lib/formatters';

interface HomepageProps {
  products: Product[];
  onNavigate: (view: string, extra?: any) => void;
  onAddToCart?: (product: Product, size: string, color: ColorSwatch, quantity: number) => void;
  showrooms?: Showroom[];
}

export default function Homepage({ products, onNavigate, onAddToCart, showrooms = STATIC_SHOWROOMS }: HomepageProps) {
  const { toggle: toggleWishlist, has: isWishlisted } = useWishlist();
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    setIsAdminLoggedIn(!!localStorage.getItem('virsa_logged_admin'));
  }, []);

  // Scroll event handler to show/hide back-to-top button past the hero section
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.75;
      if (window.scrollY > heroHeight) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [sortBy, setSortBy] = useState<string>('default');

  // Filter and sort featured items
  const featuredProducts = React.useMemo(() => {
    const pool = [...products];
    if (sortBy === 'price-asc') {
      return pool.sort((a, b) => a.price - b.price).slice(0, 4);
    } else if (sortBy === 'price-desc') {
      return pool.sort((a, b) => b.price - a.price).slice(0, 4);
    } else if (sortBy === 'popularity') {
      return pool.sort((a, b) => b.ratings.count - a.ratings.count).slice(0, 4);
    } else {
      return products.slice(0, 4);
    }
  }, [products, sortBy]);

  const heroCampaigns = [
    {
      title: 'ELEGANCE DEFINED',
      subtitle: 'The Signature Royal Eid Collection 2026',
      cta: 'Shop Panjabi',
      category: 'panjabi',
      bgImage: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1600&q=80&fit=crop'
    },
    {
      title: 'REGAL ATT_IRE',
      subtitle: 'Tailored Italian Velvet Wedding Kotis & Sherwanis',
      cta: 'Shop Koti',
      category: 'koti',
      bgImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1600&q=80&fit=crop'
    }
  ];

  // Rotate campaign hero banners
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroCampaigns.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const [categoriesCurrentIndex, setCategoriesCurrentIndex] = useState(0);
  const [categoriesVisibleCount, setCategoriesVisibleCount] = useState(4);
  const [isCategoryAutoplay, setIsCategoryAutoplay] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setCategoriesVisibleCount(4);
      } else if (window.innerWidth >= 640) {
        setCategoriesVisibleCount(2);
      } else {
        setCategoriesVisibleCount(1);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const categories = [
    { name: 'Panjabi', code: 'panjabi', count: 'Exclusive Tunics', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80&fit=crop' },
    { name: 'Kabli', code: 'kabli', count: 'Classic Sets', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80&fit=crop' },
    { name: 'Koti', code: 'koti', count: 'Luxury Waistcoats', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80&fit=crop' },
    { name: 'Sherwani', code: 'sherwani', count: 'Imperial Groomwear', image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80&fit=crop' },
    { name: 'Jubbah', code: 'jubbah', count: 'Serene Robes', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80&fit=crop' },
    { name: 'Pajama', code: 'pajama', count: 'Heritage Bottoms', image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&q=80&fit=crop' },
    { name: 'Kids', code: 'kids', count: 'Royal Junior Wear', image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&q=80&fit=crop' }
  ];

  const maxCategoriesIndex = Math.max(0, categories.length - categoriesVisibleCount);
  const safeCategoriesIndex = Math.min(categoriesCurrentIndex, maxCategoriesIndex);

  useEffect(() => {
    if (!isCategoryAutoplay) return;
    const timer = setInterval(() => {
      setCategoriesCurrentIndex((prev) => (prev >= maxCategoriesIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [isCategoryAutoplay, maxCategoriesIndex]);

  const nextCategorySlide = () => {
    setIsCategoryAutoplay(false);
    setCategoriesCurrentIndex((prev) => (prev >= maxCategoriesIndex ? 0 : prev + 1));
  };

  const prevCategorySlide = () => {
    setIsCategoryAutoplay(false);
    setCategoriesCurrentIndex((prev) => (prev <= 0 ? maxCategoriesIndex : prev - 1));
  };

  return (
    <div id="homepage-root" className="w-full">
      <SEO
        title="VIRSA | Luxury Menswear & Heritage Panjabi Atelier"
        description="Explore VIRSA’s signature collection of handcrafted Panjabis, Royal Kablis, Italian velvet Kotis, imperial Sherwanis, and Jubbahs. Luxury traditional attire tailored in Dhaka."
        canonical="/"
        ogType="website"
        ogImage="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=85&fit=crop"
        ogImageAlt="VIRSA Luxury Menswear Atelier Collection"
        structuredData={getOrganizationSchema()}
      />
      
      {/* 1. HERO BANNER SLIDER */}
      <section id="hero-slider" className="relative h-[85vh] w-full overflow-hidden bg-black">
        {heroCampaigns.map((camp, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentHeroIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background image overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.01]"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(10,10,10,0.3), rgba(10,10,10,0.75)), url(${camp.bgImage})`
              }}
            />
            
            {/* Hero Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={idx === currentHeroIndex ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-sm sm:text-base font-garamond tracking-[0.4em] text-[#E8D5B7] uppercase mb-4"
              >
                {camp.subtitle}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={idx === currentHeroIndex ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.12em] text-white max-w-4xl leading-tight mb-8"
              >
                {camp.title}
              </motion.h1>
              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={idx === currentHeroIndex ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                onClick={() => onNavigate('category', { category: camp.category })}
                className="px-8 py-3.5 bg-[#C9A84C] text-[#121212] text-xs font-sans font-semibold tracking-[0.2em] uppercase rounded-sm hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300"
              >
                {camp.cta}
              </motion.button>
            </div>
          </div>
        ))}

        {/* Campaign Indicators */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center space-x-3">
          {heroCampaigns.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentHeroIndex(idx)}
              className="group p-2 focus:outline-none"
              aria-label={`Go to slide ${idx + 1}`}
            >
              <div className={`h-1 transition-all duration-500 ${idx === currentHeroIndex ? 'w-12 bg-[#C9A84C]' : 'w-6 bg-white/40 group-hover:bg-white'}`} />
            </button>
          ))}
        </div>
      </section>

      {/* 2. CATEGORY SECTOR CAROUSEL */}
      <section id="category-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <span className="text-sm font-garamond italic tracking-[0.25em] text-[#C9A84C] block mb-1">Curated Collections</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-[0.15em] uppercase">SHOP BY CATEGORY</h2>
          <div className="flex items-center justify-center space-x-3 mt-4">
            <div className="w-10 h-[1px] bg-white/10" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]" />
            <div className="w-10 h-[1px] bg-white/10" />
          </div>
        </div>

        {/* Carousel Wrapper with Arrows on both sides */}
        <div className="relative group/carousel px-0 sm:px-10">
          {/* Left Arrow */}
          <button
            onClick={prevCategorySlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/10 text-white hover:border-[#C9A84C] hover:text-[#C9A84C] bg-[#121212]/90 backdrop-blur-sm transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl disabled:opacity-20 disabled:pointer-events-none cursor-pointer -ml-2 sm:-ml-4"
            aria-label="Previous Category"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Carousel Window */}
          <div
            className="overflow-hidden"
            onMouseEnter={() => setIsCategoryAutoplay(false)}
            onMouseLeave={() => setIsCategoryAutoplay(true)}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${safeCategoriesIndex * (100 / categoriesVisibleCount)}%)` }}
            >
              {categories.map((cat) => (
                <div
                  key={cat.code}
                  className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-3"
                >
                  <div
                    onClick={() => onNavigate('category', { category: cat.code })}
                    className="group relative h-72 overflow-hidden bg-gray-900 rounded-lg shadow-sm cursor-pointer border border-white/5"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-110"
                      style={{ backgroundImage: `linear-gradient(to top, rgba(10,10,10,0.85) 15%, rgba(10,10,10,0.2) 60%), url(${cat.image})` }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end">
                      <span className="text-[10px] font-garamond tracking-[0.2em] text-[#E8D5B7] uppercase mb-0.5 font-medium">
                        {cat.count}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl text-white tracking-wider uppercase group-hover:text-[#C9A84C] transition-colors">
                        {cat.name}
                      </h3>
                      <div className="flex items-center space-x-1 mt-2.5 opacity-0 transform translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <span className="text-[10px] font-garamond tracking-widest text-white uppercase font-medium">Discover Collection</span>
                        <ArrowRight className="h-3 w-3 text-[#C9A84C]" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextCategorySlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/10 text-white hover:border-[#C9A84C] hover:text-[#C9A84C] bg-[#121212]/90 backdrop-blur-sm transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl disabled:opacity-20 disabled:pointer-events-none cursor-pointer -mr-2 sm:-mr-4"
            aria-label="Next Category"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {Array.from({ length: maxCategoriesIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsCategoryAutoplay(false);
                setCategoriesCurrentIndex(idx);
              }}
              className={`h-1.5 transition-all duration-500 rounded-full cursor-pointer ${idx === safeCategoriesIndex ? 'w-8 bg-[#C9A84C]' : 'w-2 bg-white/20 hover:bg-white/40'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS / FEATURED SLIDER CAROUSEL */}
      <section id="best-sellers-section" className="bg-[#121212] py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative w-full flex flex-col items-center justify-center text-center mb-16">
            <div className="flex flex-col items-center">
              <span className="text-sm font-garamond italic tracking-[0.25em] text-[#C9A84C] block mb-1">Highly Coveted</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-[0.15em] uppercase">BEST SELLERS</h2>
              <div className="flex items-center justify-center space-x-3 mt-4">
                <div className="w-10 h-[1px] bg-white/10" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]" />
                <div className="w-10 h-[1px] bg-white/10" />
              </div>
            </div>
            
            <div className="mt-6 md:mt-0 md:absolute md:left-0 md:bottom-1 flex items-center space-x-2">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#E0E0E0] uppercase font-semibold">Sort By:</span>
              <div className="relative">
                <select
                  id="featured-products-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-black/95 border border-white/10 text-[11px] font-sans tracking-wider text-[#E8D5B7] px-3.5 py-2 pr-8 rounded-sm outline-none focus:border-[#C9A84C]/80 focus:ring-1 focus:ring-[#C9A84C]/40 transition-all duration-300 cursor-pointer appearance-none uppercase"
                >
                  <option value="default" className="bg-[#121212] text-white">Default / Featured</option>
                  <option value="price-asc" className="bg-[#121212] text-white">Price: Low to High</option>
                  <option value="price-desc" className="bg-[#121212] text-white">Price: High to Low</option>
                  <option value="popularity" className="bg-[#121212] text-white">Popularity</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[#C9A84C]">
                  <svg className="fill-current h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            <div className="mt-8 md:mt-0 md:absolute md:right-0 md:bottom-1">
              <button
                onClick={() => onNavigate('category')}
                className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase text-gray-400 hover:text-[#C9A84C] transition-colors group pb-1 border-b border-white/5 hover:border-[#C9A84C]/50 cursor-pointer"
              >
                <span>Explore All Products</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C9A84C] transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((prod) => (
              <div
                key={prod.id}
                onClick={() => onNavigate('product-detail', { productId: prod.id })}
                className="group bg-white/5 border border-white/5 rounded-md overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:border-[#C9A84C]/30 transition-all duration-500 cursor-pointer flex flex-col h-full"
              >
                {/* Image Section */}
                <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
                  
                  {/* Champagne tag badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-[#E8D5B7] text-[#121212] text-[10px] font-garamond tracking-widest uppercase font-semibold px-2 py-1 rounded">
                      Best Seller
                    </span>
                  </div>

                  {/* Primary & Hover Secondary Image crossfade */}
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

                  {/* Heart Toggle Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(prod.id);
                    }}
                    className="absolute top-3 right-3 z-20 p-2 rounded-full bg-[#121212]/75 border border-white/10 hover:border-rose-500/30 text-white hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                    title={isWishlisted(prod.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                  >
                    <Heart className={`h-4 w-4 transition-all duration-300 ${isWishlisted(prod.id) ? 'fill-rose-500 text-rose-500 scale-110' : 'text-white/80 hover:text-white'}`} />
                  </button>
                  
                  {/* Subtle dark gradient on bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Quick View Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedQuickViewProduct(prod);
                      setIsQuickViewOpen(true);
                    }}
                    className="absolute bottom-4 left-4 right-4 bg-[#121212]/90 backdrop-blur-sm hover:bg-[#C9A84C] hover:text-[#121212] text-white py-2.5 text-xs font-sans tracking-widest uppercase transition-all duration-300 rounded opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 shadow-lg border border-white/10 z-20 cursor-pointer"
                  >
                    Quick View
                  </button>
                </div>

                {/* Info Text */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-garamond tracking-widest text-[#E0E0E0] uppercase mb-1 block font-medium">
                      {prod.category}
                    </span>
                    <h3 className="font-serif text-base text-white group-hover:text-[#C9A84C] transition-colors font-medium line-clamp-1 mb-2">
                      {prod.name}
                    </h3>
                    
                    {/* Stars */}
                    <div className="flex items-center space-x-1.5 mb-3">
                      <div className="flex text-[#C9A84C]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < Math.floor(prod.ratings.average) ? 'fill-[#C9A84C]' : ''}`} />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-[#E0E0E0]">({prod.ratings.count})</span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between pt-3 border-t border-white/5 mt-2">
                    <span className="font-sans text-xs text-[#E0E0E0] uppercase tracking-wider">Starting from</span>
                    <div className="flex items-center space-x-2">
                      {prod.compareAtPrice && (
                        <span className="text-xs text-[#E0E0E0] line-through font-mono">
                          {formatPrice(prod.compareAtPrice)}
                        </span>
                      )}
                      <span className="text-sm font-semibold text-[#E8D5B7] font-mono">
                        {formatPrice(prod.price)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CATEGORY HIGHLIGHTS: 4 SEPARATE PREMIUM SECTIONS
          ========================================================================= */}

      {/* SECTION 1: PREMIUM PANJABI HIGHLIGHT */}
      <section id="panjabi-highlight-section" className="py-12 bg-gradient-to-b from-[#121212] via-[#161616] to-[#0f0f0f] border-t border-b border-white/5 relative overflow-hidden">
        {/* Soft Gold Ambient Radial Glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="relative w-full flex flex-col items-center justify-center text-center mb-16">
            <div className="flex flex-col items-center">
              <span className="text-sm font-garamond italic tracking-[0.25em] text-[#C9A84C] block mb-1">
                Atelier Heritage Classics
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-[0.15em] uppercase">
                THE PREMIUM PANJABI
              </h2>
              <div className="flex items-center justify-center space-x-3 mt-4">
                <div className="w-10 h-[1px] bg-white/10" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]" />
                <div className="w-10 h-[1px] bg-white/10" />
              </div>
            </div>
            
            <div className="mt-8 md:mt-0 md:absolute md:right-0 md:bottom-1">
              <button
                onClick={() => onNavigate('category', { category: 'panjabi' })}
                className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase text-gray-400 hover:text-[#C9A84C] transition-colors group pb-1 border-b border-white/5 hover:border-[#C9A84C]/50 cursor-pointer"
              >
                <span>Explore All Products</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C9A84C] transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Staggered Grid for Panjabi Products */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {products
              .filter((p) => p.category.toLowerCase() === 'panjabi')
              .slice(0, 4)
              .map((prod) => (
                <motion.div
                  key={prod.id}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.96 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 120, damping: 18 } }
                  }}
                  onClick={() => onNavigate('product-detail', { productId: prod.id })}
                  className="group bg-[#121212] border border-white/5 rounded-md overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.45)] hover:border-[#C9A84C]/45 hover:shadow-[0_15px_40px_rgba(201,168,76,0.08)] transition-all duration-500 cursor-pointer flex flex-col h-full relative"
                >
                  <div className="relative aspect-[3/4] bg-[#0c0c0c] overflow-hidden">
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-[#C9A84C]/10 border border-[#C9A84C]/40 text-[#C9A84C] text-[9px] font-sans tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded-sm shadow-md">
                        Signature Line
                      </span>
                    </div>

                    {/* Image Transitions */}
                    <img
                      src={prod.images[0].url}
                      alt={prod.images[0].alt}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {prod.images[1] ? (
                      <img
                        src={prod.images[1].url}
                        alt={prod.images[1].alt}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <img
                        src={prod.images[0].url}
                        alt={prod.images[0].alt}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-35 group-hover:scale-105 filter brightness-75"
                        referrerPolicy="no-referrer"
                      />
                    )}

                    {/* Inner gold design outline */}
                    <div className="absolute inset-3.5 border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/25 transition-all duration-500 rounded-sm pointer-events-none z-10" />

                    {/* Heart/Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(prod.id);
                      }}
                      className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/75 backdrop-blur-sm border border-white/10 hover:border-rose-500/30 text-white hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                      title={isWishlisted(prod.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <Heart
                        className={`h-4 w-4 transition-all duration-300 ${
                          isWishlisted(prod.id) ? 'fill-rose-500 text-rose-500 scale-110' : 'text-white/80'
                        }`}
                      />
                    </button>

                    {/* Shadows */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    {/* Quick View */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedQuickViewProduct(prod);
                        setIsQuickViewOpen(true);
                      }}
                      className="absolute bottom-5 left-5 right-5 bg-black/90 backdrop-blur-sm hover:bg-[#C9A84C] hover:text-[#121212] text-white py-3 text-[10px] font-sans tracking-[0.18em] uppercase transition-all duration-300 rounded-sm opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 shadow-xl border border-white/10 z-20 cursor-pointer font-bold"
                    >
                      Quick View
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-sans tracking-[0.2em] text-[#C9A84C] uppercase mb-1.5 block font-bold">
                        Panjabi
                      </span>
                      <h3 className="font-serif text-base text-white group-hover:text-[#C9A84C] transition-colors font-medium line-clamp-1 mb-2">
                        {prod.name}
                      </h3>
                      <div className="flex items-center space-x-1.5 mb-3">
                        <div className="flex text-[#C9A84C]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < Math.floor(prod.ratings.average) ? 'fill-[#C9A84C]' : ''}`} />
                          ))}
                        </div>
                        <span className="text-[10px] font-mono text-gray-400">({prod.ratings.count})</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between pt-4 border-t border-white/5 mt-3">
                      <span className="font-sans text-[10px] text-gray-400 uppercase tracking-[0.15em] font-medium">Starting from</span>
                      <div className="flex items-center space-x-2">
                        {prod.compareAtPrice && (
                          <span className="text-xs text-gray-500 line-through font-mono">
                            {formatPrice(prod.compareAtPrice)}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-[#E8D5B7] font-mono">
                          {formatPrice(prod.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>


        </div>
      </section>

      {/* SECTION 2: DESIGNER KOTI HIGHLIGHT */}
      <section id="koti-highlight-section" className="py-12 bg-[#0c0c0c] border-b border-white/5 relative overflow-hidden">
        {/* Soft Red/Gold Ambient Glow */}
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C9A84C]/3 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="relative w-full flex flex-col items-center justify-center text-center mb-16">
            <div className="flex flex-col items-center">
              <span className="text-sm font-garamond italic tracking-[0.25em] text-[#C9A84C] block mb-1">
                The Fine Art of Layering
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-[0.15em] uppercase">
                DESIGNER KOTI WAISTCOATS
              </h2>
              <div className="flex items-center justify-center space-x-3 mt-4">
                <div className="w-10 h-[1px] bg-white/10" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]" />
                <div className="w-10 h-[1px] bg-white/10" />
              </div>
            </div>
            
            <div className="mt-8 md:mt-0 md:absolute md:right-0 md:bottom-1">
              <button
                onClick={() => onNavigate('category', { category: 'koti' })}
                className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase text-gray-400 hover:text-[#C9A84C] transition-colors group pb-1 border-b border-white/5 hover:border-[#C9A84C]/50 cursor-pointer"
              >
                <span>Explore All Products</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C9A84C] transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Staggered Grid for Koti Products */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {products
              .filter((p) => p.category.toLowerCase() === 'koti')
              .slice(0, 4)
              .map((prod) => (
                <motion.div
                  key={prod.id}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.96 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 120, damping: 18 } }
                  }}
                  onClick={() => onNavigate('product-detail', { productId: prod.id })}
                  className="group bg-[#121212] border border-white/5 rounded-md overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.45)] hover:border-[#C9A84C]/45 hover:shadow-[0_15px_40px_rgba(201,168,76,0.08)] transition-all duration-500 cursor-pointer flex flex-col h-full relative"
                >
                  <div className="relative aspect-[3/4] bg-[#0c0c0c] overflow-hidden">
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-[#E8D5B7] text-[#121212] text-[9px] font-sans tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded-sm shadow-md">
                        Atelier Exquisite
                      </span>
                    </div>

                    {/* Image Transitions */}
                    <img
                      src={prod.images[0].url}
                      alt={prod.images[0].alt}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {prod.images[1] ? (
                      <img
                        src={prod.images[1].url}
                        alt={prod.images[1].alt}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <img
                        src={prod.images[0].url}
                        alt={prod.images[0].alt}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-35 group-hover:scale-105 filter brightness-75"
                        referrerPolicy="no-referrer"
                      />
                    )}

                    {/* Inner gold design outline */}
                    <div className="absolute inset-3.5 border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/25 transition-all duration-500 rounded-sm pointer-events-none z-10" />

                    {/* Heart/Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(prod.id);
                      }}
                      className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/75 backdrop-blur-sm border border-white/10 hover:border-rose-500/30 text-white hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                      title={isWishlisted(prod.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <Heart
                        className={`h-4 w-4 transition-all duration-300 ${
                          isWishlisted(prod.id) ? 'fill-rose-500 text-rose-500 scale-110' : 'text-white/80'
                        }`}
                      />
                    </button>

                    {/* Shadows */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    {/* Quick View */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedQuickViewProduct(prod);
                        setIsQuickViewOpen(true);
                      }}
                      className="absolute bottom-5 left-5 right-5 bg-black/90 backdrop-blur-sm hover:bg-[#C9A84C] hover:text-[#121212] text-white py-3 text-[10px] font-sans tracking-[0.18em] uppercase transition-all duration-300 rounded-sm opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 shadow-xl border border-white/10 z-20 cursor-pointer font-bold"
                    >
                      Quick View
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-sans tracking-[0.2em] text-[#C9A84C] uppercase mb-1.5 block font-bold">
                        Waistcoat / Koti
                      </span>
                      <h3 className="font-serif text-base text-white group-hover:text-[#C9A84C] transition-colors font-medium line-clamp-1 mb-2">
                        {prod.name}
                      </h3>
                      <div className="flex items-center space-x-1.5 mb-3">
                        <div className="flex text-[#C9A84C]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < Math.floor(prod.ratings.average) ? 'fill-[#C9A84C]' : ''}`} />
                          ))}
                        </div>
                        <span className="text-[10px] font-mono text-gray-400">({prod.ratings.count})</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between pt-4 border-t border-white/5 mt-3">
                      <span className="font-sans text-[10px] text-gray-400 uppercase tracking-[0.15em] font-medium">Starting from</span>
                      <div className="flex items-center space-x-2">
                        {prod.compareAtPrice && (
                          <span className="text-xs text-gray-500 line-through font-mono">
                            {formatPrice(prod.compareAtPrice)}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-[#E8D5B7] font-mono">
                          {formatPrice(prod.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>


        </div>
      </section>

      {/* SECTION 3: ROYAL SHERWANI HIGHLIGHT */}
      <section id="sherwani-highlight-section" className="py-12 bg-gradient-to-b from-[#0f0f0f] via-[#151515] to-[#121212] border-b border-white/5 relative overflow-hidden">
        {/* Luxurious Gold Dust Ambient Aura */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="relative w-full flex flex-col items-center justify-center text-center mb-16">
            <div className="flex flex-col items-center">
              <span className="text-sm font-garamond italic tracking-[0.25em] text-[#C9A84C] block mb-1">
                Grand Regal Celebration
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-[0.15em] uppercase">
                ROYAL SHERWANI ATELIER
              </h2>
              <div className="flex items-center justify-center space-x-3 mt-4">
                <div className="w-10 h-[1px] bg-white/10" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]" />
                <div className="w-10 h-[1px] bg-white/10" />
              </div>
            </div>
            
            <div className="mt-8 md:mt-0 md:absolute md:right-0 md:bottom-1">
              <button
                onClick={() => onNavigate('category', { category: 'sherwani' })}
                className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase text-gray-400 hover:text-[#C9A84C] transition-colors group pb-1 border-b border-white/5 hover:border-[#C9A84C]/50 cursor-pointer"
              >
                <span>Explore All Products</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C9A84C] transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Staggered Grid for Sherwani Products */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {products
              .filter((p) => p.category.toLowerCase() === 'sherwani')
              .slice(0, 4)
              .map((prod) => (
                <motion.div
                  key={prod.id}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.96 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 120, damping: 18 } }
                  }}
                  onClick={() => onNavigate('product-detail', { productId: prod.id })}
                  className="group bg-[#121212] border border-white/5 rounded-md overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.45)] hover:border-[#C9A84C]/45 hover:shadow-[0_15px_40px_rgba(201,168,76,0.08)] transition-all duration-500 cursor-pointer flex flex-col h-full relative"
                >
                  <div className="relative aspect-[3/4] bg-[#0c0c0c] overflow-hidden">
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-[#121212]/90 border border-[#C9A84C]/40 text-[#C9A84C] text-[9px] font-sans tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded-sm shadow-md">
                        Imperial Line
                      </span>
                    </div>

                    {/* Image Transitions */}
                    <img
                      src={prod.images[0].url}
                      alt={prod.images[0].alt}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {prod.images[1] ? (
                      <img
                        src={prod.images[1].url}
                        alt={prod.images[1].alt}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <img
                        src={prod.images[0].url}
                        alt={prod.images[0].alt}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-35 group-hover:scale-105 filter brightness-75"
                        referrerPolicy="no-referrer"
                      />
                    )}

                    {/* Inner gold design outline */}
                    <div className="absolute inset-3.5 border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/25 transition-all duration-500 rounded-sm pointer-events-none z-10" />

                    {/* Heart/Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(prod.id);
                      }}
                      className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/75 backdrop-blur-sm border border-white/10 hover:border-rose-500/30 text-white hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                      title={isWishlisted(prod.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <Heart
                        className={`h-4 w-4 transition-all duration-300 ${
                          isWishlisted(prod.id) ? 'fill-rose-500 text-rose-500 scale-110' : 'text-white/80'
                        }`}
                      />
                    </button>

                    {/* Shadows */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    {/* Quick View */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedQuickViewProduct(prod);
                        setIsQuickViewOpen(true);
                      }}
                      className="absolute bottom-5 left-5 right-5 bg-black/90 backdrop-blur-sm hover:bg-[#C9A84C] hover:text-[#121212] text-white py-3 text-[10px] font-sans tracking-[0.18em] uppercase transition-all duration-300 rounded-sm opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 shadow-xl border border-white/10 z-20 cursor-pointer font-bold"
                    >
                      Quick View
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-sans tracking-[0.2em] text-[#C9A84C] uppercase mb-1.5 block font-bold">
                        Imperial Sherwani
                      </span>
                      <h3 className="font-serif text-base text-white group-hover:text-[#C9A84C] transition-colors font-medium line-clamp-1 mb-2">
                        {prod.name}
                      </h3>
                      <div className="flex items-center space-x-1.5 mb-3">
                        <div className="flex text-[#C9A84C]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < Math.floor(prod.ratings.average) ? 'fill-[#C9A84C]' : ''}`} />
                          ))}
                        </div>
                        <span className="text-[10px] font-mono text-gray-400">({prod.ratings.count})</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between pt-4 border-t border-white/5 mt-3">
                      <span className="font-sans text-[10px] text-gray-400 uppercase tracking-[0.15em] font-medium">Starting from</span>
                      <div className="flex items-center space-x-2">
                        {prod.compareAtPrice && (
                          <span className="text-xs text-gray-500 line-through font-mono">
                            ৳{prod.compareAtPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-[#E8D5B7] font-mono">
                          ৳{prod.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>


        </div>
      </section>

      {/* SECTION 4: KIDS HERITAGE HIGHLIGHT */}
      <section id="kids-highlight-section" className="py-12 bg-[#141210] border-b border-white/5 relative overflow-hidden">
        {/* Cozy Warm Cocoa Ambient Glow */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#E8D5B7]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="relative w-full flex flex-col items-center justify-center text-center mb-16">
            <div className="flex flex-col items-center">
              <span className="text-sm font-garamond italic tracking-[0.25em] text-[#C9A84C] block mb-1">
                Little Masters Noblesse
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-[0.15em] uppercase">
                KIDS HERITAGE COUTURE
              </h2>
              <div className="flex items-center justify-center space-x-3 mt-4">
                <div className="w-10 h-[1px] bg-white/10" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]" />
                <div className="w-10 h-[1px] bg-white/10" />
              </div>
            </div>
            
            <div className="mt-8 md:mt-0 md:absolute md:right-0 md:bottom-1">
              <button
                onClick={() => onNavigate('category', { category: 'kids' })}
                className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase text-gray-400 hover:text-[#C9A84C] transition-colors group pb-1 border-b border-white/5 hover:border-[#C9A84C]/50 cursor-pointer"
              >
                <span>Explore All Products</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C9A84C] transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Staggered Grid for Kids Products */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {products
              .filter((p) => p.category.toLowerCase() === 'kids')
              .slice(0, 4)
              .map((prod) => (
                <motion.div
                  key={prod.id}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.96 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 120, damping: 18 } }
                  }}
                  onClick={() => onNavigate('product-detail', { productId: prod.id })}
                  className="group bg-[#121212] border border-white/5 rounded-md overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.45)] hover:border-[#C9A84C]/45 hover:shadow-[0_15px_40px_rgba(201,168,76,0.08)] transition-all duration-500 cursor-pointer flex flex-col h-full relative"
                >
                  <div className="relative aspect-[3/4] bg-[#0c0c0c] overflow-hidden">
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-[#C9A84C]/10 border border-[#C9A84C]/40 text-[#C9A84C] text-[9px] font-sans tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded-sm shadow-md">
                        Kids Heritage
                      </span>
                    </div>

                    {/* Image Transitions */}
                    <img
                      src={prod.images[0].url}
                      alt={prod.images[0].alt}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {prod.images[1] ? (
                      <img
                        src={prod.images[1].url}
                        alt={prod.images[1].alt}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <img
                        src={prod.images[0].url}
                        alt={prod.images[0].alt}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-35 group-hover:scale-105 filter brightness-75"
                        referrerPolicy="no-referrer"
                      />
                    )}

                    {/* Inner gold design outline */}
                    <div className="absolute inset-3.5 border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/25 transition-all duration-500 rounded-sm pointer-events-none z-10" />

                    {/* Heart/Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(prod.id);
                      }}
                      className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/75 backdrop-blur-sm border border-white/10 hover:border-rose-500/30 text-white hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                      title={isWishlisted(prod.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <Heart
                        className={`h-4 w-4 transition-all duration-300 ${
                          isWishlisted(prod.id) ? 'fill-rose-500 text-rose-500 scale-110' : 'text-white/80'
                        }`}
                      />
                    </button>

                    {/* Shadows */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    {/* Quick View */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedQuickViewProduct(prod);
                        setIsQuickViewOpen(true);
                      }}
                      className="absolute bottom-5 left-5 right-5 bg-black/90 backdrop-blur-sm hover:bg-[#C9A84C] hover:text-[#121212] text-white py-3 text-[10px] font-sans tracking-[0.18em] uppercase transition-all duration-300 rounded-sm opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 shadow-xl border border-white/10 z-20 cursor-pointer font-bold"
                    >
                      Quick View
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-sans tracking-[0.2em] text-[#C9A84C] uppercase mb-1.5 block font-bold">
                        Kids Collection
                      </span>
                      <h3 className="font-serif text-base text-white group-hover:text-[#C9A84C] transition-colors font-medium line-clamp-1 mb-2">
                        {prod.name}
                      </h3>
                      <div className="flex items-center space-x-1.5 mb-3">
                        <div className="flex text-[#C9A84C]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < Math.floor(prod.ratings.average) ? 'fill-[#C9A84C]' : ''}`} />
                          ))}
                        </div>
                        <span className="text-[10px] font-mono text-gray-400">({prod.ratings.count})</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between pt-4 border-t border-white/5 mt-3">
                      <span className="font-sans text-[10px] text-gray-400 uppercase tracking-[0.15em] font-medium">Starting from</span>
                      <div className="flex items-center space-x-2">
                        {prod.compareAtPrice && (
                          <span className="text-xs text-gray-500 line-through font-mono">
                            ৳{prod.compareAtPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-[#E8D5B7] font-mono">
                          ৳{prod.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>


        </div>
      </section>

      {/* 4. BRAND STORY SECTION */}
      <section id="brand-story-section" className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Close-up Image */}
          <div className="relative h-[550px] overflow-hidden rounded-lg shadow-md">
            <img
              src="https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80&fit=crop"
              alt="Artisan stitching details"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Soft gold decorative frame */}
            <div className="absolute inset-4 border border-[#C9A84C]/30 rounded-lg pointer-events-none" />
          </div>

          {/* Right Narrative Copy */}
          <div className="space-y-6 lg:pl-6 text-left">
            <div className="w-16 h-[1px] bg-[#C9A84C]" />
            <span className="text-sm font-garamond tracking-[0.3em] text-[#C9A84C] uppercase block font-medium">Our Legacy</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white tracking-wider leading-tight">
              TRADITION. REDEFINED.
            </h2>
            <p className="text-sm text-white/80 leading-relaxed font-sans font-normal">
              At VIRSA, we believe that garments are more than just attire—they are living narratives of identity, devotion, and centuries-old South Asian craftsmanship. Our brand is born from a desire to preserve and elevate the fine art of traditional menswear.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              Every thread in our Panjabi, Koti, Sherwani, and Jubbah collections is chosen with intense deliberation. From the loom artists of Rajshahi weaving pure Mulberry silk, to master tailors handcrafting bespoke Zardozi embroideries, we fuse historical heritage with clean, contemporary silhouettes.
            </p>
            <blockquote className="border-l-2 border-[#C9A84C] pl-4 italic text-[#E8D5B7] font-serif text-base py-1">
              "We do not construct clothes. We curate a silent language of sophistication and heritage."
            </blockquote>
            <div className="pt-4">
              <button
                onClick={() => onNavigate('category')}
                className="px-6 py-3 border border-white/20 text-white text-xs font-sans tracking-widest uppercase hover:bg-[#C9A84C] hover:text-[#121212] hover:border-[#C9A84C] transition-all duration-300"
              >
                Discover the Craft
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STORE LOCATOR */}
      <section id="showroom-section" className="bg-[#121212] text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 relative">
            <span className="text-sm font-garamond tracking-[0.3em] text-[#C9A84C] uppercase font-medium">VRS Experience Showrooms</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white tracking-wider mt-2">OUR FLAGSHIP LOCATIONS</h2>
            <div className="w-12 h-[1px] bg-[#C9A84C] mx-auto mt-4" />
            
            {isAdminLoggedIn && (
              <div className="mt-6 inline-flex items-center gap-3 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full px-5 py-2 text-xs text-[#C9A84C] animate-pulse">
                <span className="font-sans">Atelier Admin Mode Active</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]"></span>
                <button
                  onClick={() => {
                    localStorage.setItem('virsa_admin_active_tab', 'locations');
                    onNavigate('admin');
                  }}
                  className="font-sans font-bold hover:text-white transition-colors underline cursor-pointer"
                >
                  Manage/Add Showrooms →
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {showrooms.map((store) => (
              <div
                key={store.id}
                className="bg-[#121212] border border-white/5 rounded p-6 hover:border-[#C9A84C]/30 transition-all duration-300 flex flex-col justify-between relative group"
              >
                {isAdminLoggedIn && (
                  <button
                    onClick={() => {
                      localStorage.setItem('virsa_admin_active_tab', 'locations');
                      onNavigate('admin');
                    }}
                    className="absolute top-4 right-4 p-2.5 bg-black/80 hover:bg-[#C9A84C] text-[#C9A84C] hover:text-black border border-white/10 hover:border-transparent rounded-full transition-all duration-200 shadow-lg cursor-pointer z-20 flex items-center justify-center gap-1.5 text-[10px] font-sans font-bold tracking-widest uppercase hover:scale-105 active:scale-95"
                    title="Edit Showroom Details"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                    <span>Edit</span>
                  </button>
                )}

                <div className="space-y-4">
                  <div className="p-3 bg-white/5 rounded-full inline-block">
                    <MapPin className="h-5 w-5 text-[#C9A84C] stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-lg text-white tracking-wider font-semibold">
                    {store.name}
                  </h3>
                  <div className="space-y-2 text-xs font-sans text-gray-400 leading-relaxed text-left">
                    <p className="flex items-start">
                      <span className="font-semibold text-white/80 mr-1.5">Address:</span>
                      {store.address}
                    </p>
                    <p className="flex items-center">
                      <Phone className="h-3 w-3 text-[#C9A84C] mr-1.5" />
                      <span>{store.phone}</span>
                    </p>
                    <p className="flex items-start">
                      <Clock className="h-3 w-3 text-[#C9A84C] mr-1.5 mt-0.5" />
                      <span>{store.hours}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-white/5">
                  <a
                    href={store.mapUrl || `https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-block text-center py-2 bg-transparent border border-white/10 text-white hover:border-[#C9A84C] hover:text-[#C9A84C] text-xs font-sans tracking-widest uppercase transition-colors"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER FAQs ACCORDION */}
      <CustomerFAQs />

      {/* 6. NEWSLETTER & FOOTER */}
      <section id="newsletter-section" className="bg-[#0D0D0D] py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Mail className="h-8 w-8 text-[#C9A84C] mx-auto stroke-[1.5]" />
          <h2 className="font-serif text-3xl text-white tracking-wider font-bold">JOIN THE CLUB</h2>
          <p className="text-sm text-gray-300 max-w-md mx-auto">
            Subscribe to receive exclusive collection launch notices, artisan craft features, and private showroom invitations.
          </p>
          
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing to VIRSA.');
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
              className="flex-1 px-4 py-3 bg-white/5 text-sm text-white border border-white/10 focus:outline-none focus:border-[#C9A84C]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#C9A84C] text-[#121212] text-xs font-sans tracking-widest uppercase hover:bg-white hover:text-[#121212] transition-colors font-semibold"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* BRAND FOOTER */}
      <footer id="brand-footer" className="bg-[#080808] text-gray-400 text-xs py-10 border-t border-[#C9A84C]/10 relative overflow-hidden">
        {/* Subtle Luxury Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#C9A84C]/3 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#C9A84C]/3 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left relative z-10">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="font-serif text-3xl font-light tracking-[0.25em] text-[#C9A84C] block">
                VIRSA
              </span>
              <span className="text-[9px] font-sans tracking-[0.3em] uppercase text-white/50 block font-semibold">
                Traditional Atelier
              </span>
            </div>
            <p className="font-sans leading-relaxed text-gray-400 pr-4 text-[13px]">
              Premium menswear traditional atelier. Handcrafted luxury garments tailored with ancestral mastery for heritage celebrations.
            </p>
            <div className="pt-4 space-y-2 border-t border-white/5">
              <span className="text-white font-serif italic text-xs block">Atelier Support & Concierge:</span>
              <p className="text-gray-300 font-mono text-xs hover:text-[#C9A84C] transition-colors">
                <a href="mailto:concierge@virsa-luxury.com" className="hover:underline">concierge@virsa-luxury.com</a>
              </p>
              <p className="text-gray-300 font-mono text-xs">+880 9612-VIRSA-H</p>
            </div>
            {/* Social Media Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="#facebook" 
                onClick={(e) => { e.preventDefault(); alert('Follow our Facebook for latest campaigns & arrivals.'); }}
                className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#C9A84C] hover:border-[#C9A84C] hover:scale-110 transition-all duration-300 cursor-pointer"
                title="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="#instagram" 
                onClick={(e) => { e.preventDefault(); alert('Follow our Instagram for raw silk weaving & couture tailoring stories.'); }}
                className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#C9A84C] hover:border-[#C9A84C] hover:scale-110 transition-all duration-300 cursor-pointer"
                title="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="#linkedin" 
                onClick={(e) => { e.preventDefault(); alert('Connect with Virsa Atelier on LinkedIn for executive corporate updates.'); }}
                className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#C9A84C] hover:border-[#C9A84C] hover:scale-110 transition-all duration-300 cursor-pointer"
                title="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-5">
            <div className="space-y-1">
              <h4 className="text-[#C9A84C] font-serif tracking-[0.1em] uppercase font-medium text-sm">Collections</h4>
              <div className="w-8 h-[1px] bg-[#C9A84C]" />
            </div>
            <ul className="space-y-3 font-sans text-[13px] text-gray-400">
              {categories.map((c) => (
                <li key={c.code} className="overflow-hidden">
                  <button
                    onClick={() => onNavigate('category', { category: c.code })}
                    className="group flex items-center space-x-1.5 hover:text-[#C9A84C] transition-all duration-300 transform hover:translate-x-1.5 text-left cursor-pointer"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#C9A84C] transition-colors" />
                    <span>{c.name} Collection</span>
                  </button>
                </li>
              ))}
              <li className="overflow-hidden pt-1">
                <button
                  onClick={() => onNavigate('category')}
                  className="group flex items-center space-x-1.5 hover:text-[#C9A84C] transition-all duration-300 transform hover:translate-x-1.5 text-left cursor-pointer font-medium text-white/90"
                >
                  <span className="w-1 h-1 rounded-full bg-[#C9A84C]" />
                  <span>All Masterpieces</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div className="space-y-5">
            <div className="space-y-1">
              <h4 className="text-[#C9A84C] font-serif tracking-[0.1em] uppercase font-medium text-sm">Customer Care</h4>
              <div className="w-8 h-[1px] bg-[#C9A84C]" />
            </div>
            <ul className="space-y-3 font-sans text-[13px] text-gray-400">
              <li>
                <button 
                  onClick={() => setIsTrackOrderOpen(true)} 
                  className="group flex items-center space-x-1.5 hover:text-[#C9A84C] transition-all duration-300 transform hover:translate-x-1.5 text-left cursor-pointer font-semibold text-[#C9A84C]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
                  <span>Track Your Order</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Our premium shipping is free on all orders above ৳5,000.')} 
                  className="group flex items-center space-x-1.5 hover:text-[#C9A84C] transition-all duration-300 transform hover:translate-x-1.5 text-left cursor-pointer"
                >
                  <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#C9A84C] transition-colors" />
                  <span>Premium Delivery Policy</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('We support a hassle-free 7-day return policy. Items must be in original unworn state with security tags intact.')} 
                  className="group flex items-center space-x-1.5 hover:text-[#C9A84C] transition-all duration-300 transform hover:translate-x-1.5 text-left cursor-pointer"
                >
                  <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#C9A84C] transition-colors" />
                  <span>7-Day Atelier Returns</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Every product has an interactive size guide on its respective page. We offer complimentary tailoring adjustments at our Dhanmondi showroom.')} 
                  className="group flex items-center space-x-1.5 hover:text-[#C9A84C] transition-all duration-300 transform hover:translate-x-1.5 text-left cursor-pointer"
                >
                  <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#C9A84C] transition-colors" />
                  <span>Size Guide & Adjustments</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Authenticity Guarantee: All fabric selections are direct with raw silk, Egyptian cotton, or linen weavers, bearing the official VIRSA wax seal.')} 
                  className="group flex items-center space-x-1.5 hover:text-[#C9A84C] transition-all duration-300 transform hover:translate-x-1.5 text-left cursor-pointer"
                >
                  <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#C9A84C] transition-colors" />
                  <span>Atelier Authenticity Guarantee</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Payments Accepted */}
          <div className="space-y-5">
            <div className="space-y-1">
              <h4 className="text-[#C9A84C] font-serif tracking-[0.1em] uppercase font-medium text-sm">Secured Payments</h4>
              <div className="w-8 h-[1px] bg-[#C9A84C]" />
            </div>
            <p className="font-sans leading-relaxed text-gray-400 text-[13px]">
              We process high-end card acquisitions via SSLCommerz, secure mobile banking (bKash, Nagad, Rocket), and Cash on Delivery (COD) nationwide.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {['bKash', 'Nagad', 'Rocket', 'Visa', 'Mastercard'].map((pmt) => (
                <span
                  key={pmt}
                  className="px-3 py-1.5 bg-white/[0.02] border border-white/10 text-white hover:text-[#C9A84C] hover:border-[#C9A84C]/50 rounded text-[10px] font-mono tracking-wider uppercase transition-all duration-300 shadow-md cursor-default"
                >
                  {pmt}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Bottom Copyright / Legal Block */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-gray-500 text-[11px] relative z-10">
          <p className="tracking-wide uppercase">© VIRSA 2026. TRADITION. REDEFINED. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0 font-sans tracking-widest uppercase text-[10px] items-center">
            <button onClick={() => alert('Atelier Privacy Charter: Your details are processed securely and never sold to 3rd party brokers.')} className="hover:text-white transition-colors cursor-pointer font-medium">PRIVACY CHARTER</button>
            <span className="text-white/10">|</span>
            <button onClick={() => alert('Standard Terms of Service: Commercial transactions comply with consumer laws of Bangladesh.')} className="hover:text-white transition-colors cursor-pointer font-medium">TERMS OF SERVICE</button>
            <span className="text-white/10">|</span>
            <button onClick={() => onNavigate('admin')} className="text-[#C9A84C] hover:text-white transition-colors cursor-pointer font-semibold">ADMIN PANEL</button>
          </div>
        </div>
      </footer>

      {/* Quick View Modal */}
      {selectedQuickViewProduct && onAddToCart && (
        <QuickViewModal
          product={selectedQuickViewProduct}
          isOpen={isQuickViewOpen}
          onClose={() => {
            setIsQuickViewOpen(false);
            setSelectedQuickViewProduct(null);
          }}
          onAddToCart={onAddToCart}
          onNavigate={onNavigate}
        />
      )}

      {/* Track Order Modal */}
      <TrackOrderModal
        isOpen={isTrackOrderOpen}
        onClose={() => setIsTrackOrderOpen(false)}
      />

      {/* Back to Top Floating Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="back-to-top-button"
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 10 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-8 z-40 p-3.5 bg-[#121212]/95 border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#121212] hover:border-[#C9A84C] rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 group hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
