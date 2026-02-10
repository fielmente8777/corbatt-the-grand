import { RoomsTypes } from "@/@types/type";
import RoomsCard from "@/components/cards/RoomsCard";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";

const Rooms: React.FC<RoomsTypes> = ({ title, subtitle, rooms }) => {
  return (
    <SectionWithContainer containerClassName="md:space-y-12 space-y-8">
        <SectionHeading title={title} subTitle={subtitle} textCenter line />
        <div className="space-y-10">
          {rooms.map((room, index) => (
            <RoomsCard key={index} {...room} index={index} />
          ))}
        </div>
    </SectionWithContainer>
  );
};

export default Rooms;
