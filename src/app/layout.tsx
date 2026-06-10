import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TECHNOLOGYAA — Technology for Humanity",
  description:
    "Brain-computer interface and neurotechnology solutions. Bangkok — Abu Dhabi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.className} antialiased`}>
      <body className="bg-[#08090a] text-[#e5e7eb]">{children}</body>
    </html>
  );
}
