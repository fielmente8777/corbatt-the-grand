import VideoBanner from "@/components/Banner/VideoBanner";
import Form2 from "@/components/forms/Form2";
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

export default function Home() {
  return (
    <main className="">
      <VideoBanner {...corbettLandingData.bannerData} />
      <Section>
        <Container>
          <h1 className="font-primary text-secondary text-center md:text-4xl text-2xl mb-6">
            Plan your stay in Jim Corbett
          </h1>
        </Container>
        <Container className="md:rounded-3xl md:shadow-xl md:p-5 bg-primary max-md:py-4">
          <Form2 rounded />
        </Container>
      </Section>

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

