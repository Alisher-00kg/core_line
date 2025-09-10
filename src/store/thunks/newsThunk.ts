import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../api/axiosInstance";
import { Article } from "../../types/news";

const API_KEY = import.meta.env.VITE_API_KEY;

export const getNews = createAsyncThunk<
  Article[],
  { year: number; month: number },
  { rejectValue: string }
>("news/getNews", async ({ year, month }, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.get(
      `/${year}/${month}.json?api-key=${API_KEY}`
    );
    return data.response.docs as Article[];
  } catch (error: any) {
    return rejectWithValue(error?.message || "Error fetching news");
  }
});
