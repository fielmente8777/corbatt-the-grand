"use client";
import { RoomsTypes } from "@/@types/type";
import Image from "next/image";
import { FreeMode, Navigation } from "swiper/modules";
import LinkButton from "../buttons/LinkButton";
import SwiperCarousel from "../sliders/SwiperCarousel";

const RoomsCard: React.FC<RoomsTypes["rooms"][0] & { index: number }> = ({
  images,
  name,
  description,
  amenities,
  cta,
  index,
}) => {
  return (
    <div className="w-full grid md:grid-cols-6 grid-cols-1 gap-6 items-center">
      <div
        className={`md:col-span-4 ${index % 2 === 0 ? "" : "md:order-2"} room-card`}
      >
        <SwiperCarousel
          data={images}
          slidesPerView={1}
          spaceBetween={16}
          modules={[Navigation, FreeMode]}
          freeMode={true}
          autoplay={{
            delay: 100,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          loop
          navigation={true}
          className="w-full"
          renderSlide={(src) => (
            <div className="w-full relative md:aspect-[4/2.5] aspect-4/3">
              <Image
                src={src}
                alt="Image"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
          )}
        />
      </div>
      <div
        className={`md:col-span-2 flex flex-col gap-6 ${index % 2 === 0 ? "" : "md:order-1"}`}
      >
        <div className="flex items-center gap-1">
          <div className="w-2.5 md:h-8 h-6 bg-primary" />
          <h3 className="text-2xl md:text-3xl font-primary uppercase text-dark">
            {name}
          </h3>
        </div>
        <p className="md:text-[1.063rem] text-light">{description}</p>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
          {amenities.map((amenity, index) => (
            <p
              key={index}
              className="md:text-[1.063rem] text-light flex items-center gap-2"
            >
              <span>{amenity.icon}</span>
              {amenity.name}
            </p>
          ))}
        </div>
        <LinkButton
          href={cta.href}
          label={cta.label}
          className="bg-primary text-secondary w-full justify-center rounded-full gap-6"
        />
      </div>
    </div>
  );
};

export default RoomsCard;
