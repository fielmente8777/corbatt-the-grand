import { JSX } from "react";

export interface RoomsTypes {
  title: string;
  subtitle: string;
  rooms: {
    images: string[];
    name: string;
    size: string;
    description: string;
    amenities: {
      name: string;
      icon: JSX.Element;
    }[];
    cta: {
      label: string;
      href: string;
    };
  }[];
}

export interface TestimonialsDataType {
  title: string;
  src: string;
  testimonials: {
    name: string;
    text: string;
  }[];
  cta: {
    label: string;
    href: string;
  };
}

export interface AboutUsTypes {
  cards: {
    title: string;
    src: string;
    icon: JSX.Element;
  }[];
}

export interface FacilitiesTypes {
  title: string;
  subTitle: string;
  facilities: {
    alt: string;
    src: string;
  }[];
  cta: {
    label: string;
    href: string;
  };
}

export interface GalleryTypes {
  title: string;
  subtitle: string;
  description: string[];
  images: string[];
  cta: {
    label: string;
    href: string;
  };
}

export interface WeddingServicesTypes {
  title: string;
  cta: {
    label: string;
    href: string;
  };
  facilities: {
    alt: string;
    src: string;
  }[];
}

export interface NearbyProps {
  title: string;
  description: string;
  items: {
    title: string;
    image: string;
  }[];
}

export interface introProps {
  title: string;
  description: string[];
  image: string;
  images: string[];
  video: {
    src: string;
    poster: string;
  };
  link: {
    label: string;
    href: string;
  };
}

export interface CuratedProps {
  title: string;
  description: string[];
  images: string[];
  link: {
    label: string;
    href: string;
  };
}

export interface FaqProps {
  title: string;
  img: string;
  items: {
    question: string;
    answer: string;
  }[];
}
