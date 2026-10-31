import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import { LazyLoadedVideo } from "@/components/Video";

interface AboutWeddingProps {
  title: string;
  images: (string | undefined)[];
  description: string;
  cta: {
    label: string;
    href: string;
  };
}

const AboutWedding: React.FC<AboutWeddingProps> = ({
  title,
  images,
  description,
  cta,
}) => {
  // filter video type is present
  return (
    <SectionWithContainer containerClassName="md:space-y-16 space-y-8">
      <SectionHeading title={title} textCenter  />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-4">
        {images?.map((src, index) => (
          <div key={index} className="relative w-full aspect-[4/6.4]">
            {/* <Image src={image} alt={image} fill className="object-cover" /> */}
            {src && (
              <LazyLoadedVideo src={src} autoPlay={false} muted controls preload="none" poster="/bnr.webp" />
            )}
          </div>
        ))}
      </div>
      <p className="text-center max-w-7xl mx-auto">{description}</p>
      <LinkButton
        href={cta.href}
        label={cta.label}
        className="bg-secondary text-white w-fit max-md:w-full justify-center rounded-md px-8 py-3 mx-auto gap-6"
      />
    </SectionWithContainer>
  );
};

export default AboutWedding;

