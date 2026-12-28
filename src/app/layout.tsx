import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const gloock = localFont({
  src: "../assets/fonts/Gloock-Regular.ttf",
  variable: "--font-gloock",
  display: "swap",
});

const googleSansCode = localFont({
  src: [
    {
      path: "../assets/fonts/GoogleSansCode-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/GoogleSansCode-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/GoogleSansCode-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-google-sans-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex Landra — Product Designer",
  description:
    "Alex Landra, Product Design Lead @ Bending Spoons. Portfolio launching soon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${gloock.variable} ${googleSansCode.variable} scroll-smooth antialiased`}
    >
      <body className="flex flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        {children}
      </body>
    </html>
  );
}
