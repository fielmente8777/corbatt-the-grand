import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";

type Cta = { label: string; href: string };

/* ---------------------------------------------------------------- */
/* 1. Why Corbett The Grand — USP stats                              */
/* ---------------------------------------------------------------- */
export interface WeddingUspsProps {
  title: string;
  subtitle: string;
  stats: { value: string; label: string; note?: string }[];
}

export const WeddingUsps: React.FC<WeddingUspsProps> = ({
  title,
  subtitle,
  stats,
}) => (
  <SectionWithContainer containerClassName="space-y-10">
    <div className="max-w-3xl mx-auto text-center space-y-3">
      <SectionHeading title={title} textCenter />
      <p className="text-light md:text-lg">{subtitle}</p>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-2xl border border-secondary/20 bg-white px-4 py-6 md:py-8 text-center shadow-sm"
        >
          <p className="font-primary text-secondary text-3xl md:text-4xl">
            {s.value}
          </p>
          <p className="mt-2 text-primary font-semibold uppercase text-xs md:text-sm tracking-wide">
            {s.label}
          </p>
          {s.note && (
            <p className="mt-1 text-light text-xs md:text-sm">{s.note}</p>
          )}
        </div>
      ))}
    </div>
  </SectionWithContainer>
);

/* ---------------------------------------------------------------- */
/* 2. Venues                                                         */
/* ---------------------------------------------------------------- */
export interface WeddingVenuesProps {
  title: string;
  subtitle: string;
  venues: {
    name: string;
    capacity: string;
    description: string;
    bestFor: string[];
    image: string;
  }[];
  cta: Cta;
}

