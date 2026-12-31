import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CatalogBook = {
  title: string;
  subtitle?: string;
  series?: string;
  format?: string;
  price?: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
};

export type SeriesSummary = {
  name: string;
  count: string;
  titles: string;
};

type BooksAmazonCatalogProps = {
  eyebrow?: string;
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  items?: CatalogBook[];
  series?: SeriesSummary[];
  ctaText?: string;
  ctaHref?: string;
  ariaLabel?: string;
  className?: string;
};

const BooksAmazonCatalog = ({
  eyebrow,
  heavyTitle = "On",
  serifTitle = "Amazon",
  description,
  items = [],
  series = [],
  ctaText,
  ctaHref,
  ariaLabel,
  className,
}: BooksAmazonCatalogProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? [heavyTitle, serifTitle].filter(Boolean).join(" ")}
      className={cn("relative bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(2rem,5vw,3.5rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start gap-[clamp(0.75rem,1.4vw,1rem)]">
            {eyebrow && (
              <p className="text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] opacity-70">
                {eyebrow}
              </p>
            )}
            <JetexTitle heavy={heavyTitle} serif={serifTitle} />
          </div>
          <div className="flex max-w-[26rem] flex-col items-start gap-5">
            {description && (
              <p className="text-pretty text-[length:var(--text-body)] leading-[1.5] opacity-80">
                {description}
              </p>
            )}
            {ctaText && ctaHref && (
              <CharacterStaggerButton unstyled text={ctaText} href={ctaHref} className="btn-primary" />
            )}
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3">
          {items.map((book, index) => (
            <li key={book.title} className="min-w-0">
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-current"
                delay={index * 0.06}
                className="h-full rounded-[var(--radius-card)]"
                contentClassName="flex h-full flex-col gap-5 rounded-[var(--radius-card)] bg-card p-[clamp(1.25rem,2.2vw,1.75rem)] text-card-foreground shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_12%,transparent)]"
              >
                <a
                  href={book.href}
                  className="group flex aspect-[4/3] w-full items-center justify-center rounded-[var(--radius-image)] bg-deep/55 p-4 transition-colors duration-[var(--dur-fast)] hover:bg-deep/75"
                >
                  <Media
                    src={book.imageSrc}
                    alt={book.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full max-h-[14rem] w-auto max-w-full rounded-[2px] object-contain shadow-[0_1rem_2rem_-0.75rem_color-mix(in_srgb,black_65%,transparent)] transition-transform duration-[var(--dur-base)] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-1 group-hover:scale-[1.03]"
                  />
                </a>

                <div className="flex flex-1 flex-col gap-2">
                  {book.series && (
                    <p className="text-[length:var(--text-label)] font-medium uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                      {book.series}
                    </p>
                  )}
                  <h3 className="text-[length:var(--text-h3)] leading-[1.02] [overflow-wrap:anywhere]">
                    {book.title}
                  </h3>
                  {book.subtitle && (
                    <p className="font-serif text-[length:var(--text-body)] italic leading-[1.3] text-muted-foreground">
                      {book.subtitle}
                    </p>
                  )}
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-current/12 pt-4">
                    <div className="flex flex-col gap-0.5">
                      {book.price && (
                        <p className="text-[length:var(--text-body)] font-semibold leading-[1.2]">
                          {book.price}
                        </p>
                      )}
                      {book.format && (
                        <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          {book.format}
                        </p>
                      )}
                    </div>
                    <a href={book.href} className="btn-link">
                      View on Amazon
                      <svg aria-hidden viewBox="0 0 12 12" className="size-3 fill-none stroke-current stroke-[1.5]">
                        <path d="M3 9 9 3M4 3h5v5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </ColorBlockReveal>
            </li>
          ))}
        </ul>

        {series.length > 0 && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-1 gap-[var(--gap)] rounded-[var(--radius-card)] p-[clamp(1.25rem,2.5vw,2rem)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_18%,transparent)] lg:grid-cols-2"
          >
            {series.map((group) => (
              <div key={group.name} className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif text-[length:var(--text-h3)] leading-[1.1]">
                    {group.name}
                  </p>
                  <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] opacity-75">
                    {group.count}
                  </p>
                </div>
                <p className="text-pretty text-[length:var(--text-small)] leading-[1.55] opacity-80">
                  {group.titles}
                </p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default BooksAmazonCatalog;
