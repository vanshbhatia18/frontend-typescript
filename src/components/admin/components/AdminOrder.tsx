import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAllOrdersAsync,
  resetOrderUpdateStatus,

  updateOrderByIdAsync
} from '../../../store/order-slice';

import {
  Avatar,
  Button,
  Chip,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';

import { useForm, SubmitHandler } from 'react-hook-form';
import { toast } from 'react-toastify';
import noOrdersAnimation from '../../../assets/animations/noOrder.json';
import Lottie from 'lottie-react';
import { AppDispatch, RootState } from '../../../store/store';





interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
}



interface UpdateOrderForm {
  status: string;
}

export const AdminOrders: React.FC = () => {
  const dispatch = useDispatch<any>();

  const { orders } = useSelector((state: RootState) => state.orderSlice);
  const { orderUpdateStatus } = useSelector((state: RootState) => state.orderSlice);

  const [editIndex, setEditIndex] = useState<number>(-1);

  const theme = useTheme();
  const is1620 = useMediaQuery(theme.breakpoints.down(1620));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  const { register, handleSubmit, formState: { errors } } = useForm<UpdateOrderForm>();

  // Fetch all orders on mount
  useEffect(() => {
    dispatch(getAllOrdersAsync());
  }, [dispatch]);

  // Show toast on order update status change
  useEffect(() => {
    if (orderUpdateStatus === 'fulfilled') {
      toast.success('Status updated');
    } else if (orderUpdateStatus === 'rejected') {
      toast.error('Error updating order status');
    }
  }, [orderUpdateStatus]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      dispatch(resetOrderUpdateStatus());
    };
  }, [dispatch]);

  const handleUpdateOrder: SubmitHandler<UpdateOrderForm> = (data) => {
    if (editIndex < 0 || editIndex >= orders.length) return;

    const update = {
      ...data,
      _id: orders[editIndex]._id
    };
    setEditIndex(-1);
    dispatch(updateOrderByIdAsync(update));
  };

  const editOptions = ['Pending', 'Dispatched', 'Out for delivery', 'Delivered', 'Cancelled'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return { bgcolor: '#dfc9f7', color: '#7c59a4' };
      case 'Dispatched':
        return { bgcolor: '#feed80', color: '#927b1e' };
      case 'Out for delivery':
        return { bgcolor: '#AACCFF', color: '#4793AA' };
      case 'Delivered':
        return { bgcolor: '#b3f5ca', color: '#548c6a' };
      case 'Cancelled':
        return { bgcolor: '#fac0c0', color: '#cc6d72' };
      default:
        return {};
    }
  };

  return (
    <Stack justifyContent="center" alignItems="center">
      <Stack
        mt={5}
        mb={3}
        component="form"
        noValidate
        onSubmit={handleSubmit(handleUpdateOrder)}
      >
        {orders.length ? (
          <TableContainer
            sx={{ width: is1620 ? '95vw' : 'auto', overflowX: 'auto' }}
            component={Paper}
            elevation={2}
          >
            <Table aria-label="orders table">
              <TableHead>
                <TableRow>
                  <TableCell>Order</TableCell>
                  <TableCell align="left">Id</TableCell>
                  <TableCell align="left">Item</TableCell>
                  <TableCell align="right">Total Amount</TableCell>
                  <TableCell align="right">Shipping Address</TableCell>
                  <TableCell align="right">Payment Method</TableCell>
                  <TableCell align="right">Order Date</TableCell>
                  <TableCell align="right">Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {orders.map((order, index) => (
                  <TableRow
                    key={order._id}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">{index}</TableCell>
                    <TableCell align="right">{order._id}</TableCell>
                    <TableCell align="right">
                      {order.item.map((productItem, i) => (
                        <Stack
                          key={i}
                          mt={2}
                          flexDirection="row"
                          alignItems="center"
                          columnGap={2}
                        >
                          <Avatar src={productItem.product.thumbnail} />
                          <Typography>{productItem.product.title}</Typography>
                        </Stack>
                      ))}
                    </TableCell>
                    <TableCell align="right">{order.total}</TableCell>
                    <TableCell align="right">
                      {order.address[0] && (
                        <Stack>
                          <Typography>{order.address[0].street}</Typography>
                          <Typography>{order.address[0].city}</Typography>
                          <Typography>{order.address[0].state}</Typography>
                          <Typography>{order.address[0].postalCode}</Typography>
                        </Stack>
                      )}
                    </TableCell>
                    <TableCell align="right">{order.paymentMode}</TableCell>
                    <TableCell align="right">
                      {new Date(order.createdAt).toDateString()}
                    </TableCell>

                    {/* Status */}
                    <TableCell align="right">
                      {editIndex === index ? (
                        <FormControl fullWidth>
                          <InputLabel id={`status-select-${index}`}>Update status</InputLabel>
                          <Select
                            defaultValue={order.status}
                            labelId={`status-select-${index}`}
                            {...register('status', { required: 'Status is required' })}
                          >
                            {editOptions.map((option) => (
                              <MenuItem key={option} value={option}>
                                {option}
                              </MenuItem>
                            ))}
                          </Select>
                          {errors.status && (
                            <Typography color="error" variant="caption">
                              {errors.status.message}
                            </Typography>
                          )}
                        </FormControl>
                      ) : (
                        <Chip label={order.status} sx={getStatusColor(order.status)} />
                      )}
                    </TableCell>

                    {/* Actions */}
                    <TableCell align="right">
                      {editIndex === index ? (
                        <Button>
                          <IconButton type="submit">
                            <CheckCircleOutlinedIcon />
                          </IconButton>
                        </Button>
                      ) : (
                        <IconButton onClick={() => setEditIndex(index)}>
                          <EditOutlinedIcon />
                        </IconButton>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Stack width={is480 ? 'auto' : '30rem'} justifyContent="center">
            <Stack rowGap="1rem">
              <Lottie animationData={noOrdersAnimation} />
              <Typography
                textAlign="center"
                alignSelf="center"
                variant="h6"
                fontWeight={400}
              >
                There are no orders currently
              </Typography>
            </Stack>
          </Stack>
        )}
      </Stack>
    </Stack>
  );
};
