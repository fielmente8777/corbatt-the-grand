import { WeddingServicesTypes } from "@/@types/type";
import Image from "next/image";

const FacilityCard: React.FC<WeddingServicesTypes["facilities"][0]> = ({
  alt,
  src,
}) => {
  return (
    <div className="w-full space-y-4 shadow-md bg-white p-6 rounded-md">
      <div className="w-[77.66px] mx-auto relative aspect-square">
        <Image src={src} alt={alt} fill className="object-cover " />
      </div>
      <h3 className="uppercase text-center text-xl">{alt}</h3>
    </div>
  );
};

export default FacilityCard;
