import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bye-do.web.id"),
  title: "Bye-Do — Katalog Kado Anniversary & Undangan Digital",
  description:
    "Katalog website kado anniversary, ulang tahun, dan undangan pernikahan digital interaktif. Proses cepat 1x24 jam, aktif selamanya, mulai Rp 30.000.",
  alternates: {
    canonical: "https://bye-do.web.id",
  },
  openGraph: {
    title: "Bye-Do — Katalog Kado Anniversary & Undangan Digital",
    description:
      "Pilih 6 tema website kado interaktif: Paw & Purr Cafe, Aesthetic Minimalis, Retro 8-Bit, Blox 3D Couple Mabar, Cyberpunk Y2K, dan Undangan Pernikahan.",
    url: "https://bye-do.web.id",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-background text-foreground selection:bg-foreground selection:text-background">
        {children}
      </body>
    </html>
  );
}
