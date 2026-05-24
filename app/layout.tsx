import type { Metadata } from "next";
import { Prompt, Playfair_Display } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Slow Bar — ค่อยๆ ชง ค่อยๆ ชิม",
  description:
    "ร้านกาแฟ Slow Bar คัดสรรเมล็ดกาแฟ Single Origin ชงสดทุกแก้วด้วยมือ บรรยากาศอบอุ่น เหมาะกับช่วงเวลาช้าๆ ของคุณ",
  openGraph: {
    title: "Slow Bar — ค่อยๆ ชง ค่อยๆ ชิม",
    description:
      "ร้านกาแฟ Single Origin ชงสดทุกแก้ว บรรยากาศอบอุ่น เหมาะกับช่วงเวลาช้าๆ ของคุณ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${prompt.variable} ${playfair.variable}`}>
      <body className="font-sans bg-cream-50 text-coffee-800 antialiased">
        {children}
      </body>
    </html>
  );
}
