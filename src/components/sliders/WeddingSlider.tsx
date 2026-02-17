"use client";
import { WeddingServicesTypes } from "@/@types/type";
import SwiperCarousel from "./SwiperCarousel";
import { Autoplay, FreeMode } from "swiper/modules";
import FacilityCard from "../cards/FacilityCard";

interface WeddingSliderProps {
  cards: WeddingServicesTypes["facilities"];
}

const WeddingSlider: React.FC<WeddingSliderProps> = ({ cards }) => {
  return (
    <div className="demo space-y-5">
      <div className="bg-[linear-gradient(to_right,#FFFFFF,#FFCB24,#FFFFFF)] h-[0.8px] w-full mx-auto" />
      <SwiperCarousel
        data={cards}
        slidesPerView={1.5}
        spaceBetween={24}
        loop
        modules={[Autoplay, FreeMode]}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        freeMode={true}
        speed={4000}
        breakpoints={{
          768: {
            slidesPerView: 5,
          },
        }}
        className="w-full py-2!"
        renderSlide={(card) => <FacilityCard {...card} />}
      />
      <div className="bg-[linear-gradient(to_right,#FFFFFF,#FFCB24,#FFFFFF)] h-[0.8px] w-full mx-auto" />
    </div>
  );
};

export default WeddingSlider;
