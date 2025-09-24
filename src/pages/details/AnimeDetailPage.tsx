import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getRouteApi, Link, useNavigate } from "@tanstack/react-router";
import { fetchAnime } from "../../api/fetch/fetchAnime";
import { toast } from "sonner";
import { Suspense, useEffect, useState } from "react";
import { scrollToTop } from "../../helper";
import Synopsis from "../../components/anime-synopsis";
import AnimePrimaryStats from "./modules/anime-primary-stats";
import AnimeExternalLinks from "./modules/anime-external-links";
import AnimeRelatedEntries from "./modules/anime-related-entries";
import AnimeInformation from "./modules/anime-information";
import TrailerModalButton from "./modules/trailer/trailer-modal-button";
import TrailerDialog from "./modules/trailer/trailer-dialog";
import { motion } from "framer-motion";

const animeRouteApi = getRouteApi("/anime/$animeId");

export default function AnimeDetailPage() {
  const { animeId } = animeRouteApi.useParams();
  const navigate = useNavigate();
  const parsedId = parseInt(animeId);
  const [, setIsTrailerOpen] = useState(false);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    if (!parsedId || isNaN(parsedId)) {
      toast.error("Invalid Anime ID");
      navigate({
        to: "/",
      });
      scrollToTop();
    }
  }, [parsedId, navigate]);

  const { data, isError, error } = useQuery({
    queryKey: ["anime", animeId],
    queryFn: () => fetchAnime(parsedId),
    enabled: !!parsedId && !isNaN(parsedId),
    placeholderData: keepPreviousData,
    retryDelay: 1500,
    refetchOnReconnect: true,
    staleTime: 60 * 2000,
  });

  if (isError) {
    toast.error(`Error occurred: ${error}`);
  }

  const animeData = data?.data;

  return (
    <>
      <Suspense fallback={<div className="skeleton"></div>}>
        {animeData && (
          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="max-w-prose mx-auto"
          >
            <section className="mb-3">
              <h1 className="font-bold text-xl lg:text-2xl hidden md:block mb-3">
                {animeData.title}
              </h1>
              <div className="flex gap-4 sm:gap-2">
                <div className="flex-shrink-0 w-1/3 max-sm:w-1/2">
                  <img
                    src={animeData.images.webp.large_image_url}
                    className="rounded-lg shadow-md"
                  />
                </div>

                <div className="flex flex-col max-sm:flex-1 max-sm:items-end gap-2">
                  <AnimePrimaryStats animeData={animeData} />
                  <div className="flex my-auto pl-3 items-center max-xs:hidden justify-between ">
                    <AnimeExternalLinks animeData={animeData} />
                    <div className="max-sm:hidden w-1/2 m-auto">
                      <h3 className="border-b border-zinc-400 pb-0.5 mb-2 text-sm">
                        Trailer/PV
                      </h3>
                      <TrailerModalButton
                        animeData={animeData}
                        setIsOpen={setIsTrailerOpen}
                        setTrailerUrl={setTrailerUrl}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h1 className="font-bold text-2xl text-center md:hidden p-2">
                  {animeData.title}
                  {animeData.title_english && (
                    <span className="flex justify-center gap-1 text-xs">
                      <span className="text-[10px]">🇬🇧</span>
                      <p>{animeData.title_english}</p>
                    </span>
                  )}
                  {animeData.title_japanese && (
                    <span className="flex justify-center gap-1 text-xs">
                      <span className="text-[10px]">🇯🇵</span>
                      <p>{animeData.title_japanese}</p>
                    </span>
                  )}
                </h1>
                <div className="flex flex-row bg-base-100 justify-center rounded gap-8 text-xs py-1 mb-1 sm:hidden">
                  {animeData.season && animeData.year && (
                    <Link>
                      {animeData.season.charAt(0).toUpperCase() +
                        animeData.season.slice(1).toLowerCase()}{" "}
                      {animeData.year}
                    </Link>
                  )}
                  <p>{animeData.type}</p>
                  <p>
                    {animeData.studios.map((studio) => studio.name).join(", ")}
                  </p>
                </div>
                <div className="xs:hidden">
                  <AnimeExternalLinks animeData={animeData} />
                </div>
              </div>
            </section>
            <section className="rounded-lg bg-base-100 mb-4">
              <Synopsis
                synopsis={animeData.synopsis ?? "No synopsis available"}
              />
            </section>
            <div className="mb-4">
              <AnimeInformation animeData={animeData} />
            </div>
            <AnimeRelatedEntries animeData={animeData} />
          </motion.div>
        )}
      </Suspense>
      <TrailerDialog
        trailerUrl={trailerUrl}
        setTrailerUrl={setTrailerUrl}
        setIsOpen={setIsTrailerOpen}
      />
    </>
  );
}
