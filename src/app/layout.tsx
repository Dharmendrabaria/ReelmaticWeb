import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "REELMATIC | Turning Moments Into Viral Stories",
  description:
    "We don't just create reels, we create attention. Professional reel creation, social media growth & content strategy for businesses. Turning moments into viral stories.",
  keywords: [
    "Instagram Reel Services",
    "Reel Creator Near Me",
    "Social Media Agency",
    "Business Reels",
    "Video Marketing Agency",
    "Reel Production",
    "Social Media Growth",
    "Content Strategy",
    "Brand Video",
    "Viral Reels",
  ],
  authors: [{ name: "REELMATIC" }],
  manifest: "/manifest.json",
  openGraph: {
    title: "REELMATIC — Turning Moments Into Viral Stories",
    description:
      "Professional reel creation, social media growth & content strategy for businesses.",
    url: "https://reelmatic.in",
    siteName: "REELMATIC",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "REELMATIC | Turning Moments Into Viral Stories",
    description:
      "We don't just create reels, we create attention. Professional reel creation, social media growth & content strategy.",
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "REELMATIC",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable}`}>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="REELMATIC" />
        <meta name="application-name" content="REELMATIC" />
        <meta name="msapplication-TileColor" content="#050505" />
        <meta name="msapplication-TileImage" content="/icons/icon-144x144.png" />

        {/* Favicon */}
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
        <link rel="shortcut icon" href="/favicon.png" />

        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-180x180.png" />

        {/* Apple Splash Screens - iPhone */}
        <meta name="apple-mobile-web-app-capable" content="yes" />

        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-sans bg-surface-dark text-[#F5F5F5] antialiased">
        {children}
      </body>
    </html>
  );
}
