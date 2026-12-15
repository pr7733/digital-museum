import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DigitalMuseum — Explore Beyond Reality",
  description: "Step into an immersive digital museum. Explore space, ancient civilizations, art and future technology in an interactive 3D gallery.",
  applicationName: "DigitalMuseum",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "DigitalMuseum — Explore Beyond Reality",
    description: "Four worlds. Infinite curiosity. Explore our interactive digital museum.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}