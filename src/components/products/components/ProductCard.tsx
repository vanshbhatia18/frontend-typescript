import { FormHelperText, Paper, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Favorite from '@mui/icons-material/Favorite';
import Checkbox from '@mui/material/Checkbox';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import { User } from "../../../store/auth-slice/index"
import { addToCart } from '../../../store/cart-slice/index';
import { CartItems } from '../../../store/cart-slice/index';
import { motion } from 'framer-motion';
import { WishlistItem } from "../../../store/wishlist-slice /WishlistApi"
import { MouseEvent } from 'react';
import { Images } from 'lucide-react';


// Types for ProductCard props
interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  thumbnail: string;
  images: string[];
  brand: string;
  stockQuantity?: number;
  handleAddRemoveFromWishlist?: (
    e: React.ChangeEvent<HTMLInputElement>,
    id: string
  ) => void;
  isWishlistCard?: boolean;
  isAdminCard?: boolean;
}



interface ProductObject {
  _id: string;
  // ...other product fields
}




export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  price,
  thumbnail,
  images,
  brand,
  stockQuantity,
  handleAddRemoveFromWishlist,
  isWishlistCard = false,
  isAdminCard = false,
}) => {
  const navigate = useNavigate();
  const { items } = useSelector((state: RootState) => state.wishlistSlice);
  const { loggedUser } = useSelector((state: RootState) => state.auth);
  const wishlistItems: WishlistItem[] = items;
  const loggedInUser: User | null = loggedUser;
  const { cartItems } = useSelector((state: RootState) => state.cartSlice);
  const MotionButton = motion.button as React.ComponentType<
    React.ButtonHTMLAttributes<HTMLButtonElement> & { whileHover?: any; whileTap?: any }
  >;
  const dispatch = useDispatch<any>();

  const theme = useTheme();
  const is1410 = useMediaQuery(theme.breakpoints.down(1410));
  const is932 = useMediaQuery(theme.breakpoints.down(932));
  const is752 = useMediaQuery(theme.breakpoints.down(752));
  const is500 = useMediaQuery(theme.breakpoints.down(500));
  const is608 = useMediaQuery(theme.breakpoints.down(608));
  const is488 = useMediaQuery(theme.breakpoints.down(488));
  const is408 = useMediaQuery(theme.breakpoints.down(408));

  const isProductAlreadyinWishlist = wishlistItems.some(
    (item) => item.product._id === id
  );
  const isProductAlreadyInCart = cartItems.some(
    (item) => item.product._id === id
  );

  const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!loggedInUser) return;
    const data = { user: loggedInUser._id, product: id, quantity: 5 };
    dispatch(addToCart(data));
  };

  //if (!isProductAlreadyinWishlist) return null;
  const shouldUsePaper =
    !isAdminCard && !isWishlistCard && !is408;
  return (
    <Stack

      component={isAdminCard ? 'div' : isWishlistCard ? 'div' : is408 ? 'div' : Paper}
      mt={is408 ? 2 : 0}
      elevation={1}
      p={2}
      width={
        is408
          ? 'auto'
          : is488
            ? '200px'
            : is608
              ? '240px'
              : is752
                ? '300px'
                : is932
                  ? '240px'
                  : is1410
                    ? '300px'
                    : '340px'
      }
      sx={{ cursor: 'pointer' }}
      onClick={() => navigate(`/product-details/${id}`)}
    >
      {/* image display */}
      {images.map((img) => <Stack>

        <img
          width={'100%'}
          style={{ aspectRatio: '1/1', objectFit: 'contain' }}
          height={'100%'}
          src={img}
          alt={`${title} photo unavailable`}
        />
      </Stack>)}


      {/* lower section */}
      <Stack flex={2} justifyContent={'flex-end'} spacing={1} rowGap={2}>
        <Stack>
          <Stack
            flexDirection={'row'}
            alignItems={'center'}
            justifyContent={'space-between'}
          >
            <Typography variant="h6" fontWeight={400}>
              {title}
            </Typography>
            {!isAdminCard && (
              <motion.div
                whileHover={{ scale: 1.3, y: -10, zIndex: 100 }}
                whileTap={{ scale: 1 }}
                transition={{ duration: 0.4, type: 'spring' }}
              >
                <Checkbox
                  onClick={(e) => e.stopPropagation()}
                  checked={isProductAlreadyinWishlist}
                  onChange={handleAddRemoveFromWishlist ? (e) => handleAddRemoveFromWishlist(e, id) : undefined}
                  icon={<FavoriteBorder />}
                  checkedIcon={<Favorite sx={{ color: 'red' }} />}
                />
              </motion.div>
            )}
          </Stack>
          <Typography color={'text.secondary'}>{brand}</Typography>
        </Stack>

        <Stack
          sx={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography>${price}</Typography>
          {!isWishlistCard ? (
            isProductAlreadyInCart ? (
              'Added to cart'
            ) : !isAdminCard ? (
              <MotionButton
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 1 }}
                onClick={(e) => handleAddToCart(e)}
                style={{
                  padding: '10px 15px',
                  borderRadius: '3px',
                  outline: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: 'black',
                  color: 'white',
                  fontSize: is408
                    ? '.9rem'
                    : is488
                      ? '.7rem'
                      : is500
                        ? '.8rem'
                        : '.9rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    columnGap: '.5rem',
                  }}
                >
                  <p>Add To Cart</p>
                </div>
              </MotionButton>
            ) : (
              ''
            )
          ) : (
            ''
          )}
        </Stack>
        {stockQuantity && stockQuantity <= 20 && (
          <FormHelperText sx={{ fontSize: '.9rem' }} error>
            {stockQuantity === 1
              ? 'Only 1 stock is left'
              : 'Only few are left'}
          </FormHelperText>
        )}
      </Stack>
    </Stack>
  );
};
