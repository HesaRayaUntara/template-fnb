import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "RasaLokal | Cita Rasa Nusantara Otentik & Kopi Pilihan",
  description: "RasaLokal menyajikan hidangan tradisional nusantara dan kopi artisanal berkualitas tinggi di Bogor. Dibuat dengan bahan lokal pilihan dan resep warisan asli Indonesia.",
  keywords: ["RasaLokal", "Kuliner Bogor", "Kuliner Nusantara", "Kopi Bogor", "Restoran Bogor", "Cafe Bogor"],
  authors: [{ name: "RasaLokal" }],
  openGraph: {
    title: "RasaLokal | Cita Rasa Nusantara Otentik & Kopi Pilihan",
    description: "Sajian kuliner nusantara otentik dan kopi artisanal berkualitas tinggi di Bogor.",
    url: "https://rasalokal.vercel.app",
    siteName: "RasaLokal",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${outfit.variable} ${playfair.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-dark-brown bg-cream">
        {children}
      </body>
    </html>
  );
}

