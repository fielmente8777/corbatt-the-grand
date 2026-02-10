import VideoBanner from "@/components/Banner/VideoBanner";
import Form2 from "@/components/forms/Form2";
import {
  Container,
  SectionWithContainer,
} from "@/components/sectionComponants";
import Facilities from "./components/Facilities";
import { corbettLandingData } from "./components/LandingPageData";
import Partners from "./components/Partners";
import Rooms from "./components/Rooms";
import Testimonials from "./components/Testimonials";
import WhoWeAre from "./components/whoWeAre";

export default function Home() {
  return (
    <main className="bg-background">
      <VideoBanner {...corbettLandingData.bannerData} />
      <SectionWithContainer containerClassName="md:border border-primary md:rounded-4xl">
        <div className="md:rounded-full md:shadow-xl md:py-3 bg-white">
          <Form2 rounded />
        </div>
      </SectionWithContainer>

      <WhoWeAre {...corbettLandingData.aboutData} />
      <Partners partners={corbettLandingData.partners.cards} />
      <Rooms {...corbettLandingData.roomsData} />
      <Facilities {...corbettLandingData.facilitiesData} />
      <Testimonials {...corbettLandingData.testimonialData} />
    </main>
  );
}
