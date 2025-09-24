import { Link, useSearch } from "@tanstack/react-router";
import { getCurrentDate } from "../../../helper";
import { useEffect, useRef, useState } from "react";
import arrowIcon from "../../../svg/dropdown-arrow.svg";

export default function YearFilterButton() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { year: searchYear, season: searchSeason } = useSearch({
    from: "/seasonal",
  });

  const currentYear = searchYear ?? getCurrentDate().year;
  const currentSeason = searchSeason ?? "winter";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = new Date().getFullYear();
  const years = Array.from(
    { length: current - 1998 },
    (_, i) => 1999 + i
  ).reverse();

  return (
    <div ref={dropdownRef} className="relative z-10 md:ml-3 ml-1">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="btn btn-sm gap-0.5 flex max-sm:text-xs"
      >
        {currentYear}
        <img
          src={arrowIcon}
          alt="Arrow Icon"
          className={`w-4 invert ${open && "rotate-180"}`}
        />
      </button>
      {open && (
        <div className="absolute menu bg-base-300 rounded-box z-[1] mt-1 shadow-md max-h-60 border border-zinc-600">
          <ul className="flex flex-col overflow-y-auto">
            {years.map((year) => (
              <li key={year}>
                <Link
                  to="."
                  className={`btn-ghost btn m-auto ${
                    currentYear === year
                      ? "bg-secondary text-secondary-content"
                      : ""
                  } mb-1`}
                  search={{ season: currentSeason, year, page: 1 }}
                  onClick={() => setOpen(false)}
                >
                  {year}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
