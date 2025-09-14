import axios from "axios";
import { Brand } from "../brand-slice/index"
import { Category } from "../category-slice/CategoriesApi"
import { ProductFormData } from "./index";
import { SortOption } from "../../components/admin/components/AdminDashBoard";
export interface Product {
  _id: string;
  brand: Brand;
  stockQuantity: number;
  category: Category;
  title: string;
  price: number;
  discountPercentage: number;
  description: string;
  thumbnail: string
  images: string[]
  isDeleted: boolean
  // ...other fields
}
export interface UpdateProduct {
  _id: string;
  brand: string;
  stockQuantity: number;
  category: string;
  title: string;
  price: number;
  discountPercentage: number;
  description: string;
  thumbnail: string
  images: File[]
  isDeleted: boolean
  // ...other fields
}
export interface ProductPagination {
  page: number;
  limit: number;
}



export interface ProductFilters {
  brand?: string[];
  category?: string[];
  pagination?: ProductPagination;
  sort: SortOption | null;
  user?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  totalResults: number;
}



/** Add Product */
export const addProduct = async (data: FormData): Promise<Product> => {
  try {
    const res = await axios.post('http://localhost:8001/api/v1/products/add-product', data, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return res.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};

/** Fetch Products with filters and pagination */
export const fetchProducts = async (
  filters: ProductFilters
): Promise<{ data: Product[]; totalResults: number }> => {
  let queryString = '';

  if (filters.brand) {
    filters.brand.forEach((brand) => {
      queryString += `brand=${encodeURIComponent(brand)}&`;
    });
  }
  if (filters.category) {
    filters.category.forEach((category) => {
      queryString += `category=${encodeURIComponent(category)}&`;
    });
  }
  if (filters.pagination) {
    queryString += `page=${filters.pagination.page}&limit=${filters.pagination.limit}&`;
  }
  if (filters.sort) {
    queryString += `sort=${filters.sort.sort}&order=${filters.sort.order}&`;
  }
  if (filters.user) {
    queryString += `user=${encodeURIComponent(filters.user)}&`;
  }

  try {
    const res = await axios.get<Product[]>(`/products?${queryString}`);
    // Extract X-Total-Count header (note: axios puts all headers in lowercase)
    const totalResultsHeader = res.headers['x-total-count'];
    const totalResults = totalResultsHeader;
    return { data: res.data, totalResults };
  } catch (error: any) {
    throw error.response?.data || error;
  }
};

/** Fetch Product by ID */
export const fetchProductById = async (id: string): Promise<ApiResponse<Product>> => {
  try {
    const res = await axios.get(`/products/${id}`);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};

/** Update Product by ID */
export const updateProductById = async (update: Partial<UpdateProduct>): Promise<ApiResponse<Product>> => {
  try {
    const res = await axios.patch<ApiResponse<Product>>(`/products/${update._id}`, update);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};

/** Undelete Product by ID */
export const undeleteProductById = async (id: string): Promise<ApiResponse<Product>> => {
  try {
    const res = await axios.patch<ApiResponse<Product>>(`/products/undelete/${id}`);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};

/** Delete Product by ID */
export const deleteProductById = async (id: string): Promise<ApiResponse<Product>> => {
  try {
    const res = await axios.delete<ApiResponse<Product>>(`/products/${id}`);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};
