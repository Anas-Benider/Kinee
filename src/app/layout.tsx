import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kinee - Par les kinés, pour les patients",
  description: "Centres de kinésithérapie avec des kinésithérapeutes (MKDE) et enseignants en activité physique adaptée (EAPA), inspirés par vous pour des soins qui vous ressemblent.",
  keywords: ["kinésithérapie", "kiné", "physiothérapie", "rééducation", "Nice", "Carros", "MKDE", "EAPA"],
  authors: [{ name: "Kinee" }],
  openGraph: {
    title: "Kinee - Par les kinés, pour les patients",
    description: "Centres de kinésithérapie avec des kinésithérapeutes (MKDE) et enseignants en activité physique adaptée (EAPA)",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
