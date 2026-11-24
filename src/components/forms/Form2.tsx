"use client";
import { countries } from "@/utils/constent";
import { ArrowUpIcons, UserIcon, FillMail, FillPhoneIcon } from "@/utils/icons";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useQuickForm } from "@/hooks/useQuickForm.ts";
import { useMemo, useState } from "react";

interface Form2Props {
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  gridView?: boolean;
  rounded?: boolean;
  singleDate?: boolean; // New prop for single date mode
}

const Form2: React.FC<Form2Props> = ({
  setOpen,
  gridView = false,
  rounded = false,
  singleDate = false,
}) => {
  const [countryCode, setCountryCode] = useState("+91");
  
  const {
    formData,
    errors,
    dateRange,
    isSubmitting,
    submitSuccess,
    handleInputChange,
    handleDateChange,
    handleSingleDateChange,
    handleSubmit,
  } = useQuickForm({
    createdFrom: "webform",
    singleDate,
    onSubmitSuccess: () => {
      if (setOpen) {
        setOpen(false);
      }
      window.open("/thank-you", "_blank");
    },
  });
  const minSelectableDate = useMemo(() => {
    return new Date();
  }, []);

  const { startDate, endDate } = dateRange;

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid ${
        !gridView
          ? "md:grid-cols-10 max-md:gap-4 max-md:divide-y md:divide-x"
          : "gap-1 bg-transparent divide-y [&>div]:py-3 [&>div]:!px-1"
      } grid-cols-2 divide-[#E0E0E0]`}
    >
      {/* Full Name Field */}
      <div
        className={`col-span-2 relative h-full flex flex-col md:px-4 ${
          rounded && "lg:rounded-l-full"
        }  max-md:py-4 justify-center`}
      >
        <div className="flex items-center w-full gap-1.5">
          <span className="text-white">
            <UserIcon />
          </span>
          <input
            type="text"
            name="fullName"
            aria-label="Full Name*"
            placeholder="Full Name"
            onChange={handleInputChange}
            value={formData.fullName}
            className="outline-none w-full h-full bg-transparent text-base text-white placeholder:text-[#9C9C9C]"
          />
        </div>
        {errors.fullName && (
          <span className="text-red-500 text-xs px-1 w-full">
            {errors.fullName}
          </span>
        )}
      </div>

      {/* Phone Number Field */}
      <div
        className={`col-span-2 w-full flex flex-col justify-center md:px-4  max-md:py-2.5`}
      >
        <div className="flex items-center gap-1.5">
          <span className="text-white">
            <FillPhoneIcon />
          </span>
          <select
            aria-label="Country Code"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="text-white placeholder:text-[#9C9C9C] focus:outline-none w-full bg-transparent"
            style={{ width: `${countryCode.length * 2}ch` }}
          >
            {countries.map((country, index) => (
              <option
                key={index}
                value={country.code}
                aria-label={country.name}
                className="bg-gray-100"
              >
                {country.code}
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
            className="ps-1 outline-none no-spinner appearance-auto w-full h-full text-base text-white placeholder:text-[#9C9C9C] bg-transparent"
          />
        </div>
        {errors.PhoneNumber && (
          <span className="text-red-500 text-xs px-1 w-full">
            {errors.PhoneNumber}
          </span>
        )}
      </div>

      {/* Email Field */}
      <div
        className={`col-span-2 relative h-full md:px-4 flex flex-col justify-center  max-md:py-2`}
      >
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-white" >
            <FillMail />
          </span>
          <input
            type="email"
            name="EmailId"
            aria-label="Email Id*"
            placeholder="Email Id*"
            onChange={handleInputChange}
            value={formData.EmailId}
            className="outline-none w-full h-full bg-transparent text-base text-white placeholder:text-[#9C9C9C]"
          />
        </div>
        {errors.EmailId && (
          <span className="text-red-500 text-xs px-1 w-full">
            {errors.EmailId}
          </span>
        )}
      </div>

      {/* Date Picker Field */}
      <div
        className={`col-span-2 flex flex-col md:px-4 justify-center max-md:py-4`}
      >
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-white">
            <CalenderIcon />
          </span>
          
          {singleDate ? (
            // Single Date Picker
            <DatePicker
              selected={startDate}
              onChange={handleSingleDateChange}
              minDate={minSelectableDate}
              placeholderText="Event Date"
              dateFormat="dd/MM/yyyy"
              className="outline-none w-full h-full bg-transparent text-base text-white placeholder:text-[#9C9C9C]"
              wrapperClassName="w-full h-full !flex items-center"
            />
          ) : (
            // Date Range Picker
            <DatePicker
              selected={startDate}
              onChange={handleDateChange}
              selectsStart
              selectsRange
              startDate={startDate}
              endDate={endDate}
              minDate={minSelectableDate}
              placeholderText="Check In - Check Out"
              dateFormat="dd/MM/yyyy"
              className="outline-none w-full h-full bg-transparent text-base text-white placeholder:text-[#9C9C9C]"
              wrapperClassName="w-full h-full !flex items-center"
            />
          )}
        </div>
        
        {/* Error Display */}
        {singleDate ? (
          errors.checkIn && (
            <span className="text-red-500 text-xs px-1 w-full">
              {errors.checkIn}
            </span>
          )
        ) : (
          (errors.checkIn || errors.checkOut) && (
            <span className="text-red-500 text-xs px-1 w-full">
              {errors.checkIn || errors.checkOut}
            </span>
          )
        )}
      </div>

      {/* Submit Button */}
      <div
        className={`h-full col-span-2 max-md:col-span-2 md:px-2 ${
          rounded && "lg:rounded-r-full overflow-hidden"
        } ${gridView && "col-span-2"} flex items-center`}
      >
        <button
          type="submit"
          aria-label="Book Now"
          className="text-center bg-secondary py-2 w-full h-full text-white font-medium rounded-md hover:bg-secondary duration-300 transition-all ease-in-out capitalize disabled:opacity-50"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="border-t-2 border-dark w-6 h-6 rounded-full animate-spin mx-auto block" />
          ) : submitSuccess ? (
            "Thank You!"
          ) : (
            <span className="flex items-center justify-between px-4">
              {singleDate ? "Inquire Now" : "Book Now"}
              <span className="text-white">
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
      fill="currentColor"
    />
  </svg>
);