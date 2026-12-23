import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KALA LOOM | Handcrafted Indian Textiles & Fabrics",
  description:
    "Modern textile e-commerce demo showcasing handcrafted cotton, raw mulberry silk, linen, and khadi fabrics. Built to demonstrate Shopify Basic Plan capabilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F5] text-[#1C1917] font-sans selection:bg-[#9A3412]/15 selection:text-[#9A3412]">
        {children}
      </body>
    </html>
  );
}
