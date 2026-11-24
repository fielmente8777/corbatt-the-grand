import { SocialLinks } from "@/components/footer/footerdata";
import { contact } from "@/utils/constent";
import {
  Coffee,
  ElectronicSafe,
  MiniBar,
  PlungePool,
  Spa,
  Television,
} from "@/utils/roomAmenitiesIcon";

// Every wedding CTA opens the enquiry form at the top of the page
// (WhatsApp stays available through the floating button).
export const ENQUIRE_HREF = "#enquire";

export const corbettWeddingData = {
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

  aboutWedding: {
    title: "Where WEDDINGS Come Alive",
    images: [
      "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/IMG_6925.MOV",
      "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/Wedding-Video.mp4",
      "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/Haldi-Reel-Corbett-grand.mp4",
    ],
    description:
      "Celebrate your love in a setting as beautiful as your story. Book your dream wedding with us today.",
    cta: { label: "Inquire now", href: ENQUIRE_HREF },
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
    cta: { label: "Inquire now", href: ENQUIRE_HREF },
  },

  uspData: {
    title: "Why Couples Choose Corbett The Grand",
    subtitle:
      "One of the largest wedding resorts in the Corbett region, with everything for a multi-day celebration on a single private estate in Ramnagar.",
    stats: [
      { value: "20+", label: "Acres", note: "Landscaped gardens & orchards" },
      { value: "150+", label: "Cottages & Rooms", note: "Host your whole guest list" },
      { value: "2,000", label: "Guests", note: "Across lawns & banquets" },
      { value: "4", label: "Scenic Lawns", note: "For Mehendi, Sangeet & receptions" },
      { value: "4", label: "AC Banquet Spaces", note: "Opening out to the pool & gardens" },
      { value: "4,200", label: "Sq. ft. Pillar-less Hall", note: "Seats 350 with stage & dance floor" },
      { value: "3", label: "Multi-cuisine Restaurants", note: "In-house curated wedding menus" },
      { value: "2", label: "Swimming Pools", note: "Perfect for Haldi & pool parties" },
    ],
  },

  venuesData: {
    title: "Venues for Every Ceremony",
    subtitle:
      "Indoor and outdoor spaces across the estate, so every function gets its own setting and nothing has to be rushed.",
    venues: [
      {
        name: "The Grand Lawns",
        capacity: "Up to 2,000 guests",
        description:
          "Four scenic, landscaped lawns for grand receptions under the stars, with chandeliers, fairy-light canopies and live counters set up by our décor partners.",
        bestFor: ["Reception", "Sangeet", "Mehendi", "Cocktail night"],
        image: "/wedding/real/lawn-chandeliers.webp",
      },
      {
        name: "Pillar-less Banquet Hall",
        capacity: "Seats 350",
        description:
          "Our largest air-conditioned hall spans 4,200 sq. ft. with no pillars, a dedicated stage and a dance floor: weather-proof elegance for pheras, sangeet or a gala dinner.",
        bestFor: ["Pheras", "Sangeet", "Gala dinner", "Engagement"],
        image: "/wedding/real/banquet-stage.webp",
      },
      {
        name: "Poolside & Gardens",
        capacity: "Intimate to mid-size",
        description:
          "Banquet spaces open straight out to the pool and gardens, ideal for a colourful Haldi, a daytime Mehendi or a relaxed post-wedding brunch.",
        bestFor: ["Haldi", "Mehendi", "Pool party", "Brunch"],
        image: "/facilities/swimming_f.jpg",
      },
    ],
    cta: { label: "Inquire now", href: ENQUIRE_HREF },
  },

  realWeddingsData: {
    title: "Real Celebrations at Corbett The Grand",
    subtitle:
      "Recent wedding set-ups at the resort: floral entrances, chandelier-lit lawns and themed banquet stages.",
    images: [
      { src: "/wedding/real/floral-entrance.webp", alt: "Floral entrance tunnel", wide: true },
      { src: "/wedding/real/corbett-theme-decor.webp", alt: "Corbett-themed décor", tall: true },
      { src: "/wedding/real/banquet-stage.webp", alt: "Banquet stage with chandeliers" },
      { src: "/wedding/real/lawn-reception.webp", alt: "Reception on the lawns" },
      { src: "/wedding/real/lawn-cocktail-bar.webp", alt: "Cocktail bar under the stars" },
      { src: "/wedding/real/banquet-entrance.webp", alt: "Banquet hall entrance" },
      { src: "/wedding/real/aerial-lawn-wedding.webp", alt: "Aerial view of a lawn wedding", wide: true },
      { src: "/wedding/real/lawn-chandeliers.webp", alt: "Chandelier canopy on the lawn", wide: true },
    ],
  },

  functionsData: {
    title: "Every Function, One Destination",
    subtitle:
      "Plan the whole wedding weekend on one estate. Your guests stay, celebrate and dine without ever needing to travel between venues.",
    functions: [
      {
        name: "Engagement & Roka",
        venue: "Banquet hall or garden",
        description: "An elegant start to the festivities, indoors or under the open sky.",
      },
      {
        name: "Haldi",
        venue: "Poolside & gardens",
        description: "A bright, playful morning by the pool, with easy changing and showers in your rooms nearby.",
      },
      {
        name: "Mehendi",
        venue: "Gardens & lawns",
        description: "Relaxed afternoon celebrations amid landscaped gardens, with music and live counters.",
      },
      {
        name: "Sangeet & Cocktail",
        venue: "Pillar-less hall or lawns",
        description: "Stage, dance floor and lighting ready for performances and a late night of celebration.",
      },
      {
        name: "Wedding & Pheras",
        venue: "Lawns or banquet hall",
        description: "Theme-based mandap and décor designed with professional decorators to bring your vision to life.",
      },
      {
        name: "Reception & Brunch",
        venue: "Grand lawns",
        description: "Host up to 2,000 guests for the reception, then a leisurely post-wedding brunch for family.",
      },
    ],
    cta: { label: "Inquire now", href: ENQUIRE_HREF },
  },

  guestExperiencesData: {
    title: "More Than a Venue for Your Guests",
    subtitle:
      "Keep every age group entertained between ceremonies, all within the resort.",
    items: [
      { name: "Swimming Pools", image: "/facilities/swimming_f.jpg" },
      { name: "Spa", image: "/facilities/spa_f.jpg" },
      { name: "Jacuzzi", image: "/facilities/jacuzzi_f.jpg" },
      { name: "Discotheque", image: "/facilities/discotheq_f.jpg" },
      { name: "Mini Theatre", image: "/facilities/minitheater_f.jpg" },
      { name: "Rain Dance", image: "/facilities/raindance_f.jpg" },
      { name: "Boating", image: "/facilities/boting_f.jpg" },
      { name: "Indoor Games", image: "/facilities/indoor_f.jpg" },
    ],
  },

  closingCtaData: {
    title: "Your Grand Wedding Starts Here",
    description:
      "Share your dates and guest count. Our wedding team will send venue options, packages and availability. Enjoy 10% off on wedding bookings for limited dates.",
    image: "/wedding/real/floral-tunnel.webp",
    primaryCta: { label: "Inquire now", href: ENQUIRE_HREF },
    callLabel: "Call " + contact.phone[0],
    callHref: "tel:" + contact.phone[0].replace(/\s+/g, ""),
  },

  introData: {
    title: "Grand Weddings at Corbett The Grand",
    description: [
      "Weddings are beautiful with stunning landscapes, soothing weather, a lush garden setting for your ceremony and a warm reception room. Corbett the Grand is the ideal choice for your destination wedding. Spread across 20+ acres of landscaped gardens, paddy fields and mango and lychee orchards, Corbett The Grand brings your entire celebration together in one place: 150+ cottages and rooms for your guests, four scenic lawns, four air-conditioned banquet spaces opening out to the pool and gardens, and room to host up to 2,000 guests.",
    ],
    image: "/home/aboutus.jpg",
    images: [
      "/wedding/img-1.jpg",
      "/wedding/img-2.jpg",
      "/wedding/img-3.jpg",
      "/wedding/img-4.jpg",
      "/wedding/img-5.jpg",
    ],
    video: {
      src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/corbatt-the-grand/Haldi-Reel-Corbett-grand.mp4",
      poster: "/wedding/poster.png",
    },
    link: {
      label: "INQUIRE NOW",
      href: ENQUIRE_HREF,
    },
  },

  weddingServicesData: {
    title: "<i>Featured Wedding Services</i>",
    cta: { label: "Inquire now", href: ENQUIRE_HREF },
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

  highlightData: {
    items: [
      "150+ Cottages & Rooms",
      "Up to 2,000 Guests",
      "4 Scenic Lawns",
      "4,200 sq. ft. Pillar-less Hall",
      "20+ Acres of Gardens",
      "Since 2016",
    ],
  },

  curatedData: {
    title: "Your Dream Wedding, Perfectly Curated",
    description: [
      "Every wedding should be as unique as your love. At Corbett The Grand, personalize every detail with curated packages and enjoy a seamless, all-in-one celebration, from stunning vows to elegant bridal suites.",
    ],
    images: [
      // "/wedding/curated-1.png",
      // "/wedding/curated-2.png",
      "/wedding/new-weding/Rectangle-34624282.png",
      "/wedding/new-weding/Rectangle-34624285.png",
      "/wedding/new-weding/Rectangle-34624283.png",
      "/wedding/new-weding/Rectangle-34624288.png",
      "/wedding/new-weding/Rectangle-34624284.png",
      "/wedding/new-weding/Rectangle-34624289.png",
      "/wedding/new-weding/Rectangle-34624286.png",
      "/wedding/new-weding/Rectangle-34624290.png",
      "/wedding/new-weding/Rectangle-34624287.png",
      "/wedding/new-weding/Rectangle-34624291.png",
    ],
    link: {
      label: "INQUIRE NOW",
      href: ENQUIRE_HREF,
    },
  },

  roomsData: {
    title: "EXPLORE OUR Rooms & Cottages",
    subtitle: "<i>PREMIUM STAYS FOR YOUR WEDDING GATHERING</i>",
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
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Check availability", href: ENQUIRE_HREF },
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
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Check availability", href: ENQUIRE_HREF },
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
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Check availability", href: ENQUIRE_HREF },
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
          { name: "Plunge Pool", icon: <PlungePool /> },
          { name: "Spa", icon: <Spa /> },
          { name: "Television", icon: <Television /> },
          { name: "Mini Bar", icon: <MiniBar /> },
          { name: "Electronic Safe", icon: <ElectronicSafe /> },
        ],
        cta: { label: "Check availability", href: ENQUIRE_HREF },
      },
    ],
  },

  faqData: {
    title: "Frequently Asked Questions",
    img: "/wedding/faq.png",
    items: [
      {
        question:
          "What types of wedding functions can be hosted at Corbett The Grand?",
        answer:
          "We host all wedding-related celebrations including engagements, Mehendi, Sagan, Haldi, weddings, receptions, and post-wedding brunches.",
      },
      {
        question: "What is the guest accommodation capacity?",
        answer:
          "Corbett The Grand comfortably accommodates up to 150+ rooms for guests, making it ideal for destination weddings.",
      },
      {
        question: "What is the maximum capacity for wedding events?",
        answer:
          "Our venues can host up to 2,000 seated guests for grand celebrations, along with elegant indoor and outdoor options.",
      },
      {
        question: "Do you offer indoor and outdoor wedding venues?",
        answer:
          "Yes, we offer pillar-less banquet halls, beautifully landscaped lawns, and gardens for both indoor and outdoor ceremonies.",
      },
      {
        question: "Are customized wedding packages available?",
        answer:
          "Absolutely. Our wedding packages are fully customizable to match your theme, preferences, and budget.",
      },
      {
        question: "Do you provide decor and theme planning services?",
        answer:
          "Yes, we offer the latest theme-based décor and work closely with professional decorators to bring your vision to life.",
      },
      {
        question: "Is in-house catering available?",
        answer:
          "Yes, we offer a wide range of curated menus with multi-cuisine options tailored to your event.",
      },
      {
        question: "Is ample parking available for guests?",
        answer:
          "Yes, we provide abundant free parking on site for the convenience of your guests.",
      },
      {
        question: "Do you provide bridal suites?",
        answer:
          "Yes, we offer elegant bridal suites with dedicated beauty stations and spacious interiors for pre-ceremony preparations.",
      },
      {
        question: "Can the property be booked exclusively for weddings?",
        answer:
          "Exclusive buyouts can be arranged based on availability and event requirements.",
      },
    ],
  },
};
