import { TestimonialsDataType } from "@/@types/type";

const TestimonialCard: React.FC<TestimonialsDataType["testimonials"][0]> = ({
  name,
  text: description,
}) => {
  return (
    <div className="space-y-4">
      <p className="text-light">{description}</p>
      <p className="text-secondary font-semibold" >{name}</p>
    </div>
  );
};

export default TestimonialCard;
