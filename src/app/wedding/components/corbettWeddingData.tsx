import { contact } from "@/utils/constent";
import {
  Coffee,
  ElectronicSafe,
  MiniBar,
  PlungePool,
  Spa,
  Television,
} from "@/utils/roomAmenitiesIcon";

export const corbettWeddingData = {
  bannerData: {
    video: {
      src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/Property+Full+Video+(1).mp4",
      poster: "/bnr.webp",
    },
  },

  aboutWedding: {
    title: "<i>Grand Weddings at Corbett The Grand</i>",
    images: [
      "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/IMG_6925.MOV",
      "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/Wedding-Video.mp4",
      "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/Haldi-Reel-Corbett-grand.mp4",
      ,
    ],
    description:
      "Weddings are beautiful with stunning landscapes, soothing weather, a lush garden setting for your ceremony and a warm reception room. Corbett the Grand is the ideal choice for your destination wedding. Corbett the Grand meets all of your needs with a 100 room accommodation, four spacious, air-conditioned, versatile meeting and function venues, opening out to the pool & gardens, beautifully landscaped gardens, party lawns to cater up to 2000 people and the reserve. Indoor and outdoor areas for breakout and catering.",
    cta: { label: "Inquire now", href: contact.WhatsappCta },
  },

  gallery: {
    title: "<i>EXPLORE OUR GALLERY</i>",
    subtitle: "<i>A GRAND AFFAIR AWAITS AT CORBETT THE GRAND</i>",
    description: [
      "At Corbett the Grand each venue boasts a natural essence. Inbuilt modern technology, latest theme decorations, professional friendly service & abundant free parking available on site, makes Corbett The Grand one of the most preferable & popular choice for large ceremonies in the entire Corbett Region.",
      "Corbett the Grand caters a wide range of functions and events – be it a gala dinner, intimate gathering, weddings or anniversaries. The largest pillar less hall of 4200 sq.ft can seat 350 guests with a stage & dance floor. Our gardens provides an ideal setting for your Mehendi & Sagan ceremonies and reception. As no couple is the same, no wedding is either, so we are here to help your dream wedding come to fruition. Our wedding packages are designed to make it easy for you to choose your own theme and tailor to your individual taste. The advantage of planning your wedding at Corbett the Grand is that everything you need is here. Selecting Corbett the Grand as your wedding venue, you can be fully confident of enjoying our expertise, experience, care & support in planning your event.",
      "ONLY ! TRULY ! GRAND !",
    ],
    images: [
      "/gallery/img1.webp",
      "/gallery/img2.webp",
      "/gallery/img3.webp",
      "/gallery/img4.webp",
      "/gallery/img6.webp",
    ],
    cta: { label: "Inquire now", href: contact.WhatsappCta },
  },

  weddingServicesData: {
    title: "<i>Featured Wedding Services</i>",
    cta: { label: "Inquire now", href: contact.WhatsappCta },
    facilities: [
      {
        alt: "DECORATIONS",
        src: "/wedding-services/decorations.png",
      },
      {
        alt: "HOSPITALITY",
        src: "/wedding-services/hospitality.png",
      },
      {
        alt: "ENTERTAINMENT",
        src: "/wedding-services/entertainment.png",
      },
      {
        alt: "PHOTOGRAPHY",
        src: "/wedding-services/photography.png",
      },
      {
        alt: "WEDDING MENU",
        src: "/wedding-services/wedding-menu.png",
      },
      {
        alt: "PARKING",
        src: "/wedding-services/parking.png",
      },
    ],
  },

  roomsData: {
    title: "<i>The Rooms & Cottages</i>",
    subtitle: "<i>PREMIUM STAYS FOR YOUR WEDDING GATHERING</i>",
    rooms: [
      {
        images: [
          "/superior/IMG-20251205-WA0161.webp",
          "/superior/IMG-20251205-WA0165.webp",
          "/superior/IMG-20251205-WA0185.webp",
          "/superior/IMG-20251205-WA0189.webp",
          "/superior/IMG-20251205-WA0223.webp",
        ],
        name: "Superior Rooms",
        size: "480 sq. ft.",
        description:
          "Our Superior Rooms offer a refined blend of contemporary comfort and natural serenity, featuring spacious interiors with private balconies that overlook lush garden landscapes. Thoughtfully designed for relaxation and functionality, these 390 sq. ft. rooms provide a calm retreat—ideal for unwinding after a day of exploration or enjoying quiet moments immersed in nature’s tranquility.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: contact.WhatsappCta },
      },
      {
        images: [
          "/classic/DSC_9214.webp",
          "/classic/DSC_9219.webp",
          "/classic/DSC_9221.webp",
          "/classic/DSC_9223.webp",
          "/classic/DSC_9228.webp",
          "/classic/DSC_9236.webp",
          "/classic/DSC_9244.webp",
          "/classic/DSC_9248.webp",
        ],
        name: "Classic Cottages",
        size: "480 sq. ft.",
        description:
          "Our Classic Cottages offer a seamless blend of plush interiors and private open sit-outs overlooking serene garden views, creating an elegant indoor–outdoor experience. Thoughtfully designed for complete privacy, these cottages are nestled amid rustic surroundings and lush greenery—perfect for unwinding after a jungle safari or enjoying a romantic candlelight evening curated by our butlers",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: contact.WhatsappCta },
      },
      {
        images: [
          "/premium-cottages/Classic-Cottage.webp",
          "/premium-cottages/Classic-Cottage-2.webp",
          "/premium-cottages/Classic-Cottage-3.webp",
          "/premium-cottages/Classic-Cottage-4.webp",
        ],
        name: "Premium Cottages",
        size: "480 sq. ft.",
        description:
          "Our Premium Cottages elevate the stay experience with expansive interiors and uninterrupted pool-facing views, creating a vibrant yet indulgent ambiance. Designed with sophisticated furnishings and refined detailing, these spacious retreats are ideal for guests seeking upscale comfort—whether lounging by the pool or enjoying relaxed evenings in a stylish, resort-inspired setting.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: contact.WhatsappCta },
      },
      {
        images: ["/Plunge/pool.png", "/Plunge/Plunge.jpeg"],
        name: "Plunge Pool Cottages",
        size: "700 sq. ft.",
        description:
          "Our Plunge Pool Cottages redefine luxury and seclusion, offering standalone accommodations with a private plunge pool and exclusive sun deck. Designed for intimate escapes, these 470 sq. ft. cottages combine spacious, high-end interiors with complete privacy—perfect for honeymooners and couples seeking a serene, personalized retreat immersed in nature.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: contact.WhatsappCta },
      },
    ],
  },
};
