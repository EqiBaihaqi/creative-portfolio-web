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
  title: "Baihaqi | Dancer, Performer & Content Creator",
  description:
    "Creative portfolio of Baihaqi — energetic, movement-driven visuals, performances, dance content, and commercial collaborations.",
  icons: {
    icon: [{ url: "/images/me_selected.jpg", type: "image/jpeg" }],
    shortcut: "/images/me_selected.jpg",
    apple: "/images/me_selected.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
