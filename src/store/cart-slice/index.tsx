import axios from "axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ActivityIcon } from "lucide-react";
import { Product } from "../product-slice/ProductApi";

export interface CartItems {
  _id: string;
  product: Product,
  quantity: number
}
interface CartState {
  status: string,
  cartItems: CartItems[],
  cartItemAddStatus: string,
  cartItemRemoveStatus: string,
  errors: any | null,
  successMessage: string | null
}
interface getRequiredParam {
  user: string,
  product: string | undefined,
  quantity: number
}
const initialState: CartState = {
  status: "idle",
  cartItems: [],
  cartItemAddStatus: "idle",
  cartItemRemoveStatus: "idle",
  errors: null,
  successMessage: null
}
interface apiResponse<T> {
  data: T
}

export const addToCart = createAsyncThunk<apiResponse<CartItems>, { user: string | undefined, product: string | undefined, quantity?: number }>("/location", async ({ user, product, quantity }) => {
  const response = await axios.post("localhost", { user, product, quantity })
  return response.data
})


export const fetchCartItems = createAsyncThunk<apiResponse<CartItems[]>>(
  "cart/fetchCartItems",
  async (userId) => {
    const response = await axios.get(
      `http://localhost:5000/api/shop/cart/get/${userId}`
    );

    return response.data;
  }
);

export const deleteCartItemByIdAsync = createAsyncThunk<apiResponse<CartItems[]>, string>(
  "cart/deleteCartItem",
  async (id) => {
    const response = await axios.delete(
      `http://localhost:5000/api/shop/cart/${id}`
    );

    return response.data;
  }
);
export const updateCartItemByIdAsync = createAsyncThunk<apiResponse<CartItems>, { _id: string, quantity: number }>(
  "cart/updateCartQuantity",
  async ({ _id, quantity }) => {
    const response = await axios.put(
      "http://localhost:5000/api/shop/cart/update-cart",
      {
        _id,
        quantity,
      }
    );

    return response.data;
  }
);

export const resetCartByUserIdAsync = createAsyncThunk<apiResponse<CartItems>, string>('cart/resetCartByUserIdAsync', async (id) => {
  const updatedCart = await axios.delete(`/cart/${id}`)
  return updatedCart
})
export const Shopslice = createSlice({
  name: "ShopSlice",
  initialState,
  reducers: {
    resetCartItemAddStatus: (state) => {
      state.cartItemAddStatus = 'idle'
    },
    resetCartItemRemoveStatus: (state) => {
      state.cartItemRemoveStatus = 'idle'

    },
  },
  extraReducers: (builder) => {
    builder.addCase(addToCart.pending, (state) => {
      state.cartItemAddStatus = "loading";
    }
    ).addCase(addToCart.fulfilled, (state, action) => {
      state.cartItemAddStatus = "fulfilled";
      state.cartItems.push(action.payload.data)


    }).addCase(addToCart.rejected, (state, action) => {
      state.cartItemAddStatus = "rejected",
        state.errors = action.error

    }).addCase(fetchCartItems.pending, (state) => {
      state.status = "pending"
    })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.status = "fulfilled"
        state.cartItems = action.payload.data;
      })
      .addCase(fetchCartItems.rejected, (state) => {
        state.status = "rejected";

      })
      .addCase(updateCartItemByIdAsync.pending, (state) => {
        state.status = "pending";
      })
      .addCase(updateCartItemByIdAsync.fulfilled, (state, action) => {
        state.status = "fulfilled";
        const updatedItem = action.payload.data;
        const index = state.cartItems.findIndex((item) => {
          item._id === updatedItem._id
        })
        if (index != -1) {
          state.cartItems[index] = updatedItem;
        }
      })
      .addCase(updateCartItemByIdAsync.rejected, (state) => {
        state.status = "rejected";

      })
      .addCase(deleteCartItemByIdAsync.pending, (state) => {
        state.cartItemRemoveStatus = "pending";
      })
      .addCase(deleteCartItemByIdAsync.fulfilled, (state, action) => {
        state.cartItemRemoveStatus = "fulfilled";
        state.cartItems = action.payload.data

      })
      .addCase(deleteCartItemByIdAsync.rejected, (state) => {
        state.cartItemRemoveStatus = "rejected";
        state.cartItems = [];
      }).addCase(resetCartByUserIdAsync.pending, (state) => {
        state.status = 'pending'
      })
      .addCase(resetCartByUserIdAsync.fulfilled, (state) => {
        state.status = 'fulfilled'
        state.cartItems = []
      })
      .addCase(resetCartByUserIdAsync.rejected, (state, action) => {
        state.status = 'rejected'
        state.errors = action.error
      })
      ;
  }


})

export const { resetCartItemAddStatus, resetCartItemRemoveStatus } = Shopslice.actions
export default Shopslice.reducer