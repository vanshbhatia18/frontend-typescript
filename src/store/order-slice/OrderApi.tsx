import axios from "axios"
import { Product } from "../product-slice/ProductApi"

type productOrder = {
  _id: string,
  quantity: number
  product: Product
}
interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
}
export type Order = {
  _id: string
  user: string,
  item: productOrder[],
  address: Address[],
  status: string,
  paymentMode: string,
  total: number,
  createdAt: Date
}

export const createOrder = async (order: any) => {
  try {
    const res = await axios.post("/orders", order)
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}

export const getOrderByUserId = async (id: any) => {
  try {
    const res = await axios.get(`/orders/user/${id}`)
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}

export const getAllOrders = async () => {
  try {
    const res = await axios.get(`/orders`)
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}

export const updateOrderById = async (update: any) => {
  try {
    const res = await axios.patch(`/orders/${update._id}`, update)
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}