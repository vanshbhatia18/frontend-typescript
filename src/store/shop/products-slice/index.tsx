import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

// Define types
interface Product {
  // Update this interface to match your actual product schema
  id: string;
  name: string;
  price: number;
  [key: string]: any;
}

interface FetchAllFilteredProductsArgs {
  filterParams: Record<string, string[]>

  /*{
    category: string[],
    brand: string[]
  };*/
  sortBy: string;
}

interface ProductState {
  isLoading: boolean;
  productList: Product[];
  productDetails: Product | null;
}

interface ApiResponse<T> {
  data: T;
}

// Initial state
const initialState: ProductState = {
  isLoading: false,
  productList: [],
  productDetails: null,
};

// Thunks
export const fetchAllFilteredProducts = createAsyncThunk<
  ApiResponse<Product[]>,
  FetchAllFilteredProductsArgs
>(
  "/products/fetchAllProducts",
  async ({ filterParams, sortBy }) => {
    const query = new URLSearchParams();
    filterParams.category.forEach((cat) => {
      query.append("category", cat)
    })
    filterParams.brand.forEach((brand) => {
      query.append("brand", brand)
    })
    query.append("sortBy", sortBy)




    const result = await axios.get<ApiResponse<Product[]>>(
      `http://localhost:5000/api/shop/products/get?${query}`
    );

    return result.data;
  }
);

export const fetchProductDetails = createAsyncThunk<
  ApiResponse<Product>,
  string
>(
  "/products/fetchProductDetails",
  async (id) => {
    const result = await axios.get<ApiResponse<Product>>(
      `http://localhost:5000/api/shop/products/get/${id}`
    );

    return result.data;
  }
);

// Slice
const shoppingProductSlice = createSlice({
  name: "shoppingProducts",
  initialState,
  reducers: {
    setProductDetails: (state) => {
      state.productDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllFilteredProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllFilteredProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productList = action.payload.data;
      })
      .addCase(fetchAllFilteredProducts.rejected, (state) => {
        state.isLoading = false;
        state.productList = [];
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productDetails = action.payload.data;
      })
      .addCase(fetchProductDetails.rejected, (state) => {
        state.isLoading = false;
        state.productDetails = null;
      });
  },
});

export const { setProductDetails } = shoppingProductSlice.actions;

export default shoppingProductSlice.reducer;
