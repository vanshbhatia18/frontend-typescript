import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Category, CategoryState } from "./CategoriesApi";
import axios from 'axios';

// Assuming Category is the type returned from your API.


const initialState: CategoryState = {
  status: 'idle',
  categories: [],
  errors: null,
};

export const fetchAllCategoriesAsync = createAsyncThunk<Category[]>(
  'categories/fetchAllCategoriesAsync',
  async () => {
    try {
      const res = await axios.get("http://localhost:8001/api/v1/getCategories/categories")
      return res.data
    } catch (error: any) {
      throw error.response.data
    }
  }


);
export const addCategory = createAsyncThunk<Category, { name: string }>("added-category", async (data) => {
  const response = await axios.post("http://localhost:8001/api/v1/getCategories/add-category", data)
  return response.data
})
const categorySlice = createSlice({
  name: 'categorySlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllCategoriesAsync.pending, (state) => {
        state.status = 'idle';
      })
      .addCase(fetchAllCategoriesAsync.fulfilled, (state, action: PayloadAction<Category[]>) => {
        state.status = 'fulfilled';
        state.categories = action.payload;
      })
      .addCase(fetchAllCategoriesAsync.rejected, (state, action) => {
        state.status = 'rejected';
        state.errors = action.error;
      }).addCase(addCategory.pending, (state) => {
        state.status = 'idle';
      }).addCase(addCategory.fulfilled, (state, action) => {
        state.status = 'fulfilled';
        state.categories.push(action.payload)
      }).addCase(addCategory.rejected, (state) => {
        state.status = 'rejected';

      })
  },
});

// Exporting selectors:

export default categorySlice.reducer;
