import Form2 from "@/components/forms/Form2";
import { contact } from "@/utils/constent";
import Image from "next/image";

const highlights = [
  "Up to 2,000 guests",
  "150+ rooms & cottages",
  "4 lawns · 4 AC banquets",
  "20+ acre private estate",
];

const WeddingHero = () => {
  const tel = "tel:" + contact.phone[0].replace(/\s+/g, "");
  const wa = `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi, I'd like a wedding quote at Corbett The Grand."
  )}`;

  return (
    <section className="max_screen_width md:px-6 px-0">
      <div className="relative md:rounded-4xl overflow-hidden">
        <Image
          src="/wedding/real/lawn-reception.webp"
          alt="Wedding reception on the lawns at Corbett The Grand, Jim Corbett"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30 max-lg:bg-black/60" />

        <div className="relative z-10 grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center px-5 md:px-12 lg:px-16 py-10 md:py-16 lg:min-h-[620px]">
          {/* Pitch */}
          <div className="text-white space-y-5">
            <p className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs md:text-sm font-semibold uppercase tracking-wide">
              10% off wedding bookings · limited dates
            </p>
            <h1 className="font-primary text-3xl md:text-5xl leading-tight">
              Your Destination Wedding in Jim Corbett
            </h1>
            <p className="md:text-lg text-white/90 max-w-xl">
              Mehendi on the lawns, sangeet in a pillar-less banquet hall and
              every guest staying on one private estate in Ramnagar. Share your
              date and get venue options, packages and availability.
            </p>
            <ul className="grid grid-cols-2 gap-2 max-w-lg">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2 text-sm md:text-base"
                >
                  <span className="inline-block h-2 w-2 rounded-full bg-secondary shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Enquiry form */}
          <div
            id="enquire"
            className="scroll-mt-6 rounded-3xl bg-primary/95 shadow-2xl p-5 md:p-7 w-full max-w-md lg:ml-auto"
          >
            <h2 className="text-white text-xl md:text-2xl font-semibold">
              Check dates &amp; get a wedding quote
            </h2>
            <p className="text-white/80 text-sm mt-1 mb-4">
              Our wedding team will share venues, packages and availability.
            </p>
            <Form2 gridView singleDate />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-white/90">
              <a href={tel} className="underline underline-offset-4">
                Call {contact.phone[0]}
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingHero;
