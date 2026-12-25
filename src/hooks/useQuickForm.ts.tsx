import { DateRangeType, QuickFormData, QuickFormErrors, UseQuickFormProps } from "@/@types/quickForm.types";
import { contact } from "@/utils/constent";
import { toLocalDateString } from "@/utils/localDate";
import { trackLeadSuccess } from "@/utils/trackLead";
import axios from "axios";
import { useCallback, useRef, useState } from "react";
import { getDateInputLimits } from "./getDateInputLimits";

const initialFormData: QuickFormData = {
  checkIn: "",
  checkOut: "",
  fullName: "",
  PhoneNumber: "",
  EmailId: "",
};

// "2026-12-30" -> that day in the visitor's own time zone
const parseLocalDate = (value?: string): Date | null =>
  value ? new Date(`${value}T00:00:00`) : null;

export const useQuickForm = ({
  createdFrom,
  singleDate = false,
  countryCode = "+91",
  defaultDates,
  formName = "enquiry",
  onSubmitSuccess,
  onValidationError,
}: UseQuickFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState<QuickFormData>({
    ...initialFormData,
    ...defaultDates,
  });
  const [dateRange, setDateRange] = useState<DateRangeType>({
    startDate: parseLocalDate(defaultDates?.checkIn),
    endDate: parseLocalDate(defaultDates?.checkOut),
  });
  const [errors, setErrors] = useState<QuickFormErrors>({});
  const [captchaKey, setCaptchaKey] = useState(0);
  const [captchaOpen, setCaptchaOpen] = useState(false);
  // Synchronous lock: state updates are async, so a fast double click / double
  // Enter could otherwise send the same lead twice before `isSubmitting` renders.
  const submitLockRef = useRef(false);

  const { min } = getDateInputLimits({ showPast: false });

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const re = /^[0-9]{10,15}$/;
    return re.test(phone);
  };

  const validateForm = useCallback((): boolean => {
    const newErrors: QuickFormErrors = {};
    let isValid = true;

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is required";
      isValid = false;
    }

    // email is optional: the lead API saves and alerts on name + phone
    if (formData.EmailId.trim() && !validateEmail(formData.EmailId.trim())) {
      newErrors.EmailId = "Please enter a valid email";
      isValid = false;
    }

    if (!formData.PhoneNumber.trim()) {
      newErrors.PhoneNumber = "Phone number is required";
      isValid = false;
    } else if (!validatePhone(formData.PhoneNumber)) {
      newErrors.PhoneNumber = "Phone number must be 10-15 digits";
      isValid = false;
    }

    if (singleDate) {
      // Single date validation
      if (!formData.checkIn.trim()) {
        newErrors.checkIn = "Date is required";
        isValid = false;
      }
    } else {
      // Date range validation
      if (!formData.checkIn.trim()) {
        newErrors.checkIn = "Check-in date is required";
        isValid = false;
      }

      if (!formData.checkOut.trim()) {
        newErrors.checkOut = "Check-out date is required";
        isValid = false;
      } else if (dateRange.startDate && dateRange.endDate && dateRange.startDate > dateRange.endDate) {
        newErrors.checkOut = "Check-out must be after check-in";
        isValid = false;
      }
    }

    setErrors(newErrors);

    if (!isValid && onValidationError) {
      onValidationError(newErrors);
    }

    return isValid;
  }, [formData, dateRange, singleDate, onValidationError]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (errors[name as keyof QuickFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }, [errors]);

  const handleDateChange = useCallback((update: [Date | null, Date | null]) => {
    const [start, end] = update;
    
    setDateRange({
      startDate: start,
      endDate: end,
    });

    const checkInString = start ? toLocalDateString(start) : "";
    
    // For single date mode, only set checkIn
    if (singleDate) {
      setFormData((prev) => ({
        ...prev,
        checkIn: checkInString,
      }));
      
      if (errors.checkIn) {
        setErrors((prev) => ({ ...prev, checkIn: "" }));
      }
    } else {
      // For range mode, set both dates
      const checkOutString = end ? toLocalDateString(end) : "";
      
      setFormData((prev) => ({
        ...prev,
        checkIn: checkInString,
        checkOut: checkOutString,
      }));

      // Clear date errors
      if (errors.checkIn || errors.checkOut) {
        setErrors((prev) => ({ ...prev, checkIn: "", checkOut: "" }));
      }
    }
  }, [singleDate, errors]);

  const handleSingleDateChange = useCallback((date: Date | null) => {
    setDateRange({
      startDate: date,
      endDate: null,
    });

    const dateString = date ? toLocalDateString(date) : "";
    
    setFormData((prev) => ({
      ...prev,
      checkIn: dateString,
    }));

    if (errors.checkIn) {
      setErrors((prev) => ({ ...prev, checkIn: "" }));
    }
  }, [errors]);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setDateRange({ startDate: null, endDate: null });
    setErrors({});
    setSubmitSuccess(false);
  }, []);

  // Loads a fresh captcha code in the popup (a code can be tried only once)
  const reloadCaptcha = () => {
    setCaptchaKey((k) => k + 1);
  };

  // Step 1: "Inquire Now" -> check fields, then open the captcha popup
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitLockRef.current || captchaOpen) return;

    if (!validateForm()) {
      return;
    }

    setErrors((prev) => ({ ...prev, captcha: "" }));
    reloadCaptcha();
    setCaptchaOpen(true);
  };

  const closeCaptcha = () => {
    if (submitLockRef.current) return;
    setCaptchaOpen(false);
    setErrors((prev) => ({ ...prev, captcha: "" }));
  };

  // Step 2: user enters the code in the popup -> send the lead
  const submitLead = async (captchaToken: string, captchaAnswer: string) => {
    if (submitLockRef.current || !captchaToken || captchaAnswer.length !== 5) return;
    submitLockRef.current = true;
    let succeeded = false;

    setErrors((prev) => ({ ...prev, captcha: "" }));
    setIsSubmitting(true);

    try {
      // Build description based on mode
      const description = singleDate
        ? `Event Date: ${formData.checkIn}`
        : `Check-in: ${formData.checkIn}, Check-out: ${formData.checkOut}`;

      const { data } = await axios.post(
        "/api/lead/",
        {
          captchaToken,
          captchaAnswer,
          domain: contact.formDomain,
          email: formData.EmailId.trim(),
          name: formData.fullName,
          phone: countryCode + formData.PhoneNumber,
          message: description,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut,
          source: createdFrom,
          sourceUrl: window.location.href,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (data.success) {
        succeeded = true;
        trackLeadSuccess(formName);
        setCaptchaOpen(false);
        resetForm();
        setSubmitSuccess(true);

        if (onSubmitSuccess) {
          onSubmitSuccess();
        }

        setTimeout(() => setSubmitSuccess(false), 3000);
      } else {
        // wrong / expired captcha -> keep popup open and show the error there
        setErrors((prev) => ({
          ...prev,
          captcha: data.message || "Something went wrong! Please try again.",
        }));
      }
    } catch (error) {
      console.error("Submission error:", error);
      setErrors((prev) => ({
        ...prev,
        captcha: "An error occurred. Please try again later.",
      }));
    } finally {
      if (succeeded) {
        // keep the form locked while the page redirects to /thank-you,
        // then release it as a fallback in case no navigation happens
        setTimeout(() => {
          submitLockRef.current = false;
          setIsSubmitting(false);
        }, 5000);
      } else {
        submitLockRef.current = false;
        setIsSubmitting(false);
        // captcha token works only once, so load a fresh captcha
        reloadCaptcha();
      }
    }
  };

  return {
    formData,
    errors,
    dateRange,
    isSubmitting,
    submitSuccess,
    minDate: min,
    handleInputChange,
    handleDateChange,
    handleSingleDateChange,
    handleSubmit,
    resetForm,
    captchaKey,
    captchaOpen,
    closeCaptcha,
    submitLead,
    setFieldValue: (field: keyof QuickFormData, value: string) => {
      setFormData(prev => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: "" }));
      }
    },
  };
};