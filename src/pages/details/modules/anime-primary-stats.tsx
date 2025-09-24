import { StarIcon } from "lucide-react";
import { Anime } from "../../../types";
import { Link } from "@tanstack/react-router";

interface AnimePrimaryStatsProps {
  animeData: Anime;
}

export default function AnimePrimaryStats({
  animeData,
}: AnimePrimaryStatsProps) {
  let statusStyle;

  if (animeData.status === "Currently Airing") {
    statusStyle = "text-green-600";
  } else if (animeData.status === "Finished Airing") {
    statusStyle = "text-yellow-400";
  } else {
    statusStyle = "text-orange-400";
  }

  return (
    <div className="flex flex-col sm:flex-row p-2 mt-0.5 sm:bg-base-100 rounded-lg gap-2 w-full sm:shadow-md">
      <div className="flex flex-col max-sm:items-end sm:border-r border-zinc-400 text-center sm:p-0.5 sm:px-3">
        <h2 className="leading-none mb-0.5">Score</h2>
        <h3 className="flex flex-row items-center justify-center sm:pr-1.5 text-lg font-bold leading-4 md:mb-1 lg:mb-1.5">
          {animeData.score ? (
            <>
              <StarIcon className="size-3 mr-0.5 mt-0.5" />
              <span>{animeData.score}</span>
            </>
          ) : (
            <span>N/A</span>
          )}
        </h3>
        <p className="hidden sm:block text-[9px] leading-none max-md:mt-1">
          {animeData.scored_by ? animeData.scored_by.toLocaleString() : "-"}{" "}
          ratings
        </p>
      </div>
      <div className="sm:flex pb-2 flex-col items-center justify-between sm:bg-base-100 text-sm mx-auto max-sm:mx-0 py-1">
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 px-1">
          <h2 className="max-sm:flex flex-col">
            <span className="ml-auto max-sm:mr-0 mr-1">Ranked</span>
            <span className="ml-auto">
              {animeData.rank ? `#${animeData.rank.toLocaleString()}` : "N/A"}
            </span>
          </h2>
          <h2 className="max-sm:flex flex-col">
            <span className="ml-auto max-sm:mr-0 mr-1">Popularity</span>
            <span className="ml-auto">
              {animeData.popularity
                ? `#${animeData.popularity.toLocaleString()}`
                : "N/A"}
            </span>
          </h2>
          <h2 className="max-sm:flex flex-col">
            <span className="ml-auto max-sm:mr-0 mr-1">Members</span>
            <span className="ml-auto">
              {animeData.members.toLocaleString()}
            </span>
          </h2>
          <h2 className="hidden max-sm:flex flex-col items-end">
            Status
            <span className={`ml-auto max-md:text-sm ${statusStyle}`}>
              {animeData.status === "Currently Airing"
                ? "Airing"
                : animeData.status.toLocaleString()}
            </span>
          </h2>
        </div>

        {/* Secondary Statistics */}
        <div className="flex flex-row justify-center items-center gap-6 text-[10px] max-sm:hidden leading-none">
          {animeData.season && animeData.year && (
            <Link
              className="px-3 border-r text-primary hover:underline"
              href={`/seasonal?season=${animeData.season}&year=${animeData.year}`}
            >
              {animeData.season.charAt(0).toUpperCase() +
                animeData.season.slice(1).toLowerCase()}{" "}
              {animeData.year}
            </Link>
          )}
          {animeData.type && (
            <Link
              className="px-0 text-primary hover:underline"
              href={`/?type=${animeData.type.toLowerCase()}`}
            >
              {animeData.type}
            </Link>
          )}
          <p className="px-3 border-l">
            {animeData.studios.map((studio) => studio.name).join(", ")}
          </p>
        </div>
      </div>
    </div>
  );
}
