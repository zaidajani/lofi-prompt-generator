import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AtmosGen | AI Music Prompt Generator",
  description: "Generate detailed, technical prompts for AI music generators based on weather and mood.",
  keywords: ["AI music", "music prompts", "Suno", "Udio", "MusicLM", "soundscape generator"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
