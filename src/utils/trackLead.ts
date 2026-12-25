// Tells Google Tag Manager (GTM-KM848WKK) that a lead form was really saved.
// The container has a trigger waiting for the event "corbett_form_success";
// it fires the Google Ads form conversion. Call this ONLY after the API says success.
export const trackLeadSuccess = (formName: string) => {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: "corbett_form_success",
    form_name: formName,
    form_page: window.location.pathname,
  });
};
