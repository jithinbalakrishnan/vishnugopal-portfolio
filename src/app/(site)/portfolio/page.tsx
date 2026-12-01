import type { Metadata } from "next";
import CoverImage from "@/components/CoverImage";
import { FadeIn, Reveal } from "@/components/Motion";
import { getPortfolioImages, getSettings } from "@/sanity/data";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: "Portfolio",
    description: `Selected work by ${settings?.name ?? ""}.`,
  };
}

/**
 * Empty slots stand in until the first image is uploaded. Once the list in the
 * Studio has anything in it the page shows exactly that, however many there
 * are — this number is only the look of an empty page.
 */
const EMPTY_SLOTS = 5;

export default async function PortfolioPage() {
  const images = await getPortfolioImages();
  const isEmpty = images.length === 0;
  const slots = isEmpty
    ? Array.from({ length: EMPTY_SLOTS }, () => null)
    : images;

  return (
    <section className="mx-auto max-w-[1600px] px-4 py-4 md:px-6 md:py-6">
      <h1 className="sr-only">Portfolio</h1>

      <div className="flex flex-col gap-3 md:gap-[18px]">
        {slots.map((image, i) => {
          const slide = (
            <CoverImage
              image={image}
              ratio="16 / 9"
              label={isEmpty ? `Image ${i + 1}` : null}
              sizes="(min-width: 1600px) 1552px, 100vw"
              priority={i === 0}
            />
          );

          // The first slide is above the fold on every screen, so it fades in
          // on mount; the rest wait until they are scrolled to.
          return i === 0 ? (
            <FadeIn key={i} y={0}>
              {slide}
            </FadeIn>
          ) : (
            <Reveal key={i} y={16}>
              {slide}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
