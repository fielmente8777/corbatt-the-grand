import { SectionWithContainer } from "@/components/sectionComponants";
import { CuratedProps } from "@/@types/type";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";
import WeddingImagesSlider from "./WeddingImagesSlider";
import LinkButton from "@/components/buttons/LinkButton";

const Curated: React.FC<CuratedProps> = ({
  title,
  description,
  images,
  link,
}) => {
  return (
    <SectionWithContainer sectionClassName="relative">
      <div className="absolute inset-0 bg-secondary -z-20" />
      <div className="grid lg:grid-cols-[1fr_1.21fr] grid-cols-1 gap-6">
        <div className="flex flex-col gap-4">
          <SectionHeading title={title} titleColor="white" />
          <WeddingImagesSlider images={images} />
          {description.map((item, index) => (
            <p className="text-white" key={index}>
              {item}
            </p>
          ))}
          <div className="w-full lg:block hidden relative aspect-[4/2.35] overflow-hidden rounded-3xl ">
            <Image
              src={images[0]}
              alt={title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>
        <div className="relative w-full lg:block hidden aspect-4/3 overflow-hidden rounded-3xl ">
          <Image
            src={images[1]}
            alt={title}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>
      <LinkButton
        href={link.href}
        label={link.label}
        className="bg-primary text-white w-fit rounded-md max-md:w-full justify-center px-8 py-3 mx-auto mt-6 border-none"
      />
    </SectionWithContainer>
  );
};

export default Curated;
