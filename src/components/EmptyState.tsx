/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Heart, Search, Filter, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';

export type EmptyStateType = 'cart' | 'wishlist' | 'search' | 'filter' | 'generic';

interface EmptyStateProps {
  type: EmptyStateType;
  title?: string;
  description?: string;
  searchQuery?: string;
  activeFilters?: { label: string; onRemove?: () => void }[];
  primaryAction?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
  suggestedTags?: { label: string; onClick: () => void }[];
  children?: ReactNode;
}

export function EmptyState({
  type,
  title,
  description,
  searchQuery,
  activeFilters = [],
  primaryAction,
  secondaryAction,
  suggestedTags = [],
  children
}: EmptyStateProps) {
  // Default titles, descriptions, and icons by type
  const config = {
    cart: {
      icon: ShoppingBag,
      defaultTitle: 'Your Atelier Bag is Empty',
      defaultDesc:
        'Your shopping bag is currently unoccupied. Explore our master-loomed Panjabis, Italian velvet Kotis, and royal ceremonial Sherwanis.',
      defaultPrimaryLabel: 'Explore Collections',
      accentColor: '#C9A84C'
    },
    wishlist: {
      icon: Heart,
      defaultTitle: 'Your Wishlist is Empty',
      defaultDesc:
        'Curate your personal gallery of bespoke garments. Save your favorite Panjabis and festive attire to review or reserve whenever you desire.',
      defaultPrimaryLabel: 'Discover Masterworks',
      accentColor: '#E8D5B7'
    },
    search: {
      icon: Search,
      defaultTitle: searchQuery
        ? `No Masterworks Found for "${searchQuery}"`
        : 'No Matching Garments Found',
      defaultDesc:
        "We could not locate any garments matching your exact query. Please verify the spelling or explore our curated fabric selections below.",
      defaultPrimaryLabel: 'Clear Search',
      accentColor: '#C9A84C'
    },
    filter: {
      icon: Filter,
      defaultTitle: 'No Garments Match Selected Filters',
      defaultDesc:
        'The combination of sizes, colorways, fabrics, or price ranges currently filters out all items. Try widening your criteria to view available pieces.',
      defaultPrimaryLabel: 'Reset All Filters',
      accentColor: '#C9A84C'
    },
    generic: {
      icon: Sparkles,
      defaultTitle: 'No Records Found',
      defaultDesc: 'There is currently no information available for this criteria.',
      defaultPrimaryLabel: 'Return to Showroom',
      accentColor: '#C9A84C'
    }
  }[type];

  const IconComponent = config.icon;
  const displayTitle = title || config.defaultTitle;
  const displayDesc = description || config.defaultDesc;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="py-16 px-4 text-center max-w-lg mx-auto space-y-6"
    >
      {/* Icon Crest */}
      <div className="relative inline-flex items-center justify-center">
        <div className="absolute -inset-2 bg-gradient-to-r from-[#C9A84C]/10 to-transparent rounded-full blur-md pointer-events-none" />
        <div className="h-20 w-20 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#C9A84C] relative shadow-[0_0_30px_rgba(201,168,76,0.1)]">
          <IconComponent className="h-9 w-9 stroke-[1.25]" />
        </div>
      </div>

      {/* Copy */}
      <div className="space-y-2">
        <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium tracking-wide">
          {displayTitle}
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed max-w-md mx-auto">
          {displayDesc}
        </p>
      </div>

      {/* Active Filter Pills (if type is filter) */}
      {activeFilters.length > 0 && (
        <div className="pt-2">
          <span className="text-[10px] font-sans tracking-widest text-[#C9A84C] uppercase font-bold block mb-2">
            Active Restrictive Filters
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {activeFilters.map((f, idx) => (
              <span
                key={idx}
                className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/5 border border-white/10 text-xs text-gray-300 rounded-full"
              >
                <span>{f.label}</span>
                {f.onRemove && (
                  <button
                    onClick={f.onRemove}
                    className="text-gray-400 hover:text-white ml-1 font-bold text-xs"
                    title="Remove this filter"
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Search / Category Tags */}
      {suggestedTags.length > 0 && (
        <div className="pt-2 space-y-2">
          <span className="text-[10px] font-sans tracking-widest text-gray-400 uppercase block">
            Suggested Collections
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {suggestedTags.map((tag, idx) => (
              <button
                key={idx}
                onClick={tag.onClick}
                className="px-3 py-1 bg-white/5 hover:bg-[#C9A84C]/20 border border-white/10 hover:border-[#C9A84C]/50 text-xs font-sans text-gray-300 hover:text-[#E8D5B7] rounded-full transition-all duration-200 cursor-pointer"
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
        {primaryAction && (
          <button
            onClick={primaryAction.onClick}
            className="inline-flex items-center space-x-2 px-7 py-3.5 bg-[#C9A84C] hover:bg-white text-black font-bold text-xs font-sans tracking-widest uppercase rounded shadow-[0_0_20px_rgba(201,168,76,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-all duration-300 cursor-pointer"
          >
            <span>{primaryAction.label}</span>
            {primaryAction.icon || <ArrowRight className="h-3.5 w-3.5" />}
          </button>
        )}

        {secondaryAction && (
          <button
            onClick={secondaryAction.onClick}
            className="inline-flex items-center space-x-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-sans tracking-widest uppercase rounded transition-all duration-200 cursor-pointer"
          >
            {secondaryAction.icon || <RotateCcw className="h-3.5 w-3.5" />}
            <span>{secondaryAction.label}</span>
          </button>
        )}
      </div>

      {children && <div className="pt-6">{children}</div>}
    </motion.div>
  );
}

export default EmptyState;
