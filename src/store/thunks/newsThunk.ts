import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Article } from "../../types/news";

export const getNews = createAsyncThunk<
  Article[],
  { year: number; month: number },
  { rejectValue: string }
>("news/getNews", async ({ year, month }, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(
      `/api/archive?year=${year}&month=${month}`
    );
    return data.response.docs as Article[];
  } catch (error: any) {
    return rejectWithValue(error?.message || "Error fetching news");
  }
});
