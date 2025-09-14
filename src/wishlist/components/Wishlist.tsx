import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import Lottie from 'lottie-react';
import { motion } from 'framer-motion';
import { RootState } from '../../store/store';
// Import your assets and slices here:
import {
  createWishlistItemAsync,
  deleteWishlistItemByIdAsync,
  resetWishlistFetchStatus,
  resetWishlistItemAddStatus,
  resetWishlistItemDeleteStatus,
  resetWishlistItemUpdateStatus,
  selectWishlistFetchStatus,
  updateWishlistItemByIdAsync
} from '../../store/wishlist-slice ';
import { ProductCard } from '../../components/products/components/ProductCard';
import {
  addToCart,
  resetCartItemAddStatus,

} from '../../store/cart-slice';

// Correct import paths for your assets below as needed
import loadingAnimation from '../../assets/animations/loading.json';
import emptyWishlistAnimation from "../../assets/animations/emptyWishlist.json"


// If you have defined RootState, type useSelector for improved TS support
// import type { RootState } from '../../../store/store';





export const Wishlist: React.FC = () => {
  const dispatch = useDispatch<any>();

  // If you use RootState, type the selectors as e.g.:
  // const wishlistItems = useSelector((state: RootState) => selectWishlistItems(state));


  const { loggedUser } = useSelector((state: RootState) => state.auth)


  const { cartItemAddStatus,
    cartItems } = useSelector((state: RootState) => state.cartSlice)
  const { wishlistItemAddStatus,
    wishlistItemDeleteStatus,
    wishlistItemUpdateStatus,
    items } = useSelector((state: RootState) => state.wishlistSlice)
  const [editIndex, setEditIndex] = useState<number>(-1);
  const [editValue, setEditValue] = useState<string>('');
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const wishlistFetchStatus = useSelector(selectWishlistFetchStatus)
  const theme = useTheme();
  const is1130 = useMediaQuery(theme.breakpoints.down(1130));
  const is642 = useMediaQuery(theme.breakpoints.down(642));
  const is480 = useMediaQuery(theme.breakpoints.down(480));
  const isWishListEmpty = wishlistFetchStatus !== 'pending' && items?.length === 0;
  const handleAddRemoveFromWishlist = (
    e: React.ChangeEvent<HTMLInputElement>,
    productId: string
  ) => {
    if (e.target.checked) {
      const data = { user: loggedUser?._id, product: productId };
      dispatch(createWishlistItemAsync(data));
    } else {
      const index = items.findIndex(item => item.product._id === productId);
      if (index !== -1) {
        dispatch(deleteWishlistItemByIdAsync(items[index]._id));
      }
    }
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto' // "instant" is invalid, use "auto"
    });
  }, []);

  useEffect(() => {
    if (wishlistItemAddStatus === 'fulfilled') {
      toast.success('Product added to wishlist');
    } else if (wishlistItemAddStatus === 'rejected') {
      toast.error('Error adding product to wishlist, please try again later');
    }
  }, [wishlistItemAddStatus]);

  useEffect(() => {
    if (wishlistItemDeleteStatus === 'fulfilled') {
      toast.success('Product removed from wishlist');
    } else if (wishlistItemDeleteStatus === 'rejected') {
      toast.error('Error removing product from wishlist, please try again later');
    }
  }, [wishlistItemDeleteStatus]);

  useEffect(() => {
    if (wishlistItemUpdateStatus === 'fulfilled') {
      toast.success('Wishlist item updated');
    } else if (wishlistItemUpdateStatus === 'rejected') {
      toast.error('Error updating wishlist item');
    }
    setEditIndex(-1);
    setEditValue('');
  }, [wishlistItemUpdateStatus]);

  useEffect(() => {
    if (cartItemAddStatus === 'fulfilled') {
      toast.success('Product added to cart');
    } else if (cartItemAddStatus === 'rejected') {
      toast.error('Error adding product to cart, please try again later');
    }
  }, [cartItemAddStatus]);

  useEffect(() => {
    if (wishlistFetchStatus === 'rejected') {
      toast.error('Error fetching wishlist, please try again later');
    }
  }, [wishlistFetchStatus]);

  useEffect(() => {
    return () => {
      dispatch(resetWishlistFetchStatus());
      dispatch(resetCartItemAddStatus());
      dispatch(resetWishlistItemUpdateStatus());
      dispatch(resetWishlistItemDeleteStatus());
      dispatch(resetWishlistItemAddStatus());
    };
    // If dispatch is stable via useDispatch, leave dependency array as []
    // Otherwise add dispatch to dependencies.
  }, [dispatch]);

  const handleNoteUpdate = (wishlistItemId: string) => {
    const update = { _id: wishlistItemId, note: editValue };
    dispatch(updateWishlistItemByIdAsync(update));
  };

  const handleEdit = (index: number) => {
    setEditValue(items[index].note || '');
    setEditIndex(index);
  };

  const handleAddToCart = (productId: string) => {
    const data = { user: loggedUser?._id, product: productId };
    dispatch(addToCart(data));
  };

  return (
    <Stack justifyContent={'flex-start'} mt={is480 ? 3 : 5} mb={'14rem'} alignItems={'center'}>
      {wishlistFetchStatus === 'pending' ? (
        <Stack width={is480 ? 'auto' : '25rem'} height={'calc(100vh - 4rem)'} justifyContent={'center'} alignItems={'center'}>
          <Lottie animationData={loadingAnimation} />
        </Stack>
      ) : (
        <Stack width={is1130 ? 'auto' : '70rem'} rowGap={is480 ? 2 : 4}>
          {/* heading area and back button */}
          <Stack alignSelf={'flex-start'} flexDirection={'row'} columnGap={1} justifyContent={'center'} alignItems={'center'}>
            <motion.div whileHover={{ x: -5 }}>
              <IconButton component={Link} to={'/'}>
                <ArrowBackIcon fontSize={is480 ? 'medium' : 'large'} />
              </IconButton>
            </motion.div>
            <Typography variant="h4" fontWeight={500}>
              Your wishlist
            </Typography>
          </Stack>

          {/* product grid */}
          <Stack>
            {isWishListEmpty ? (

              <Stack
                minHeight={'60vh'}
                width={is642 ? 'auto' : '40rem'}
                justifySelf={'center'}
                alignSelf={'center'}
                justifyContent={'center'}
                alignItems={'center'}
              >
                <Lottie animationData={emptyWishlistAnimation} />
                <Typography variant="h6" fontWeight={300}>
                  You have no items in your wishlist
                </Typography>
              </Stack>
            ) : (
              // wishlist grid
              <Grid container gap={1} justifyContent={'center'} alignContent={'center'}>
                {items.map((item, index) => (
                  <Stack key={item._id} component={is480 ? 'div' : Paper} elevation={1}>
                    <ProductCard
                      key={item._id}
                      brand={item.product.brand.name}
                      id={item.product._id}
                      price={item.product.price}
                      stockQuantity={item.product.stockQuantity}
                      thumbnail={item.product.thumbnail}
                      title={item.product.title}
                      handleAddRemoveFromWishlist={handleAddRemoveFromWishlist}
                      isWishlistCard={true}
                    />

                    <Stack paddingLeft={2} paddingRight={2} paddingBottom={2}>
                      {/* note heading and icon */}
                      <Stack flexDirection={'row'} alignItems={'center'}>
                        <Typography variant="h6" fontWeight={400}>
                          Note
                        </Typography>
                        <IconButton onClick={() => handleEdit(index)}>
                          <EditOutlinedIcon />
                        </IconButton>
                      </Stack>

                      {editIndex === index ? (
                        <Stack rowGap={2}>
                          <TextField
                            multiline
                            rows={4}
                            value={editValue}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                              setEditValue(e.target.value)
                            }
                          />

                          <Stack flexDirection={'row'} alignSelf={'flex-end'} columnGap={1}>
                            <Button
                              onClick={() => handleNoteUpdate(item._id)}
                              size="small"
                              variant="contained"
                            >
                              Update
                            </Button>
                            <Button
                              onClick={() => setEditIndex(-1)}
                              size="small"
                              variant="outlined"
                              color="error"
                            >
                              Cancel
                            </Button>
                          </Stack>
                        </Stack>
                      ) : (
                        <Box>
                          <Typography
                            sx={{
                              wordWrap: 'break-word',
                              color: item.note ? 'text.primary' : 'GrayText',
                            }}
                          >
                            {item.note ? item.note : 'Add a custom note here'}
                          </Typography>
                        </Box>
                      )}

                      {cartItems.some(
                        cartItem => cartItem.product._id === item.product._id
                      ) ? (
                        <Button sx={{ mt: 4 }} size="small" variant="outlined" component={Link} to={'/cart'}>
                          Already in cart
                        </Button>
                      ) : (
                        <Button
                          sx={{ mt: 4 }}
                          size="small"
                          onClick={() => handleAddToCart(item.product._id)}
                          variant="outlined"
                        >
                          Add To Cart
                        </Button>
                      )}
                    </Stack>
                  </Stack>
                ))}
              </Grid>
            )}
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};

