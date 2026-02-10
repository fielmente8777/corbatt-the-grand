import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";

interface Props {
  logo: string;
  title: string;
  description: string[];
  cta: {
    label: string;
    href: string;
  };
}
const WhoWeAre: React.FC<Props> = ({ title, description, cta }) => {
  return (
    <SectionWithContainer containerClassName="space-y-8">
      <SectionHeading title={title} textCenter level={1} line logo />
      <div className="flex flex-col gap-4 items-center max-w-5xl mx-auto">
        {description.map((item, index) => (
          <p className="text-center" key={index}>
            {item}
          </p>
        ))}

        <LinkButton
          href={cta.href}
          label={cta.label}
          className="bg-primary text-secondary w-fit rounded-full gap-6"
        />
      </div>
    </SectionWithContainer>
  );
};

export default WhoWeAre;
