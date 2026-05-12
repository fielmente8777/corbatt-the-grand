import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import { LazyLoadedVideo } from "@/components/Video";
import Image from "next/image";

interface Props {
  title: string;
  description: string[];
  image: string;
  video: {
    src: string;
    poster: string;
  };
  link: {
    label: string;
    href: string;
  };
}
const AboutUs: React.FC<Props> = ({
  title,
  description,
  image,
  video,
  link,
}) => {
  return (
    <SectionWithContainer>
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-center">
        <div className="w-full lg:block hidden relative aspect-[4/3.25]">
          <div className="relative w-full max-w-[75%] aspect-[4/3.5] rounded-3xl overflow-hidden bo">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-full">
            <div className="max-w-[40%] w-full rounded-3xl border-2 border-white overflow-hidden ml-auto relative aspect-4/6">
              <LazyLoadedVideo
                src={video.src}
                poster={video.poster}
                muted
                autoPlay
                loop
                controls={false}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading title={title} titleClassName="max-lg:text-2xl" />
          <div className="relative w-full lg:hidden block aspect-[4/3.5] rounded-3xl overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
          {description.map((item, index) => (
            <p key={index} className="text-light md:text-lg">
              {item}
            </p>
          ))}
          <div className="lg:hidden block w-full rounded-3xl border-2 border-white overflow-hidden ml-auto relative aspect-4/6">
            <LazyLoadedVideo
              src={video.src}
              poster={video.poster}
              muted
              autoPlay
              loop
              controls={false}
            />
          </div>
          <LinkButton
            href={link.href}
            label={link.label}
            arrowIcon={false}
            bookNowIcon
<<<<<<< HEAD
            className="bg-secondary text-white lg:w-fit justify-center w-full rounded-lg gap-6"
=======
            className="bg-secondary text-white w-fit rounded-md gap-6"
>>>>>>> b434cd9024164483671306860262307bd59800fa
          />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default AboutUs;
