import { SocialLinks } from "@/components/footer/footerdata";
import { contact } from "@/utils/constent";
import {
  AdventureActivitiesIcon,
  BoatingIcon,
  ConferenceHallIcon,
  DiscothequeIcon,
  IndoorKidPlayZoneIcon,
  JacuzziIcon,
  MiniTheatreIcon,
  OutdoorKidsZoneIcon,
  PartyLawnsIcon,
  RainDanceIcon,
  SpaIcon,
  SwimmingPoolIcon,
} from "@/utils/experiences";
import { Booking, Cleartrip, Makemytrip, Tripadvisor } from "@/utils/icons";
import {
  Coffee,
  ElectronicSafe,
  MiniBar,
  PlungePool,
  Spa,
  Television,
} from "@/utils/roomAmenitiesIcon";

export const corbettLandingData = {
  bannerData: {
    video: {
      src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/Property+Full+Video+(1).mp4",
      poster: "/bnr.webp",
    },
    SocialLinks,
    actions: [
      {
        label: "Call:" + contact.phone[0],
        href: "tel:" + contact.phone[0].replace(/\s+/g, ""),
      },
    ],
  },

  aboutData: {
    title: "ABOUT US",
    description: [
      "Nestled in the foothills of Kumaon, Corbett The Grand draws inspiration from the scale and spirit of Corbett National Park. Founded in 2016, our resort reflects a deep respect for the region’s culture, landscape, and ecological heritage.",
      "Set across 20+ acres of landscaped gardens, paddy fields, and mango and lychee orchards, the resort offers over 150 plush cottages and rooms, where understated luxury meets nature, purpose, and timeless serenity.",
    ],
    image: "/home/aboutus.jpg",
    video: {
      src: "/view.mp4",
      poster: "/home/intro-2.png",
    },
    link: {
      label: "BOOK NOW",
      href: contact.WhatsappCta,
    },
  },

  partners: {
    cards: [
      {
        title: "4.9/5",
        src: "/partners/tripadvisor.png",
        icon: <Tripadvisor />,
      },
      {
        title: "9.2/10",
        src: "/partners/booking.png",
        icon: <Booking />,
      },
      {
        title: "4.6/5",
        src: "/partners/makemytrip.png",
        icon: <Makemytrip />,
      },
      {
        title: "4.5/5",
        src: "/partners/cleartrip.png",
        icon: <Cleartrip />,
      },
    ],
  },

  // aboutData: {
  //   logo: "/logo2.png",
  //   title: "<i>Who We Are</i>",
  //   description: [
  //     "Nestled in the foothills of Kumaon, Corbett The Grand draws inspiration from the scale and spirit of Corbett National Park. Founded in 2016, our resort reflects a deep respect for the region’s culture, landscape, and ecological heritage.",
  //     "Set across 20+ acres of landscaped gardens, paddy fields, and mango and lychee orchards, the resort offers over 150 plush cottages and rooms — where understated luxury meets nature, purpose, and timeless serenity.",
  //   ],
  //   cta: {
  //     label: "Book Now",
  //     href: contact.WhatsappCta,
  //   },
  // },

  roomsData: {
    title: "EXPLORE OUR Rooms & Cottages",
    subtitle: "<i>Where Comfort Meets Luxury</i>",
    rooms: [
      {
        images: [
          "/superior-rooms/IMG_8024-1.webp",
          "/superior-rooms/IMG_8027-1.webp",
          "/superior-rooms/IMG_8092-1.webp",
          "/superior-rooms/IMG_8093-1.webp",
          "/superior-rooms/IMG_8094-1.webp",
          "/superior-rooms/Superior-Room-1-1.webp",
          "/superior-rooms/Superior-Room-5-1.webp",
          "/superior-rooms/IMG_8097-1.webp",
        ],
        name: "Superior Rooms",
        size: "480 sq. ft.",
        description:
          "Our Superior Rooms offer a refined blend of contemporary comfort and natural serenity, featuring spacious interiors with private balconies that overlook lush garden landscapes. Thoughtfully designed for relaxation and functionality, these 390 sq. ft. rooms provide a calm retreat—ideal for unwinding after a day of exploration or enjoying quiet moments immersed in nature’s tranquility.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          // { name: "Plunge Pool", icon: <PlungePool /> },
          // { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: contact.WhatsappCta },
      },
      {
        images: [
          "/classic-cottages/Classic-cottage-4-1.webp",
          "/classic-cottages/Classic-cottage-6-1.webp",
          "/classic-cottages/Classic-cottages-2-1.webp",
          "/classic-cottages/Classic-cottages-3-1.webp",
          "/classic-cottages/Classic-cottages-3-2.webp",
          "/classic-cottages/DSC_9236-1.webp",
          "/classic-cottages/IMG_8035-1.webp",
          "/classic-cottages/IMG_8043-1.webp",
          "/classic-cottages/IMG_8050-1.webp",
          "/classic-cottages/IMG_8077-1.webp",
          "/classic-cottages/IMG_8060-1.webp",
          "/classic-cottages/IMG_8065-1.webp",
          "/classic-cottages/IMG_8057-1.webp",
          "/classic-cottages/IMG_8079-1.webp",
          "/classic-cottages/IMG_8082-1.webp",
          "/classic-cottages/IMG_8085-1.webp",
          "/classic-cottages/IMG_8033-1.webp",
        ],
        name: "Classic Cottages",
        size: "480 sq. ft.",
        description:
          "Our Classic Cottages offer a seamless blend of plush interiors and private open sit-outs overlooking serene garden views, creating an elegant indoor–outdoor experience. Thoughtfully designed for complete privacy, these cottages are nestled amid rustic surroundings and lush greenery—perfect for unwinding after a jungle safari or enjoying a romantic candlelight evening curated by our butlers",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          // { name: "Plunge Pool", icon: <PlungePool /> },
          // { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: contact.WhatsappCta },
      },
      {
        images: [
          "/premium-cottages/IMG_8109-1.webp",
          "/premium-cottages/IMG_8114-1.webp",
          "/premium-cottages/IMG_8116-1.webp",
          "/premium-cottages/IMG_8118-1.webp",
          "/premium-cottages/IMG_8120-1.webp",
          "/premium-cottages/IMG_8125-1.webp",
          "/premium-cottages/IMG_8142-1.webp",
          "/premium-cottages/WhatsApp-Image-2025-03-13-at-17.52.22-1.webp",
          "/premium-cottages/IMG-20250307-WA0059-1.webp",
          "/premium-cottages/IMG-20250402-WA0072-1.webp",
        ],
        name: "Premium Cottages",
        size: "480 sq. ft.",
        description:
          "Our Premium Cottages elevate the stay experience with expansive interiors and uninterrupted pool-facing views, creating a vibrant yet indulgent ambiance. Designed with sophisticated furnishings and refined detailing, these spacious retreats are ideal for guests seeking upscale comfort—whether lounging by the pool or enjoying relaxed evenings in a stylish, resort-inspired setting.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          // { name: "Plunge Pool", icon: <PlungePool /> },
          // { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: contact.WhatsappCta },
      },
      {
        images: [
          "/plunge-pool-cottages/IMG_8200-1.webp",
          "/plunge-pool-cottages/IMG_8204-1.webp",
          "/plunge-pool-cottages/IMG_8185-1.webp",
          "/plunge-pool-cottages/IMG_8193-1.webp",
          "/plunge-pool-cottages/IMG_8194-1.webp",
        ],
        name: "Plunge Pool Cottages",
        size: "700 sq. ft.",
        description:
          "Our Plunge Pool Cottages redefine luxury and seclusion, offering standalone accommodations with a private plunge pool and exclusive sun deck. Designed for intimate escapes, these 470 sq. ft. cottages combine spacious, high-end interiors with complete privacy—perfect for honeymooners and couples seeking a serene, personalized retreat immersed in nature.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          // { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          // { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: contact.WhatsappCta },
      },
    ],
  },

  facilitiesData: {
    title: "<i>Corbett The Grand facilities</i>",
    subTitle: "<i>Thoughtfully Curated Facilities</i>",
    facilities: [
      {
        alt: "Spa",
        src: "/facilities/spa_f.jpg",
      },
      {
        alt: "Discotheque",
        src: "/facilities/discotheq_f.jpg",
      },
      {
        alt: "Adventure Activities",
        src: "/facilities/Adventure_f.jpg",
      },
      {
        alt: "Boating",
        src: "/facilities/boting_f.jpg",
      },
      {
        alt: "Jacuzzi",
        src: "/facilities/jacuzzi_f.jpg",
      },
      {
        alt: "Outdoor Kids Zone",
        src: "/facilities/outdoor_f.jpg",
      },
      {
        alt: "Rain Dance",
        src: "/facilities/raindance_f.jpg",
      },
      {
        alt: "Indoor Kid Play Zone",
        src: "/facilities/indoor_f.jpg",
      },
      {
        alt: "Party Lawns",
        src: "/facilities/parrtylawn_f.jpg",
      },
      {
        alt: "Conference Hall",
        src: "/facilities/confarncehall_f.jpg",
      },
      {
        alt: "Mini Theatre",
        src: "/facilities/minitheater_f.jpg",
      },
      {
        alt: "Swimming Pool",
        src: "/facilities/swimming_f.jpg",
      },
    ],

    cta: {
      label: "Book Now",
      href: contact.WhatsappCta,
    },
  },

  experiencesData: {
    title: "Resort Experiences",
    items: [
      {
        icon: <SpaIcon />,
        title: "SPA",
        description:
          "Relax and rejuvenate with holistic wellness treatments designed to soothe your body and mind in a serene forest setting.",
        images: ["/home/resort-exp/spa-1.png", "/home/Img2.webp"],
      },
      {
        icon: <DiscothequeIcon />,
        images: [
          "/home/resort-exp/discotheque-1.png",
          "/home/resort-exp/discotheque-2.png",
        ],
        title: "Discotheque",
        description:
          "Dance the night away with vibrant music, dazzling lights, and a lively atmosphere at our in-house discotheque.",
      },
      {
        icon: <AdventureActivitiesIcon />,
        images: [
          "/home/resort-exp/adventure-activites-1.png",
          "/home/resort-exp/adventure-activites-2.png",
        ],
        title: "Adventure Activities",
        description:
          "Experience thrilling outdoor adventures including trekking, rope activities, ziplining, and more—perfect for adrenaline seekers..",
      },
      {
        icon: <BoatingIcon />,
        images: [
          "/home/resort-exp/boating-1.png",
          "/home/resort-exp/boating-2.png",
        ],
        title: "Boating",
        description:
          "Enjoy peaceful moments on water with scenic boat rides, surrounded by natural beauty.",
      },
      {
        icon: <JacuzziIcon />,
        images: [
          "/home/resort-exp/jacuzzi-1.png",
          "/home/resort-exp/jacuzzi-2.png",
        ],
        title: "Jacuzzi",
        description:
          "Unwind in a warm, bubbling Jacuzzi—perfect for post-safari relaxation and soothing tired muscles.",
      },
      {
        icon: <OutdoorKidsZoneIcon />,
        images: [
          "/home/resort-exp/outdoor-kids-zone-1.png",
          "/home/resort-exp/outdoor-kids-zone-2.png",
        ],
        title: "Outdoor Kids Zone",
        description:
          "Let your children play freely in our safe and fun-filled outdoor area with slides, swings, and games.",
      },
      {
        icon: <RainDanceIcon />,
        images: [
          "/home/resort-exp/rain-dance-1.png",
          "/home/resort-exp/rain-dance-2.png",
        ],
        title: "Rain Dance",
        description:
          "Groove to upbeat music under artificial rain showers for a splash of fun and excitement.",
      },
      {
        icon: <IndoorKidPlayZoneIcon />,
        images: [
          "/home/resort-exp/indoor-play-zone-1.png",
          "/home/resort-exp/indoor-play-zone-2.png",
        ],
        title: "Indoor Kid Play Zone",
        description:
          "A vibrant indoor space packed with toys, games, and soft play zones to keep your little ones happily engaged.",
      },
      {
        icon: <PartyLawnsIcon />,
        images: [
          "/home/resort-exp/party-lawns-1.png",
          "/home/resort-exp/party-lawns-2.png",
        ],
        title: "Party Lawns",
        description:
          "Spacious, green lawns ideal for weddings, private events, and outdoor celebrations amidst nature.",
      },
      {
        icon: <ConferenceHallIcon />,
        images: [
          "/home/resort-exp/conference-hall-1.png",
          "/home/resort-exp/conference-hall-2.png",
        ],
        title: "Conference Hall",
        description:
          "Modern and well-equipped conference hall, perfect for business meetings, workshops, and corporate retreats.",
      },
      {
        icon: <MiniTheatreIcon />,
        images: [
          "/home/resort-exp/mini-theatre-1.png",
          "/home/resort-exp/mini-theatre-2.png",
        ],
        title: "Mini Theatre",
        description:
          "Enjoy movies or private screenings in our cozy mini theatre equipped with modern audio-visual systems.",
      },
      {
        icon: <SwimmingPoolIcon />,
        images: ["/home/resort-exp/pool-1.png", "/home/resort-exp/pool-2.png"],
        title: "Swimming Pool",
        description:
          "Take a refreshing dip or relax by the poolside with scenic views and peaceful ambiance.",
      },
    ],
    link: {
      label: "BOOK NOW",
      href: contact.WhatsappCta,
    },
  },

  nearbyData: {
    title: "NEARBY ATTRACTIONS",
    description:
      "Iconic destinations and experiences just a short distance from your stay.",

    items: [
      {
        title: "CORBETT JUNGLE SAFARI",
        image: "/home/nearby-1.png",
      },
      {
        title: "CORBETT WATERFALL",
        image: "/home/nearby-2.png",
      },
      {
        title: "HANUMAN DHAM, CHOI",
        image: "/home/nearby-3.png",
      },
      {
        title: "CORBETT JUNGLE SAFARI",
        image: "/home/nearby-1.png",
      },
      {
        title: "CORBETT WATERFALL",
        image: "/home/nearby-2.png",
      },
      {
        title: "HANUMAN DHAM, CHOI",
        image: "/home/nearby-3.png",
      },
    ],
  },

  testimonialData: {
    title: "<i>Guest Experiences</i>",
    src: "/testimonial.jpg",
    cta: {
      label: "Book Now",
      href: contact.WhatsappCta,
    },
    testimonials: [
      {
        name: "Nidhi",
        location: "New Delhi",
        text: "Our stay at Corbett The Grand was truly delightful! The hospitality was exceptional — every staff member went above and beyond to make us feel comfortable and welcomed. The food was delicious with great variety, and every meal felt freshly prepared with care. The location is perfect — surrounded by serene greenery and scenic views that instantly make you feel relaxed. It’s an ideal place to unwind with family while enjoying comfort, nature and warm service. Highly recommended!",
        image: "images/testi-img2.jpg",
      },
      {
        name: "Ashish",
        location: "Noida",
        text: "I had a wonderful stay in the cottage room! The property is beautifully maintained, with lush greenery all around that instantly makes you feel relaxed and connected to nature. The cottage itself was cozy, clean, and well-appointed—perfect for a peaceful getaway. The overall ambiance of the place is serene and luxurious, offering a perfect blend of comfort and natural beauty. Highly recommended for anyone looking to unwind in a green, lavish setting!",
        image: "images/testi-img3.jpg",
      },
      {
        name: "Himanshu",
        location: "Meerut",
        text: "We recently stayed at Corbett The Grand and had an absolutely wonderful experience! The food was exceptionally delicious, offering a variety that pleased every taste bud. Our pool-view room was brilliant, with a perfect blend of comfort and breathtaking scenery. Surrounded by lush greenery, the property is a treat for nature lovers. The kids enjoyed the fun activities, while the discotheque added a lively touch to our evenings. Truly a perfect getaway for families!",
        image: "images/testi-img4.jpg",
      },
      {
        name: "Namrata",
        location: "Gurugram",
        text: "We had a great stay and amazing arrangements for my daughter’s wedding. The team coordinated the events with such considerable number of guests with such spirit. Thanks for their hospitality.",
        image: "images/testi-img1.jpg",
      },
    ],
  },

  contactData: {
    title: "<i>Contact Us</i>",
    address:
      "Vill. Santoshpur Choi, Near Hanuman Dham, Ramnagar – 244715, Uttarakhand, India",
    phones: ["+91 89589 88800", "+91 98710 10068"],
    email: "reservation@corbettthegrand.com",
  },
};
