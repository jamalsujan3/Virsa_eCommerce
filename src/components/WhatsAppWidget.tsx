/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, ShieldCheck, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CONCIERGE_NUMBER = '8801700000000'; // Standard Bangladesh placeholder for the concierge

interface InquiryOption {
  id: string;
  label: string;
  message: string;
}

const INQUIRY_OPTIONS: InquiryOption[] = [
  {
    id: 'sizing',
    label: 'Bespoke Size & Fit Help',
    message: 'Hello Virsa Atelier, I am looking for assistance with choosing the perfect custom size for my order.'
  },
  {
    id: 'custom_order',
    label: 'Custom Tailoring Request',
    message: 'Hello Virsa Atelier, I would like to inquire about custom fabrics and specialized embroidery designs.'
  },
  {
    id: 'order_status',
    label: 'Check My Order Status',
    message: 'Hello Virsa Atelier, I would like to get an update on my current order shipment.'
  },
  {
    id: 'general',
    label: 'General Concierge Inquiry',
    message: 'Hello Virsa Atelier, I would like to connect with a personal shopping assistant.'
  }
];

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string>('sizing');
  const [customText, setCustomText] = useState<string>('');

  // Find current message content based on selection
  const currentOption = INQUIRY_OPTIONS.find(opt => opt.id === selectedOption);
  const baseMessage = currentOption ? currentOption.message : INQUIRY_OPTIONS[0].message;
  const messageToSend = customText.trim() ? customText : baseMessage;

  const handleLaunchWhatsApp = () => {
    const encodedMessage = encodeURIComponent(messageToSend);
    const whatsappUrl = `https://wa.me/${CONCIERGE_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="whatsapp-widget-root" className="fixed bottom-8 right-8 z-50 flex flex-col items-end font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="mb-4 w-80 sm:w-96 bg-[#161616] border border-white/10 rounded-lg shadow-[0_10px_35px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col"
          >
            {/* Widget Header */}
            <div className="bg-black px-5 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center">
                    <MessageCircle className="h-5 w-5 text-[#C9A84C]" />
                  </div>
                  {/* Pulsing online status indicator */}
                  <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#161616] animate-pulse" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold tracking-wider text-white uppercase flex items-center gap-1.5">
                    VIRSA CONCIERGE
                    <Sparkles className="h-3 w-3 text-[#C9A84C]" />
                  </h3>
                  <p className="text-[10px] text-emerald-500 font-medium tracking-wider uppercase">
                    Active Atelier Support
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all"
                aria-label="Close Concierge Panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Widget Body */}
            <div className="p-5 space-y-4 max-h-[350px] overflow-y-auto">
              <p className="text-xs text-gray-300 leading-relaxed">
                Welcome to Virsa Atelier's bespoke chat service. Select an option below to initiate a chat directly with our design masters:
              </p>

              {/* Sizing Pre-filled Options */}
              <div className="space-y-2">
                <span className="text-[9px] font-sans font-bold tracking-widest text-gray-400 uppercase block mb-1">
                  How can we assist you?
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {INQUIRY_OPTIONS.map((opt) => {
                    const isSelected = selectedOption === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setSelectedOption(opt.id);
                          setCustomText(''); // Reset custom text when predefined option is changed
                        }}
                        className={`text-left px-3 py-2.5 rounded text-xs font-medium transition-all duration-300 border flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-[#C9A84C]/10 border-[#C9A84C] text-[#C9A84C]'
                            : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Free-form Input Area */}
              <div className="space-y-1.5 pt-1">
                <label className="text-[9px] font-sans font-bold tracking-widest text-gray-400 uppercase block">
                  Or write a custom message
                </label>
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={baseMessage}
                  className="w-full bg-[#121212] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A84C]/60 h-16 resize-none font-sans"
                />
              </div>
            </div>

            {/* Widget Footer */}
            <div className="p-4 bg-black border-t border-white/5">
              <button
                onClick={handleLaunchWhatsApp}
                className="w-full py-3 bg-[#C9A84C] text-black font-sans font-bold text-xs tracking-widest uppercase rounded hover:bg-white transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Start WhatsApp Chat</span>
              </button>
              <div className="flex items-center justify-center space-x-1.5 text-[9px] text-gray-500 font-sans tracking-wide mt-2.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C9A84C]" />
                <span>Secure Official Support Line</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulsing Toggle Floating Button in Bottom-Left */}
      <motion.button
        id="whatsapp-chat-toggle"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-[0_4px_25px_rgba(0,0,0,0.5)] transition-all duration-300 flex items-center justify-center relative cursor-pointer group ${
          isOpen
            ? 'bg-white text-[#121212]'
            : 'bg-[#121212]/95 border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#121212] hover:border-[#C9A84C]'
        }`}
        title="Chat with Concierge"
        aria-label="Toggle WhatsApp Concierge Widget"
      >
        <MessageCircle className="h-6 w-6" />
        
        {/* Unread notification ping dot */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A84C] opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#C9A84C]" />
          </span>
        )}
      </motion.button>
    </div>
  );
}
