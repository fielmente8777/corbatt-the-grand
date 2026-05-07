import VideoBanner from "@/components/Banner/VideoBanner";
import Form2 from "@/components/forms/Form2";
import { SectionWithContainer } from "@/components/sectionComponants";
import AboutUs from "./components/AboutUs";
import { corbettLandingData } from "./components/LandingPageData";
import Partners from "./components/Partners";
import Rooms from "./components/Rooms";
import Testimonials from "./components/Testimonials";
import Experiences from "./components/Experiences";
import Nearby from "./components/Nearby";

export default function Home() {
  return (
    <main className="">
      <VideoBanner {...corbettLandingData.bannerData} />
      <SectionWithContainer>
        <h2 className="text-secondary text-center md:text-3xl text-2xl uppercase mb-6">
          Enjoy a 10% Discount on your stay! Limited Rooms Available.
        </h2>
        <div className="md:border border-primary md:rounded-4xl">
          <div className="md:rounded-3xl md:shadow-xl md:p-5 bg-primary">
            <Form2 rounded singleDate />
          </div>
        </div>
      </SectionWithContainer>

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
