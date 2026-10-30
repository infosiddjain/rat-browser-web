import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Same font as the app.
const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "./fonts/Poppins-Regular.ttf", weight: "400" },
    { path: "./fonts/Poppins-Medium.ttf", weight: "500" },
    { path: "./fonts/Poppins-SemiBold.ttf", weight: "600" },
    { path: "./fonts/Poppins-Bold.ttf", weight: "700" },
    { path: "./fonts/Poppins-ExtraBold.ttf", weight: "800" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rat Browser: a fast, private web browser for Android",
    template: "%s · Rat Browser",
  },
  description:
    "Rat Browser is a small, quick web browser with a built-in ad blocker, private tabs, themes and wallpapers. No accounts, no tracking.",
  openGraph: {
    title: "Rat Browser: Fast & Private",
    description:
      "A fast, private web browser with a built-in ad blocker, private tabs and themes.",
    siteName: "Rat Browser",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#914110",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
