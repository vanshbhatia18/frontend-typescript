import React, { useEffect, useState, ChangeEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {
  clearSelectedProduct,
  fetchProductByIdAsync,
  resetProductFetchStatus,


} from '../../../store/product-slice/index'
import {
  Box,
  Checkbox,
  Rating,
  Stack,
  Typography,
  useMediaQuery,

} from '@mui/material'
import {
  addToCart,
  resetCartItemAddStatus,


} from '../../../store/cart-slice/index'
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";

import {
  fetchReviewsByProductIdAsync,
  resetReviewFetchStatus,

} from '../../../store/review-slice/index'
import { Reviews } from '../../review/components/Reviews'
import { toast } from 'react-toastify'
import { MotionConfig, motion, type MotionProps } from 'framer-motion'
import FavoriteBorder from '@mui/icons-material/FavoriteBorder'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CachedOutlinedIcon from '@mui/icons-material/CachedOutlined';
import Favorite from '@mui/icons-material/Favorite'
import {
  createWishlistItemAsync,
  deleteWishlistItemByIdAsync,
  resetWishlistItemAddStatus,
  resetWishlistItemDeleteStatus,

} from '../../../store/wishlist-slice /index'
import { useTheme } from '@mui/material'
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

import Lottie from 'lottie-react'
import loadingAnimation from '../../../assets/animations/loading.json'
import { RootState } from '../../../store/store'
// ==================================
// Type Declarations
// ==================================


// Replace with your root state interface

// ==================================

const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const COLORS = ['#020202', '#F6F6F6', '#B82222', '#BEA9A9', '#E2BB8D']


export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>()

  const { loggedUser } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<any>()

  const [quantity, setQuantity] = useState<number>(1)
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(-1)

  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0)
  const theme = useTheme()
  const is1420 = useMediaQuery(theme.breakpoints.down(1420))
  const is990 = useMediaQuery(theme.breakpoints.down(990))
  const is840 = useMediaQuery(theme.breakpoints.down(840))
  const is500 = useMediaQuery(theme.breakpoints.down(500))
  const is480 = useMediaQuery(theme.breakpoints.down(480))
  const is387 = useMediaQuery(theme.breakpoints.down(387))
  const is340 = useMediaQuery(theme.breakpoints.down(340))

  const { wishlistItemAddStatus,
    wishlistItemDeleteStatus,
    items } = useSelector((state: RootState) => state.wishlistSlice)

  const isProductAlreadyinWishlist = items && items.some((item) => item.product._id === id)

  const { productFetchStatus, selectedProduct } = useSelector((state: RootState) => state.productSlice)
  const { reviewFetchStatus,
    reviews } = useSelector((state: RootState) => state.reviewSlice)

  const totalReviewRating = reviews.reduce((acc, review) => acc + review.rating, 0)
  const totalReviews = reviews.length
  const averageRating = totalReviews > 0 ? Math.ceil(totalReviewRating / totalReviews) : 0
  const { cartItems, cartItemAddStatus } = useSelector((state: RootState) => state.cartSlice)
  const isProductAlreadyInCart = cartItems && cartItems.some((item) => item.product._id === id)

  type MotionDivProps = MotionProps & React.HTMLAttributes<HTMLDivElement>;
  const MotionDiv = motion.div as React.FC<MotionDivProps>;
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto"
    })
  }, [])

  useEffect(() => {
    if (id) {
      dispatch(fetchProductByIdAsync(id))
      dispatch(fetchReviewsByProductIdAsync(id))
    }
  }, [id, dispatch])

  useEffect(() => {
    if (cartItemAddStatus === 'fulfilled') {
      toast.success("Product added to cart")
    } else if (cartItemAddStatus === 'rejected') {
      toast.error('Error adding product to cart, please try again later')
    }
  }, [cartItemAddStatus])

  useEffect(() => {
    if (wishlistItemAddStatus === 'fulfilled') {
      toast.success("Product added to wishlist")
    } else if (wishlistItemAddStatus === 'rejected') {
      toast.error("Error adding product to wishlist, please try again later")
    }
  }, [wishlistItemAddStatus])

  useEffect(() => {
    if (wishlistItemDeleteStatus === 'fulfilled') {
      toast.success("Product removed from wishlist")
    } else if (wishlistItemDeleteStatus === 'rejected') {
      toast.error("Error removing product from wishlist, please try again later")
    }
  }, [wishlistItemDeleteStatus])

  useEffect(() => {
    if (productFetchStatus === 'rejected') {
      toast.error("Error fetching product details, please try again later")
    }
  }, [productFetchStatus])

  useEffect(() => {
    if (reviewFetchStatus === 'rejected') {
      toast.error("Error fetching product reviews, please try again later")
    }
  }, [reviewFetchStatus])

  useEffect(() => {
    return () => {
      dispatch(clearSelectedProduct())
      dispatch(resetProductFetchStatus())
      dispatch(resetReviewFetchStatus())
      dispatch(resetWishlistItemDeleteStatus())
      dispatch(resetWishlistItemAddStatus())
      dispatch(resetCartItemAddStatus())
    }
  }, [dispatch])
  const MotionButton = motion.button as React.ComponentType<
    React.ButtonHTMLAttributes<HTMLButtonElement> & { whileHover?: any; whileTap?: any }
  >;
  const handleAddToCart = () => {
    if (!loggedUser) return
    const item = { user: loggedUser._id, product: id, quantity }
    dispatch(addToCart(item))                               
    setQuantity(1)
  }

  const handleDecreaseQty = () => {
    if (quantity !== 1) {
      setQuantity(quantity - 1)
    }
  }

  const handleIncreaseQty = () => {
    if (selectedProduct && quantity < 20 && quantity < selectedProduct?.stockQuantity) {
      setQuantity(quantity + 1)
    }
  }

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size)
  }

  const handleAddRemoveFromWishlist = (e: ChangeEvent<HTMLInputElement>) => {
    if (!loggedUser) return
    if (e.target.checked) {
      const data = { user: loggedUser?._id, product: id }
      dispatch(createWishlistItemAsync(data))
    } else if (!e.target.checked) {
      const index = items.findIndex((item) => item.product._id === id)
      dispatch(deleteWishlistItemByIdAsync(items[index]._id));
    }
  }

  const [activeStep, setActiveStep] = useState<number>(0);
  const maxSteps = selectedProduct?.images?.length || 0;

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStepChange = (step: number) => {
    setActiveStep(step);
  };

  // Rendering

  return (
    <>
      {!(productFetchStatus === 'rejected' && reviewFetchStatus === 'rejected') &&
        <Stack sx={{ justifyContent: 'center', alignItems: 'center', mb: '2rem', rowGap: "2rem" }}>
          {
            (productFetchStatus === 'pending' || reviewFetchStatus === 'pending') ?
              <Stack width={is500 ? "35vh" : '25rem'} height={'calc(100vh - 4rem)'} justifyContent={'center'} alignItems={'center'}>
                <Lottie animationData={loadingAnimation} />
              </Stack>
              :
              <Stack>
                {/* product details */}
                <Stack width={is480 ? "auto" : is1420 ? "auto" : '88rem'} p={is480 ? 2 : 0} height={is840 ? "auto" : "50rem"} rowGap={5} mt={is840 ? 0 : 5} justifyContent={'center'} mb={5} flexDirection={is840 ? "column" : "row"} columnGap={is990 ? "2rem" : "5rem"}>
                  {/* left stack (images) */}
                  <Stack sx={{ flexDirection: "row", columnGap: "2.5rem", alignSelf: "flex-start", height: "100%" }}>
                    {/* image selection */}
                    {!is1420 && <Stack sx={{ display: "flex", rowGap: '1.5rem', height: "100%", overflowY: "scroll" }}>
                      {
                        selectedProduct?.images && selectedProduct.images.map((image, index) => (
                          <MotionDiv key={index} whileHover={{ scale: 1.1 }} whileTap={{ scale: 1 }} style={{ width: "200px", cursor: "pointer" }} onClick={() => setSelectedImageIndex(index)}>
                            <img style={{ width: "100%", objectFit: "contain" }} src={image} alt={`${selectedProduct.title} image`} />
                          </MotionDiv>
                        ))
                      }
                    </Stack>}
                    {/* selected image */}
                    <Stack mt={is480 ? "0rem" : '5rem'}>
                      <Stack width={is480 ? "100%" : is990 ? '400px' : "500px"}>
                        {selectedProduct?.images && selectedProduct.images.length > 0 ? (
                          <Carousel
                            showThumbs={true}
                            showStatus={false}
                            infiniteLoop
                            useKeyboardArrows
                            autoPlay
                            interval={3500}
                            selectedItem={selectedImageIndex}
                            onChange={setSelectedImageIndex}
                            dynamicHeight={true}
                            emulateTouch
                          >
                            {selectedProduct.images.map((image: string, idx: number) => (
                              <div key={idx}>
                                <img
                                  src={image}
                                  alt={`${selectedProduct.title} ${idx + 1}`}
                                  style={{ objectFit: "contain", maxHeight: "500px", background: "white" }}
                                />
                              </div>
                            ))}
                          </Carousel>
                        ) : (
                          <Typography>No images available</Typography>
                        )}
                      </Stack>
                    </Stack>

                  </Stack>

                  {/* right stack - about product */}
                  <Stack rowGap={"1.5rem"} width={is480 ? "100%" : '25rem'}>
                    {/* title rating price */}
                    <Stack rowGap={".5rem"}>
                      <Typography variant='h4' fontWeight={600}>{selectedProduct?.title}</Typography>
                      <Stack sx={{ flexDirection: "row", columnGap: is340 ? ".5rem" : "1rem", alignItems: "center", flexWrap: 'wrap', rowGap: '1rem' }}>
                        <Rating value={averageRating} readOnly />
                        <Typography>( {totalReviews === 0 ? "No reviews" : totalReviews === 1 ? `${totalReviews} Review` : `${totalReviews} Reviews`} )</Typography>

                        <Typography color={
                          selectedProduct?.stockQuantity !== undefined
                            ? (selectedProduct.stockQuantity <= 10
                              ? "error"
                              : selectedProduct.stockQuantity <= 20
                                ? "orange"
                                : "green")
                            : "textSecondary"
                        }>
                          {selectedProduct?.stockQuantity !== undefined
                            ? (selectedProduct.stockQuantity <= 10
                              ? `Only ${selectedProduct.stockQuantity} left`
                              : selectedProduct.stockQuantity <= 20
                                ? "Only few left"
                                : "In Stock")
                            : "Stock unknown"}
                        </Typography>
                      </Stack>
                      <Typography variant='h5'>${selectedProduct?.price}</Typography>
                    </Stack>
                    {/* description */}
                    <Stack rowGap={".8rem"}>
                      <Typography>{selectedProduct?.description}</Typography>
                      <hr />
                    </Stack>
                    {/* color, size and add-to-cart */}
                    {
                      !loggedUser?.isAdmin &&
                      <Stack sx={{ rowGap: "1.3rem" }} width={'fit-content'}>
                        {/* colors */}
                        <Stack flexDirection={'row'} alignItems={'center'} columnGap={is387 ? '5px' : '1rem'} width={'fit-content'}>
                          <Typography>Colors: </Typography>
                          <Stack flexDirection={'row'} columnGap={is387 ? ".5rem" : ".2rem"} >
                            {
                              COLORS.map((color, index) => (
                                <div
                                  key={index}
                                  style={{
                                    backgroundColor: "white",
                                    border: selectedColorIndex === index ? `1px solid ${theme.palette.primary.dark}` : "",
                                    width: is340 ? "40px" : "50px",
                                    height: is340 ? "40px" : "50px",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    borderRadius: "100%"
                                  }}>
                                  <div
                                    onClick={() => setSelectedColorIndex(index)}
                                    style={{
                                      width: "40px",
                                      height: "40px",
                                      border: color === '#F6F6F6' ? "1px solid gray" : "",
                                      backgroundColor: color,
                                      borderRadius: "100%"
                                    }} />
                                </div>
                              ))
                            }
                          </Stack>
                        </Stack>
                        {/* size */}
                        <Stack flexDirection={'row'} alignItems={'center'} columnGap={is387 ? '5px' : '1rem'} width={'fit-content'}>
                          <Typography>Size: </Typography>
                          <Stack flexDirection={'row'} columnGap={is387 ? ".5rem" : "1rem"}>
                            {
                              SIZES.map((size) => (
                                <MotionDiv
                                  key={size}
                                  onClick={() => handleSizeSelect(size)}
                                  whileHover={{ scale: 1.050 }}
                                  whileTap={{ scale: 1 }}
                                  style={{
                                    border: selectedSize === size ? '' : "1px solid gray",
                                    borderRadius: "8px",
                                    width: "30px",
                                    height: "30px",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    padding: "1.2rem",
                                    backgroundColor: selectedSize === size ? "#DB4444" : "whitesmoke",
                                    color: selectedSize === size ? "white" : ""
                                  }}>
                                  <p>{size}</p>
                                </MotionDiv>
                              ))
                            }
                          </Stack>
                        </Stack>
                        {/* quantity , add to cart and wishlist */}
                        <Stack flexDirection={"row"} columnGap={is387 ? ".3rem" : "1.5rem"} width={'100%'} >
                          <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'}>
                            <MotionConfig >
                              <MotionButton
                                onClick={handleDecreaseQty}
                                whileHover={{ scale: 1.050 }} whileTap={{ scale: 1 }}
                                style={{ padding: "10px 15px", fontSize: "1.050rem", color: "black", outline: "none", border: '1px solid black', borderRadius: "8px" }}>
                                -
                              </MotionButton>
                              <p style={{ margin: "0 1rem", fontSize: "1.1rem", fontWeight: '400' }}>{quantity}</p>
                              <MotionButton
                                onClick={handleIncreaseQty}
                                style={{ padding: "10px 15px", fontSize: "1.050rem", backgroundColor: "black", color: "white", outline: "none", border: 'none', borderRadius: "8px" }}>
                                +
                              </MotionButton>
                            </MotionConfig>
                          </Stack>
                          {/* add to cart */}
                          {
                            isProductAlreadyInCart ?
                              <button
                                style={{ padding: "10px 15px", fontSize: "1.050rem", backgroundColor: "black", color: "white", outline: "none", border: 'none', borderRadius: "8px" }}
                                onClick={() => navigate("/cart")}
                              >
                                In Cart
                              </button>
                              :
                              <MotionButton
                                whileHover={{ scale: 1.050 }}
                                whileTap={{ scale: 1 }}
                                onClick={handleAddToCart}
                                style={{ padding: "10px 15px", fontSize: "1.050rem", backgroundColor: "black", color: "white", outline: "none", border: 'none', borderRadius: "8px" }}>
                                Add To Cart
                              </MotionButton>
                          }
                          {/* wishlist */}
                          <motion.div style={{ border: "1px solid gray", borderRadius: "4px", display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <Checkbox
                              checked={isProductAlreadyinWishlist}
                              onChange={(e: ChangeEvent<HTMLInputElement>) => handleAddRemoveFromWishlist(e)}
                              icon={<FavoriteBorder />}
                              checkedIcon={<Favorite sx={{ color: 'red' }} />}
                            />
                          </motion.div>
                        </Stack>
                      </Stack>
                    }

                    {/* product perks */}
                    <Stack mt={3} sx={{ justifyContent: "center", alignItems: 'center', border: "1px gray solid", borderRadius: "7px" }}>
                      <Stack p={2} flexDirection={'row'} alignItems={"center"} columnGap={'1rem'} width={'100%'} justifyContent={'flex-sart'}>
                        <Box>
                          <LocalShippingOutlinedIcon />
                        </Box>
                        <Stack>
                          <Typography>Free Delivery</Typography>
                          <Typography>Enter your postal for delivery availabity</Typography>
                        </Stack>
                      </Stack>
                      <hr style={{ width: "100%" }} />
                      <Stack p={2} flexDirection={'row'} alignItems={"center"} width={'100%'} columnGap={'1rem'} justifyContent={'flex-start'}>
                        <Box>
                          <CachedOutlinedIcon />
                        </Box>
                        <Stack>
                          <Typography>Return Delivery</Typography>
                          <Typography>Free 30 Days Delivery Returns</Typography>
                        </Stack>
                      </Stack>
                    </Stack>
                  </Stack>

                </Stack>
                {/* reviews */}
                <Stack width={is1420 ? "auto" : '88rem'} p={is480 ? 2 : 0}>
                  <Reviews productId={id || ''} averageRating={averageRating} />
                </Stack>
              </Stack>
          }
        </Stack>
      }
    </>
  )
}
