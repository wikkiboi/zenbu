import axios from "axios";
import { FullAnimeData } from "../../types/types";
import { api } from "../client";

export const fetchAnime = async (
  animeId: number,
): Promise<FullAnimeData | undefined> => {
  try {
    const { data } = await api.get<FullAnimeData>(`/anime/${animeId}/full`);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log(error.status);
    }
  }
};
