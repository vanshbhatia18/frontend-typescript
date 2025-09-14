import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: true,
  featuredImage: []
}

export const getFeaturedImage = createAsyncThunk("/order/getFeatureImages", async () => {
  const response = await axios.get("localhost");
  return response.data
})
export const addFeaturedImage = createAsyncThunk("LOCATION", async (image) => {
  const response = await axios.post("localhost", { image })
})

const commonSlice = createSlice({
  name: "CommonSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getFeaturedImage.pending, (state) => {
      state.isLoading = true
    }).addCase(getFeaturedImage.fulfilled, (state, action) => {
      state.isLoading = false;
      state.featuredImage = action.payload.featuredImage;

    }).addCase(getFeaturedImage.rejected, (state) => {
      state.isLoading = false;
      state.featuredImage = [];
    });
  }
})