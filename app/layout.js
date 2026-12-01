import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Iwuoha Favour | Software Developer",
  description:
    "Portfolio of Iwuoha Favour — Software Developer focused on building responsive, functional, and user-centred web applications using React, Next.js, Node.js, and Express.",
  keywords: [
    "Iwuoha Favour",
    "Software Developer",
    "Full-Stack Developer",
    "Frontend Developer",
    "Next.js",
    "React",
    "Node.js",
    "Web Development Portfolio",
  ],
  authors: [{ name: "Iwuoha Favour" }],
  openGraph: {
    title: "Iwuoha Favour | Software Developer",
    description:
      "Building Digital Experiences Through Code. Explore projects, technical skills, and full-stack web engineering work.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}