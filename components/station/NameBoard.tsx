import { STATION_BOARD } from "@/data/site";

/** HTML version of the yellow station name board. */
export default function NameBoard() {
  return (
    <div className="name-board px-4 pt-5 pb-4 sm:px-10 sm:pt-7 sm:pb-5">
      <p lang="hi" className="text-[clamp(1.5rem,5.4vw,3.25rem)]">{STATION_BOARD.hindi}</p>
      <h1 className="mt-1 text-[clamp(2.4rem,9.4vw,6rem)] leading-[0.95] font-extrabold">{STATION_BOARD.english}</h1>
      <p lang="ur" dir="rtl" className="font-urdu text-[clamp(1.1rem,3.6vw,2.1rem)] leading-[2]">{STATION_BOARD.urdu}</p>
      <p className="mt-1 text-[clamp(0.95rem,2.2vw,1.25rem)] font-semibold">{STATION_BOARD.altitude}</p>
    </div>
  );
}
