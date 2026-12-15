import type { Metadata } from "next";
import { Geist_Mono, Vazirmatn } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { event } from "@/lib/event";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const yekanBakh = localFont({
  variable: "--font-yekan-bakh",
  adjustFontFallback: false,
  src: [
    { path: "./fonts/yekanbakh/YekanBakh-Regular.woff", weight: "400" },
    { path: "./fonts/yekanbakh/YekanBakh-Bold.woff", weight: "700" },
    { path: "./fonts/yekanbakh/YekanBakh-ExtraBold.woff", weight: "800" },
  ],
});

// Poppins limited to 0-9, prepended where digits appear in mono stacks.
const poppinsDigits = localFont({
  variable: "--font-poppins-digits",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0030-0039" }],
  preload: false,
  src: [
    { path: "./fonts/poppins/Poppins-Regular.woff", weight: "400" },
    { path: "./fonts/poppins/Poppins-Medium.woff", weight: "500" },
    { path: "./fonts/poppins/Poppins-SemiBold.woff", weight: "600" },
    { path: "./fonts/poppins/Poppins-Bold.woff", weight: "700" },
    { path: "./fonts/poppins/Poppins-ExtraBold.woff", weight: "800" },
  ],
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: event.name,
  description: event.description,
  openGraph: {
    title: event.name,
    description: event.description,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${geistMono.variable} ${yekanBakh.variable} ${poppinsDigits.variable} ${vazirmatn.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          href="/fonts/IranNastaliq.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-dvh flex-col text-text-primary">
        {children}
      </body>
    </html>
  );
}
