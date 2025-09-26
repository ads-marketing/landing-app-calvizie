import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trikapp - La prima app pensata per i tricologi",
  description: "Gestisci schede cliente, foto e analisi in un'unica piattaforma. L'app mobile dedicata ai tricologi per seguire i pazienti anche a distanza.",
  keywords: ["app tricologi", "gestione pazienti tricologia", "tricologo digitale", "monitoraggio capelli"],
  openGraph: {
    title: "Trikapp - La prima app pensata per i tricologi",
    description: "Gestisci schede cliente, foto e analisi in un'unica piattaforma",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
