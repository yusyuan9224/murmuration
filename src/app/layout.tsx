import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Murmuration — the latent space of local AI, alive",
  description:
    "A generative WebGL field of ~100k GPU particles flowing through curl noise, seeded by the real embedding clusters of a local-AI portfolio. Pure shaders, 60fps, zero cloud.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
