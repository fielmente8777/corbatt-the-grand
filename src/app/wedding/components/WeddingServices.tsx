import { WeddingServicesTypes } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import WeddingSlider from "@/components/sliders/WeddingSlider";
import { SectionHeading } from "@/components/typography";

const WeddingServices: React.FC<WeddingServicesTypes> = ({
  title,
  cta,
  facilities,
}) => {
  return (
    <SectionWithContainer containerClassName="md:space-y-16 space-y-6">
      <SectionHeading title={title} textCenter line />
      <WeddingSlider cards={facilities} />
      <LinkButton
        href={cta.href}
        label={cta.label}
        className="mx-auto text-secondary bg-primary"
      />
    </SectionWithContainer>
  );
};

export default WeddingServices;
