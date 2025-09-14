import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { UpdateProduct } from "./ProductApi";
import { addProduct, deleteProductById, fetchProductById, fetchProducts, undeleteProductById, updateProductById, Product, ProductFilters } from "./ProductApi";
import axios from "axios";
/*
interface Product {
  _id: string,
  title: string,
  description: string,
  category: string,
  brand: string
}*/
export interface ProductFormData {
  title: string;
  brand: string; // ID of brand
  category: string; // ID of category
  description: string;
  price: number;
  discountPercentage: number;
  stockQuantity: number;
  thumbnail: string;
  images: File[];

}
interface ProductState {
  status: string,
  productUpdateStatus: string,
  productAddStatus: string,
  productFetchStatus: string,
  products: Product[],
  totalResults: number,
  isFilterOpen: boolean,
  selectedProduct: null | Product,
  errors: null | any,
  successMessage: null | string
}
const initialState: ProductState = {
  status: "idle",
  productUpdateStatus: 'idle',
  productAddStatus: "idle",
  productFetchStatus: "idle",
  products: [],
  totalResults: 0,
  isFilterOpen: false,
  selectedProduct: null,
  errors: null,
  successMessage: null
}
interface apiResponse<T> {
  success: boolean,
  message: string,
  totalResults?: number,

  data: T
}

export const getAllProducts = createAsyncThunk<Product[]>("products/getProductAsync", async () => {
  const response = await axios.get('http://localhost:8001/api/v1/products/get-products')
  return response.data
})
export const addProductAsync = createAsyncThunk("products/addProductAsync", async (data: FormData) => {
  const addedProduct = await addProduct(data)
  return addedProduct
})
export const fetchProductsAsync = createAsyncThunk<{ data: Product[]; totalResults: number }, ProductFilters>("products/fetchProductsAsync", async (filters) => {
  const products = await fetchProducts(filters)
  return products
})
export const fetchProductByIdAsync = createAsyncThunk<apiResponse<Product>, string>("products/fetchProductByIdAsync", async (id) => {
  const selectedProduct = await fetchProductById(id)
  return selectedProduct
})
export const updateProductByIdAsync = createAsyncThunk<apiResponse<Product>, Partial<UpdateProduct>>("products/updateProductByIdAsync", async (update) => {
  const updatedProduct = await updateProductById(update)
  return updatedProduct
})
export const undeleteProductByIdAsync = createAsyncThunk<apiResponse<Product>, string>("products/undeleteProductByIdAsync", async (id) => {
  const unDeletedProduct = await undeleteProductById(id)
  return unDeletedProduct
})
export const deleteProductByIdAsync = createAsyncThunk<apiResponse<Product>, string>("products/deleteProductByIdAsync", async (id) => {
  const deletedProduct = await deleteProductById(id)
  return deletedProduct
})

const productSlice = createSlice({
  name: "productSlice",
  initialState: initialState,
  reducers: {
    clearProductErrors: (state) => {
      state.errors = null
    },
    clearProductSuccessMessage: (state) => {
      state.successMessage = null
    },
    resetProductStatus: (state) => {
      state.status = 'idle'
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null
    },
    resetProductUpdateStatus: (state) => {
      state.productUpdateStatus = 'idle'
    },
    resetProductAddStatus: (state) => {
      state.productAddStatus = 'idle'
    },
    toggleFilters: (state) => {
      state.isFilterOpen = !state.isFilterOpen
    },
    resetProductFetchStatus: (state) => {
      state.productFetchStatus = 'idle'
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addProductAsync.pending, (state) => {
        state.productAddStatus = 'pending'
      })
      .addCase(addProductAsync.fulfilled, (state, action) => {
        state.productAddStatus = 'fulfilled'
        state.products.push(action.payload)
      })
      .addCase(addProductAsync.rejected, (state, action) => {
        state.productAddStatus = 'rejected'
        state.errors = action.error
      })

      .addCase(fetchProductsAsync.pending, (state) => {
        state.productFetchStatus = 'pending'
      })
      .addCase(fetchProductsAsync.fulfilled, (state, action) => {
        state.productFetchStatus = 'fullfilled'
        state.products = action.payload.data
        state.totalResults = action.payload.totalResults
      })
      .addCase(fetchProductsAsync.rejected, (state, action) => {
        state.productFetchStatus = 'rejected'
        state.errors = action.error
      })

      .addCase(fetchProductByIdAsync.pending, (state) => {
        state.productFetchStatus = 'pending'
      })
      .addCase(fetchProductByIdAsync.fulfilled, (state, action) => {
        state.productFetchStatus = 'fullfilled'
        state.selectedProduct = action.payload.data
      })
      .addCase(fetchProductByIdAsync.rejected, (state, action) => {
        state.productFetchStatus = 'rejected'
        state.errors = action.error
      })

      .addCase(updateProductByIdAsync.pending, (state) => {
        state.productUpdateStatus = 'pending'
      })
      .addCase(updateProductByIdAsync.fulfilled, (state, action) => {
        state.productUpdateStatus = 'fullfilled'
        const index = state.products.findIndex((product) => product._id === action.payload.data._id)
        state.products[index] = action.payload.data
      })
      .addCase(updateProductByIdAsync.rejected, (state, action) => {
        state.productUpdateStatus = 'rejected'
        state.errors = action.error
      })

      .addCase(undeleteProductByIdAsync.pending, (state) => {
        state.status = 'pending'
      })
      .addCase(undeleteProductByIdAsync.fulfilled, (state, action) => {
        state.status = 'fullfilled'
        const index = state.products.findIndex((product) => product._id === action.payload.data._id)
        state.products[index] = action.payload.data
      })
      .addCase(undeleteProductByIdAsync.rejected, (state, action) => {
        state.status = 'rejected'
        state.errors = action.error
      })

      .addCase(deleteProductByIdAsync.pending, (state) => {
        state.status = 'pending'
      })
      .addCase(deleteProductByIdAsync.fulfilled, (state, action) => {
        state.status = 'fullfilled'
        const index = state.products.findIndex((product) => product._id === action.payload.data._id)
        state.products[index] = action.payload.data
      })
      .addCase(deleteProductByIdAsync.rejected, (state, action) => {
        state.status = 'rejected'
        state.errors = action.error
      }).addCase(getAllProducts.pending, (state) => {
        state.status = 'pending'
      }).addCase(getAllProducts.fulfilled, (state, action) => {
        state.products = action.payload
        console.log(state.products, "product state is getting")
      })
  }
})



// exporting actions
export const { clearProductSuccessMessage, clearProductErrors, clearSelectedProduct, resetProductStatus, resetProductUpdateStatus, resetProductAddStatus, toggleFilters, resetProductFetchStatus } = productSlice.actions

export default productSlice.reducer