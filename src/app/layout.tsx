
import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Tukar.io - Free Client-Side Image Converter",
  description: "Convert JPG, PNG, WEBP images securely on your device. Zero uploads to servers. Fast, private, and unlimited image processing.",
  keywords: ["image converter", "jpg to pdf", "png to pdf", "webp converter", "client side converter", "secure image tool"],
  authors: [{ name: "Tukar.io" }],
  openGraph: {
    title: "Tukar.io - Fast & Private Image Converter",
    description: "Convert images to PDF, PNG, JPG locally on your device. No uploads needed.",
    url: 'https://tukar.io',
    siteName: 'Tukar.io',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tukar.io - Secure Image Converter",
    description: "Convert images securely without uploading files.",
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/document-converter/manifest.json',
  icons: {
    icon: '/document-converter/logo.svg',
    shortcut: '/document-converter/logo.svg',
    apple: '/document-converter/logo.svg',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
      </head>
      <body
        className={`${poppins.variable} font-sans antialiased bg-white dark:bg-black text-gray-900 dark:text-gray-100 selection:bg-blue-500 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
