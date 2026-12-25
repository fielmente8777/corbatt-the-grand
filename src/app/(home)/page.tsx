import VideoBanner from "@/components/Banner/VideoBanner";
import Form2 from "@/components/forms/Form2";
import NewYearHero from "@/components/newYear/NewYearHero";
import NewYearProgramme from "@/components/newYear/NewYearProgramme";
import { isNewYearSeason } from "@/utils/season";
import type { Metadata } from "next";
import {
  Container,
  Section
} from "@/components/sectionComponants";
import AboutUs from "./components/AboutUs";
import Experiences from "./components/Experiences";
import { corbettLandingData } from "./components/LandingPageData";
import Nearby from "./components/Nearby";
import Partners from "./components/Partners";
import Rooms from "./components/Rooms";
import Testimonials from "./components/Testimonials";

export function generateMetadata(): Metadata {
  if (!isNewYearSeason()) return {}; // falls back to the title in layout.tsx
  return {
    title: "New Year 2027 in Jim Corbett | Corbett The Grand, Ramnagar",
    description:
      "Celebrate New Year in Jim Corbett from 30 December 2026 to 1 January 2027 at Corbett The Grand: live band, DJ, gala buffet dinner and midnight cake cutting in Ramnagar.",
  };
}

export default function Home() {
  const newYear = isNewYearSeason();
  return (
    <main className="">
      {newYear ? (
        <>
          <NewYearHero />
          <NewYearProgramme />
        </>
      ) : (
        <>
      <VideoBanner {...corbettLandingData.bannerData} />
      <Section>
        <Container>
          <h2 className="text-secondary text-center md:text-3xl text-2xl uppercase mb-6">
            Enjoy a 10% Discount on your stay! Limited Rooms Available.
          </h2>
        </Container>
        <Container className="md:rounded-3xl md:shadow-xl md:p-5 bg-primary max-md:py-4">
          {/* a stay needs check-in and check-out, not one "event date" */}
          <Form2 rounded formName="landing-stay" />
        </Container>
      </Section>
        </>
      )}

      <AboutUs {...corbettLandingData.aboutData} />
      <Partners partners={corbettLandingData.partners.cards} />
      <Rooms {...corbettLandingData.roomsData} />
      {/* <Facilities {...corbettLandingData.facilitiesData} /> */}
      <Experiences {...corbettLandingData.experiencesData} />
      <Nearby {...corbettLandingData.nearbyData} />
      <Testimonials {...corbettLandingData.testimonialData} />
    </main>
  );
}
