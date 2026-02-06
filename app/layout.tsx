import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mr Nibbles",
  description: "Who is Mr Nibbles?",
  metadataBase: new URL("https://mr-nibbles.com"),
  openGraph: {
    title: "Mr Nibbles",
    description: "Who is Mr Nibbles?",
    url: "https://mr-nibbles.com",
    siteName: "Mr Nibbles",
    images: [
      {
        url: "/august.jpg",
        alt: "Mr Nibbles",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mr Nibbles",
    description: "Who is Mr Nibbles?",
    images: ["/august.jpg"],
  },
  icons: {
    icon: "/august.jpg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
