import api from "./api";
import { SearchResult } from "@/types/search";

export const askLocation = async (question: string): Promise<SearchResult> => {
  const response = await api.post("/ask", { question });
  return response.data;
};
