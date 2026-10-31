import EnquiryForm from "@/components/Enquiry/EnquiryForm";
export default function Form2({ singleDate = false }: { rounded?: boolean; singleDate?: boolean }) { return <EnquiryForm initialIntent={singleDate ? "wedding" : "stay"} title={singleDate ? "Plan your wedding at Corbett The Grand" : "Plan your Corbett stay"} />; }
