"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight, Check, ShieldCheck, RefreshCw } from "lucide-react";

export default function CheckoutDrawer({ isOpen, onClose, cartItems, subtotalUSD }) {
  const [currency, setCurrency] = useState("NGN"); // Default to Nigeria
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderRef, setOrderRef] = useState("");
  const [loading, setLoading] = useState(false);

  // Exchange rate conversion (approx 1 USD = 1,450 NGN or your custom rate)
  const USD_TO_NGN_RATE = 1450;
  
  const currentSubtotal = currency === "NGN" ? subtotalUSD * USD_TO_NGN_RATE : subtotalUSD;
  const currencySymbol = currency === "NGN" ? "₦" : "$";

  // Handle Paystack Test Mode Payment
  const handlePaystackCheckout = (e) => {
    e.preventDefault();
    setLoading(true);

    const email = e.target.email.value;
    const name = e.target.name.value;

    // Check if Paystack script is loaded
    if (typeof window.PaystackPop === "undefined") {
      alert("Payment gateway is loading. Please try again in a second.");
      setLoading(false);
      return;
    }

    let handler = window.PaystackPop.setup({
      key: "pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", // Replace with your Paystack TEST public key
      email: email,
      amount: Math.round(currentSubtotal * 100), // Paystack expects amount in kobo/cents
      currency: currency, // "NGN" or "USD"
      ref: `LY-${Math.floor(100000 + Math.random() * 900000)}`,
      metadata: {
        custom_fields: [
          {
            display_name: "Customer Name",
            variable_name: "customer_name",
            value: name,
          },
        ],
      },
      callback: function (response) {
        setOrderRef(response.reference);
        setIsSuccess(true);
        setLoading(false);
      },
      onClose: function () {
        setLoading(false);
      },
    });

    handler.openIframe();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm font-mono text-white">
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.3 }}
        className="w-full max-w-md bg-zinc-950 border-l-2 border-zinc-800 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
      >
        {/* Header & Currency Switcher */}
        <div>
          <div className="flex items-center justify-between border-b-2 border-zinc-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} />
              <h2 className="text-sm font-black uppercase tracking-wider">Checkout Node</h2>
            </div>
            <div className="flex items-center gap-3">
              {/* Currency Toggle */}
              <button
                onClick={() => setCurrency(currency === "NGN" ? "USD" : "NGN")}
                className="px-2.5 py-1 bg-zinc-900 border border-zinc-700 text-[10px] font-bold uppercase hover:bg-zinc-800 transition flex items-center gap-1.5"
              >
                <RefreshCw size={10} />
                <span>{currency} ({currencySymbol})</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 text-zinc-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* If Payment is Confirmed, Show Receipt */}
          {isSuccess ? (
            <div className="space-y-6 py-6">
              <div className="p-4 bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 flex items-center gap-3">
                <Check size={24} strokeWidth={3} />
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest">Secure Test Verified</p>
                  <h3 className="text-lg font-black uppercase">Payment Confirmed</h3>
                </div>
              </div>

              <div className="space-y-3 text-xs bg-zinc-900/50 border border-zinc-800 p-4">
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <span className="text-zinc-500">Order Reference</span>
                  <span className="font-bold text-zinc-300">{orderRef}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <span className="text-zinc-500">Total Charged</span>
                  <span className="font-bold text-emerald-400">
                    {currencySymbol}{currentSubtotal.toLocaleString()} {currency}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Status</span>
                  <span className="text-amber-400 font-bold uppercase tracking-wider">Processing Dispatch</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-zinc-500 text-[11px]">
                <ShieldCheck size={14} className="text-zinc-400" />
                <span>Simulated test transaction via Paystack gateway.</span>
              </div>

              <button
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="w-full py-4 bg-white text-zinc-950 font-black text-xs uppercase tracking-widest hover:bg-zinc-200 transition"
              >
                Close Storefront
              </button>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handlePaystackCheckout} className="space-y-5">
              <div className="space-y-3 mb-6">
                <p className="text-[11px] text-zinc-400 uppercase tracking-wider border-b border-zinc-900 pb-2">
                  Cart Summary ({cartItems?.length || 1} Item)
                </p>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-300">LOST YOUTH HOODIE (L / BLACK)</span>
                  <span className="font-bold">
                    {currencySymbol}{currentSubtotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1.5">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Praize"
                    className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-white transition"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="praize@example.com"
                    className="w-full px-3 py-3 bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-white transition"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 mt-6">
                <div className="flex justify-between items-center mb-4 text-sm font-bold">
                  <span>Total Due:</span>
                  <span className="text-emerald-400 text-base">
                    {currencySymbol}{currentSubtotal.toLocaleString()} {currency}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-white text-zinc-950 font-black text-xs uppercase tracking-widest hover:bg-zinc-200 transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>{loading ? "Connecting Gateway..." : `Pay ${currencySymbol}${currentSubtotal.toLocaleString()}`}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer info */}
        <div className="border-t border-zinc-900 pt-4 text-[10px] text-zinc-600 text-center uppercase tracking-wider">
          Lost Youth Secure Checkout Node v2.5
        </div>
      </motion.div>
    </div>
  );
}