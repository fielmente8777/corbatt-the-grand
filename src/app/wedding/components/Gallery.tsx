import { GalleryTypes } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import GallerySlider from "@/components/sliders/GallerySlider";
import { SectionHeading } from "@/components/typography";

const Gallery: React.FC<GalleryTypes> = ({
  title,
  subtitle,
  description,
  cta,
  images,
}) => {
  return (
    <SectionWithContainer containerClassName="md:space-y-16 space-y-8" sectionClassName="bg-background2">
      <div className="">
        <p
          className="text-center text-secondary"
          dangerouslySetInnerHTML={{ __html: subtitle }}
        />
        <SectionHeading title={title} textCenter line />
      </div>

      <p className="text-center text-secondary max-w-7xl w-full md:text-lg mx-auto">
        {description[0]}
      </p>
      <GallerySlider images={images} />
      <div className="space-y-4">
        {description.slice(1).map((item, index) => (
          <p
            className="text-center max-w-7xl w-full md:text-lg mx-auto text-secondary"
            key={index}
          >
            {item}
          </p>
        ))}
      </div>
      <LinkButton
        href={cta.href}
        label={cta.label}
        className="bg-primary text-secondary mx-auto gap-6"
      />
    </SectionWithContainer>
  );
};

export default Gallery;
