import type { Metadata } from "next";
import { Geist, Geist_Mono, Roboto_Flex } from "next/font/google";
import "./globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";

import TopLayout from "@/components/TopLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jai Shree Shyam Trading Concern",
  description:
    "Jai Shree Shyam Trading Concern provides complete laboratory solutions in Nepal with trusted global brands and expert technical support",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${robotoFlex.variable} antialiased `}
      >
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <TopLayout>{children}</TopLayout>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
