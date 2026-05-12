import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "APC Solar Karachi | Premium Residential Solar Systems",
  description:
    "APC Solar designs and installs high-quality residential solar systems in Karachi for homeowners seeking lower bills, load shedding protection, and long-term savings.",
  keywords: [
    "APC Solar",
    "solar installation Karachi",
    "residential solar Pakistan",
    "net metering Karachi",
    "premium solar company"
  ],
  openGraph: {
    title: "APC Solar Karachi | Premium Residential Solar Systems",
    description:
      "Trusted residential solar partner in Karachi focused on engineering quality, clean installation, and after-sales support.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-[var(--font-body)] [--font-heading:var(--font-body)] antialiased`}>
        {children}
      </body>
    </html>
  );
}
