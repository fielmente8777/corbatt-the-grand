import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import Form2 from "@/components/forms/Form2";
import { contact } from "@/utils/constent";
import { NEW_YEAR_STAY } from "@/utils/season";

// New Year hero for the ad landing page. Replaces the video banner until 1 January 2027.
const NewYearHero = () => (
  <section className="relative isolate overflow-hidden bg-[#1b2822] text-white" aria-labelledby="new-year-title">
    <Image
      src="/new-year/cottages-dusk.jpg"
      alt="Garden paths and thatched cottages at Corbett The Grand at dusk"
      fill
      priority
      sizes="100vw"
      className="-z-20 object-cover"
    />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(16_27_23/90%),rgb(20_32_27/68%)_55%,rgb(20_32_27/45%))]" />
    <div className="max_width grid items-center gap-7 py-9 md:py-14 lg:grid-cols-[minmax(0,1fr)_410px] lg:gap-16">
      <div>
        <h1 id="new-year-title" className="font-primary text-4xl leading-tight md:text-6xl">
          New Year 2027 in Jim Corbett
        </h1>
        <p className="mt-4 text-lg font-semibold">{NEW_YEAR_STAY.label}</p>
        <p className="mt-3 max-w-xl leading-relaxed text-white/95">
          A New Year’s Eve party with a live band, DJ, gala buffet dinner and midnight cake cutting at
          Corbett The Grand, Ramnagar.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={contact.WhatsappCta}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-2.5 font-semibold text-primary"
          >
            <FaWhatsapp aria-hidden="true" size={20} /> Get rates on WhatsApp
          </a>
          <a
            href={`tel:${contact.phone[0].replace(/\s+/g, "")}`}
            className="flex min-h-12 items-center gap-2 rounded-md border border-white/75 px-5 py-2.5 font-semibold"
          >
            <IoCall aria-hidden="true" size={18} /> Call reservations
          </a>
        </div>
      </div>
      <div id="enquire" className="scroll-mt-4 rounded-xl bg-primary p-5 md:p-6">
        <h2 className="text-xl font-semibold">Check New Year availability</h2>
        <p className="mb-3 mt-1 text-white/80">Our reservations team will get back to you with rooms and rates.</p>
        <Form2 gridView defaultDates={NEW_YEAR_STAY} formName="landing-new-year-2027" />
      </div>
    </div>
  </section>
);

export default NewYearHero;
