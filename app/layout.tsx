import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NJ Jewellers — Royal Gold & Diamonds, Hyderabad. Est 1990",
  description: "Three decades of royal goldsmithing in Hyderabad. Heirloom bridal sets, temple jewellery and certified diamond craftsmanship from NJ Jewellers, est. 1990.",
  icons: {
    icon: "/nj-logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-cream selection:bg-purple-royal selection:text-gold-light antialiased">{children}</body>
    </html>
  );
}