export const WeddingVenues: React.FC<WeddingVenuesProps> = ({
  title,
  subtitle,
  venues,
  cta,
}) => (
  <SectionWithContainer containerClassName="space-y-10">
    <div className="max-w-3xl mx-auto text-center space-y-3">
      <SectionHeading title={title} textCenter />
      <p className="text-light md:text-lg">{subtitle}</p>
    </div>
    <div className="grid md:grid-cols-3 gap-6">
      {venues.map((v) => (
        <article
          key={v.name}
          className="rounded-3xl overflow-hidden bg-white shadow-md flex flex-col"
        >
          <div className="relative aspect-[4/3]">
            <Image
              src={v.image}
              alt={`${v.name} at Corbett The Grand`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <span className="absolute left-4 top-4 rounded-full bg-secondary text-white text-xs font-semibold uppercase px-3 py-1">
              {v.capacity}
            </span>
          </div>
          <div className="p-6 flex flex-col gap-3 flex-1">
            <h3 className="font-primary text-xl uppercase text-primary">
              {v.name}
            </h3>
            <p className="text-light">{v.description}</p>
            <div className="flex flex-wrap gap-2 mt-auto pt-2">
              {v.bestFor.map((b) => (
                <span
                  key={b}
                  className="text-xs uppercase tracking-wide rounded-full border border-secondary/30 text-secondary px-3 py-1"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
    <LinkButton
      href={cta.href}
      label={cta.label}
      className="bg-secondary text-white w-fit max-md:w-full justify-center rounded-md px-8 py-3 mx-auto"
    />
  </SectionWithContainer>
);

/* ---------------------------------------------------------------- */
/* 3. Real celebrations gallery                                      */
/* ---------------------------------------------------------------- */
export interface RealWeddingsProps {
  title: string;
  subtitle: string;
  images: { src: string; alt: string; tall?: boolean; wide?: boolean }[];
}

export const RealWeddings: React.FC<RealWeddingsProps> = ({
  title,
  subtitle,
  images,
}) => (
  <SectionWithContainer
    sectionClassName="bg-primary"
    containerClassName="space-y-10"
  >
    <div className="max-w-3xl mx-auto text-center space-y-3">
      <SectionHeading title={title} titleColor="white" textCenter />
      <p className="text-white/70 md:text-lg">{subtitle}</p>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[220px] gap-3 md:gap-4">
      {images.map((img) => (
        <div
          key={img.src}
          className={`relative overflow-hidden rounded-2xl group ${
            img.tall ? "row-span-2" : ""
          } ${img.wide ? "col-span-2" : ""}`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-white text-xs md:text-sm">
            {img.alt}
          </span>
        </div>
      ))}
    </div>
  </SectionWithContainer>
);

/* ---------------------------------------------------------------- */
/* 4. Every function, one destination                                */
/* ---------------------------------------------------------------- */
export interface WeddingFunctionsProps {
  title: string;
  subtitle: string;
  functions: { name: string; venue: string; description: string }[];
  cta: Cta;
}

export const WeddingFunctions: React.FC<WeddingFunctionsProps> = ({
  title,
  subtitle,
  functions,
  cta,
}) => (
  <SectionWithContainer containerClassName="space-y-10">
    <div className="max-w-3xl mx-auto text-center space-y-3">
      <SectionHeading title={title} textCenter />
      <p className="text-light md:text-lg">{subtitle}</p>
    </div>
    <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {functions.map((f, i) => (
        <li
          key={f.name}
          className="relative rounded-2xl bg-white border border-secondary/15 p-6 shadow-sm"
        >
          <span className="font-primary text-secondary/25 text-5xl absolute right-5 top-3 select-none">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="font-primary text-xl uppercase text-primary">
            {f.name}
          </h3>
          <p className="text-secondary text-sm font-semibold uppercase tracking-wide mt-1">
            {f.venue}
          </p>
          <p className="text-light mt-3">{f.description}</p>
        </li>
      ))}
    </ol>
    <LinkButton
      href={cta.href}
      label={cta.label}
      className="bg-secondary text-white w-fit max-md:w-full justify-center rounded-md px-8 py-3 mx-auto"
    />
  </SectionWithContainer>
);

/* ---------------------------------------------------------------- */
/* 5. Guest experiences beyond the wedding                           */
/* ---------------------------------------------------------------- */
export interface GuestExperiencesProps {
  title: string;
  subtitle: string;
  items: { name: string; image: string }[];
}

export const GuestExperiences: React.FC<GuestExperiencesProps> = ({
  title,
  subtitle,
  items,
}) => (
  <SectionWithContainer containerClassName="space-y-10">
    <div className="max-w-3xl mx-auto text-center space-y-3">
      <SectionHeading title={title} textCenter />
      <p className="text-light md:text-lg">{subtitle}</p>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {items.map((it) => (
        <div
          key={it.name}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden"
        >
          <Image
            src={it.image}
            alt={`${it.name} at Corbett The Grand`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-8 text-white font-semibold uppercase text-xs md:text-sm tracking-wide">
            {it.name}
          </span>
        </div>
      ))}
    </div>
  </SectionWithContainer>
);

/* ---------------------------------------------------------------- */
/* 6. Closing call to action                                         */
/* ---------------------------------------------------------------- */
export interface WeddingClosingCtaProps {
  title: string;
  description: string;
  image: string;
  primaryCta: Cta;
  callLabel: string;
  callHref: string;
}

export const WeddingClosingCta: React.FC<WeddingClosingCtaProps> = ({
  title,
  description,
  image,
  primaryCta,
  callLabel,
  callHref,
}) => (
  <section className="relative isolate overflow-hidden">
    <Image
      src={image}
      alt="Wedding celebration at Corbett The Grand"
      fill
      className="object-cover -z-20"
      sizes="100vw"
    />
    <div className="absolute inset-0 bg-black/60 -z-10" />
    <div className="max-w-4xl mx-auto px-5 py-20 md:py-28 text-center text-white space-y-6">
      <h2 className="font-primary uppercase text-3xl md:text-5xl/tight">
        {title}
      </h2>
      <p className="md:text-lg text-white/85">{description}</p>
      <div className="flex max-md:flex-col gap-4 justify-center">
        <LinkButton
          href={primaryCta.href}
          label={primaryCta.label}
          className="bg-secondary border-secondary text-white justify-center rounded-md px-8 py-3 max-md:w-full"
        />
        <a
          href={callHref}
          className="flex uppercase items-center justify-center gap-2 border border-white rounded-md px-8 py-3 font-semibold hover:bg-white hover:text-primary transition-colors max-md:w-full"
        >
          {callLabel}
        </a>
      </div>
    </div>
  </section>
);
