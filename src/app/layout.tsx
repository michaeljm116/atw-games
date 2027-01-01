import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atwgames.com"),
  title: "Bee Killings Inn — Tactical Turn-Based Strategy RPG",
  description:
    "A possessed hive lurks beneath an old church-turned-inn. Tactical turn-based grid combat, QTE action, a custom Vulkan raytraced engine — no Unreal, no Unity. Wishlist now on Steam.",
  openGraph: {
    title: "Bee Killings Inn",
    description:
      "Tactical turn-based strategy RPG. Custom Vulkan raytraced engine. Fight possessed demon bees. Wishlist on Steam.",
    images: ["/SteamMainCapsule_v4.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 font-sans">
        {children}
      </body>
    </html>
  );
}
