import React, { useState, useEffect } from 'react';
import { X, Mail, Lock, User, Phone, MapPin, Award, ShoppingBag, Trash2, Heart, LogOut, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem } from '../types';
import { useWishlist } from '../lib/wishlist';

interface CustomerUser {
  name: string;
  email: string;
  phone: string;
  address: string;
  membershipLevel: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'VIP';
  points: number;
}

interface CustomerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  onLoginSuccess: (user: CustomerUser) => void;
  onLogout: () => void;
  currentUser: CustomerUser | null;
  products: Product[];
  onAddToCart: (product: Product, size: string, color: any) => void;
  onNavigate: (view: string, extra?: any) => void;
}

const DEMO_USERS: CustomerUser[] = [
  {
    name: 'Suhan Chowdhury',
    email: 'suhan@virsa.com',
    phone: '01712-345678',
    address: 'House 24, Road 12, Dhanmondi, Dhaka-1209',
    membershipLevel: 'VIP',
    points: 2450
  },
  {
    name: 'Naila Amin',
    email: 'naila@virsa.com',
    phone: '01819-987654',
    address: 'Apartment 5B, RM Tower, Road 82, Gulshan-2, Dhaka-1212',
    membershipLevel: 'Platinum',
    points: 1820
  }
];

export default function CustomerAuthModal({
  isOpen,
  onClose,
  isLoggedIn,
  onLoginSuccess,
  onLogout,
  currentUser,
  products,
  onAddToCart,
  onNavigate
}: CustomerAuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [profileActiveTab, setProfileActiveTab] = useState<'details' | 'orders' | 'wishlist'>('details');

  // Login inputs
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register inputs
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regAddress, setRegAddress] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regError, setRegError] = useState('');

  // Wishlist hook
  const { wishlist, toggle } = useWishlist();
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  // Simulated customer order history
  const [simulatedOrders, setSimulatedOrders] = useState<any[]>([]);

  // Generate some premium past orders for the customer
  useEffect(() => {
    if (isLoggedIn && currentUser) {
      // Pick products for simulated orders
      const userOrders = [
        {
          orderId: `VRS-20260615-${Math.floor(Math.random() * 9000) + 1000}`,
          date: 'June 15, 2026',
          status: 'delivered',
          total: 5990,
          items: [
            {
              name: 'Rosewood Dynasty Premium Raw Silk Panjabi',
              price: 5990,
              qty: 1
            }
          ]
        },
        {
          orderId: `VRS-20260408-${Math.floor(Math.random() * 9000) + 1000}`,
          date: 'April 08, 2026',
          status: 'delivered',
          total: 10480,
          items: [
            {
              name: 'Midnight Blue Elite Cotton Satin Panjabi',
              price: 4790,
              qty: 1
            },
            {
              name: 'Deep Ruby Velvet Heritage Koti',
              price: 5690,
              qty: 1
            }
          ]
        }
      ];
      setSimulatedOrders(userOrders);
    }
  }, [isLoggedIn, currentUser]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!emailInput.trim()) {
      setLoginError('Email is required.');
      return;
    }

    // Check if it is one of our luxury demo accounts
    const matchedDemo = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === emailInput.trim().toLowerCase()
    );

    if (matchedDemo) {
      onLoginSuccess(matchedDemo);
      clearInputs();
    } else {
      // Allow general sign-in with any inputs to be smooth
      const customUser: CustomerUser = {
        name: emailInput.split('@')[0].toUpperCase(),
        email: emailInput.trim().toLowerCase(),
        phone: '017XXXXXXXX',
        address: 'Bespoke Residence, Dhaka, Bangladesh',
        membershipLevel: 'Bronze',
        points: 100
      };
      onLoginSuccess(customUser);
      clearInputs();
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regName.trim() || !regEmail.trim()) {
      setRegError('Full Name and Email are required.');
      return;
    }

    const newUser: CustomerUser = {
      name: regName.trim(),
      email: regEmail.trim().toLowerCase(),
      phone: regPhone.trim() || '017XXXXXXXX',
      address: regAddress.trim() || 'Dhaka, Bangladesh',
      membershipLevel: 'Bronze',
      points: 200 // Bonus points on registration
    };

    onLoginSuccess(newUser);
    clearInputs();
  };

  const clearInputs = () => {
    setEmailInput('');
    setPasswordInput('');
    setRegName('');
    setRegEmail('');
    setRegPhone('');
    setRegAddress('');
    setRegPassword('');
    setLoginError('');
    setRegError('');
  };

  const selectDemoUser = (user: CustomerUser) => {
    setEmailInput(user.email);
    setPasswordInput('password');
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const availableVariant = product.variants.find((v) => v.stock > 0);
    if (availableVariant) {
      onAddToCart(product, availableVariant.size, availableVariant.color);
      alert(`Added "${product.name}" (Size: ${availableVariant.size}) to your boutique cart.`);
    } else {
      alert(`"${product.name}" is currently out of bespoke stock.`);
    }
  };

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
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Atelier Member Portal"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#121212] border border-[#C9A84C]/35 rounded-xl shadow-[0_15px_50px_rgba(0,0,0,0.8)] text-white z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-200 cursor-pointer z-30"
              aria-label="Close Member Portal modal"
            >
              <X className="h-5 w-5" />
            </button>

            {!isLoggedIn ? (
              /* =========================================================================
                 UNAUTHENTICATED / SIGN-IN & SIGN-UP FLOWS
                 ========================================================================= */
              <div className="p-6 sm:p-8 space-y-6">
                <div className="text-center space-y-2 pb-2 border-b border-white/5">
                  <span className="text-xs font-serif tracking-[0.25em] text-[#C9A84C] uppercase">
                    Bespoke Atelier Member Portal
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white uppercase tracking-wider font-semibold">
                    Sign In to VIRSA
                  </h3>
                  <p className="text-[11px] font-sans text-gray-400 tracking-wider">
                    Access your curated orders, boutique cart, and personal wishlist.
                  </p>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white/5">
                  <button
                    onClick={() => setActiveTab('login')}
                    className={`flex-1 py-3 text-xs tracking-widest uppercase font-mono font-bold border-b-2 transition-all ${
                      activeTab === 'login'
                        ? 'border-[#C9A84C] text-[#C9A84C]'
                        : 'border-transparent text-gray-500 hover:text-white'
                    }`}
                  >
                    Bespoke Sign In
                  </button>
                  <button
                    onClick={() => setActiveTab('register')}
                    className={`flex-1 py-3 text-xs tracking-widest uppercase font-mono font-bold border-b-2 transition-all ${
                      activeTab === 'register'
                        ? 'border-[#C9A84C] text-[#C9A84C]'
                        : 'border-transparent text-gray-500 hover:text-white'
                    }`}
                  >
                    Create New Account
                  </button>
                </div>

                {activeTab === 'login' ? (
                  /* LOGIN VIEW */
                  <div className="space-y-6">
                    <form onSubmit={handleLogin} className="space-y-4">
                      {loginError && (
                        <div className="bg-red-500/10 border border-red-500/20 rounded px-4 py-2 text-xs text-red-400 text-center">
                          {loginError}
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <label htmlFor="auth-email-input" className="text-[10px] font-serif tracking-widest uppercase text-gray-400 block">
                          Patron Email Address
                        </label>
                        <div className="relative">
                          <input
                            id="auth-email-input"
                            type="email"
                            required
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            placeholder="patron@virsa-luxury.com"
                            className="w-full bg-black/60 border border-white/10 focus:border-[#C9A84C] rounded-lg px-4 py-3 pl-10 text-xs font-mono tracking-wider focus:outline-none transition-all"
                          />
                          <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-500" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="auth-password-input" className="text-[10px] font-serif tracking-widest uppercase text-gray-400 block">
                          Security Password
                        </label>
                        <div className="relative">
                          <input
                            id="auth-password-input"
                            type="password"
                            required
                            value={passwordInput}
                            onChange={(e) => setPasswordInput(e.target.value)}
                            placeholder="••••••••••••"
                            className="w-full bg-black/60 border border-white/10 focus:border-[#C9A84C] rounded-lg px-4 py-3 pl-10 text-xs font-mono tracking-wider focus:outline-none transition-all"
                          />
                          <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-500" />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#C9A84C] hover:bg-[#b0913c] text-[#121212] font-semibold text-xs tracking-widest uppercase py-3.5 rounded-lg transition-all cursor-pointer shadow-[0_4px_12px_rgba(201,168,76,0.2)]"
                      >
                        Sign In Securely
                      </button>
                    </form>

                    <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-500 font-sans">
                      <span>Authorized personnel only</span>
                      <button
                        onClick={() => {
                          onClose();
                          onNavigate('admin');
                        }}
                        className="text-[#C9A84C] hover:underline font-mono tracking-wider uppercase font-semibold cursor-pointer"
                      >
                        Atelier Control Panel →
                      </button>
                    </div>

                    {/* Predefined Demo Accounts to help testing */}
                    <div className="bg-white/[0.02] border border-white/5 rounded-lg p-4 space-y-3">
                      <span className="text-[10px] font-serif tracking-widest uppercase text-[#C9A84C] block font-semibold">
                        🔑 Quick Sign-In for Testing
                      </span>
                      <p className="text-[10px] text-gray-500 font-sans">
                        Select an honored luxury VIP account to preview tailored order history and member rewards instantly:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {DEMO_USERS.map((user) => (
                          <button
                            key={user.email}
                            type="button"
                            onClick={() => selectDemoUser(user)}
                            className="flex items-center justify-between text-left p-2.5 rounded bg-black/40 border border-white/5 hover:border-[#C9A84C]/50 transition-all text-xs cursor-pointer"
                          >
                            <div>
                              <p className="font-semibold text-white font-serif">{user.name}</p>
                              <p className="text-[9px] text-gray-500 font-mono">{user.email}</p>
                            </div>
                            <span className="text-[9px] bg-[#C9A84C]/10 text-[#C9A84C] px-2 py-0.5 rounded-full uppercase font-bold">
                              {user.membershipLevel}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* REGISTER VIEW */
                  <form onSubmit={handleRegister} className="space-y-4">
                    {regError && (
                      <div className="bg-red-500/10 border border-red-500/20 rounded px-4 py-2 text-xs text-red-400 text-center">
                        {regError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="reg-name-input" className="text-[10px] font-serif tracking-widest uppercase text-gray-400 block">
                          Full Name
                        </label>
                        <div className="relative">
                          <input
                            id="reg-name-input"
                            type="text"
                            required
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            placeholder="Tahmid Ahmed"
                            className="w-full bg-black/60 border border-white/10 focus:border-[#C9A84C] rounded-lg px-4 py-3 pl-10 text-xs font-mono tracking-wider focus:outline-none transition-all"
                          />
                          <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-500" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="reg-email-input" className="text-[10px] font-serif tracking-widest uppercase text-gray-400 block">
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            id="reg-email-input"
                            type="email"
                            required
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            placeholder="tahmid@outlook.com"
                            className="w-full bg-black/60 border border-white/10 focus:border-[#C9A84C] rounded-lg px-4 py-3 pl-10 text-xs font-mono tracking-wider focus:outline-none transition-all"
                          />
                          <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-500" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="reg-phone-input" className="text-[10px] font-serif tracking-widest uppercase text-gray-400 block">
                          Mobile Phone
                        </label>
                        <div className="relative">
                          <input
                            id="reg-phone-input"
                            type="text"
                            value={regPhone}
                            onChange={(e) => setRegPhone(e.target.value)}
                            placeholder="01711-223344"
                            className="w-full bg-black/60 border border-white/10 focus:border-[#C9A84C] rounded-lg px-4 py-3 pl-10 text-xs font-mono tracking-wider focus:outline-none transition-all"
                          />
                          <Phone className="absolute left-3 top-3.5 h-4 w-4 text-gray-500" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="reg-password-input" className="text-[10px] font-serif tracking-widest uppercase text-gray-400 block">
                          Security Password
                        </label>
                        <div className="relative">
                          <input
                            id="reg-password-input"
                            type="password"
                            required
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            placeholder="Create Password"
                            className="w-full bg-black/60 border border-white/10 focus:border-[#C9A84C] rounded-lg px-4 py-3 pl-10 text-xs font-mono tracking-wider focus:outline-none transition-all"
                          />
                          <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-500" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="reg-address-input" className="text-[10px] font-serif tracking-widest uppercase text-gray-400 block">
                        Delivery Address
                      </label>
                      <div className="relative">
                        <textarea
                          id="reg-address-input"
                          rows={2}
                          value={regAddress}
                          onChange={(e) => setRegAddress(e.target.value)}
                          placeholder="House, Flat, Road, Area, City"
                          className="w-full bg-black/60 border border-white/10 focus:border-[#C9A84C] rounded-lg px-4 py-3 text-xs font-mono tracking-wider focus:outline-none transition-all resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#C9A84C] hover:bg-[#b0913c] text-[#121212] font-semibold text-xs tracking-widest uppercase py-3.5 rounded-lg transition-all cursor-pointer shadow-[0_4px_12px_rgba(201,168,76,0.2)]"
                    >
                      Establish Account & Sign In
                    </button>
                  </form>
                )}
              </div>
            ) : (
              /* =========================================================================
                 AUTHENTICATED / CUSTOMER PROFILE PANELS (details, orders, & wishlist!)
                 ========================================================================= */
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Header Profile Title */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#C9A84C] to-[#E8D5B7] flex items-center justify-center text-[#121212] font-serif text-lg font-bold">
                      {currentUser?.name ? currentUser.name[0] : 'U'}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-serif text-xl font-bold text-white uppercase">{currentUser?.name}</h3>
                        <span className="text-[9px] bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-bold">
                          {currentUser?.membershipLevel} Patron
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">{currentUser?.email}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onLogout();
                      onClose();
                    }}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded border border-red-500/20 text-red-400 hover:bg-red-500/10 text-[10px] font-mono tracking-widest uppercase transition-all duration-200 self-start sm:self-auto cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>

                {/* Navigation Inner Tabs */}
                <div className="flex border-b border-white/5 bg-black/40 p-1 rounded-lg">
                  <button
                    onClick={() => setProfileActiveTab('details')}
                    className={`flex-1 py-2 text-[10px] sm:text-xs tracking-widest uppercase font-sans font-bold rounded-md transition-all cursor-pointer ${
                      profileActiveTab === 'details'
                        ? 'bg-[#C9A84C] text-[#121212]'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Profile & Loyalty
                  </button>
                  <button
                    onClick={() => setProfileActiveTab('orders')}
                    className={`flex-1 py-2 text-[10px] sm:text-xs tracking-widest uppercase font-sans font-bold rounded-md transition-all cursor-pointer ${
                      profileActiveTab === 'orders'
                        ? 'bg-[#C9A84C] text-[#121212]'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Atelier Orders
                  </button>
                  <button
                    onClick={() => setProfileActiveTab('wishlist')}
                    className={`flex-1 py-2 text-[10px] sm:text-xs tracking-widest uppercase font-sans font-bold rounded-md transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                      profileActiveTab === 'wishlist'
                        ? 'bg-[#C9A84C] text-[#121212]'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>My Wishlist</span>
                    <span className={`text-[9px] px-1.5 py-0.25 rounded-full font-bold ${
                      profileActiveTab === 'wishlist' ? 'bg-[#121212]/20 text-[#121212]' : 'bg-[#C9A84C]/10 text-[#C9A84C]'
                    }`}>
                      {wishlist.length}
                    </span>
                  </button>
                </div>

                {/* Tab content renderer */}
                <div className="space-y-4">
                  {profileActiveTab === 'details' && (
                    /* ACCOUNT DETAILS AND LOYALTY CARD */
                    <div className="space-y-5">
                      {/* Loyalty Board Card */}
                      <div className="bg-gradient-to-r from-black via-[#1c1a16] to-[#2a2416] border border-[#C9A84C]/35 rounded-xl p-5 relative overflow-hidden">
                        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center justify-center p-4">
                          <Award className="w-40 h-40 text-[#C9A84C]" />
                        </div>
                        <div className="relative space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono tracking-widest text-[#C9A84C] uppercase font-bold">
                              Loyalty & Rewards Ledger
                            </span>
                            <span className="text-[10px] text-gray-400 font-mono">ID: VRS-PT-{currentUser?.name?.substring(0,3).toUpperCase()}</span>
                          </div>
                          <div className="flex items-baseline space-x-3">
                            <span className="text-3xl font-mono text-[#C9A84C] font-extrabold">{currentUser?.points}</span>
                            <span className="text-xs text-gray-400 uppercase tracking-widest">Available Heritage Points</span>
                          </div>
                          <div className="text-xs text-gray-400 font-sans leading-relaxed">
                            Earn 10 points for every ৳1,000 spent. Redeem points for custom drapes, silk lining upgrades, or bespoke monogram embroidery on your next Panjabi selection.
                          </div>
                        </div>
                      </div>

                      {/* Info Fields Grid */}
                      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4 text-xs font-sans">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase text-gray-500 tracking-wider">Patron Mobile</span>
                            <p className="text-white font-mono font-medium">{currentUser?.phone}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase text-gray-500 tracking-wider">Acquisition Status</span>
                            <p className="text-[#C9A84C] font-semibold uppercase tracking-wider">{currentUser?.membershipLevel} Level Active</p>
                          </div>
                        </div>

                        <div className="space-y-1 border-t border-white/5 pt-3">
                          <span className="text-[10px] uppercase text-gray-500 tracking-wider flex items-center space-x-1">
                            <MapPin className="h-3.5 w-3.5 text-[#C9A84C]" />
                            <span>Default Atelier Shipping Destination</span>
                          </span>
                          <p className="text-gray-300 leading-relaxed font-medium mt-1">{currentUser?.address}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {profileActiveTab === 'orders' && (
                    /* BESPOKE ORDER HISTORY */
                    <div className="space-y-4">
                      {simulatedOrders.length === 0 ? (
                        <div className="py-12 text-center text-gray-500 text-xs">
                          No boutique order history found yet.
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {simulatedOrders.map((order, idx) => (
                            <div key={idx} className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3 hover:border-white/10 transition-colors">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2 text-xs">
                                <div>
                                  <span className="font-mono text-white font-bold">{order.orderId}</span>
                                  <span className="text-gray-500 font-mono ml-2">Placed: {order.date}</span>
                                </div>
                                <span className="text-[9px] bg-green-500/10 text-green-400 border border-green-500/20 rounded px-2 py-0.5 uppercase tracking-wider font-bold text-center self-start sm:self-auto">
                                  {order.status}
                                </span>
                              </div>
                              <div className="space-y-2">
                                {order.items.map((it: any, i: number) => (
                                  <div key={i} className="flex justify-between items-center text-xs">
                                    <span className="text-gray-300 font-serif font-medium">{it.name} (x{it.qty})</span>
                                    <span className="font-mono text-gray-400">৳{it.price.toLocaleString()}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="flex justify-between items-center border-t border-white/5 pt-2 text-xs">
                                <span className="text-gray-500">Transaction Aggregate</span>
                                <span className="font-mono text-[#C9A84C] font-bold">৳{order.total.toLocaleString()}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {profileActiveTab === 'wishlist' && (
                    /* WISHLIST TAB: INTEGRATED ACCORDING TO USER INTENT */
                    <div className="space-y-4">
                      {wishlistedProducts.length === 0 ? (
                        <div className="py-16 text-center max-w-sm mx-auto space-y-4">
                          <div className="inline-flex p-3 rounded-full bg-white/5 text-[#C9A84C]/50">
                            <Heart className="h-6 w-6 stroke-[1.25]" />
                          </div>
                          <div>
                            <h4 className="font-serif text-sm text-white font-semibold">Your Wishlist is Empty</h4>
                            <p className="text-[11px] text-gray-500 font-sans leading-relaxed mt-1">
                              Save luxurious traditional pieces such as raw silk Panjabis, velvet Kotis, or imperial Sherwanis directly in your profile.
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              onNavigate('category');
                              onClose();
                            }}
                            className="inline-flex items-center space-x-1.5 text-[10px] font-sans tracking-widest uppercase font-bold text-[#C9A84C] hover:underline cursor-pointer"
                          >
                            <span>Explore Showroom</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
                          {wishlistedProducts.map((prod) => (
                            <div
                              key={prod.id}
                              className="bg-black/40 border border-white/5 rounded-lg p-3 flex gap-3 hover:border-[#C9A84C]/30 transition-all group"
                            >
                              <img
                                src={prod.images[0].url}
                                alt={prod.name}
                                className="w-16 h-20 object-cover rounded bg-white/5 border border-white/10 shrink-0 cursor-pointer"
                                onClick={() => {
                                  onNavigate('product-detail', { productId: prod.id });
                                  onClose();
                                }}
                                referrerPolicy="no-referrer"
                              />
                              <div className="flex-grow min-w-0 flex flex-col justify-between py-0.5">
                                <div className="space-y-0.5">
                                  <h4
                                    onClick={() => {
                                      onNavigate('product-detail', { productId: prod.id });
                                      onClose();
                                    }}
                                    className="text-xs font-serif text-white group-hover:text-[#C9A84C] transition-colors truncate font-semibold cursor-pointer"
                                  >
                                    {prod.name}
                                  </h4>
                                  <p className="text-[9px] font-mono text-gray-500 uppercase">{prod.category}</p>
                                  <p className="text-[11px] font-mono font-semibold text-[#C9A84C] mt-0.5">
                                    ৳{prod.price.toLocaleString()}
                                  </p>
                                </div>

                                <div className="flex items-center gap-2 pt-1">
                                  <button
                                    onClick={(e) => handleQuickAdd(e, prod)}
                                    className="flex-grow bg-[#C9A84C] hover:bg-white text-[#121212] py-1 px-2 rounded text-[9px] font-mono font-bold transition-all flex items-center justify-center space-x-1 cursor-pointer"
                                  >
                                    <ShoppingBag className="h-3 w-3" />
                                    <span>Quick Add</span>
                                  </button>
                                  <button
                                    onClick={() => toggle(prod.id)}
                                    className="p-1.5 rounded bg-white/5 border border-white/5 text-gray-400 hover:text-rose-500 hover:border-rose-500/20 transition-all cursor-pointer"
                                    title="Remove from Wishlist"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
