"use client";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import { FC } from "react";
import { Autoplay } from "swiper/modules";
import { JSX } from "react";
import OnlinePlatformsCard from "@/components/cards/OnlinePlatformsCard";
import SwiperCarousel from "@/components/sliders/SwiperCarousel";

export interface OnlinePlatformsPropsTypes {
  title: string;
  defaultPadding?: boolean;
  cards: {
    icon: JSX.Element;
    partnerName: string;
    ratings: string;
  }[];
}
const OnlinePlatforms: FC<OnlinePlatformsPropsTypes> = ({ title, cards }) => {
  return (
    <SectionWithContainer>
      <div className="">
        {/* <SectionHeading title={title} textCenter titleClassName="underline-none" /> */}
        {/* <div className="w-full mt-4 h-px bg-[linear-gradient(to_right,_#FFFFFF,_#B2B2B2,_#FFFFFF)]" /> */}
        <div className="md:grid hidden grid-cols-1 md:grid-cols-4 gap-6 mt-4">
          {cards.map((card, index) => (
            <OnlinePlatformsCard key={index} {...card} />
          ))}
        </div>
        {/* slider */}
        <div className="md:hidden block mt-4">
          <SwiperCarousel
            data={cards}
            slidesPerView={1}
            spaceBetween={16}
            modules={[Autoplay]}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 16,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 16,
              },
            }}
            renderSlide={(card, index) => (
              <OnlinePlatformsCard key={index} {...card} />
            )}
          />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default OnlinePlatforms;
