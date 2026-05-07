import { FacilitiesTypes } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import FacilitiesSlider from "@/components/sliders/FacilitiesSlider";
import { SectionHeading } from "@/components/typography";

const Facilities: React.FC<FacilitiesTypes> = ({
  title,
  subTitle,
  facilities,
  cta,
}) => {
  return (
    <SectionWithContainer containerClassName="md:space-y-12 space-y-8">
      <SectionHeading title={title} subTitle={subTitle} textCenter line />
      <FacilitiesSlider facilities={facilities} />
      <LinkButton
        href={cta.href}
        label={cta.label}
        className="bg-secondary text-primary w-fit rounded-full gap-6 mx-auto"
      />
    </SectionWithContainer>
  );
};

export default Facilities;
