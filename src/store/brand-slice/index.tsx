import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"
export type Brand = {
  _id: string
  name: string
}

const initialState: BrandState = {
  status: "idle",
  brands: [],
  error: null
}
interface BrandState {
  status: string,
  brands: Brand[],
  error: any | null

}
export const fetchAllTheBrands = createAsyncThunk<Brand[]>("brands", async () => {
  const response = await axios.get("http://localhost:8001/api/v1/getBrands/brands");
  console.log(response.data, "response data is ")
  return response.data

}




)
export const addBrand = createAsyncThunk<Brand, { name: string }>("added-brand", async (data) => {
  const response = await axios.post("http://localhost:8001/api/v1/getBrands/add-brand", data)
  return response.data
})
const brandSlice = createSlice({
  name: "brandSlice",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllTheBrands.pending, (state) => {
        state.status = 'idle'
      })
      .addCase(fetchAllTheBrands.fulfilled, (state, action) => {
        state.status = 'fulfilled'
        state.brands = action.payload
        console.log(state.brands, "brand state is");
        console.log(action.payload)
      })
      .addCase(fetchAllTheBrands.rejected, (state, action) => {
        state.status = 'rejected'
        state.error = action.error
      }).addCase(addBrand.pending, (state) => {
        state.status = 'idle';
      }).addCase(addBrand.fulfilled, (state, action) => {
        state.status = 'fulfilled';
        state.brands.push(action.payload)
      }).addCase(addBrand.rejected, (state, action) => {
        state.status = 'rejected';

      })

  }
})

export default brandSlice.reducer