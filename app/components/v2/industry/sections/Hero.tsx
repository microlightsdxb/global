import Image from "next/image";
import Link from "next/link";
import Reveal, { REVEAL_STAGGER } from "@/app/components/v2/common/Reveal";

export type HeroCrumb = { label: string; href?: string };

export type PageHeroProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  breadcrumb: HeroCrumb[];
  /** Max width of the title, in em so the line break scales with the font size */
  titleClassName?: string;
  /** Gap between title and description (differs between the landing and details designs) */
  descriptionClassName?: string;
  /** Max width of the description; sets where its lines break */
  descriptionWidthClassName?: string;
  /** Overlay over the banner photo; each page passes its own gradient */
  overlayClassName: string;
  /** Banner height (610px at 1920 by default) */
  heightClassName?: string;
  /** Optional native image dimensions for pages whose hero artwork should align to the right edge */
  imageWidth?: number;
  imageHeight?: number;
};

// Figma @1920: 610px tall; title 60/70, description 18/25.7 #B8B8B8;
// description and breadcrumb share a baseline at the bottom of the banner.
// Shared by the Industry landing page and the Industry details page.
export default function Hero({
  title,
  description,
  image,
  imageAlt,
  breadcrumb,
  titleClassName = "max-w-[13.4em]",
  descriptionClassName = "mt-[clamp(18px,calc(30*100vw/1920),30px)]",
  descriptionWidthClassName = "max-w-[720px]",
  overlayClassName,
  heightClassName = "h-[clamp(460px,calc(610*100vw/1920),610px)] min-h-[460px]",
  imageWidth,
  imageHeight,
}: PageHeroProps) {
  return (
    <section
      className={`relative mt-[82px] overflow-hidden bg-black sm:mt-[103px] ${heightClassName}`}
    >
      {imageWidth && imageHeight ? (
        <Image
          src={image}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          priority
          sizes={`(max-width: ${imageWidth}px) 100vw, ${imageWidth}px`}
          className="absolute right-0 top-0 h-full w-auto max-w-none"
        />
      ) : (
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      )}
      <div className={`absolute inset-0 ${overlayClassName}`} />
      <div className="container relative flex h-full flex-col justify-end gap-[20px] pb-[clamp(40px,calc(90*100vw/1920),90px)] lg:flex-row lg:items-end lg:justify-between lg:gap-[40px]">
        <div className="min-w-0">
          <Reveal>
            <h1
              className={`text-[clamp(34px,calc(60*100vw/1920),60px)] leading-[1.1666667] tracking-[-0.01em] text-white ${titleClassName}`}
            >
              {title}
            </h1>
          </Reveal>
          <Reveal delay={REVEAL_STAGGER}>
            <p
              className={`text-description text-[#b8b8b8] !mb-0 ${descriptionWidthClassName} ${descriptionClassName}`}
            >
              {description}
            </p>
          </Reveal>
        </div>
        <Reveal delay={REVEAL_STAGGER * 2} className="shrink-0">
          <nav
            aria-label="Breadcrumb"
            className="text-description !tracking-normal text-white/80 !leading-[1.4283333333333]"
          >
            {breadcrumb.map((crumb, index) => (
              <span key={crumb.label}>
                {index > 0 && <span className="px-[10px]">-</span>}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="text-white/60 transition-colors font-light hover:text-white"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-normal">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
