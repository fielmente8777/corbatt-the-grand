import { LazyLoadedVideo } from "../Video";

interface BannerProps {
  video: {
    src: string;
    poster: string;
  };
}
const VideoBanner: React.FC<BannerProps> = ({ video: { src, poster } }) => {
  return (
    <section className="max_screen_width  md:aspect-[4/1.85] aspect-auto relative overflow-hidden">
      <LazyLoadedVideo
        src={src}
        poster={poster}
        loop
        autoPlay
        muted
        controls={false}
        preload="auto"
      />
    </section>
  );
};

export default VideoBanner;
