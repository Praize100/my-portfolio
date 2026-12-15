"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  X,
  ArrowLeft,
  ShieldCheck,
  Compass,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  CreditCard,
  Loader2,
  ArrowUpRight,
  MapPin,
  Send,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { lostYouthProducts } from "@/data/lostYouthData";

export default function LostYouthStore() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 30 });

  // Currency & Checkout states
  const [currency, setCurrency] = useState("NGN"); // Default to Naira for local context
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState("form"); // "form" | "processing" | "receipt"
  const [orderDetails, setOrderDetails] = useState(null);
  const [subscribed, setSubscribed] = useState(false);

  // Exchange rate conversion (1 USD = 1,450 NGN)
  const USD_TO_NGN_RATE = 1450;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const addToCart = (product) => {
    const chosenSize = selectedSizes[product.id] || product.sizes[0];
    const cartItemId = `${product.id}-${chosenSize}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, cartItemId, chosenSize, qty: 1 }];
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (cartItemId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const totalUSD = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const currentTotal = currency === "NGN" ? totalUSD * USD_TO_NGN_RATE : totalUSD;
  const currencySymbol = currency === "NGN" ? "₦" : "$";
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const openCheckout = () => {
    setIsCartOpen(false);
    setCheckoutStep("form");
    setIsCheckoutOpen(true);
  };

  const handlePaystackCheckout = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const customerName = formData.get("fullName");
    const customerEmail = formData.get("email");
    const shippingAddress = formData.get("address");

    // Check if Paystack script is loaded in layout
    if (typeof window.PaystackPop === "undefined") {
      alert("Payment gateway script is loading. Please check your internet connection.");
      return;
    }

    setCheckoutStep("processing");

    let handler = window.PaystackPop.setup({
      key: "pk_test_55787168751a27cc556d25cb0d3ce4ddc073ddfd",
      email: customerEmail,
      amount: Math.round(currentTotal * 100), // Paystack expects amount in kobo/cents
      currency: currency, // "NGN" or "USD"
      ref: `LY-${Math.floor(100000 + Math.random() * 900000)}`,
      metadata: {
        custom_fields: [
          {
            display_name: "Customer Name",
            variable_name: "customer_name",
            value: customerName,
          },
          {
            display_name: "Delivery Address",
            variable_name: "delivery_address",
            value: shippingAddress,
          },
        ],
      },
      callback: function (response) {
        setOrderDetails({
          orderNumber: response.reference,
          name: customerName,
          email: customerEmail,
          address: shippingAddress,
          items: [...cart],
          total: `${currencySymbol}${currentTotal.toLocaleString()} ${currency}`,
        });
        setCart([]);
        setCheckoutStep("receipt");
      },
      onClose: function () {
        setCheckoutStep("form"); // Revert back if modal is closed
      },
    });

    handler.openIframe();
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-neutral-100 selection:text-neutral-950 font-mono relative overflow-x-hidden">
      {/* Blueprint Background Grid */}
      <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50 z-0" />

      {/* Top Announcement Bar */}
      <div className="relative z-20 bg-neutral-900/95 border-b border-neutral-800 text-[10px] sm:text-xs py-2 px-4 text-center tracking-widest uppercase flex flex-wrap items-center justify-center gap-2 sm:gap-4">
        <span className="flex items-center gap-1.5 text-neutral-400">
          <Compass size={13} className="text-amber-400" /> DROP 001 ARCHIVE LIVE
        </span>
        <span className="text-neutral-600 hidden sm:inline">|</span>
        <span className="text-amber-400 font-bold">
          CLOSING IN: {String(timeLeft.hours).padStart(2, "0")}:
          {String(timeLeft.minutes).padStart(2, "0")}:
          {String(timeLeft.seconds).padStart(2, "0")}
        </span>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-neutral-950/85 backdrop-blur-md border-b border-neutral-800 px-4 sm:px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-[11px] sm:text-xs text-neutral-400 hover:text-white transition uppercase tracking-wider"
          >
            <ArrowLeft size={15} />
            <span className="hidden xs:inline">Exit to</span> Portfolio
          </Link>

          <div className="text-center font-bold tracking-tighter text-base sm:text-xl flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
              <polygon points="12,5 14.5,12 12,19 9.5,12" fill="currentColor" />
            </svg>
            <span>LOST YOUTH [001]</span>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3 sm:px-4 py-2 bg-neutral-900 border border-neutral-800 hover:border-neutral-600 text-xs tracking-wider uppercase transition"
          >
            <ShoppingBag size={15} />
            <span className="hidden sm:inline">Bag</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-neutral-950 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Editorial Hero Section */}
      <section className="relative z-10 overflow-hidden border-b border-neutral-900">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/images/hero-bg.jpg"
            alt="Lost Youth Lookbook"
            className="w-full h-full object-cover object-center opacity-30 grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950/40" />
        </div>

        <div className="relative z-10 px-4 sm:px-6 pt-16 pb-20 sm:py-28 max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-950/90 border border-neutral-800 text-[10px] text-neutral-300 uppercase tracking-widest mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Season 01 // Technical Lookbook
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter uppercase leading-[0.95] mb-6">
                Designed for the <span className="text-neutral-400">unseen.</span>
              </h1>
              <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed max-w-xl bg-neutral-950/40 backdrop-blur-[2px] p-1">
                Heavyweight 500GSM French terry, articulated parachute silhouettes, and reconstructed utility paneling. Engineered for concrete environments.
              </p>
            </div>

            <div className="lg:col-span-4 bg-neutral-950/85 backdrop-blur-md border border-neutral-800 p-5 space-y-3 text-xs">
              <div className="flex justify-between text-neutral-500 uppercase text-[10px]">
                <span>Archive Coordinates</span>
                <span>Batch #001-A</span>
              </div>
              <p className="text-neutral-200 font-bold tracking-wide">04°48&apos;55&quot;N 07°00&apos;52&quot;E</p>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Individually serialized pieces dispatched in matte vacuum-sealed archive bags.
              </p>
              <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[10px] text-amber-400 uppercase font-bold">
                <span>Status: Open Access</span>
                <span>No Restocks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section id="catalog" className="relative z-10 px-4 sm:px-6 py-16 sm:py-20 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-10">
          <div>
            <span className="text-[10px] text-amber-400 uppercase tracking-widest block mb-1">
              Drop 001 // Inventory
            </span>
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight">
              Available Pieces ({lostYouthProducts.length})
            </h2>
          </div>
          <span className="text-[11px] text-neutral-500 uppercase tracking-wider">
            All sales final // SSL Encrypted
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {lostYouthProducts.map((product) => {
            const currentSelectedSize = selectedSizes[product.id] || product.sizes[0];
            const displayPrice = currency === "NGN" ? product.price * USD_TO_NGN_RATE : product.price;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="group bg-neutral-900/75 backdrop-blur-sm border border-neutral-800 hover:border-neutral-600 transition flex flex-col justify-between p-5 sm:p-6 relative"
              >
                <div className="w-full h-72 sm:h-80 bg-zinc-200 border border-neutral-800 mb-6 flex flex-col justify-between p-4 relative overflow-hidden group-hover:border-neutral-500 transition">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <span className="text-[10px] tracking-widest uppercase px-2.5 py-1 bg-neutral-950/90 border border-neutral-800 text-neutral-200">
                      {product.code}
                    </span>
                    <span className="text-[10px] tracking-widest uppercase px-2.5 py-1 bg-neutral-950/90 border border-neutral-800 text-amber-400 font-bold">
                      {product.stock}
                    </span>
                  </div>
                  <div className="relative z-10 flex items-center justify-between text-[10px] text-white bg-neutral-950/90 px-3 py-2 border border-neutral-800 mt-auto">
                    <span className="uppercase">{product.color}</span>
                    <span className="font-bold text-xs">
                      {currencySymbol}{displayPrice.toLocaleString()} {currency}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-sm tracking-wide">{product.name}</h3>
                    <span className="font-mono font-bold text-base text-neutral-200 shrink-0">
                      {currencySymbol}{displayPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{product.specs}</p>

                  <div className="mt-6">
                    <div className="flex justify-between items-center text-[10px] uppercase text-neutral-400 mb-2">
                      <span>Select Size</span>
                      <span className="text-neutral-500">Boxy Cut</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => handleSizeSelect(product.id, size)}
                          className={`py-2 text-xs uppercase tracking-wider border transition ${
                            currentSelectedSize === size
                              ? "bg-white text-neutral-950 border-white font-bold"
                              : "bg-neutral-950 text-neutral-400 border-neutral-800 hover:border-neutral-600"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full mt-6 py-3 bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-bold uppercase tracking-widest transition flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={14} /> Add to Bag — {currencySymbol}{displayPrice.toLocaleString()}
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-neutral-950 border-t border-neutral-800 pt-16 pb-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <p>© {new Date().getFullYear()} LOST YOUTH ARCHIVES. ALL RIGHTS RESERVED.</p>
          <p className="uppercase tracking-widest">CONCEPT STOREFRONT BY PRAIZE</p>
        </div>
      </footer>

      {/* Slide-out Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="w-screen sm:max-w-md bg-neutral-900 border-l border-neutral-800 flex flex-col justify-between"
              >
                {/* Cart Header & Currency Switcher */}
                <div className="p-5 sm:p-6 border-b border-neutral-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={18} />
                    <h2 className="text-sm font-bold uppercase tracking-wider">
                      Bag ({totalItems})
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setCurrency(currency === "NGN" ? "USD" : "NGN")}
                      className="px-2.5 py-1 bg-neutral-950 border border-neutral-700 text-[10px] font-bold uppercase hover:border-white transition flex items-center gap-1.5"
                    >
                      <RefreshCw size={10} />
                      <span>{currency} ({currencySymbol})</span>
                    </button>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="p-1.5 text-neutral-400 hover:text-white border border-neutral-800 transition"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 overflow-y-auto space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-20 text-neutral-500 text-xs uppercase tracking-widest">
                      Your bag is currently empty.
                    </div>
                  ) : (
                    cart.map((item) => {
                      const itemPrice = currency === "NGN" ? item.price * USD_TO_NGN_RATE : item.price;
                      return (
                        <div
                          key={item.cartItemId}
                          className="p-4 bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-3 sm:gap-4"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-16 object-contain bg-zinc-200 p-1 border border-neutral-800 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold uppercase text-neutral-200 truncate">{item.name}</h4>
                            <p className="text-[10px] text-neutral-400 uppercase mt-0.5">
                              Size: <span className="text-white font-bold">{item.chosenSize}</span>
                            </p>
                            <p className="text-xs font-mono font-bold text-neutral-300 mt-1.5">
                              {currencySymbol}{itemPrice.toLocaleString()} {currency}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center border border-neutral-800 bg-neutral-900">
                              <button
                                onClick={() => updateQuantity(item.cartItemId, -1)}
                                className="p-1 text-neutral-400 hover:text-white transition"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="px-2 text-xs font-mono">{item.qty}</span>
                              <button
                                onClick={() => updateQuantity(item.cartItemId, 1)}
                                className="p-1 text-neutral-400 hover:text-white transition"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.cartItemId)}
                              className="text-neutral-500 hover:text-red-400 transition p-1"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="p-5 sm:p-6 border-t border-neutral-800 bg-neutral-950 space-y-4">
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-neutral-400">
                      <span>Shipping</span>
                      <span>Free Express</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold uppercase text-white pt-2 border-t border-neutral-900">
                      <span>Subtotal ({currency})</span>
                      <span className="text-emerald-400">
                        {currencySymbol}{currentTotal.toLocaleString()} {currency}
                      </span>
                    </div>
                  </div>

                  <button
                    disabled={cart.length === 0}
                    onClick={openCheckout}
                    className="w-full py-3 bg-neutral-100 hover:bg-white text-neutral-950 font-bold uppercase tracking-widest text-xs transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Proceed to Checkout
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-500 uppercase tracking-widest pt-2">
                    <ShieldCheck size={14} className="text-neutral-400" /> Paystack Secured Checkout Node
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Paystack Checkout & Receipt Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-neutral-900 border border-neutral-800 w-full max-w-lg p-5 sm:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 p-1.5 text-neutral-400 hover:text-white border border-neutral-800 bg-neutral-950 transition"
              >
                <X size={18} />
              </button>

              {checkoutStep === "form" && (
                <div>
                  <div className="mb-6">
                    <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                      Paystack Gateway // Secure Test Mode
                    </span>
                    <h2 className="text-xl font-bold uppercase tracking-tight mt-1">Complete Order</h2>
                  </div>

                  <form onSubmit={handlePaystackCheckout} className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-400 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="Praize"
                        className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 text-xs text-white focus:outline-none focus:border-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-400 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="praize@example.com"
                        className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 text-xs text-white focus:outline-none focus:border-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-400 mb-1.5">
                        Delivery Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        placeholder="Port Harcourt, Rivers State"
                        className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 text-xs text-white focus:outline-none focus:border-white transition"
                      />
                    </div>

                    <div className="p-4 bg-neutral-950 border border-neutral-800 space-y-2 mt-4">
                      <div className="flex justify-between text-xs text-neutral-400">
                        <span>Total Due ({currency})</span>
                        <span className="font-bold text-emerald-400">
                          {currencySymbol}{currentTotal.toLocaleString()} {currency}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 pt-1">
                        <CreditCard size={13} /> Paystack Inline SDK Ready
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-neutral-100 hover:bg-white text-neutral-950 font-bold uppercase tracking-widest text-xs transition flex items-center justify-center gap-2"
                    >
                      <span>Pay {currencySymbol}{currentTotal.toLocaleString()} {currency}</span>
                    </button>
                  </form>
                </div>
              )}

              {checkoutStep === "processing" && (
                <div className="text-center py-16 space-y-4">
                  <Loader2 size={36} className="animate-spin mx-auto text-white" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold uppercase tracking-wider">Awaiting Paystack Gateway</h3>
                    <p className="text-xs text-neutral-400">Complete payment in the secure popup window...</p>
                  </div>
                </div>
              )}

              {checkoutStep === "receipt" && orderDetails && (
                <div className="space-y-6">
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 flex items-center gap-3">
                    <CheckCircle2 size={24} className="shrink-0" />
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-widest">Paystack Test Verified</p>
                      <h3 className="text-base font-bold uppercase">Payment Confirmed</h3>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs bg-neutral-950 border border-neutral-800 p-4">
                    <div className="flex justify-between border-b border-neutral-900 pb-2">
                      <span className="text-neutral-500">Transaction Reference</span>
                      <span className="font-bold text-white">{orderDetails.orderNumber}</span>
                    </div>
                    <div className="flex justify-between border-b border-neutral-900 pb-2">
                      <span className="text-neutral-500">Recipient</span>
                      <span className="text-neutral-200">{orderDetails.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-neutral-900 pb-2">
                      <span className="text-neutral-500">Dispatch Location</span>
                      <span className="text-neutral-200 truncate max-w-[200px]">{orderDetails.address}</span>
                    </div>
                    <div className="flex justify-between pt-1 font-bold text-sm">
                      <span>Total Paid</span>
                      <span className="text-emerald-400">{orderDetails.total}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-neutral-400">
                    <ShieldCheck size={14} className="text-neutral-300 shrink-0" />
                    <span>A digital dispatch receipt has been successfully logged to {orderDetails.email}.</span>
                  </div>

                  <button
                    onClick={() => setIsCheckoutOpen(false)}
                    className="w-full py-3.5 bg-neutral-100 hover:bg-white text-neutral-950 font-bold uppercase tracking-widest text-xs transition"
                  >
                    Return to Storefront
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}