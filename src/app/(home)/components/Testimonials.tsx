import { TestimonialsDataType } from "@/@types/type";
import { ArrowIcon } from "@/components/navbar/NavBar";
import { Section } from "@/components/sectionComponants";
import TestimonialsSlider from "@/components/sliders/TestimonialsSlider";
import { SectionHeading } from "@/components/typography";
import { contact } from "@/utils/constent";
import { FillCallIcon } from "@/utils/icons";
import { BtnNext, BtnPrev } from "@/utils/sliderButtonIcon";
import Image from "next/image";
import Link from "next/link";

const Testimonials: React.FC<TestimonialsDataType> = ({
  title,
  src,
  testimonials,
}) => {
  return (
    <Section
      className="bg-[#F5F1EF] max-md:px-4 max-md:py-8"
      defaultPadding={false}
    >
      <div className="grid relative lg:grid-cols-2 grid-cols-1 items-center max-w-360 ml-auto">
        <div className="relative aspect-[4/3.5] w-full max-md:hidden">
          <Image src={src} alt={src} fill className="object-cover" />
        </div>
        <div className="w-full space-y-5 px-20">
          <div className="md:space-y-4 space-y-2">
            <SectionHeading subTitle={title} subLevel={2} />
            {/* <div className="w-25 h-0.5 bg-primary" /> */}
          </div>
          <div className="relative aspect-[4/3.5] w-full md:hidden">
            <Image src={src} alt={src} fill className="object-cover" />
          </div>
          <TestimonialsSlider cards={testimonials} />

          <div className="flex w-full justify-between items-center">

            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={`tel:${contact}`}
              className="w-fit bg-primary border-2 border-secondary flex items-center gap-2 text-secondary text-lg md:px-8 md:py-2 p-4 transition-all duration-300 ease-in-out hover:scale-95 rounded-full hover:shadow-lg"
            >
              <span className="max-md:hidden font-bold">Inquire Now</span>
              {/* <IoCall size={25} /> */}
              <span className="max-md:hidden">
                <ArrowIcon />
              </span>
              <span className="md:hidden">
                <FillCallIcon />
              </span>
            </Link>

            <div className="flex items-center max-md:justify-center gap-2 z-10 px-4 py-2 rounded-full">
              <button className="bg-white shadow-sm testimonials-prev text-primary flex items-center justify-center px-3 py-3 rotate-45 rounded-full hover:bg-primary hover:text-secondary transition duration-300 ease-in-out hover:scale-105 active:scale-95">
                <BtnPrev />
              </button>
              <button className="bg-white shadow-sm testimonials-next text-primary flex items-center justify-center px-3 py-3 rotate-45 rounded-full hover:bg-primary hover:text-secondary transition duration-300 ease-in-out hover:scale-105 active:scale-95">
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
