"use client";
import { getDateInputLimits } from "@/hooks/getDateInputLimits";
import { contact, countries } from "@/utils/constent";
import { ArrowUpIcons, UserIcon, FillMail, FillPhoneIcon } from "@/utils/icons";
import axios from "axios";
import { ChangeEvent, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface formProps {
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  gridView?: boolean;
  rounded?: boolean;
}

const Form2: React.FC<formProps> = ({
  setOpen,
  gridView = false,
  rounded = false,
}) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [countryCode, setCountryCode] = useState("+91");
  const { min } = getDateInputLimits({
    showPast: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    fullName: "",
    PhoneNumber: "",
    EmailId: "",
  });
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([
    null,
    null,
  ]);

  const [startDate, endDate] = dateRange;

  const [error, setError] = useState({
    checkIn: "",
    checkOut: "",
    fullName: "",
    PhoneNumber: "",
    EmailId: "",
  });

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone: string) => {
    const re = /^[0-9]{10,15}$/;
    return re.test(phone);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (error[name as keyof typeof error]) {
      setError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleDateChange = (update: [Date | null, Date | null]) => {
    setDateRange(update);

    const [start, end] = update;
    const checkInString = start ? start.toISOString().split("T")[0] : "";
    const checkOutString = end ? end.toISOString().split("T")[0] : "";

    setFormData((prev) => ({
      ...prev,
      checkIn: checkInString,
      checkOut: checkOutString,
    }));

    // Clear date errors when date is selected
    if (error.checkIn || error.checkOut) {
      setError((prev) => ({ ...prev, checkIn: "", checkOut: "" }));
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      checkIn: "",
      checkOut: "",
      fullName: "",
      PhoneNumber: "",
      EmailId: "",
    };

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is required";
      isValid = false;
    }

    if (!formData.EmailId.trim()) {
      newErrors.EmailId = "Please enter your email";
      isValid = false;
    } else if (!validateEmail(formData.EmailId)) {
      newErrors.EmailId = "Please enter a valid email";
      isValid = false;
    }

    if (!formData.PhoneNumber.trim()) {
      newErrors.PhoneNumber = "Phone number is required";
      isValid = false;
    } else if (!validatePhone(formData.PhoneNumber)) {
      newErrors.PhoneNumber = "Phone number must be 10 digits";
      isValid = false;
    }

    if (!formData.checkIn.trim()) {
      newErrors.checkIn = "Check-in date is required";
      isValid = false;
    }

    if (!formData.checkOut.trim()) {
      newErrors.checkOut = "Check-out date is required";
      isValid = false;
    } else if (startDate && endDate && startDate > endDate) {
      newErrors.checkOut = "Check-out must be after check-in";
      isValid = false;
    }

    setError(newErrors);
    return isValid;
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { data } = await axios.post(
        "https://nexon.eazotel.com/eazotel/addcontacts",
        {
          Domain: contact.formDomain,
          email: formData?.EmailId,
          Name: formData?.fullName,
          Contact: formData?.PhoneNumber,
          Description: `Check-in ${formData?.checkIn}, Check-out: ${formData?.checkOut},`,
          check_in: `${formData?.checkIn}`,
          check_out: `${formData?.checkOut}`,
          created_from: "landing-page",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (data.Status) {
        // Reset form completely
        setFormData({
          checkIn: "",
          checkOut: "",
          fullName: "",
          PhoneNumber: "",
          EmailId: "",
        });
        setDateRange([null, null]);
        setError({
          checkIn: "",
          checkOut: "",
          fullName: "",
          PhoneNumber: "",
          EmailId: "",
        });

        setSubmitSuccess(true);
        setTimeout(() => setSubmitSuccess(false), 3000);

        if (setOpen) {
          setOpen(false);
        }
        window.open("/thank-you", "_blank");
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className={`grid ${
        !gridView ? "md:grid-cols-10" : "gap-2 bg-transparent"
      } grid-cols-2 max-md:gap-4 max-md:divide-y  md:divide-x divide-[#E0E0E0]`}
      ref={formRef}
    >
      {/* Full Name Field */}
      <div
        className={`col-span-2 relative h-full flex flex-col md:px-4 ${
          rounded && "lg:rounded-l-full"
        } bg-white max-md:py-4 justify-center`}
      >
        {/* <label
          htmlFor="fullName"
          className="text-sm max-md:py-3 text-dark "
        >
          Full Name
        </label> */}
        <div className="flex items-center w-full gap-1.5">
          <span className="">
            <UserIcon />
          </span>
          <input
            id="fullName"
            type="text"
            name="fullName"
            aria-label="Full Name*"
            placeholder="Full Name"
            onChange={handleInputChange}
            value={formData.fullName}
            className="outline-none  w-full h-full bg-transparent text-base text-dark  placeholder:text-[#9C9C9C]"
          />
        </div>
        {error.fullName && (
          <span className="text-red-500 text-xs px-1 w-full">
            {error.fullName}
          </span>
        )}
      </div>

      {/* Phone Number Field */}
      <div
        className={`col-span-2 w-full flex flex-col justify-center md:px-4 bg-white max-md:py-2.5`}
      >
        {/* <label
          htmlFor="PhoneNumber"
          className="text-sm max-md:py-3 text-dark "
        >
          Phone Number
        </label> */}
        <div className="flex items-center gap-1.5">
          <span>
            <FillPhoneIcon />
          </span>
          <select
            aria-label="Country Code"
            id="countryCode"
            name="countryCode"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className={`text-dark  placeholder:text-[#9C9C9C] focus:outline-none w-full bg-transparent`}
            style={{ width: `${countryCode.length * 2}ch` }}
          >
            {countries.map((country, index) => (
              <option
                key={index + 101}
                value={country.code}
                aria-label={country.name}
                className="bg-gray-100"
              >
                {`${country.code}`}
              </option>
            ))}
          </select>

          <input
            type="tel"
            name="PhoneNumber"
            aria-label="Phone Number*"
            placeholder="Phone Number*"
            onChange={handleInputChange}
            value={formData.PhoneNumber}
            className=" ps-1 outline-none no-spinner appearance-auto  w-full h-full text-base text-dark placeholder:text-[#9C9C9C] bg-transparent"
          />
        </div>
        {error.PhoneNumber && (
          <span className="text-red-500 text-xs px-1 w-full">
            {error.PhoneNumber}
          </span>
        )}
      </div>

      {/* Email Field */}
      <div
        className={`col-span-2 relative h-full md:px-4 flex flex-col justify-center bg-white max-md:py-2`}
      >
        {/* <label
          htmlFor="EmailId"
          className="text-sm max-md:py-3 text-dark "
        >
          Email Id
        </label> */}

        <div className="flex items-center justify-between  gap-1.5">
          <span className="">
            <FillMail />
          </span>
          <input
            type="text"
            name="EmailId"
            aria-label="Email Id*"
            placeholder="Email Id*"
            onChange={handleInputChange}
            value={formData.EmailId}
            className="outline-none  w-full h-full bg-transparent text-base text-dark placeholder:text-[#9C9C9C]"
          />
        </div>
        {error.EmailId && (
          <span className="text-red-500 text-xs px-1 w-full">
            {error.EmailId}
          </span>
        )}
      </div>

      {/* Date Picker Field */}
      <div
        className={`col-span-2 flex flex-col md:px-4 bg-white justify-center max-md:py-4`}
      >
        {/* <label
          htmlFor="checkIn"
          className="text-sm max-md:py-3 text-dark "
        >
          Check In & Check Out
        </label> */}
        <div className="flex items-center justify-between gap-1.5">
          <span>
            <CalenderIcon />
          </span>
          <DatePicker
            selected={startDate}
            onChange={handleDateChange}
            selectsStart
            selectsRange
            startDate={startDate}
            endDate={endDate}
            minDate={new Date(min || Date.now())}
            placeholderText="Select Date"
            className="outline-none  w-full h-full bg-transparent text-base text-dark placeholder:text-[#9C9C9C]"
            wrapperClassName="w-full h-full !flex items-center"
          />
        </div>
        {(error.checkIn || error.checkOut) && (
          <span className="text-red-500 text-xs px-1 w-full">
            {error.checkIn || error.checkOut}
          </span>
        )}
      </div>

      {/* Submit Button */}
      <div
        className={`h-full col-span-2 max-md:col-span-2 md:px-2 ${
          rounded && "lg:rounded-r-full overflow-hidden"
        } ${gridView && "col-span-2"} flex items-center bg-white`}
      >
        <button
          type="submit"
          aria-label="Book Now"
          className="text-center bg-primary py-2 w-full h-full text-dark border font-medium rounded-full hover:bg-primary duration-300 transition-all ease-in-out capitalize"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="border-t-2 border-dark w-6 h-6 rounded-full animate-spin mx-auto block" />
          ) : submitSuccess ? (
            "Thank You!"
          ) : (
            <span className="flex items-center justify-between px-4">
              Book Now
              <span>
                <ArrowUpIcons />
              </span>
            </span>
          )}
        </button>
      </div>
    </form>
  );
};

export default Form2;

export const CalenderIcon = () => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2 19C2 20.7 3.3 22 5 22H19C20.7 22 22 20.7 22 19V11H2V19ZM19 4H17V3C17 2.4 16.6 2 16 2C15.4 2 15 2.4 15 3V4H9V3C9 2.4 8.6 2 8 2C7.4 2 7 2.4 7 3V4H5C3.3 4 2 5.3 2 7V9H22V7C22 5.3 20.7 4 19 4Z"
      fill="#1F1F1F"
    />
  </svg>
);
