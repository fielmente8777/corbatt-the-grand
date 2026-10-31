"use client";
import dynamic from "next/dynamic";
import Image from "next/image";

const LazyLoadedVideo = dynamic(() => import("./SEOVideo"), {
  loading: () => (
    <Image src="/bnr.webp" alt="Corbett The Grand resort" fill sizes="100vw" className="object-cover" />
  ),
});

export default LazyLoadedVideo;

