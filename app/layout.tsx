import type {Metadata} from 'next';
import { Bebas_Neue, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas-neue',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-plus-jakarta-sans',
});

export const metadata: Metadata = {
  title: "Grand Wingheng Hongkong Dimsum",
  description: "Little Bite, Big Happiness. Authentic Hong Kong-style dimsum restaurant open 24 hours. Affordable, generous, and highly recommended at Kampung Kali, Semarang.",
  keywords: [
    "Grand Wingheng",
    "Hongkong Dimsum",
    "Semarang Dimsum",
    "Dimsum 24 Jam",
    "Kuliner Semarang",
    "Authentic Dimsum",
    "Kampung Kali"
  ],
  authors: [{ name: "Grand Wingheng" }],
  metadataBase: new URL("https://grandwingheng.vercel.app"),
  openGraph: {
    title: "Grand Wingheng Hongkong Dimsum | Semarang",
    description: "Little Bite, Big Happiness. Experience the best authentic 24-hour Hong Kong dimsum in Semarang.",
    siteName: "Grand Wingheng Hongkong Dimsum",
    locale: "id_ID",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Grand Wingheng Hongkong Dimsum",
    card: "summary_large_image",
    description: "Little Bite, Big Happiness. Authentic 24-Hour Dimsum in Semarang.",
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${plusJakartaSans.variable}`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-background font-body-md antialiased overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
