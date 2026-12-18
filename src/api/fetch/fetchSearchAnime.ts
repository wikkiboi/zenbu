import axios from "axios";
import { AnimeData, SearchParams } from "../../types/types";
import { api } from "../client";

export const fetchSearchAnime = async (
  params: SearchParams
): Promise<AnimeData | undefined> => {
  try {
  const { data } = await api.get<AnimeData>("/anime", { params });
  return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log(error.status);
    }
  }
};
