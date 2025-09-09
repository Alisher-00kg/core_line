import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../api/axiosInstance";
const API_KEY = import.meta.env.VITE_API_KEY;
export const getNews = createAsyncThunk(
  "news/getNews",
  async ({ year, month }, rejectWithValue) => {
    try {
      const { data } = await axiosInstance(
        `/${year}/${month}.json?api-key=${API_KEY}`
      );
      console.log(data);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
