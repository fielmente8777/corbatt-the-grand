export interface QuickFormData {
  checkIn: string;
  checkOut: string;
  fullName: string;
  PhoneNumber: string;
  EmailId: string;
}

export interface QuickFormErrors {
  checkIn?: string;
  checkOut?: string;
  fullName?: string;
  PhoneNumber?: string;
  EmailId?: string;
  captcha?: string;
}

export interface UseQuickFormProps {
  createdFrom: string;
  singleDate?: boolean; // New prop for single date mode
  countryCode?: string;
  /** dates filled in when the form opens, "YYYY-MM-DD" */
  defaultDates?: { checkIn: string; checkOut: string };
  /** name sent with the Google Tag Manager form event */
  formName?: string;
  onSubmitSuccess?: () => void;
  onValidationError?: (errors: QuickFormErrors) => void;
}

export interface DateRangeType {
  startDate: Date | null;
  endDate: Date | null;
}