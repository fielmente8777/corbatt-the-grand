import Banner from "@/components/Banner/Banner";
import { landingPageData } from "./components/LandingPageData";
import Testimonials from "./components/Testimonials";
import WhoWeAre from "./components/whoWeAre";
import OnlinePlatforms from "./components/OnlinePlatforms";

export default function Home() {
  return (
    <main className="bg-background">
      {/* <Banner {...landingPageData.bannerData} /> */}
      <WhoWeAre />


      <OnlinePlatforms {...landingPageData.onlinePlatforms} />
      {/* <AboutSection {...landingPageData.aboutData} /> */}
      {/* <OurClient {...landingPageData.clientsData} /> */}
      {/* <SlidingTitle titles={landingPageData.title} /> */}
      {/* <WhyPartner {...landingPageData.whyPartnerData} /> */}
      {/* <AiSolution {...landingPageData.aiSolutionData} /> */}
      {/* <Milestone {...landingPageData.milestoneData} /> */}
      {/* <OurTeam {...landingPageData.teamData} /> */}
      <Testimonials {...landingPageData.testimonialData} />
    </main>
  );
}

// https://www.figma.com/design/ojbgVWIJOMdZ75iiUiJ38w/Corbett-The-Grand?node-id=1-3&t=MxpSOLc1rAeZrX4W-0