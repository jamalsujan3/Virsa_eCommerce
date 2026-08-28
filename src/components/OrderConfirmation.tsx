/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  CheckCircle,
  ShoppingBag,
  Truck,
  Calendar,
  MapPin,
  Smartphone,
  ChevronRight,
  X,
  Printer,
  ShieldCheck,
  Clock,
  PackageCheck,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../types';
import InvoiceModal from './InvoiceModal';
import { formatPrice, formatOrderDate } from '../lib/formatters';
import SEO from './SEO';

interface OrderConfirmationProps {
  order: Order;
  onNavigate: (view: string, extra?: any) => void;
}

export default function OrderConfirmation({ order, onNavigate }: OrderConfirmationProps) {
  const [showSmsToast, setShowSmsToast] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  // Trigger simulated smartphone SMS alert 1.5 seconds after mounting
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSmsToast(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const estDelivery =
    order.shippingMethod === 'express_dhaka'
      ? 'Tomorrow (Within 24 Hours)'
      : order.shippingAddress.city === 'Dhaka'
      ? '2 to 3 Business Days'
      : '4 to 6 Business Days (National Transport)';

  return (
    <div id="order-confirmation-root" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left relative">
      <SEO
        title={`Order Confirmed #${order.orderNumber} | VIRSA Luxury`}
        description="Your handcrafted luxury menswear order has been successfully placed."
        canonical="/order-confirmation"
      />

      {/* SUCCESS CELEBRATION BANNER */}
      <div className="text-center space-y-3 mb-10">
        <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(16,185,129,0.2)]">
          <CheckCircle className="h-9 w-9 text-emerald-400 stroke-[1.75]" />
        </div>
        <div>
          <span className="text-[11px] font-sans tracking-[0.3em] text-[#C9A84C] uppercase font-bold block">
            Atelier Order Confirmed
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-wider text-white mt-1">
            THANK YOU FOR YOUR ORDER
          </h1>
          <p className="text-sm font-sans tracking-wide text-gray-300 mt-2">
            Order Reference:{' '}
            <span className="font-mono text-[#E8D5B7] font-bold tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded-md ml-1">
              {order.orderNumber}
            </span>
          </p>
        </div>
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto mt-4" />
      </div>

      {/* Progress Timeline Stepper */}
      <div className="bg-[#181818] border border-white/10 rounded-xl p-6 mb-8 shadow-lg">
        <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#C9A84C]" />
          <span>Fulfillment Progress Tracker</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="h-8 w-8 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center text-xs font-bold font-mono">
              ✓
            </div>
            <span className="text-xs font-semibold text-white mt-2">Order Placed</span>
            <span className="text-[10px] text-emerald-400 font-mono mt-0.5">Confirmed</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-8 w-8 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C] text-[#C9A84C] flex items-center justify-center text-xs font-bold font-mono animate-pulse">
              2
            </div>
            <span className="text-xs font-semibold text-white mt-2">Quality Inspection</span>
            <span className="text-[10px] text-[#C9A84C] font-mono mt-0.5">In Progress</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-8 w-8 rounded-full bg-white/5 border border-white/15 text-gray-500 flex items-center justify-center text-xs font-bold font-mono">
              3
            </div>
            <span className="text-xs font-semibold text-gray-400 mt-2">Atelier Packaging</span>
            <span className="text-[10px] text-gray-500 font-mono mt-0.5">Upcoming</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-8 w-8 rounded-full bg-white/5 border border-white/15 text-gray-500 flex items-center justify-center text-xs font-bold font-mono">
              4
            </div>
            <span className="text-xs font-semibold text-gray-400 mt-2">Courier Dispatch</span>
            <span className="text-[10px] text-gray-500 font-mono mt-0.5">Pending</span>
          </div>
        </div>
      </div>

      {/* Main content grid split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Order summary details (7 cols) */}
        <div className="md:col-span-7 space-y-6">
          
          {/* Estimated dispatch and transit cards */}
          <div className="bg-[#181818] rounded-xl p-5 border border-white/10 text-left space-y-3 shadow-md">
            <h3 className="font-serif text-sm font-bold text-white flex items-center">
              <Truck className="h-4 w-4 text-[#C9A84C] mr-2" />
              <span>Delivery Parameters</span>
            </h3>
            <div className="space-y-2 text-xs font-sans text-gray-300">
              <p className="flex items-start">
                <Calendar className="h-4 w-4 text-[#C9A84C] mr-2 flex-shrink-0 mt-0.5" />
                <span>
                  Estimated Transit: <strong className="text-white">{estDelivery}</strong>
                </span>
              </p>
              <p className="flex items-start">
                <MapPin className="h-4 w-4 text-[#C9A84C] mr-2 flex-shrink-0 mt-0.5" />
                <span>
                  Delivery Address:{' '}
                  <strong className="text-white">
                    {order.shippingAddress.address}, {order.shippingAddress.area}, {order.shippingAddress.city}
                  </strong>
                </span>
              </p>
              <p className="flex items-start">
                <Smartphone className="h-4 w-4 text-[#C9A84C] mr-2 flex-shrink-0 mt-0.5" />
                <span>
                  Recipient:{' '}
                  <strong className="text-white">
                    {order.customer.name} ({order.customer.phone})
                  </strong>
                </span>
              </p>
            </div>
          </div>

          {/* List of items purchased */}
          <div className="border border-white/10 bg-[#181818] rounded-xl p-5 space-y-4 shadow-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
                Garments in this Order
              </h3>
              <span className="text-xs font-mono text-gray-400">
                {order.items.reduce((s, i) => s + i.quantity, 0)} Items
              </span>
            </div>
            <div className="divide-y divide-white/5 space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4 pt-3 first:pt-0 text-left">
                  <div className="h-16 w-14 bg-[#121212] flex-shrink-0 overflow-hidden rounded-lg border border-white/10">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-serif font-bold text-white truncate">{item.name}</h4>
                    <p className="text-[11px] text-gray-400 font-sans tracking-wide mt-0.5">
                      Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                    </p>
                    <span className="text-xs font-mono font-bold text-[#E8D5B7] block mt-1">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Financial balance slip and actions (5 cols) */}
        <div className="md:col-span-5 bg-[#181818] border border-white/10 rounded-xl p-6 space-y-6 text-left shadow-xl sticky top-24">
          <div className="border-b border-white/10 pb-3 flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-white uppercase tracking-wider">
              Atelier Statement
            </h3>
            <span className="text-[11px] font-mono text-gray-400">
              {formatOrderDate(order.createdAt)}
            </span>
          </div>

          {/* financial breakdown */}
          <div className="space-y-2.5 text-xs font-sans text-gray-300">
            <div className="flex justify-between">
              <span>Garments Subtotal</span>
              <span className="font-mono text-white">{formatPrice(order.pricing.subtotal)}</span>
            </div>

            {order.pricing.discount > 0 && (
              <div className="flex justify-between text-emerald-400 font-medium">
                <span>Promo Discount ({order.pricing.couponCode})</span>
                <span className="font-mono">-{formatPrice(order.pricing.discount)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Delivery Charge</span>
              <span className="font-mono">
                {order.pricing.shippingCost === 0 ? (
                  <span className="text-emerald-400 font-semibold">FREE</span>
                ) : (
                  formatPrice(order.pricing.shippingCost)
                )}
              </span>
            </div>

            <div className="flex justify-between text-[11px] text-gray-400">
              <span>VAT / Tax (5% Standard)</span>
              <span className="font-mono text-gray-300">
                {formatPrice(Math.round((order.pricing.subtotal - order.pricing.discount) * 0.05))} (Included)
              </span>
            </div>

            <div className="flex justify-between text-base font-bold text-white pt-3 border-t border-white/10 mt-2">
              <span>TOTAL BILLED</span>
              <span className="font-mono text-xl text-[#C9A84C]">{formatPrice(order.pricing.total)}</span>
            </div>

            <div className="pt-2">
              <span className="text-[11px] bg-white/5 text-gray-200 border border-white/10 px-2.5 py-1 rounded-md font-medium inline-block uppercase">
                Payment Status:{' '}
                {order.paymentMethod === 'cod' ? (
                  <strong className="text-amber-300">Cash on Delivery (Pending)</strong>
                ) : (
                  <strong className="text-emerald-400">{order.paymentMethod.toUpperCase()} (Authorized)</strong>
                )}
              </span>
            </div>
          </div>

          {/* Action links */}
          <div className="pt-4 border-t border-white/10 space-y-2.5">
            <button
              onClick={() => onNavigate('homepage')}
              className="w-full py-3.5 bg-[#C9A84C] text-[#121212] text-xs font-sans tracking-widest uppercase font-bold hover:bg-white hover:shadow-[0_4px_20px_rgba(201,168,76,0.3)] transition-all rounded-lg flex items-center justify-center space-x-2 cursor-pointer shadow-lg"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Continue Shopping</span>
            </button>

            <button
              onClick={() => setShowInvoiceModal(true)}
              className="w-full py-3 bg-transparent text-white border border-white/20 hover:border-white text-xs font-sans tracking-widest uppercase font-bold hover:bg-white/5 transition-colors rounded-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Printer className="h-4 w-4 text-[#C9A84C]" />
              <span>View & Print Thermal Invoice</span>
            </button>
          </div>
        </div>

      </div>

      {/* Simulated SMS Toast */}
      <AnimatePresence>
        {showSmsToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-[#1a1a1a] border border-[#C9A84C]/40 p-4 rounded-xl shadow-2xl max-w-sm z-40 text-left"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2">
                <Smartphone className="h-4 w-4 text-[#C9A84C]" />
                <span className="text-[11px] font-mono text-[#C9A84C] font-bold uppercase">
                  SMS Notification Sent
                </span>
              </div>
              <button
                onClick={() => setShowSmsToast(false)}
                className="text-gray-400 hover:text-white p-0.5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-xs text-gray-300 font-sans mt-2 leading-relaxed">
              "VIRSA: Thank you {order.customer.name}! Order {order.orderNumber} confirmed ({formatPrice(order.pricing.total)}). We will notify you when dispatched."
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thermal Invoice Modal */}
      {showInvoiceModal && (
        <InvoiceModal order={order} onClose={() => setShowInvoiceModal(false)} />
      )}
    </div>
  );
}
