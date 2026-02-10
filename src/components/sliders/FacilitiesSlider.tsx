"use client";
import { FacilitiesTypes } from "@/@types/type";
import { Autoplay } from "swiper/modules";
import SwiperCarousel from "./SwiperCarousel";
import Image from "next/image";

interface FacilitiesSliderProps {
  facilities: FacilitiesTypes["facilities"];
}

const FacilitiesSlider: React.FC<FacilitiesSliderProps> = ({ facilities }) => {
  return (
    <div>
      <SwiperCarousel
        data={facilities}
        slidesPerView={1}
        spaceBetween={24}
        loop
        modules={[Autoplay]}
        breakpoints={{
          768: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
        }}
        autoplay={{ delay: 2500 }}
        speed={1000}
        className="w-full custom-swiper md:aspect-[4/1.5]"
        renderSlide={(facility) => (
          <div className="w-full relative aspect-square">
            <Image
              src={facility.src}
              alt={facility.alt}
              fill
              className="object-cover "
            />
            <div className="absolute inset-x-0 bottom-0 py-2 bg-[#4A4A4A80] text-white">
              <h3 className="uppercase text-center text-xl">{facility.alt}</h3>
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default FacilitiesSlider;
