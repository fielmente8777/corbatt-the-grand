"use client";
import { countries } from "@/utils/constent";
import { UserIcon, FillMail, FillPhoneIcon } from "@/utils/icons";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useQuickForm } from "@/hooks/useQuickForm.ts";
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Recaptcha from "./Recaptcha";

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
  const router = useRouter();
  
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
    captchaKey,
    handleCaptchaError,
    captchaOpen,
    closeCaptcha,
    submitLead,
  } = useQuickForm({
    createdFrom: "webform",
    singleDate,
    onSubmitSuccess: () => {
      if (setOpen) {
        setOpen(false);
      }
      router.push("/thank-you/");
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
          ? "md:grid-cols-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.3fr)_minmax(0,1.2fr)_minmax(0,1fr)_150px] md:gap-y-5 xl:gap-y-0 xl:divide-x"
          : "gap-2 bg-transparent"
      } grid-cols-2 max-md:gap-4 max-md:divide-y divide-white/15`}
    >
      {/* Full Name Field */}
      <div
        className={`col-span-2 min-w-0 relative h-full flex flex-col md:px-3 ${!gridView ? "xl:col-span-1" : ""} ${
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
            className="outline-none min-w-0 w-full h-full bg-transparent text-base text-white placeholder:text-[#9C9C9C]"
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
        className={`col-span-2 min-w-0 w-full flex flex-col justify-center md:px-3 max-md:py-2.5 ${!gridView ? "xl:col-span-1" : ""}`}
      >
        <div className="flex items-center gap-1.5">
          <span className="text-white">
            <FillPhoneIcon />
          </span>
          <select
            aria-label="Country Code"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="shrink-0 text-white placeholder:text-[#9C9C9C] focus:outline-none w-full bg-transparent"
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
            placeholder="Phone*"
            onChange={handleInputChange}
            value={formData.PhoneNumber}
            className="ps-1 min-w-0 outline-none no-spinner appearance-auto w-full h-full text-base text-white placeholder:text-[#9C9C9C] bg-transparent"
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
        className={`col-span-2 min-w-0 relative h-full md:px-3 flex flex-col justify-center max-md:py-2 ${!gridView ? "xl:col-span-1" : ""}`}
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
            className="outline-none min-w-0 w-full h-full bg-transparent text-base text-white placeholder:text-[#9C9C9C]"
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
        className={`col-span-2 min-w-0 flex flex-col md:px-3 justify-center max-md:py-4 ${!gridView ? "xl:col-span-1" : ""}`}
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
        className={`h-full min-h-11 col-span-2 md:px-2 ${!gridView ? "xl:col-span-1" : ""} ${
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
            <span className="block whitespace-nowrap px-2">
              {singleDate ? "Inquire Now" : "Book Now"}
            </span>
          )}
        </button>
      </div>

      {captchaOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4"
            onClick={closeCaptcha}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="captcha-title"
              className="relative w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === "Escape") closeCaptcha();
              }}
            >
              <button
                type="button"
                onClick={closeCaptcha}
                disabled={isSubmitting}
                aria-label="Close"
                className="absolute right-3 top-3 text-2xl leading-none text-gray-500 hover:text-black disabled:opacity-50"
              >
                &times;
              </button>
              <h3 id="captcha-title" className="mb-1 text-lg font-semibold text-black">
                Verify you&apos;re human
              </h3>
              <p className="mb-4 text-sm text-gray-600">
                Tick the box below to submit your enquiry.
              </p>

              <Recaptcha
                key={captchaKey}
                onVerify={submitLead}
                onExpire={() => handleCaptchaError("Verification expired. Please tick the box again.")}
                onError={() => handleCaptchaError("Verification failed. Please try again.")}
              />

              {isSubmitting && (
                <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-600">
                  <span className="block h-5 w-5 animate-spin rounded-full border-t-2 border-secondary" />
                  Submitting your enquiry...
                </div>
              )}
              {errors.captcha && !isSubmitting && (
                <span role="alert" className="mt-3 block text-center text-sm text-red-500">
                  {errors.captcha}
                </span>
              )}
            </div>
          </div>,
          document.body
        )}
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
