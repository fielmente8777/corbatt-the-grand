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
          <h2 className="text-secondary text-center md:text-3xl text-2xl uppercase mb-6">
            Enjoy a 10% Discount on your stay! Limited Rooms Available.
          </h2>
        </Container>
        <Container className="md:rounded-3xl md:shadow-xl md:p-5 bg-primary max-md:py-4">
          <Form2 rounded singleDate />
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
