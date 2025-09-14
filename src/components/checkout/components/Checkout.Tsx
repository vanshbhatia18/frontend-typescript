import {
  Stack,
  TextField,
  Typography,
  Button,
  Grid,
  FormControl,
  Radio,
  Paper,
  IconButton,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
import React, { useEffect, useState } from 'react';
import { Cart } from '../../cart/components/Cart';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  addAddressAsync,
  selectAddressStatus,
  selectAddresses
} from '../../../store/address-slice';
import { AddressForm } from '../../../store/address-slice/AddressApi';
import { Link, useNavigate } from 'react-router-dom';
import {
  createOrderAsync,

} from '../../../store/order-slice';
import {
  resetCartByUserIdAsync,

} from '../../../store/cart-slice';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { SHIPPING, TAXES } from '../../../constants';
import { motion } from 'framer-motion';
import { RootState, AppDispatch } from '../../../store/store';
import { Address } from '../../../store/address-slice/AddressApi';



interface CheckoutFormData {
  type: string;
  street: string;
  country: string;
  phoneNumber: string;
  city: string;
  state: string;
  postalCode: string;
}

// ----------------------------
export const Checkout: React.FC = () => {
  const { addresses } = useSelector((state: RootState) => state.addressSlice);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(addresses[0] || null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'COD' | 'CARD'>('COD');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<CheckoutFormData>();
  const dispatch = useDispatch<any>();


  const { loggedUser } = useSelector((state: RootState) => state.auth);
  const addressStatus = useSelector(selectAddressStatus);
  const navigate = useNavigate();
  const { cartItems } = useSelector((state: RootState) => state.cartSlice);
  const { status } = useSelector((state: RootState) => state.orderSlice);
  const { currentOrder } = useSelector((state: RootState) => state.orderSlice);

  const orderTotal = cartItems.reduce(
    (acc, item) => item.product.price * item.quantity + acc,
    0
  );

  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  // Reset form after adding address
  useEffect(() => {
    if (addressStatus === 'fulfilled') {
      reset();
    } else if (addressStatus === 'rejected') {
      alert('Error adding your address');
    }
  }, [addressStatus, reset]);

  // Navigate to success page after order
  useEffect(() => {
    if (currentOrder && currentOrder?._id) {
      if (loggedUser?._id) {
        dispatch(resetCartByUserIdAsync(loggedUser._id));
      }
      navigate(`/order-success/${currentOrder._id}`);
    }
  }, [currentOrder, loggedUser, dispatch, navigate]);

  const handleAddAddress: SubmitHandler<CheckoutFormData> = (data) => {
    if (!loggedUser?._id) return;
    const address: AddressForm = { ...data, user: loggedUser._id };
    dispatch(addAddressAsync(address));
  };

  const handleCreateOrder = () => {
    if (!loggedUser?._id || !selectedAddress) return;
    const order = {
      user: loggedUser._id,
      item: cartItems,
      address: selectedAddress,
      paymentMode: selectedPaymentMethod,
      total: orderTotal + SHIPPING + TAXES
    };
    dispatch(createOrderAsync(order));
  };

  return (
    <Stack
      flexDirection="row"
      p={2}
      rowGap={10}
      justifyContent="center"
      flexWrap="wrap"
      mb="5rem"
      mt={2}
      columnGap={4}
      alignItems="flex-start"
    >
      {/* LEFT BOX */}
      <Stack rowGap={4}>
        {/* Heading */}
        <Stack flexDirection="row" columnGap={is480 ? 0.3 : 1} alignItems="center">
          <motion.div whileHover={{ x: -5 }}>
            <IconButton component={Link} to="/cart">
              <ArrowBackIcon fontSize={is480 ? 'medium' : 'large'} />
            </IconButton>
          </motion.div>
          <Typography variant="h4">Shipping Information</Typography>
        </Stack>

        {/* Address Form */}
        <Stack
          component="form"
          noValidate
          rowGap={2}
          onSubmit={handleSubmit(handleAddAddress)}
        >
          <Stack>
            <Typography gutterBottom>Type</Typography>
            <TextField
              placeholder="Eg. Home, Business"
              {...register('type', { required: true })}
            />
          </Stack>

          <Stack>
            <Typography gutterBottom>Street</Typography>
            <TextField {...register('street', { required: true })} />
          </Stack>

          <Stack>
            <Typography gutterBottom>Country</Typography>
            <TextField {...register('country', { required: true })} />
          </Stack>

          <Stack>
            <Typography gutterBottom>Phone Number</Typography>
            <TextField type="number" {...register('phoneNumber', { required: true })} />
          </Stack>

          <Stack flexDirection="row" gap={1}>
            <Stack width="100%">
              <Typography gutterBottom>City</Typography>
              <TextField {...register('city', { required: true })} />
            </Stack>
            <Stack width="100%">
              <Typography gutterBottom>State</Typography>
              <TextField {...register('state', { required: true })} />
            </Stack>
            <Stack width="100%">
              <Typography gutterBottom>Postal Code</Typography>
              <TextField type="number" {...register('postalCode', { required: true })} />
            </Stack>
          </Stack>

          <Stack flexDirection="row" alignSelf="flex-end" columnGap={1}>
            <LoadingButton
              loading={addressStatus === 'pending'}
              type="submit"
              variant="contained"
            >
              Add
            </LoadingButton>
            <Button color="error" variant="outlined" onClick={() => reset()}>
              Reset
            </Button>
          </Stack>
        </Stack>

        {/* Existing Address */}
        <Stack rowGap={3}>
          <Stack>
            <Typography variant="h6">Address</Typography>
            <Typography variant="body2" color="text.secondary">
              Choose from existing Addresses
            </Typography>
          </Stack>

          <Grid
            container
            gap={2}
            width={is900 ? 'auto' : '50rem'}
            justifyContent="flex-start"
            alignContent="flex-start"
          >
            {addresses.map((address, index) => (
              <FormControl key={address._id || index}>
                <Stack
                  p={is480 ? 2 : 2}
                  width={is480 ? '100%' : '20rem'}
                  height={is480 ? 'auto' : '15rem'}
                  rowGap={2}
                  component={Paper}
                  elevation={1}
                >
                  <Stack flexDirection="row" alignItems="center">
                    <Radio
                      checked={selectedAddress?._id === address._id}
                      name="addressRadioGroup"
                      onChange={() => setSelectedAddress(address)}
                    />
                    <Typography>{address.type}</Typography>
                  </Stack>

                  <Stack>
                    <Typography>{address.street}</Typography>
                    <Typography>
                      {address.state}, {address.city}, {address.country}, {address.postalCode}
                    </Typography>
                    <Typography>{address.phoneNumber}</Typography>
                  </Stack>
                </Stack>
              </FormControl>
            ))}
          </Grid>
        </Stack>

        {/* Payment Methods */}
        <Stack rowGap={3}>
          <Stack>
            <Typography variant="h6">Payment Methods</Typography>
            <Typography variant="body2" color="text.secondary">
              Please select a payment method
            </Typography>
          </Stack>

          <Stack rowGap={2}>
            <Stack flexDirection="row" alignItems="center">
              <Radio
                name="paymentMethod"
                checked={selectedPaymentMethod === 'COD'}
                onChange={() => setSelectedPaymentMethod('COD')}
              />
              <Typography>Cash</Typography>
            </Stack>

            <Stack flexDirection="row" alignItems="center">
              <Radio
                name="paymentMethod"
                checked={selectedPaymentMethod === 'CARD'}
                onChange={() => setSelectedPaymentMethod('CARD')}
              />
              <Typography>Card</Typography>
            </Stack>
          </Stack>
        </Stack>
      </Stack>

      {/* RIGHT BOX */}
      <Stack width={is900 ? '100%' : 'auto'} alignItems={is900 ? 'flex-start' : undefined}>
        <Typography variant="h4">Order summary</Typography>
        <Cart checkout={true} />
        <LoadingButton
          fullWidth
          loading={status === 'pending'}
          variant="contained"
          onClick={handleCreateOrder}
          size="large"
        >
          Pay and Order
        </LoadingButton>
      </Stack>
    </Stack>
  );
};
