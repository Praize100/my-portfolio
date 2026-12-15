"use client";
import { useState } from "react";

export default function ContactSection() {
  const [status, setStatus] = useState("");

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    formData.append("access_key", "fde4173b-6982-4c98-b76f-2b9ca802a302");
    formData.append("subject", "New Portfolio Inquiry");
    formData.append("from_name", "Portfolio Contact Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        e.target.reset();
      } else {
        console.error("Web3Forms error:", result);
        setStatus("error");
      }
    } catch (err) {
      console.error("Network error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 max-w-2xl mx-auto px-6">
      <h2 className="text-2xl font-bold tracking-tight mb-2">Get in Touch</h2>
      <p className="text-xs text-slate-400 mb-8">
        Have a project in mind or want to collaborate? Drop me a message below.
      </p>

      <form onSubmit={handleContactSubmit} className="space-y-4">
        {/* Anti-spam honeypot field */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          style={{ display: "none" }}
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
            Your Name *
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="e.g. John Doe"
            className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-400 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
            Your Email *
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="e.g. john@example.com"
            className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-400 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
            Message *
          </label>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Tell me about what you want to build..."
            className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-400 transition resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full py-3.5 font-bold text-xs uppercase tracking-wider rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/20 transition disabled:opacity-50"
        >
          {status === "sending" ? "Sending Message..." : "Send Message"}
        </button>

        {status === "success" && (
          <p className="text-xs font-semibold text-emerald-400 text-center mt-2">
            Message sent successfully! I'll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p className="text-xs font-semibold text-rose-400 text-center mt-2">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </section>
  );
}