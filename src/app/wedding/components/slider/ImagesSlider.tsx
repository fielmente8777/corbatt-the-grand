"use client";
import SwiperCarousel from "@/components/sliders/SwiperCarousel";
import Image from "next/image";
import { Autoplay } from "swiper/modules";

const ImagesSlider: React.FC<{ images: string[] }> = ({ images }) => {
  return (
    <div className="w-full block">
      <SwiperCarousel
        data={images}
        slidesPerView={1}
        spaceBetween={16}
        modules={[Autoplay]}
        loop
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        speed={900}
        renderSlide={(src) => (
          <div className="w-full relative aspect-[4/3.5] lg:aspect-[4/2.6] rounded-3xl overflow-hidden">
            <Image src={src} alt="" fill className="object-cover" />
          </div>
        )}
      />
    </div>
  );
};

export default ImagesSlider;
