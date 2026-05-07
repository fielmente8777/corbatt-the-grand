import VideoBanner from "@/components/Banner/VideoBanner";
import Form2 from "@/components/forms/Form2";
import { SectionWithContainer } from "@/components/sectionComponants";
import { corbettWeddingData } from "./components/corbettWeddingData";
import Rooms from "../(home)/components/Rooms";
import AboutWedding from "./components/AboutWedding";
import Gallery from "./components/Gallery";
import WeddingServices from "./components/WeddingServices";
import { Metadata } from "next";
import Intro from "./components/Intro";
import Curated from "./components/Curated";
import Faq from "./components/Faq";
import Partners from "../(home)/components/Partners";
import { corbettLandingData } from "../(home)/components/LandingPageData";
import SlidingTitle from "@/components/sliders/SlidingTitle";

export const metadata: Metadata = {
  title:
    "Luxury Destination Weddings in Jim Corbett | Corbett The Grand, Ramnagar",
  description:
    "Host your dream destination wedding in Jim Corbett at Corbett The Grand, Ramnagar. 100 luxury rooms, grand lawns for 2000 guests, pillar-less banquet halls, curated wedding packages & premium hospitality.",
  keywords: [
    "destination wedding in Jim Corbett",
    "Corbett wedding resort",
    "luxury wedding venue Uttarakhand",
    "Corbett The Grand wedding",
    "wedding resorts near Ramnagar",
    "Jim Corbett marriage venue",
    "garden wedding Corbett",
  ],
  alternates: {
    canonical: "https://landing.corbettthegrand.com/wedding",
  },
  openGraph: {
    title:
      "Luxury Destination Weddings in Jim Corbett | Corbett The Grand, Ramnagar",
    description:
      "Host your dream destination wedding in Jim Corbett at Corbett The Grand, Ramnagar. 100 luxury rooms, grand lawns for 2000 guests, pillar-less banquet halls, curated wedding packages & premium hospitality.",
  },
};

export default function WeddingPage() {
  return (
    <main>
      <VideoBanner {...corbettWeddingData.bannerData} />
      <SectionWithContainer>
        <h2 className="text-secondary text-center md:text-3xl text-2xl uppercase mb-6">
          Enjoy a 10% Discount on WEDDING BOOKINGS! Limited DATES AvailablE!
        </h2>
        <div className="md:border border-primary md:rounded-4xl">
          <div className="md:rounded-3xl md:shadow-xl md:p-5 bg-primary">
            <Form2 rounded singleDate />
          </div>
        </div>
      </SectionWithContainer>
      {/* 
      <Gallery {...corbettWeddingData.gallery} />
      <WeddingServices {...corbettWeddingData.weddingServicesData} /> */}
      <Intro {...corbettWeddingData.introData} />
      <SlidingTitle items={corbettWeddingData.highlightData.items} />
      <AboutWedding {...corbettWeddingData.aboutWedding} />
      <Curated {...corbettWeddingData.curatedData} />

      <Partners partners={corbettLandingData.partners.cards} />
      <Rooms {...corbettWeddingData.roomsData} />
      <Faq {...corbettWeddingData.faqData} />
    </main>
  );
}
