import { Link } from "@tanstack/react-router";
import { Anime } from "../types";
import { Link as LinkIcon } from "lucide-react";
import Synopsis from "./anime-synopsis";
import { scrollToTop } from "../helper";

interface AnimeModalProps {
  anime: Anime;
}

export default function AnimeModal({ anime }: AnimeModalProps) {
  return (
    <>
      <div className="modal-box bg-neutral p-4 max-w-prose max-sm:pb-2 border border-zinc-600">
        <form method="dialog" className="modal-backdrop">
          <button className="btn btn-sm btn-circle absolute right-2 top-2 bg-transparent border-none shadow-none">
            ✕
          </button>
        </form>

        <Link
          onClick={() => scrollToTop("instant")}
          to={`/anime/${anime.mal_id}`}
          className="inline-block hover:underline ml-1 z-1"
        >
          <h1 className="inline-block md:text-lg font-extrabold hover:underline">
            {anime.title}
            <span className="inline-block w-[1em] h-[1em] ml-1 align-text-bottom">
              <LinkIcon className="size-3.5" />
            </span>
          </h1>
        </Link>
        <div className="bg-base-100 rounded-lg p-3.5 my-1 mb-2 shadow-md">
          <div className="flex max-xs:gap-1 gap-4 mb-1">
            <figure className="w-1/3 max-xs:w-2/5 h-auto">
              <img
                src={anime.images.webp.large_image_url}
                alt={anime.title}
                className="rounded object-cover"
              />
            </figure>
            <div className="flex-1 flex flex-col text-sm md:text-xl gap-2">
              <div className="border-b border-zinc-500 sm:pb-2">
                <div className="px-1">
                  {anime.title_english && (
                    <span className="flex gap-1 items-center text-base max-sm:text-[10px] max-xs:text-[7px] leading-normal">
                      <span className="text-[10px]">🇬🇧</span>
                      <p className="font-bold">{anime.title_english}</p>
                    </span>
                  )}
                  {anime.title_japanese && (
                    <span className="flex items-center gap-1 text-base max-sm:text-[10px] max-xs:text-[6px] leading-normal mb-1">
                      <span className="text-[10px]">🇯🇵</span>
                      <p className="font-bold">{anime.title_japanese}</p>
                    </span>
                  )}
                </div>
              </div>
              <div className="text-sm max-sm:text-xs max-xs:text-[10px] leading-normal max-xs:leading-snug px-1">
                <p>
                  <span className="font-bold">Score:</span>{" "}
                  {anime.score || "N/A"}
                </p>
                <p>
                  <span className="font-bold">Ranked:</span>{" "}
                  {anime.rank ? `#${anime.rank.toLocaleString()}` : "N/A"}
                </p>
                <p>
                  <span className="font-bold">Popularity:</span>{" "}
                  {anime.popularity
                    ? `#${anime.popularity.toLocaleString()}`
                    : "N/A"}
                </p>
                <p>
                  <span className="font-bold">Members:</span>{" "}
                  {anime.members.toLocaleString()}
                </p>
                <p>
                  <span className="font-bold">Source:</span> {anime.source}
                </p>
              </div>
              <div className="text-sm max-sm:text-xs max-xs:text-[10px] leading-normal max-xs:leading-snug px-1">
                {anime.season && anime.year && (
                  <p>
                    <span className="font-bold">First Aired:</span>{" "}
                    {anime.season.charAt(0).toUpperCase() +
                      anime.season.slice(1)}{" "}
                    {anime.year}
                  </p>
                )}
                <p>
                  <span className="font-bold">Aired: </span>
                  <span>{anime.aired.string ?? "N/A"}</span>
                </p>
                <p>
                  <span className="font-bold">Broadcast: </span>
                  <span>{anime.broadcast.string ?? "NA"}</span>{" "}
                </p>
              </div>
              <div className="max-xs:hidden my-auto">
                <div className="flex justify-center gap-3 md:gap-8 text-sm md:text-lg">
                  <p
                    className={`${
                      anime.status === "Not yet aired"
                        ? "opacity-100 text-orange-400"
                        : "opacity-15"
                    }`}
                  >
                    Upcoming
                  </p>
                  <p
                    className={`${
                      anime.status === "Currently Airing"
                        ? "opacity-100 text-green-600"
                        : "opacity-15"
                    }`}
                  >
                    Airing
                  </p>
                  <p
                    className={`${
                      anime.status === "Finished Airing"
                        ? "opacity-100 text-yellow-400"
                        : "opacity-15"
                    }`}
                  >
                    Completed
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="xs:hidden my-auto text-sm">
            <div className="flex justify-center gap-6">
              <p
                className={`${
                  anime.status === "Not yet aired"
                    ? "opacity-100 text-orange-400"
                    : "opacity-20"
                }`}
              >
                Upcoming
              </p>
              <p
                className={`${
                  anime.status === "Currently Airing"
                    ? "opacity-100 text-green-600"
                    : "opacity-20"
                }`}
              >
                Airing
              </p>
              <p
                className={`${
                  anime.status === "Finished Airing"
                    ? "opacity-100 text-yellow-400"
                    : "opacity-20"
                }`}
              >
                Completed
              </p>
            </div>
          </div>
        </div>
        <div className="bg-base-100 rounded-lg mb-3">
          <Synopsis synopsis={anime.synopsis ?? "No synopsis available"} />
        </div>
        <div className="text-right">
          <Link
            onClick={() => scrollToTop("instant")}
            to={`/anime/${anime.mal_id}`}
            className="btn btn-sm btn-primary shadow-lg max-sm:text-xs"
          >
            View Full Details
          </Link>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button className="cursor-default" aria-hidden="true">
          close
        </button>
      </form>
    </>
  );
}
