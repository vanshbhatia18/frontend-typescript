import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Address, addAddress, deleteAddressById, fetchAddressByUserId, updateAddressById, AddressForm } from "./AddressApi";
import { RootState } from "../store";

interface AuthState {
  status: "idle" | "pending" | "rejected" | "fulfilled",
  addressAddStatus: "idle" | "pending" | "rejected" | "fulfilled",
  addressDeleteStatus: "idle" | "pending" | "rejected" | "fulfilled",
  addressUpdateStatus: "idle" | "pending" | "rejected" | "fulfilled",
  addresses: Address[],
  errors: null | any,
  successMessage: null | string
}
export interface apiResponse<T> {
  data: T
}
const initialState: AuthState = {
  status: "idle",
  addressAddStatus: "idle",
  addressDeleteStatus: "idle",
  addressUpdateStatus: "idle",
  addresses: [],
  errors: null,
  successMessage: null
}


export const addAddressAsync = createAsyncThunk<apiResponse<Address>, AddressForm>('address/addAddressAsync', async (address) => {
  const createdAddress = await addAddress(address)
  return createdAddress
})
export const fetchAddressByUserIdAsync = createAsyncThunk<apiResponse<Address[]>, string>('address/fetchAddressByUserIdAsync', async (id) => {
  const addresses = await fetchAddressByUserId(id)
  return addresses
})
export const updateAddressByIdAsync = createAsyncThunk<apiResponse<Address>, Address>('address/updateAddressByIdAsync', async (id) => {
  const updatedAddress = await updateAddressById(id)
  return updatedAddress
})
export const deleteAddressByIdAsync = createAsyncThunk<apiResponse<Address>, string>('address/deleteAddressByIdAsync', async (id) => {
  const deletedAddress = await deleteAddressById(id)
  return deletedAddress
})

const addressSlice = createSlice({
  name: "addressSlice",
  initialState: initialState,
  reducers: {
    resetAddressStatus: (state) => {
      state.status = 'idle'
    },
    resetAddressAddStatus: (state) => {
      state.addressAddStatus = "idle"
    },
    resetAddressDeleteStatus: (state) => {
      state.addressDeleteStatus = "idle"
    },
    resetAddressUpdateStatus: (state) => {
      state.addressUpdateStatus = "idle"
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addAddressAsync.pending, (state) => {
        state.addressAddStatus = 'pending'
      })
      .addCase(addAddressAsync.fulfilled, (state, action) => {
        state.addressAddStatus = 'fulfilled'
        state.addresses.push(action.payload.data)
      })
      .addCase(addAddressAsync.rejected, (state, action) => {
        state.addressAddStatus = 'rejected'
        state.errors = action.error
      })

      .addCase(fetchAddressByUserIdAsync.pending, (state) => {
        state.status = 'pending'
      })
      .addCase(fetchAddressByUserIdAsync.fulfilled, (state, action) => {
        state.status = 'fulfilled'
        state.addresses = action.payload.data
      })
      .addCase(fetchAddressByUserIdAsync.rejected, (state, action) => {
        state.status = 'rejected'
        state.errors = action.error
      })

      .addCase(updateAddressByIdAsync.pending, (state) => {
        state.addressUpdateStatus = 'pending'
      })
      .addCase(updateAddressByIdAsync.fulfilled, (state, action) => {
        state.addressUpdateStatus = 'fulfilled'
        const index = state.addresses.findIndex((address) => address._id === action.payload.data._id)
        state.addresses[index] = action.payload.data
      })
      .addCase(updateAddressByIdAsync.rejected, (state, action) => {
        state.addressUpdateStatus = 'rejected'
        state.errors = action.error
      })

      .addCase(deleteAddressByIdAsync.pending, (state) => {
        state.addressDeleteStatus = 'pending'
      })
      .addCase(deleteAddressByIdAsync.fulfilled, (state, action) => {
        state.addressDeleteStatus = 'fulfilled'
        state.addresses = state.addresses.filter((address) => address._id !== action.payload.data._id)
      })
      .addCase(deleteAddressByIdAsync.rejected, (state, action) => {
        state.addressDeleteStatus = 'rejected'
        state.errors = action.error
      })
  }
})

// exporting selectors
export const selectAddressStatus = (state: RootState) => state.addressSlice.status
export const selectAddresses = (state: RootState) => state.addressSlice.addresses
export const selectAddressErrors = (state: RootState) => state.addressSlice.errors
export const selectAddressSuccessMessage = (state: RootState) => state.addressSlice.successMessage
export const selectAddressAddStatus = (state: RootState) => state.addressSlice.addressAddStatus
export const selectAddressDeleteStatus = (state: RootState) => state.addressSlice.addressDeleteStatus
export const selectAddressUpdateStatus = (state: RootState) => state.addressSlice.addressUpdateStatus

// exporting reducers
export const { resetAddressStatus, resetAddressAddStatus, resetAddressDeleteStatus, resetAddressUpdateStatus } = addressSlice.actions

export default addressSlice.reducer