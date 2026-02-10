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

  aboutData: {
    logo: "/logo2.png",
    title: "<i>Who We Are</i>",
    description: [
      "Nestled in the foothills of Kumaon, Corbett The Grand draws inspiration from the scale and spirit of Corbett National Park. Founded in 2016, our resort reflects a deep respect for the region’s culture, landscape, and ecological heritage.",
      "Set across 20+ acres of landscaped gardens, paddy fields, and mango and lychee orchards, the resort offers over 150 plush cottages and rooms — where understated luxury meets nature, purpose, and timeless serenity.",
    ],
    cta: {
      label: "Book Now",
      href: "#booking",
    },
  },

  roomsData: {
    title: "<i>The Rooms & Cottages</i>",
    subtitle: "<i>Where Comfort Meets Luxury</i>",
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
          "Our Classic Cottages offer unmatched luxury with private open spaces that blend elegant interiors with airy outdoor sit-outs. Thoughtfully designed for complete privacy, each 480 sq. ft. cottage is set amidst rustic surroundings, creating a serene retreat after a jungle safari.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: "#booking" },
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
          "Our Classic Cottages offer a seamless blend of plush interiors and private open sit-outs, creating an elegant indoor–outdoor experience. Thoughtfully designed for complete privacy, the 480 sq. ft. cottages are set amid rustic surroundings—perfect for unwinding after a jungle safari or enjoying a romantic poolside candlelight dinner curated by our butlers.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: "#booking" },
      },
      // {
      //   images: [""],
      //   name: "Premium Cottages",
      //   size: "480 sq. ft.",
      //   description:
      //     "Our Classic Cottages blend refined interiors with private open sit-outs, creating a seamless indoor–outdoor retreat. Spread across 480 sq. ft. and thoughtfully spaced for complete privacy, they offer rustic charm, serene open spaces, and the perfect setting to unwind after a jungle safari or enjoy a romantic poolside candlelight dinner curated by our butlers.",
      //   amenities: [
      //     { name: "Tea/Coffee Maker", icon: <Coffee /> },
      //     { name: "Plunge Pool", icon: <PlungePool /> },
      //     { name: "Spa", icon: <Spa /> },
      //     { name: "Television", icon: <Television /> },
      //     { name: "Mini Bar", icon: <MiniBar /> },
      //     { name: "Electronic Safe", icon: <ElectronicSafe /> },
      //   ],
      //   cta: { label: "Book Now", href: "#booking" },
      // },
      {
        images: [
          "/Plunge/pool.png",
          "/Plunge/Plunge.jpeg",
        ],
        name: "Plunge Pool Cottages",
        size: "700 sq. ft.",
        description:
          "Our Luxury 1-Bedroom Villas offer 700 sq. ft. of exclusive space, designed for complete privacy and effortless indulgence with in-room check-in and personalized hospitality. Each villa features premium furnishings, a private sit-out, plunge pool, exclusive gardens, valet service, mood lighting, and king-size comforts. Seamlessly blending indoors and outdoors, the villas invite you to unwind amid starlit skies, jungle sounds, and tranquil forest views.",
        amenities: [
          { name: "Tea/Coffee Maker", icon: <Coffee /> },
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Book Now", href: "#booking" },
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
      href: "#booking",
    },
  },

  testimonialData: {
    title: "<i>Guest Experiences</i>",
    src: "/testimonial.jpg",
    cta: {
      label: "Book Now",
      href: "#booking",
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
