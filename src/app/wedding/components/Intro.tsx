import { introProps } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import { LazyLoadedVideo } from "@/components/Video";
import Image from "next/image";
import ImagesSlider from "./slider/ImagesSlider";

const Intro: React.FC<introProps> = ({
  title,
  description,
  image,
  images,
  video,
  link,
}) => {
  return (
    <SectionWithContainer>
      <div className="grid grid-cols-1 lg:grid-cols-8 items-center gap-6">
        <div className="flex flex-col gap-6 lg:col-span-3">
          <SectionHeading title={title} />
          {/* <div className="relative w-full lg:hidden block aspect-[4/3.75] rounded-3xl overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="100vw"
            />
            
          </div> */}
          <div className="lg:hidden block">
            <ImagesSlider images={images} />
          </div>
          {description.map((item, index) => (
            <p key={index} className="text-light md:text-lg">
              {item}
            </p>
          ))}
          {/* <div className="w-full lg:hidden block rounded-3xl overflow-hidden relative aspect-[4/6.5]">
            <LazyLoadedVideo
              src={video.src}
              poster={video.poster}
              muted
              autoPlay
              loop
              controls={false}
            />
          </div> */}

          <LinkButton
            href={link.href}
            label={link.label}
            arrowIcon={false}
            bookNowIcon
            className="bg-secondary text-white w-fit max-md:w-full rounded-md justify-center gap-2 px-4 py-2.5"
          />
        </div>
        <div className="w-full lg:block hidden lg:col-span-5">
          {/* <div className="relative w-full max-w-[68%] aspect-[4/3.75] rounded-3xl overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-full">
            <div className="max-w-[40%] w-full rounded-3xl overflow-hidden ml-auto relative aspect-4/6">
              <LazyLoadedVideo
                src={video.src}
                poster={video.poster}
                muted
                autoPlay
                loop
                controls={false}
              />
            </div>
          </div> */}
          <ImagesSlider images={images} />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default Intro;
