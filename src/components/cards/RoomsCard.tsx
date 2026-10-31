"use client";
import { RoomsTypes } from "@/@types/type";
import Image from "next/image";
import { Autoplay, FreeMode, Navigation } from "swiper/modules";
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
    <div className="w-full flex flex-col">
      {/* <div className="w-full grid md:grid-cols-6 grid-cols-1 gap-6 items-center"> */}
      <div
        className={` room-card`}
        // className={`md:col-span-4 ${index % 2 === 0 ? "" : "md:order-2"} room-card`}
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
                alt={name + " at Corbett The Grand"}
                sizes="(max-width: 767px) 100vw, 50vw"
                fill
                className="object-cover rounded-t-2xl"
              />
            </div>
          )}
        />
      </div>
      <div
        className={`flex flex-col gap-6 border-b border-x border-secondary rounded-b-2xl p-6`}
        // className={`md:col-span-2 flex flex-col gap-6 ${index % 2 === 0 ? "" : "md:order-1"}`}
      >
        <p className="text-2xl md:text-3xl font-primary uppercase text-white">
          {name}
        </p>
        <div className="border border-secondary rounded-2xl py-4 px-6">
          {/* {amenities.map((amenity, index) => (
            <p
              key={index}
              className="md:text-[1.063rem] text-light flex items-center gap-2"
            >
              <span>{amenity.icon}</span>
              {amenity.name}
            </p>
          ))} */}
          <SwiperCarousel
            data={amenities}
            slidesPerView={1.2}
            spaceBetween={16}
            modules={[Autoplay]}
            autoplay={{
              delay: 1000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2.6,
                spaceBetween: 10,
              },
            }}
            speed={2000}
            loop
            className="w-full"
            renderSlide={(amenity) => (
              <p
                key={index}
                className="text-nowrap text-white flex items-center gap-2"
              >
                <span className="text-secondary">{amenity.icon}</span>
                {amenity.name}
              </p>
            )}
          />
        </div>
        <p className="md:text-[1.063rem] text-white">{description}</p>

        <LinkButton
          href={cta.href}
          label={cta.label}
          arrowIcon={false}
          bookNowIcon
          className="bg-secondary text-white border-none w-full justify-center rounded-sm py-3 gap-6"
        />
      </div>
    </div>
  );
};

export default RoomsCard;

