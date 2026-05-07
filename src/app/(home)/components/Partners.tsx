"use client";
import { AboutUsTypes } from "@/@types/type";
import { Container, Section } from "@/components/sectionComponants";
import SwiperCarousel from "@/components/sliders/SwiperCarousel";
import Image from "next/image";
import { Autoplay, FreeMode } from "swiper/modules";

interface PartnerProps {
  partners: AboutUsTypes["cards"];
}

const Partners: React.FC<PartnerProps> = ({ partners }) => {
  return (
    <Section defaultPadding={false} className=" py-10 border-t border-secondary">
      <Container>
        {/* <div className="bg-[linear-gradient(to_right,#FFFFFF,#FFCB24,#FFFFFF)] h-[0.8px] w-full mx-auto" /> */}
        <div className="md:grid hidden grid-cols-4 gap-18 items-center w-full">
          {partners?.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center gap-4 w-full"
            >
              <div className="w-fit">{item.icon}</div>
              <div className="w-full">
                <h3 className="text-2xl text-primary pUltralight">
                  {item?.title}
                </h3>
                <div className="relative w-full aspect-[4/1.2]">
                  <Image
                    src={item?.src}
                    alt={item?.title}
                    className="object-contain"
                    sizes="100%"
                    fill
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="demo md:hidden block">
          <SwiperCarousel
            data={partners || []}
            speed={5000}
            loop={true}
            modules={[Autoplay, FreeMode]}
            freeMode={true}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            slidesPerView={2}
            spaceBetween={24}
            breakpoints={{
              768: {
                slidesPerView: 6,
                spaceBetween: 36,
              },
            }}
            renderSlide={(item, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-4 w-full"
              >
                <div className="w-fit">{item.icon}</div>
                <div className="w-full">
                  <h3 className="text-2xl text-primary pUltralight">
                    {item?.title}
                  </h3>
                  <div className="relative w-full aspect-[4/1.2]">
                    <Image
                      src={item?.src}
                      alt={item?.title}
                      className="object-contain"
                      sizes="100%"
                      fill
                    />
                  </div>
                </div>
              </div>
            )}
          />
        </div>
        {/* <div className="bg-[linear-gradient(to_right,#FFFFFF,#FFCB24,#FFFFFF)] h-[0.8px] w-full mx-auto" /> */}
      </Container>
    </Section>
  );
};

export default Partners;
