import Image from "next/image";
import { NEW_YEAR_STAY } from "@/utils/season";

// Short version of the guest itinerary on corbettthegrand.com/new-year-2027
const days = [
  {
    date: "30 December",
    title: "Arrival & welcome",
    items: ["Punjabi dhol and tikka welcome at noon on check-in day", "Wildlife film and high tea on the lawn", "Live singing, DJ and buffet dinner"],
  },
  {
    date: "31 December",
    title: "New Year’s Eve",
    items: ["The Grand Carnival for all ages: games and caricature artists", "Live band, dance shows and DJ", "Gala buffet dinner and midnight cake cutting"],
  },
  {
    date: "1 January",
    title: "New Year’s Day",
    items: ["Farewell breakfast at C-Block Restaurant"],
  },
];

const NewYearProgramme = () => (
  <section className="max_screen_width py-12 md:py-20" aria-labelledby="new-year-programme">
    <div className="max_width grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      <div className="relative aspect-5/4 overflow-hidden rounded-2xl">
        <Image
          src="/new-year/resort-pool-night.jpg"
          alt="The resort pool and courtyard lit up at night"
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 id="new-year-programme" className="font-primary text-3xl text-primary md:text-4xl">
          Three days of celebration
        </h2>
        <ol className="mt-5">
          {days.map((day) => (
            <li key={day.date} className="grid gap-x-6 gap-y-1 border-t border-secondary/25 py-5 sm:grid-cols-[150px_1fr]">
              <p className="font-semibold text-secondary">{day.date}</p>
              <div>
                <h3 className="font-semibold text-primary">{day.title}</h3>
                <ul className="mt-1.5 grid gap-1 text-dark">
                  {day.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#enquire" className="rounded-md bg-secondary px-5 py-3 font-semibold text-white">
            Check availability
          </a>
          <a href={NEW_YEAR_STAY.page} className="font-semibold text-secondary underline underline-offset-4">
            See the full itinerary
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default NewYearProgramme;
