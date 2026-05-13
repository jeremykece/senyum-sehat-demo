import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Senyum Sehat Dental Care | Klinik Gigi Modern di Surabaya",
  description:
    "Klinik gigi modern di Surabaya dengan dokter berpengalaman dan teknologi terkini. Layanan scaling, tambal gigi, behel, veneer, pemutihan, dan lebih. Buka 7 hari, 09.00–21.00.",
  keywords:
    "klinik gigi surabaya, dokter gigi surabaya, scaling gigi, behel gigi, veneer gigi, bleaching gigi",
  openGraph: {
    title: "Senyum Sehat Dental Care | Klinik Gigi Modern di Surabaya",
    description:
      "Klinik gigi modern di Surabaya dengan dokter berpengalaman dan teknologi terkini.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://placehold.co/1200x630/0EA5E9/white?text=Senyum+Sehat+Dental+Care",
        width: 1200,
        height: 630,
        alt: "Senyum Sehat Dental Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Senyum Sehat Dental Care | Klinik Gigi Modern di Surabaya",
    description:
      "Klinik gigi modern di Surabaya dengan dokter berpengalaman dan teknologi terkini.",
    images: [
      "https://placehold.co/1200x630/0EA5E9/white?text=Senyum+Sehat+Dental+Care",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
