/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Clock, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { SHOWROOMS } from '../data';
import SEO from './SEO';
import { getBreadcrumbListSchema } from '../lib/seoSchemas';
import { sanitizeUGC, validateEmail, validateBDPhone, validateLength } from '../lib/sanitize';

interface ContactPageProps {
  onNavigate: (view: string, extra?: any) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanName = sanitizeUGC(formData.name);
    const cleanEmail = sanitizeUGC(formData.email);
    const cleanPhone = sanitizeUGC(formData.phone);
    const cleanSubject = sanitizeUGC(formData.subject);
    const cleanMessage = sanitizeUGC(formData.message);

    // Client-side validation
    if (!validateLength(cleanName, 2, 80)) {
      setErrorMessage('Please provide your name (2-80 characters).');
      return;
    }

    if (!validateEmail(cleanEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (cleanPhone && !validateBDPhone(cleanPhone)) {
      setErrorMessage('Please provide a valid 11-digit phone number (e.g. 017XXXXXXXX).');
      return;
    }

    if (!validateLength(cleanMessage, 10, 2000)) {
      setErrorMessage('Your message must be between 10 and 2,000 characters.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          subject: cleanSubject,
          message: cleanMessage
        })
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        // Safe, non-revealing error message
        setErrorMessage(data?.error || 'Unable to lodge inquiry. Please verify your details and try again.');
        setIsSubmitting(false);
        return;
      }

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: ''
      });
    } catch {
      // Safe fallback message without internal stack traces
      setErrorMessage('Unable to connect with the Atelier server. Please try again shortly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact-page-root" className="w-full bg-[#121212] text-white min-h-screen">
      <SEO
        title="Contact Atelier & Showrooms | VIRSA Luxury Menswear"
        description="Connect with VIRSA Atelier. Visit our flagship showrooms in Gulshan, Banani, and Dhanmondi, or reach out to our concierge for bespoke sizing and styling consultations."
        canonical="/contact"
        ogType="website"
        structuredData={getBreadcrumbListSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact & Showrooms', path: '/contact' }
        ])}
      />
      {/* 1. LUXURIOUS HERO SECTION */}
      <section className="relative h-[35vh] w-full overflow-hidden bg-black flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(18,18,18,0.2), rgba(18,18,18,0.95)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80&fit=crop')`
          }}
        />
        <div className="relative z-10 text-center max-w-3xl px-4 mt-8">
          <span className="text-xs sm:text-sm font-garamond tracking-[0.4em] text-[#C9A84C] uppercase mb-2 block font-medium">
            ATELIER ASSISTANCE
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white tracking-[0.1em] uppercase font-bold leading-tight mb-4">
            CONTACT US
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 font-sans tracking-wide leading-relaxed max-w-xl mx-auto">
            Reach out to our representatives for bespoke orders, styling consultations, or general assistance regarding your Virsa experience.
          </p>
        </div>
      </section>

      {/* 2. CONTACT CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* A. CONTACT INFRASTRUCTURE (5 COLS) */}
          <div className="lg:col-span-5 space-y-10 lg:pt-10">
            <div className="space-y-4">
              <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#C9A84C] font-bold block">
                Heritage Support
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium leading-tight">
                We are at your absolute service
              </h2>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Whether you need assistance with custom measurements, details about our luxury fabrics, or help track a celebration order, our concierge team is dedicated to providing an unparalleled experience.
              </p>
            </div>

            {/* Support Details */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="h-3.5 w-3.5 text-[#C9A84C]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-serif tracking-wider uppercase text-gray-300 font-semibold mb-0.5">Direct Helpline</h4>
                  <p className="text-xs font-mono text-[#E8D5B7] font-bold">+880 9612-VIRSA (84772)</p>
                  <p className="text-[10px] text-gray-400 font-sans mt-0.5">Daily: 10:00 AM - 10:00 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MessageSquare className="h-3.5 w-3.5 text-[#C9A84C]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-serif tracking-wider uppercase text-gray-300 font-semibold mb-0.5">WhatsApp VIP Concierge</h4>
                  <a
                    href="https://wa.me/8801700000000"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-[#E8D5B7] hover:underline flex items-center font-bold"
                  >
                    +880 1700-000000 (Chat Now)
                  </a>
                  <p className="text-[10px] text-gray-400 font-sans mt-0.5">Quick responses on styling and sizes</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="h-3.5 w-3.5 text-[#C9A84C]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-serif tracking-wider uppercase text-gray-300 font-semibold mb-0.5">Electronic Mail</h4>
                  <p className="text-xs font-sans text-gray-300">concierge@virsa-atelier.com</p>
                  <p className="text-[10px] text-gray-400 font-sans mt-0.5">For corporate and bespoke inquiries</p>
                </div>
              </div>
            </div>
          </div>

          {/* B. CONCIERGE MESSAGE FORM (7 COLS) */}
          <div className="lg:col-span-7 bg-[#161616] border border-white/5 p-6 sm:p-10 rounded-lg">
            {submitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="h-16 w-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-8 w-8 text-[#C9A84C]" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-white font-semibold">Message Successfully Lodged</h3>
                  <p className="text-xs text-gray-400 font-sans max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to the Virsa Atelier. A dedicated concierge consultant will review your request and contact you within the next 12 to 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#C9A84C] hover:bg-white text-[#121212] text-xs font-sans tracking-wider uppercase font-bold transition-all rounded"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2 border-b border-white/5 pb-4">
                  <h3 className="font-serif text-lg text-white font-medium">Send an Electronic Inquiry</h3>
                  <p className="text-[11px] text-gray-400 font-sans">Fill in the fields below and our atelier team will respond promptly.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-[10px] font-sans text-gray-400 tracking-wider uppercase font-bold">
                      Your Noble Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Khan Bahadur"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#121212] border border-white/10 text-white placeholder-white/20 text-xs tracking-wider font-sans rounded px-4 py-3 focus:outline-none focus:border-[#C9A84C]"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-[10px] font-sans text-gray-400 tracking-wider uppercase font-bold">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. user@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#121212] border border-white/10 text-white placeholder-white/20 text-xs tracking-wider font-sans rounded px-4 py-3 focus:outline-none focus:border-[#C9A84C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="contact-phone" className="text-[10px] font-sans text-gray-400 tracking-wider uppercase font-bold">
                      Mobile Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="e.g. +880 1700-000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#121212] border border-white/10 text-white placeholder-white/20 text-xs tracking-wider font-sans rounded px-4 py-3 focus:outline-none focus:border-[#C9A84C]"
                    />
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="contact-subject" className="text-[10px] font-sans text-gray-400 tracking-wider uppercase font-bold">
                      Inquiry Subject
                    </label>
                    <div className="relative">
                      <select
                        id="contact-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full appearance-none bg-[#121212] border border-white/10 text-white text-xs tracking-wider font-sans rounded px-4 py-3 focus:outline-none focus:border-[#C9A84C] cursor-pointer"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Bespoke/Custom Orders">Bespoke & Custom Sizing</option>
                        <option value="Styling Consultation">Virtual Styling Guidance</option>
                        <option value="Celebration Bulk Orders">Celebration / Bulk Inquiries</option>
                        <option value="Order Tracking Help">Order Tracking & Returns</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-[10px] font-sans text-gray-400 tracking-wider uppercase font-bold">
                    Your message to the Atelier *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Provide detailed descriptions of your size requirements, fabric questions, or heritage inquiries..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#121212] border border-white/10 text-white placeholder-white/20 text-xs tracking-wider font-sans rounded px-4 py-3 focus:outline-none focus:border-[#C9A84C] resize-none"
                  />
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-3 bg-rose-950/40 border border-rose-800/40 rounded flex items-center space-x-2 text-rose-300 text-xs">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#C9A84C] hover:bg-white text-[#121212] font-bold text-xs tracking-[0.2em] uppercase transition-colors flex items-center justify-center space-x-2 rounded cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Transmitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Transmit Concierge Request</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* 3. SHOWROOMS SECTION (4 COLUMNS - MATCHING SCREENSHOT) */}
        <div className="pt-12 border-t border-white/5 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#C9A84C] font-bold block">
              Experience Our Collections In Store
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium tracking-wide">Our Flagship Showrooms</h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Visit our physical ateliers to witness our legacy of craft, premium fabrics, and personalized services.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWROOMS.map((showroom) => (
              <div 
                key={showroom.id} 
                className="p-6 bg-[#121212] border border-[#1e1e1e] rounded-md hover:border-[#C9A84C]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Circular Map Pin Marker */}
                  <div className="w-9 h-9 rounded-full bg-[#1c1a15] border border-[#3c331e] flex items-center justify-center mb-6">
                    <MapPin className="h-4 w-4 text-[#C9A84C]" />
                  </div>

                  {/* Showroom Title */}
                  <h4 className="text-white text-[17px] font-serif font-bold tracking-wide leading-snug mb-4 min-h-[50px] lg:min-h-[56px]">
                    {showroom.name}
                  </h4>

                  {/* Details Block */}
                  <div className="space-y-3 mb-6">
                    <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                      <span className="text-gray-300 font-semibold">Address:</span> {showroom.address}
                    </p>
                    
                    <div className="flex items-center space-x-2 text-[11px] text-gray-400">
                      <Phone className="h-3.5 w-3.5 text-[#C9A84C] shrink-0" />
                      <span className="font-mono text-gray-300">{showroom.phone}</span>
                    </div>

                    <div className="flex items-start space-x-2 text-[11px] text-gray-400">
                      <Clock className="h-3.5 w-3.5 text-[#C9A84C] shrink-0 mt-0.5" />
                      <span className="text-gray-300 leading-relaxed">{showroom.hours}</span>
                    </div>
                  </div>
                </div>

                {/* GET DIRECTIONS Button */}
                <div className="pt-4 border-t border-white/5 mt-auto">
                  <a 
                    href={`https://maps.google.com/?q=${encodeURIComponent(showroom.name + " " + showroom.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-2.5 text-center border border-white/10 hover:border-[#C9A84C] hover:text-[#C9A84C] text-white text-[10px] font-sans tracking-[0.2em] uppercase font-semibold rounded-sm transition-all duration-300"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
