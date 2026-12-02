import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// Urbanist ExtraBold: só no nome "Rafa Nunes" (alternativa gratuita à Gilroy).
const nameFont = localFont({
  src: "../fonts/urbanist/Urbanist-ExtraBold.woff2",
  weight: "800",
  variable: "--font-name",
});
// Poppins (títulos, estilo bold & moderno).
const displayFont = localFont({
  src: [
    { path: "../fonts/poppins/Poppins-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/poppins/Poppins-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/poppins/Poppins-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins/Poppins-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/poppins/Poppins-ExtraBold.woff2", weight: "800 900", style: "normal" },
  ],
  variable: "--font-display",
});
// Plus Jakarta Sans (texto corrido).
const bodyFont = localFont({
  src: [
    { path: "../fonts/plus-jakarta-sans/PlusJakartaSans-200.woff2", weight: "100 200", style: "normal" },
    { path: "../fonts/plus-jakarta-sans/PlusJakartaSans-300.woff2", weight: "300", style: "normal" },
    { path: "../fonts/plus-jakarta-sans/PlusJakartaSans-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/plus-jakarta-sans/PlusJakartaSans-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/plus-jakarta-sans/PlusJakartaSans-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/plus-jakarta-sans/PlusJakartaSans-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/plus-jakarta-sans/PlusJakartaSans-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/plus-jakarta-sans/PlusJakartaSans-800.woff2", weight: "800 900", style: "normal" },
  ],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Rafa Nunes | UGC Creator, Videomaker e Influenciadora",
  description:
    "Vídeos que conectam e vendem: UGC, conteúdo de influenciadora e produção audiovisual para marcas de Goiânia e de todo o Brasil.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${displayFont.variable} ${nameFont.variable} ${bodyFont.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
