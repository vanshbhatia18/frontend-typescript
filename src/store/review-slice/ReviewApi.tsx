import axios from "axios"
import { User } from "../auth-slice/index"
import { Product } from "../product-slice/ProductApi"
export type Review = {
  _id: string
  user: User,
  product: Product,
  rating: number,
  comment: string,
  createdAt: string


}

export interface apiResponse<T> {
  data: T
}




export const createReview = async (review: { rating: number, user: string, product: string, comment: string }): Promise<apiResponse<Review>> => {
  try {
    const res = await axios.post('/reviews', review)
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}
export const fetchReviewsByProductId = async (id: string): Promise<apiResponse<Review[]>> => {
  try {
    const res = await axios.get(`/reviews/product/${id}`)
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}

export const updateReviewById = async (update: { _id: string, rating: number, comment: string }): Promise<apiResponse<Review>> => {
  try {
    const res = await axios.patch(`/reviews/${update._id}`, update)
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}
export const deleteReviewById = async (id: string) => {
  try {
    const res = await axios.delete(`/reviews/${id}`)
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}