import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { createOrder, getAllOrders, getOrderByUserId, updateOrderById } from './OrderApi'
import { Order } from './OrderApi'
interface OrderState {
  status: "idle" | "pending" | "fulfilled" | "rejected",
  orderUpdateStatus: "idle" | "pending" | "fulfilled" | "rejected"
  orderFetchStatus: string,
  orders: Order[],
  currentOrder: Order | null,
  errors: null | any,
  successMessage: null | string
}
interface apiResponse<T> {
  data: T

}
const initialState: OrderState = {
  status: "idle",
  orderUpdateStatus: "idle",
  orderFetchStatus: "idle",
  orders: [],
  currentOrder: null,
  errors: null,
  successMessage: null
}

export const createOrderAsync = createAsyncThunk<apiResponse<Order>, any>("orders/createOrderAsync", async (order) => {
  const createdOrder = await createOrder(order)
  return createdOrder
})

export const getAllOrdersAsync = createAsyncThunk<apiResponse<Order[]>>("orders/getAllOrdersAsync", async () => {
  const orders = await getAllOrders()
  return orders
})

export const getOrderByUserIdAsync = createAsyncThunk<apiResponse<Order[]>, any>("orders/getOrderByUserIdAsync", async (id) => {
  const orders = await getOrderByUserId(id)
  return orders
})

export const updateOrderByIdAsync = createAsyncThunk<apiResponse<Order>, any>("orders/updateOrderByIdAsync", async (update) => {
  const updatedOrder = await updateOrderById(update)
  return updatedOrder
})

const orderSlice = createSlice({
  name: 'orderSlice',
  initialState: initialState,
  reducers: {
    resetCurrentOrder: (state) => {
      state.currentOrder = null
    },
    resetOrderUpdateStatus: (state) => {
      state.orderUpdateStatus = 'idle'
    },
    resetOrderFetchStatus: (state) => {
      state.orderFetchStatus = 'idle'
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrderAsync.pending, (state) => {
        state.status = 'pending'
      })
      .addCase(createOrderAsync.fulfilled, (state, action) => {
        state.status = 'fulfilled'
        state.orders.push(action.payload.data)
        state.currentOrder = action.payload.data
      })
      .addCase(createOrderAsync.rejected, (state, action) => {
        state.status = 'rejected'
        state.errors = action.error
      })

      .addCase(getAllOrdersAsync.pending, (state) => {
        state.orderFetchStatus = 'pending'
      })
      .addCase(getAllOrdersAsync.fulfilled, (state, action) => {
        state.orderFetchStatus = 'fulfilled'
        state.orders = action.payload.data
      })
      .addCase(getAllOrdersAsync.rejected, (state, action) => {
        state.orderFetchStatus = 'rejected'
        state.errors = action.error
      })

      .addCase(getOrderByUserIdAsync.pending, (state) => {
        state.orderFetchStatus = 'pending'
      })
      .addCase(getOrderByUserIdAsync.fulfilled, (state, action) => {
        state.orderFetchStatus = 'fulfilled'
        state.orders = action.payload.data
      })
      .addCase(getOrderByUserIdAsync.rejected, (state, action) => {
        state.orderFetchStatus = 'rejected'
        state.errors = action.error
      })

      .addCase(updateOrderByIdAsync.pending, (state) => {
        state.orderUpdateStatus = 'pending'
      })
      .addCase(updateOrderByIdAsync.fulfilled, (state, action) => {
        state.orderUpdateStatus = 'fulfilled'
        const index = state.orders.findIndex((order) => order._id === action.payload.data._id)
        state.orders[index] = action.payload.data
      })
      .addCase(updateOrderByIdAsync.rejected, (state, action) => {
        state.orderUpdateStatus = 'rejected'
        state.errors = action.error
      })
  }
})

// exporting reducers
export const { resetCurrentOrder, resetOrderUpdateStatus, resetOrderFetchStatus } = orderSlice.actions



export default orderSlice.reducer