import { createSlice } from "@reduxjs/toolkit";
import { getNews } from "../thunks/newsThunk";

export const newsSlice = createSlice({
  name: "news",
  initialState: {
    articles: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder.addCase(getNews.fulfilled, (state, action) => {
      state.articles = action.payload;
    });
  },
});
