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
}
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