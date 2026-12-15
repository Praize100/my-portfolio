
import Script from "next/script";
import "./globals.css";

export const metadata = {
  title: "My Portfolio",
  description: "Web Developer and Digital Assistant Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="antialiased"
        style={{
          "--font-geist-sans": "Arial, Helvetica, sans-serif",
          "--font-geist-mono": "monospace",
        }}
      >
        {children}

        <Script
          src="https://js.paystack.co/v1/inline.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
