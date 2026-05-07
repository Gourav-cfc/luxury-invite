import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

// The elegant serif for headings
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-serif" 
});

// The clean sans-serif for body copy and small labels
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans" 
});

export const metadata: Metadata = {
  title: "Luxury Invite",
  description: "An elegant, interactive digital invitation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* We apply the font variables to the body */}
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}