import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./auth-slice";
import brandReducer from "./brand-slice"
import categoryReducer from "./category-slice"
import productReducer from "./product-slice"
import wishlistReducer from "./wishlist-slice "
import cartReducer from "./cart-slice"
import reviewReducer from "./review-slice"
import orderReducer from "../store/order-slice"
import addressReducer from "../store/address-slice/"
export const store = configureStore({
  reducer: {
    auth: authReducer,
    brandSlice: brandReducer,
    categorySlice: categoryReducer,
    productSlice: productReducer,
    wishlistSlice: wishlistReducer,
    cartSlice: cartReducer,
    reviewSlice: reviewReducer,
    orderSlice: orderReducer,
    addressSlice: addressReducer

  }
})
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
//export default store;