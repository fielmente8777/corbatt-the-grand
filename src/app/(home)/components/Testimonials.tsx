import { TestimonialsDataType } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { Section } from "@/components/sectionComponants";
import TestimonialsSlider from "@/components/sliders/TestimonialsSlider";
import { SectionHeading } from "@/components/typography";
import { contact } from "@/utils/constent";
import { BtnNext, BtnPrev } from "@/utils/sliderButtonIcon";
import Image from "next/image";

const Testimonials: React.FC<TestimonialsDataType> = ({
  title,
  src,
  testimonials,
  cta,
}) => {
  return (
    <Section
      className="bg-background2 max-md:px-4 max-md:py-8"
      defaultPadding={false}
    >
      <div className="grid relative lg:grid-cols-2 grid-cols-1 items-center">
        <div className="relative aspect-[4/3.5] w-full max-md:hidden">
          <Image src={src} alt={src} fill className="object-cover" />
        </div>
        <div className="w-full space-y-5 md:px-20">
          <SectionHeading title={title} />
          <div className="relative aspect-[4/3.5] w-full md:hidden">
            <Image src={src} alt={src} fill className="object-cover" />
          </div>
          <TestimonialsSlider cards={testimonials} />

          <div className="flex w-full justify-between items-center">
            <LinkButton
              href={cta.href}
              label={cta.label}
              className="bg-primary text-secondary w-fit rounded-full gap-6"
            />

            <div className="flex items-center max-md:justify-center gap-2 z-10 px-4 py-2 rounded-full">
              <button className="bg-white shadow-sm testimonials-prev text-primary flex items-center justify-center w-10 aspect-square rounded-full hover:bg-primary hover:text-secondary transition duration-300 ease-in-out hover:scale-105 active:scale-95">
                <BtnPrev />
              </button>
              <button className="bg-white shadow-sm testimonials-next text-primary flex items-center justify-center w-10 aspect-square rounded-full hover:bg-primary hover:text-secondary transition duration-300 ease-in-out hover:scale-105 active:scale-95">
                <BtnNext />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;
