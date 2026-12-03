"use client";

import Image from "next/image";
import { soldAlbums } from "@/content/soldAlbums";
import { openSoldAlbum } from "./AlbumViewer";
import { Container, Eyebrow, Section } from "./ui";

/** “Recently sold” albums. Each card opens the full-screen photo viewer. */
export function SoldGallery() {
  if (soldAlbums.length === 0) return null;

  return (
    <Section className="border-t border-line py-16! lg:py-20!">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Recently sold</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-3xl lg:text-[2.125rem]">Take a look inside homes we’ve sold.</h2>
          </div>
          <p className="max-w-sm leading-relaxed md:text-right">Open any home to browse its full photo album.</p>
        </div>

        <ul className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {soldAlbums.map((a, i) => (
            <li key={a.slug} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
              <button
                type="button"
                onClick={() => openSoldAlbum(a.slug)}
                className="group flex h-full w-full flex-col text-left"
                aria-haspopup="dialog"
              >
                <span
                  className={`relative block overflow-hidden rounded-lg bg-cloud ${
                    i === 0
                      ? "aspect-[4/3] rounded-tl-[64px] sm:aspect-[2/1] lg:aspect-auto lg:min-h-0 lg:flex-1"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={a.photos[0].src}
                    alt=""
                    fill
                    sizes={
                      i === 0
                        ? "(min-width: 1024px) 620px, 100vw"
                        : "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute bottom-0 left-0 rounded-tr-lg bg-white px-3.5 pb-1 pt-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-blue">
                    Sold · {a.sold}
                  </span>
                </span>
                <span className="mt-3.5 flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    <span className="block text-[17px] font-medium text-blue underline-offset-4 group-hover:underline group-focus-visible:underline">
                      {a.title}
                    </span>
                    <span className="mt-0.5 block text-[13px]">{a.place}</span>
                  </span>
                  <span className="shrink-0 pt-0.5 text-[13px] font-medium text-blue">
                    {a.photos.length} photos <span aria-hidden>→</span>
                  </span>
                </span>
                <span className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-line pt-3 text-[13px]">
                  {a.details.map((d, j) => (
                    <span key={d} className="flex items-center gap-3">
                      {j > 0 && <span aria-hidden className="h-3 w-px bg-line" />}
                      <span className="font-medium text-blue">{d}</span>
                    </span>
                  ))}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
