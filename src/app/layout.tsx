import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { RanchMotionProvider } from "@/components/motion-system";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spark Square Farms | Texas Livestock & Beef",
  description: "Spark Square Farms is a Texas livestock and beef business. Contact the ranch for current cattle, goat, half beef, and full beef availability.",
  applicationName: "Spark Square Farms",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Spark Square Farms",
    title: "Spark Square Farms | Texas Livestock & Beef",
    description: "Contact Spark Square Farms for current cattle, goat, half beef, and full beef availability.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${manrope.variable}`}><RanchMotionProvider><CartProvider>{children}</CartProvider></RanchMotionProvider></body>
    </html>
  );
}
