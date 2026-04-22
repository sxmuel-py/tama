import type { Metadata } from "next";
import { Montserrat, Sora } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Tama Edibles",
  description:
    "Premium Nigerian food landing page demo for Tama Edibles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${sora.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
