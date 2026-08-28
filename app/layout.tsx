import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demo Website — Gold & Diamonds, Hyderabad. Est 1990",
  description: "Three decades of goldsmithing in Hyderabad. Bridal sets, temple jewellery and diamond craftsmanship from Demo Website, est. 1990.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
