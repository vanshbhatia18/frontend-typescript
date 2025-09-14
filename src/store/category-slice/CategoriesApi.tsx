import axios from "axios"

export interface Category {
  _id: string;
  name: string;

}

export interface CategoryState {
  status: 'idle' | 'fulfilled' | 'rejected';
  categories: Category[];
  errors: any | null;
}

export const fetchAllCategories = async (): Promise<Category[]> => {
  try {
    const res = await axios.get("http://localhost:8008/api/v1/categories")
    return res.data
  } catch (error: any) {
    throw error.response.data
  }
}