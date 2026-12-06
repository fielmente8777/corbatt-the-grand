import { JSX } from "react";
import { LazyLoadedVideo } from "../Video";
import Link from "next/link";

interface BannerProps {
  video: {
    src: string;
    poster: string;
  };
  SocialLinks: {
    label: string;
    href: string;
    icon: JSX.Element;
  }[];
  actions: {
    label: string;
    href: string;
  }[];
}
const VideoBanner: React.FC<BannerProps> = ({
  video: { src, poster },
  actions,
  SocialLinks,
}) => {
  return (
    <section className="max_screen_width  md:px-6 px-0">
      <div className="relative w-full lg:aspect-[4/1.76] aspect-4/3 md:rounded-4xl overflow-hidden">
        <LazyLoadedVideo
          src={src}
          poster={poster}
          loop
          autoPlay
          muted
          controls={false}
          preload="auto"
          priority
        />
        {/* Call Button */}
        <Link
          href={actions[0].href}
          target="_blank"
          rel="noreferrer"
          style={{ writingMode: "vertical-lr" }}
          className="absolute md:block hidden top-1/2 -translate-y-1/2 left-0 z-20 rotate-180 py-2 px-3 rounded-l-2xl bg-white"
        >
          {actions[0].label}
        </Link>

        {/* Social Links */}
        <ul className="md:flex hidden flex-col bg-white items-center  gap-4 px-2 py-3 absolute top-1/2 -translate-y-1/2 rounded-l-2xl right-0 z-20">
          {SocialLinks.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="flex items-center justify-center w-8 aspect-square"
              >
                {item.icon}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default VideoBanner;
