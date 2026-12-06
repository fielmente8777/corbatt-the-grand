"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { ComponentProps } from "react";

const SEOVideo = dynamic(() => import("./SEOVideo"));

type Props = ComponentProps<typeof SEOVideo> & {
  /** set on above-the-fold videos (hero) so the poster is the high-priority LCP image */
  priority?: boolean;
};

/**
 * Poster is drawn with next/image (resized, WebP/AVIF, preloaded when `priority`)
 * and the video sits on top of it. The <video> has no poster of its own, so it is
 * transparent until its first frame is ready - visually identical to before.
 */
const LazyLoadedVideo = ({ poster, priority = false, ...props }: Props) => {
  if (!poster) return <SEOVideo {...props} />;

  return (
    <div className="relative w-full h-full">
      <Image
        src={poster}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div className="relative w-full h-full">
        <SEOVideo {...props} />
      </div>
    </div>
  );
};

export default LazyLoadedVideo;
