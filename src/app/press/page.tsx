import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const pressDescription =
  "Bee Killings Inn is Final Fantasy Tactics meets Punch-Out!! in a haunted hotel overrun by demonic bees.";

export const metadata: Metadata = {
  title: "Press Kit — Bee Killings Inn",
  description: pressDescription,
  openGraph: {
    title: "Press Kit — Bee Killings Inn",
    description: pressDescription,
    images: ["/press/art/SteamMainCapsule_v4.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Press Kit — Bee Killings Inn",
    description: pressDescription,
    images: ["/press/art/SteamMainCapsule_v4.png"],
  },
};

const screenshots = [
  { src: "/screenshots/ss.png", alt: "Bee Killings Inn screenshot", file: "ss.png" },
  { src: "/screenshots/ss1.png", alt: "Bee Killings Inn screenshot 1", file: "ss1.png" },
  { src: "/screenshots/ss2.png", alt: "Bee Killings Inn screenshot 2", file: "ss2.png" },
  { src: "/screenshots/ss3.png", alt: "Bee Killings Inn screenshot 3", file: "ss3.png" },
  { src: "/screenshots/ss4.png", alt: "Bee Killings Inn screenshot 4", file: "ss4.png" },
  { src: "/screenshots/ss5.png", alt: "Bee Killings Inn screenshot 5", file: "ss5.png" },
];

const art = [
  {
    src: "/press/art/SteamLibraryLogo_v4.png",
    alt: "Bee Killings Inn logo",
    label: "Logo (transparent)",
    width: 1280,
    height: 720,
  },
  {
    src: "/press/art/BKSOpen_v4.png",
    alt: "Bee Killings Inn key art",
    label: "Key art",
    width: 1920,
    height: 1080,
  },
  {
    src: "/press/art/SteamLibraryHero_v4.png",
    alt: "Bee Killings Inn library hero art",
    label: "Library hero",
    width: 3840,
    height: 1240,
  },
  {
    src: "/press/art/SteamMainCapsule_v4.png",
    alt: "Bee Killings Inn main capsule",
    label: "Main capsule",
    width: 1232,
    height: 706,
  },
  {
    src: "/press/art/SteamHeaderCapsule_v4.png",
    alt: "Bee Killings Inn header capsule",
    label: "Header capsule",
    width: 920,
    height: 430,
  },
  {
    src: "/press/art/SteamSmallCapsule_v4.png",
    alt: "Bee Killings Inn small capsule",
    label: "Small capsule",
    width: 462,
    height: 174,
  },
  {
    src: "/press/art/SteamVerticalCapsule_v4.png",
    alt: "Bee Killings Inn vertical capsule",
    label: "Vertical capsule",
    width: 748,
    height: 896,
  },
  {
    src: "/press/art/SteamLibraryCapsule_v4.png",
    alt: "Bee Killings Inn library capsule",
    label: "Library capsule",
    width: 600,
    height: 900,
  },
];

const facts = [
  { label: "Game", value: "Bee Killings Inn" },
  { label: "Developer", value: "Agnst Th Wrld (solo dev Michael Murrell)" },
  { label: "Platform", value: "Windows PC (Steam)" },
  { label: "Target release", value: "March 2027" },
  {
    label: "Steam",
    value: "https://store.steampowered.com/app/4642030/Bee_Killings_Inn/",
    href: "https://store.steampowered.com/app/4642030/Bee_Killings_Inn/",
  },
  {
    label: "YouTube",
    value: "https://www.youtube.com/@AgnstThWrld/videos",
    href: "https://www.youtube.com/@AgnstThWrld/videos",
  },
  {
    label: "X",
    value: "https://x.com/agnst_th_wrld",
    href: "https://x.com/agnst_th_wrld",
  },
  {
    label: "Newsletter",
    value: "https://buttondown.com/agnst_th_wrld",
    href: "https://buttondown.com/agnst_th_wrld",
  },
];

export default function PressPage() {
  return (
    <>
      <section className="relative px-4 pt-20 pb-16 text-center bg-gradient-to-b from-zinc-900 via-zinc-950 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <Image
            src="/press/art/SteamLibraryLogo_v4.png"
            alt="Bee Killings Inn"
            width={420}
            height={236}
            className="mx-auto mb-8"
            priority
          />
          <p className="text-lg sm:text-xl text-zinc-400 mb-3 font-mono tracking-wide uppercase">
            Press Kit
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold mb-4 tracking-tight">
            Bee Killings Inn
          </h1>
          <p className="text-lg sm:text-xl text-zinc-300 mb-8 max-w-xl mx-auto leading-relaxed">
            Fact sheet, trailer, screenshots, and art for coverage.
          </p>
          <a
            href="/press/bee-killings-inn-press-kit.zip"
            download
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-black font-bold text-lg rounded-lg transition-all duration-200 shadow-lg shadow-amber-900/40 hover:shadow-amber-700/50 hover:scale-105"
          >
            Download screenshots and art
          </a>
        </div>
      </section>

      <section className="py-24 px-4 bg-black">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Fact Sheet
          </h2>
          <dl className="divide-y divide-zinc-800 border border-zinc-800 rounded-xl bg-zinc-900/50">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1 sm:gap-6 px-6 py-4"
              >
                <dt className="text-sm font-mono uppercase tracking-wide text-amber-400">
                  {fact.label}
                </dt>
                <dd className="text-zinc-200 break-all">
                  {fact.href ? (
                    <a
                      href={fact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-amber-400 transition-colors"
                    >
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-24 px-4 bg-zinc-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Description</h2>
          <p className="text-lg text-zinc-300 leading-relaxed">
            Bee Killings Inn is Final Fantasy Tactics meets Punch-Out!! in a
            haunted hotel overrun by demonic bees. It&apos;s turn-based grid
            tactics, and when you attack, the fight turns into a Punch-Out!!-style
            scrap. You swing household stuff like shoes, fly swatters, and spray
            cans.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 bg-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Trailer
          </h2>
          <p className="text-zinc-400 text-center mb-12 max-w-lg mx-auto">
            Watch it here, or grab the file if you need it for a video.
          </p>
          <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900">
            <iframe
              src="https://www.youtube.com/embed/5ChFvbfRCN8"
              title="Bee Killings Inn Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <div className="mt-8 flex justify-center">
            <a
              href="/trailer_compressed.mp4"
              download
              className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-600 hover:border-amber-500 text-zinc-200 hover:text-amber-400 font-semibold rounded-lg transition-all duration-200"
            >
              Download trailer (MP4)
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Screenshots
          </h2>
          <p className="text-zinc-400 text-center mb-12 max-w-lg mx-auto">
            Click a shot to download the full PNG.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {screenshots.map((ss) => (
              <a
                key={ss.src}
                href={ss.src}
                download={ss.file}
                className="group block"
              >
                <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900">
                  <Image
                    src={ss.src}
                    alt={ss.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <p className="mt-2 text-sm text-zinc-500 group-hover:text-amber-400 transition-colors">
                  Download {ss.file}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Logo and Art
          </h2>
          <p className="text-zinc-400 text-center mb-12 max-w-lg mx-auto">
            Logo, key art, and store capsules. Click any piece to download.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {art.map((item) => (
              <a
                key={item.src}
                href={item.src}
                download
                className="group block p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-amber-800/50 transition-colors"
              >
                <div className="relative w-full overflow-hidden rounded-lg bg-zinc-950 flex items-center justify-center min-h-40">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="w-full h-auto"
                  />
                </div>
                <p className="mt-3 text-sm text-zinc-400 group-hover:text-amber-400 transition-colors">
                  Download {item.label}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-zinc-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Contact</h2>
          <div className="p-6 rounded-xl border border-amber-800/60 bg-zinc-900/50">
            <p className="text-xs font-mono text-amber-500 mb-2 tracking-widest uppercase">
              Placeholder
            </p>
            <p className="text-lg text-zinc-200 mb-2">Press email</p>
            <p className="text-zinc-400">
              [PRESS EMAIL PLACEHOLDER — address not set yet]
            </p>
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-zinc-800 bg-black">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/SmallCapsule-01.png"
              alt="Bee Killings Inn"
              width={64}
              height={36}
              className="rounded"
            />
            <div>
              <p className="font-semibold text-sm">Bee Killings Inn</p>
              <p className="text-xs text-zinc-500">Press kit</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
            <Link href="/" className="hover:text-zinc-300 transition-colors">
              Home
            </Link>
            <a
              href="https://store.steampowered.com/app/4642030/Bee_Killings_Inn/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              Steam
            </a>
            <a
              href="https://buttondown.com/agnst_th_wrld"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              Subscribe
            </a>
            <a
              href="https://www.youtube.com/@AgnstThWrld/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              YouTube
            </a>
            <a
              href="https://x.com/agnst_th_wrld"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              X / Twitter
            </a>
          </div>
        </div>
        <p className="text-center text-xs text-zinc-700 mt-8">
          &copy; {new Date().getFullYear()} Michael Murrell. All rights reserved.
        </p>
      </footer>
    </>
  );
}
