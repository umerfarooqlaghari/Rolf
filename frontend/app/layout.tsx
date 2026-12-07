import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Platinum Asone — Live Keys & Vocals | Fontana, CA",
  description:
    "A full band, as one. Keyboard virtuoso and soul vocalist playing soul, R&B, funk, disco, reggae, rock and smooth jazz for wineries, restaurants, hotels, casinos and corporate events across Southern California.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrument.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
