import axios from "axios";
import { TopAnimeFilter, AnimeType, AnimeData } from "../../types/types";
import { api } from "../client";

export const fetchTopAnime = async (
  filter?: TopAnimeFilter,
  type?: AnimeType,
  page = 1,
  sfw = true,
): Promise<AnimeData | undefined> => {
  try {
    const { data } = await api.get("/top/anime", {
      params: { filter, type, page, sfw },
    });

    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log(error.status);
    }
  }
};
