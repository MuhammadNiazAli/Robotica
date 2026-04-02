import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "ROBOTICA — The Future of Physical Robotics",
  description:
    "Discover the next generation of physical robots engineered to transform industries, augment human potential, and reshape the world. Advanced locomotion, precision manipulation, and autonomous intelligence.",
  keywords: [
    "physical robots",
    "robotics",
    "autonomous robots",
    "industrial robots",
    "humanoid robots",
    "robot technology",
    "future robotics",
    "advanced robotics",
  ],
  authors: [{ name: "ROBOTICA" }],
  openGraph: {
    title: "ROBOTICA — The Future of Physical Robotics",
    description:
      "Next-generation physical robots engineered to transform industries and reshape the world.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
