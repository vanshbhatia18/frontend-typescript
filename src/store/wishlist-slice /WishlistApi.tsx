import axios from 'axios';
// import your WishlistItem type or define here if not done

// You can define or import ApiResponse types if your API responses adhere to a standard format
// For this example, we'll type as needed
import { Product } from "../product-slice/ProductApi"
/** Create a wishlist item */
export interface WishlistItem {
  _id: string;
  product: Product;
  note: string
  // ...other fields
}
// API response shape for fetching wishlist (customize as needed)
export interface WishlistResponse {
  data: WishlistItem[];
  totalResults?: number;
}
export const createWishlistItem = async (
  data: { user: string | undefined, product: string | undefined }
): Promise<WishlistItem> => {
  try {
    const res = await axios.post<WishlistItem>('/wishlist', data);
    return res.data;
  } catch (error: any) {
    // Using optional chaining to safely access error response data
    throw error.response?.data || error;
  }
};

/** Fetch wishlist by user ID, returns data and optional totalResults header */
export const fetchWishlistByUserId = async (
  id: string
): Promise<{ data: WishlistItem[]; totalResults?: number }> => {
  try {
    const res = await axios.get<WishlistItem[]>(`/wishlist/user/${id}`);
    // Axios headers keys are lowercase; "X-Total-Count" becomes "x-total-count"
    const totalResultsHeader = res.headers['x-total-count'];
    const totalResults = totalResultsHeader ? parseInt(totalResultsHeader, 10) : undefined;
    return { data: res.data, totalResults };
  } catch (error: any) {
    throw error.response?.data || error;
  }
};

/** Update wishlist item by ID */
export const updateWishlistItemById = async (
  update: { _id: string, note: string }
): Promise<WishlistItem> => {
  try {
    const res = await axios.patch<WishlistItem>(`/wishlist/${update._id}`, update);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};

/** Delete wishlist item by ID */
export const deleteWishlistItemById = async (
  id: string
): Promise<WishlistItem> => {
  try {
    const res = await axios.delete<WishlistItem>(`/wishlist/${id}`);
    return res.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};
