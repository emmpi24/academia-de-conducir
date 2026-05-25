import type { Metadata } from "next";
import { Big_Shoulders, DM_Sans } from "next/font/google";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoPro — Academia de Conducción",
  description: "Sacá tu licencia con los mejores instructores. Licencias A, B, C y D.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${bigShoulders.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
