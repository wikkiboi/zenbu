import { Link, useSearch } from "@tanstack/react-router";
import { getCurrentDate } from "../../../helper";
import { useEffect, useRef, useState } from "react";
import arrowIcon from "../../../svg/dropdown-arrow.svg";

export default function SeasonFilterButton() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { season: searchSeason, year: searchYear } = useSearch({
    from: "/seasonal",
  });

  const currentSeason = searchSeason ?? getCurrentDate().season;
  const currentYear = searchYear ?? getCurrentDate().year;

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

  return (
    <div ref={dropdownRef} className="relative z-10">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="btn btn-sm gap-0.5 flex capitalize max-sm:text-xs shadow-md"
      >
        {currentSeason}
        <img
          src={arrowIcon}
          alt="Arrow Icon"
          className={`w-4 invert ${open && "rotate-180"}`}
        />
      </button>
      {open && (
        <div className="absolute menu bg-base-300 rounded-box z-[1] p-2 mt-1 shadow-md -translate-x-3 border border-zinc-600">
          {["spring", "winter", "summer", "fall"].map((season) => (
            <Link
              to="."
              key={season}
              className={`btn btn-ghost capitalize ${
                currentSeason === season
                  ? "bg-secondary text-secondary-content"
                  : ""
              } mb-1`}
              search={{ season, year: currentYear, page: 1 }}
              onClick={() => setOpen(false)}
            >
              {season}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
