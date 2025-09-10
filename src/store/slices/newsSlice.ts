import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getNews } from "../thunks/newsThunk";
import { Article } from "../../types/news";

interface NewsState {
  articles: Article[];
  latestDate: number | null;
  loadedMonths: string[];
  loading: boolean;
  error: string | null;
}

const initialState: NewsState = {
  articles: [],
  latestDate: null,
  loadedMonths: [],
  loading: false,
  error: null,
};
export const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(getNews.fulfilled, (state, action: PayloadAction<Article[]>) => {
        state.loading = false;
        const newArticles = action.payload.filter((article) => {
          const pubDate = new Date(article.pub_date).getTime();
          const isNew = !state.latestDate || pubDate > state.latestDate;
          const isDuplicate = state.articles.some((a) => a._id === article._id);
          return isNew && !isDuplicate;
        });

        if (newArticles.length > 0) {
          state.articles = [...newArticles, ...state.articles];
          state.latestDate = Math.max(
            ...state.articles.map((a) => new Date(a.pub_date).getTime())
          );
        }

        const { year, month } = action.meta.arg;
        const monthKey = `${year}-${month}`;
        if (!state.loadedMonths.includes(monthKey)) {
          state.loadedMonths.push(monthKey);
        }
      })
      .addCase(getNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});
