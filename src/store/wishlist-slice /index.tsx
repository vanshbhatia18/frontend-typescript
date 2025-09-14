import { RootState } from "../store";
import { createWishlistItem, deleteWishlistItemById, fetchWishlistByUserId, updateWishlistItemById, WishlistItem, WishlistResponse } from "./WishlistApi"

export interface WishlistState {
  wishlistItemUpdateStatus: 'idle' | 'pending' | 'fulfilled' | 'rejected';
  wishlistItemAddStatus: 'idle' | 'pending' | 'fulfilled' | 'rejected';
  wishlistItemDeleteStatus: 'idle' | 'pending' | 'fulfilled' | 'rejected';
  wishlistFetchStatus: 'idle' | 'pending' | 'fulfilled' | 'rejected';
  items: WishlistItem[];
  totalResults: number | undefined;
  errors: any | null;
  successMessage: string | null;
}

const initialState: WishlistState = {
  wishlistItemUpdateStatus: "idle",
  wishlistItemAddStatus: 'idle',
  wishlistItemDeleteStatus: "idle",
  wishlistFetchStatus: 'idle',
  items: [],
  totalResults: 0,
  errors: null,
  successMessage: null,
};
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';


export const createWishlistItemAsync = createAsyncThunk<WishlistItem, { user: string | undefined, product: string | undefined }>(
  'wishlist/createWishlistItemAsync',
  async (data) => await createWishlistItem(data)
);

export const fetchWishlistByUserIdAsync = createAsyncThunk<WishlistResponse, string>(
  'wishlist/fetchWishlistByUserIdAsync',
  async (id) => await fetchWishlistByUserId(id)
);

export const updateWishlistItemByIdAsync = createAsyncThunk<WishlistItem,{_id:string,note:string}>(
  'wishlist/updateWishlistItemByIdAsync',
  async (update) => await updateWishlistItemById(update)
);

export const deleteWishlistItemByIdAsync = createAsyncThunk<WishlistItem, string>(
  'wishlist/deleteWishlistItemByIdAsync',
  async (id) => await deleteWishlistItemById(id)
);

const wishlistSlice = createSlice({
  name: "wishlistSlice",
  initialState,
  reducers: {
    resetWishlistItemUpdateStatus: (state) => { state.wishlistItemUpdateStatus = 'idle'; },
    resetWishlistItemAddStatus: (state) => { state.wishlistItemAddStatus = 'idle'; },
    resetWishlistItemDeleteStatus: (state) => { state.wishlistItemDeleteStatus = 'idle'; },
    resetWishlistFetchStatus: (state) => { state.wishlistFetchStatus = 'idle'; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createWishlistItemAsync.pending, (state) => {
        state.wishlistItemAddStatus = 'pending';
      })
      .addCase(createWishlistItemAsync.fulfilled, (state, action) => {
        state.wishlistItemAddStatus = 'fulfilled';
        state.items.push(action.payload);
      })
      .addCase(createWishlistItemAsync.rejected, (state, action) => {
        state.wishlistItemAddStatus = 'rejected';
        state.errors = action.error;
      })

      .addCase(fetchWishlistByUserIdAsync.pending, (state) => {
        state.wishlistFetchStatus = 'pending';
      })
      .addCase(fetchWishlistByUserIdAsync.fulfilled, (state, action) => {
        state.wishlistFetchStatus = 'fulfilled';
        state.items = action.payload.data;
        state.totalResults = action.payload.totalResults;
      })
      .addCase(fetchWishlistByUserIdAsync.rejected, (state, action) => {
        state.wishlistFetchStatus = 'rejected';
        state.errors = action.error;
      })

      .addCase(updateWishlistItemByIdAsync.pending, (state) => {
        state.wishlistItemUpdateStatus = 'pending';
      })
      .addCase(updateWishlistItemByIdAsync.fulfilled, (state, action) => {
        state.wishlistItemUpdateStatus = 'fulfilled';
        const index = state.items.findIndex(item => item._id === action.payload._id);
        if (index > -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateWishlistItemByIdAsync.rejected, (state, action) => {
        state.wishlistItemUpdateStatus = 'rejected';
        state.errors = action.error;
      })

      .addCase(deleteWishlistItemByIdAsync.pending, (state) => {
        state.wishlistItemDeleteStatus = 'pending';
      })
      .addCase(deleteWishlistItemByIdAsync.fulfilled, (state, action) => {
        state.wishlistItemDeleteStatus = 'fulfilled';
        state.items = state.items.filter(item => item._id !== action.payload._id);
      })
      .addCase(deleteWishlistItemByIdAsync.rejected, (state, action) => {
        state.wishlistItemDeleteStatus = 'rejected';
        state.errors = action.error;
      });
  },
});
export const {
  resetWishlistFetchStatus,
  resetWishlistItemAddStatus,
  resetWishlistItemDeleteStatus,
  resetWishlistItemUpdateStatus,
} = wishlistSlice.actions;
export const selectWishlistFetchStatus = (state: RootState) => state.wishlistSlice.wishlistFetchStatus
export default wishlistSlice.reducer;


