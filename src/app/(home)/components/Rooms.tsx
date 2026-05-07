import { RoomsTypes } from "@/@types/type";
import RoomsCard from "@/components/cards/RoomsCard";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";

const Rooms: React.FC<RoomsTypes> = ({ title, rooms }) => {
  return (
    <SectionWithContainer sectionClassName="bg-primary" containerClassName="md:space-y-12 space-y-8">
        <SectionHeading title={title} textCenter titleColor="white" />
        <div className="space-y-10 grid md:grid-cols-2 grid-cols-1 gap-8 max-w-7xl mx-auto">
          {rooms.map((room, index) => (
            <RoomsCard key={index} {...room} index={index} />
          ))}
        </div>
    </SectionWithContainer>
  );
};

export default Rooms;
