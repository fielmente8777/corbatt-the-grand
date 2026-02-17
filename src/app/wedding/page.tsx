import VideoBanner from "@/components/Banner/VideoBanner";
import Form2 from "@/components/forms/Form2";
import { SectionWithContainer } from "@/components/sectionComponants";
import { corbettWeddingData } from "./components/corbettWeddingData";
import Rooms from "../(home)/components/Rooms";
import AboutWedding from "./components/AboutWedding";
import Gallery from "./components/Gallery";
import WeddingServices from "./components/WeddingServices";
import { Metadata } from "next";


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
      <SectionWithContainer containerClassName="md:border border-primary md:rounded-4xl">
        <div className="md:rounded-full md:shadow-xl md:py-3 bg-white">
          <Form2 rounded singleDate />
        </div>
      </SectionWithContainer>
      <AboutWedding {...corbettWeddingData.aboutWedding} />
      <Gallery {...corbettWeddingData.gallery} />
      <WeddingServices {...corbettWeddingData.weddingServicesData} />
      <Rooms {...corbettWeddingData.roomsData} />
    </main>
  );
}
