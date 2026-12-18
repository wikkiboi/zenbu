import axios from "axios";
import { AnimeData } from "../../types/types";
import { api } from "../client";
export const fetchSeasonalAnime = async (
  year: number,
  season: string,
  page?: number,
) => {
  try {
    const { data } = await api.get<AnimeData>(`/seasons/${year}/${season}`, {
      params: { page },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) console.log(error.status);
  }
};
