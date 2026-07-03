import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "Biswajit Mahanty | Full Stack Developer",
  description: "Full Stack Developer Building Product-Focused Web Applications",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout = ({ children }: Readonly<RootLayoutProps>) => {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${instrumentSerif.variable}`}
      >
        {children}
      </body>
    </html>
  );
};

export default RootLayout;