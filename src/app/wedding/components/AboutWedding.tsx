import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";

interface AboutWeddingProps {
  title: string;
  images: string[];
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
  return (
    <SectionWithContainer containerClassName="md:space-y-16 space-y-8">
      <SectionHeading title={title} textCenter line logo />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-4">
        {images.map((image, index) => (
          <div key={index} className="relative w-full aspect-[4/4.6]">
            <Image src={image} alt={image} fill className="object-cover" />
          </div>
        ))}
      </div>
      <p className="text-center">{description}</p>
      <LinkButton
        href={cta.href}
        label={cta.label}
        className="bg-primary text-secondary mx-auto gap-6"
      />
    </SectionWithContainer>
  );
};

export default AboutWedding;
