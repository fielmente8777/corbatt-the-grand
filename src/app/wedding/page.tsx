import VideoBanner from "@/components/Banner/VideoBanner";
import Form2 from "@/components/forms/Form2";
import { Container, Section } from "@/components/sectionComponants";
import SlidingTitle from "@/components/sliders/SlidingTitle";
import { Metadata } from "next";
import { corbettLandingData } from "../(home)/components/LandingPageData";
import Partners from "../(home)/components/Partners";
import Rooms from "../(home)/components/Rooms";
import AboutWedding from "./components/AboutWedding";
import { corbettWeddingData } from "./components/corbettWeddingData";
import Curated from "./components/Curated";
import Faq from "./components/Faq";
import Intro from "./components/Intro";
// New hero (form above the fold) - turned off for now, old video banner is used below.
// import WeddingHero from "./components/WeddingHero";
import {
  GuestExperiences,
  RealWeddings,
  WeddingClosingCta,
  WeddingFunctions,
  WeddingUsps,
  WeddingVenues,
} from "./components/WeddingSections";

export const metadata: Metadata = {
  title:
    "Luxury Destination Weddings in Jim Corbett | Corbett The Grand, Ramnagar",
  description:
    "Host your dream destination wedding in Jim Corbett at Corbett The Grand, Ramnagar. 150+ cottages & rooms, four lawns for up to 2,000 guests, a 4,200 sq. ft. pillar-less banquet hall, curated wedding packages & premium hospitality.",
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
      "Host your dream destination wedding in Jim Corbett at Corbett The Grand, Ramnagar. 150+ cottages & rooms, four lawns for up to 2,000 guests, a 4,200 sq. ft. pillar-less banquet hall, curated wedding packages & premium hospitality.",
  },
};

export default function WeddingPage() {
  return (
    <main>
      
      {/* <WeddingHero /> */}
      <VideoBanner {...corbettWeddingData.bannerData} />
      {/* id="enquire": all "Inquire now" buttons on this page scroll to this form */}
      <Section id="enquire" className="scroll-mt-6">
        <Container>
          <h2 className="text-secondary text-center md:text-3xl text-2xl uppercase mb-6">
            Enjoy a 10% Discount on WEDDING BOOKINGS! Limited DATES AvailablE!
          </h2>
        </Container>
        <Container className="md:rounded-3xl md:shadow-xl md:p-5 bg-primary max-md:py-4">
          <Form2 rounded singleDate formName="landing-wedding" />
        </Container>
      </Section>
      {/*
      <Gallery {...corbettWeddingData.gallery} />
      <WeddingServices {...corbettWeddingData.weddingServicesData} /> */}
      <WeddingUsps {...corbettWeddingData.uspData} />
      <Intro {...corbettWeddingData.introData} />
      <SlidingTitle items={corbettWeddingData.highlightData.items} />
      <WeddingVenues {...corbettWeddingData.venuesData} />
      <RealWeddings {...corbettWeddingData.realWeddingsData} />
      <WeddingFunctions {...corbettWeddingData.functionsData} />
      <AboutWedding {...corbettWeddingData.aboutWedding} />
      <GuestExperiences {...corbettWeddingData.guestExperiencesData} />
      <Curated {...corbettWeddingData.curatedData} />
      <Rooms {...corbettWeddingData.roomsData} />
      <Partners partners={corbettLandingData.partners.cards} />
      <Faq {...corbettWeddingData.faqData} />
      <WeddingClosingCta {...corbettWeddingData.closingCtaData} />
    </main>
  );
}
