import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchTopAnime } from "../../../api/fetch";
import AnimeElements from "../../../components/anime-elements";
import PageButtons from "../../../components/pagination/page-buttons";
import RankingFilterButtons from "./ranking-filter-buttons";
import { RankingParams } from "../RankingPage";
import ListLayout from "../../../layout/ListLayout";
import ButtonRow from "../../../layout/ButtonRow";
import ButtonRowSkeleton from "../../../components/ButtonRowSkeleton";
import { toast } from "sonner";
import { useEffect, useState } from "react";

export type TopRankingFilters = "bypopularity" | "favorite" | "score";

export default function RankingList({ filter, page }: RankingParams) {
  const [showRank, setShowRank] = useState(true);
  const [showPopularity, setShowPopularity] = useState(false);

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["topAnime", filter, page],
    queryFn: () => fetchTopAnime(filter, undefined, page),
    placeholderData: keepPreviousData,
    select: (response) => {
      if (!response || !Array.isArray(response.data)) return response;

      if (!filter || filter === "score") {
        const sortedData = [...response.data].sort((a, b) => {
          if (!a.rank) return 1;
          if (!b.rank) return -1;
          return a.rank - b.rank;
        });
        return { ...response, data: sortedData };
      }

      return response;
    },
    enabled: true,
    retryDelay: 1500,
    refetchOnReconnect: true,
    staleTime: 60 * 2000,
  });

  if (error instanceof Error && !isFetching) {
    toast.error("Error fetching ranking list");
  }

  useEffect(() => {
    if (filter === "bypopularity") {
      setShowRank(false);
      setShowPopularity(true);
    } else {
      setShowRank(true);
      setShowPopularity(false);
    }
  }, [filter]);

  const pagination = data?.pagination;
  const animeData = data?.data;

  return (
    <>
      <div className="flex flex-col">
        {pagination ? (
          <ButtonRow>
            <div className="max-sm:hidden">
              <RankingFilterButtons filter={filter} />
            </div>
            {pagination && <PageButtons pagination={pagination} />}
            {filter && (
              <h3 className="self-end ml-auto mr-3 max-sm:mr-1 text-xs max-sm:text-[8px]">
                {filter !== "bypopularity"
                  ? "*Rank is sorted by Score"
                  : "*Rank is sorted by Popularity"}
              </h3>
            )}
          </ButtonRow>
        ) : (
          <ButtonRowSkeleton />
        )}
        <div className="flex items-center w-full max-w-7xl mx-auto py-2 md:px-3 relative h-12 sm:hidden">
          <div className="flex justify-center items-center inset-0 absolute">
            <RankingFilterButtons filter={filter} />
          </div>
          {filter && (
            <h3 className="self-end ml-auto mr-3 max-sm:mr-1 text-xs max-sm:text-[8px]">
              {filter !== "bypopularity"
                ? "*Rank is sorted by Score"
                : "*Rank is sorted by Popularity"}
            </h3>
          )}
        </div>
        <ListLayout isFetching={isFetching}>
          <AnimeElements
            animeData={animeData}
            isLoading={isLoading}
            showRank={showRank}
            showPopularity={showPopularity}
          />
        </ListLayout>
        {pagination ? (
          <ButtonRow>
            {pagination && <PageButtons pagination={pagination} />}
          </ButtonRow>
        ) : (
          <ButtonRowSkeleton />
        )}
      </div>
    </>
  );
}
