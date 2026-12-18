import axios from "axios";
import { api } from "../client";

export const fetchSeasonList = async () => {
  try {
    const { data } = await api.get("/seasons");

    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) console.log(error.status);
  }
};
