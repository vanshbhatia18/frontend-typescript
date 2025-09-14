import { LoadingButton } from '@mui/lab';
import { Button, Stack, TextField, Typography, useMediaQuery, useTheme } from '@mui/material';
import React, { useState } from 'react';
import { useForm, SubmitHandler } from "react-hook-form";
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteAddressByIdAsync,
  selectAddressErrors,
  selectAddressStatus,
  updateAddressByIdAsync
} from '../../store/address-slice';

import { AddressForm } from '../../store/address-slice/AddressApi';
// Props interface


export interface AddressProps {
  id: string;
  type: string;
  street: string;
  postalCode: string | number;
  country: string;
  phoneNumber: string | number;
  state: string;
  city: string;
}


export const AddressComponent: React.FC<AddressProps> = ({
  id, type, street, postalCode, country, phoneNumber, state, city
}) => {
  const theme = useTheme();
  const dispatch = useDispatch<any>();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AddressForm>();
  const [edit, setEdit] = useState(false);
  const status = useSelector(selectAddressStatus);
  const error = useSelector(selectAddressErrors);
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  const handleRemoveAddress = () => {
    dispatch(deleteAddressByIdAsync(id));
  };

  const handleUpdateAddress: SubmitHandler<AddressForm> = (data) => {
    const update = { ...data, _id: id };
    setEdit(false);
    dispatch(updateAddressByIdAsync(update));
  };

  return (
    <Stack width={"100%"} p={is480 ? 0 : 1}>
      {/* address type */}
      <Stack color={'whitesmoke'} p={'.5rem'} borderRadius={'.2rem'} bgcolor={theme.palette.primary.main}>
        <Typography>{type?.toUpperCase()}</Typography>
      </Stack>

      {/* address details */}
      <Stack
        p={2}
        position={'relative'}
        flexDirection={'column'}
        rowGap={1}
        component={'form'}
        noValidate
        onSubmit={handleSubmit(handleUpdateAddress)}
      >
        {/* Edit mode */}
        {edit ? (
          <Stack rowGap={2}>
            <Stack>
              <Typography gutterBottom>Type</Typography>
              <TextField
                {...register("type", { required: true })}
                defaultValue={type}
                error={!!errors.type}
                helperText={errors.type && "Type is required"}
              />
            </Stack>
            <Stack>
              <Typography gutterBottom>Street</Typography>
              <TextField
                {...register("street", { required: true })}
                defaultValue={street}
                error={!!errors.street}
                helperText={errors.street && "Street is required"}
              />
            </Stack>
            <Stack>
              <Typography gutterBottom>Postal Code</Typography>
              <TextField
                type='number'
                {...register("postalCode", { required: true })}
                defaultValue={postalCode}
                error={!!errors.postalCode}
                helperText={errors.postalCode && "Postal Code is required"}
              />
            </Stack>
            <Stack>
              <Typography gutterBottom>Country</Typography>
              <TextField
                {...register("country", { required: true })}
                defaultValue={country}
                error={!!errors.country}
                helperText={errors.country && "Country is required"}
              />
            </Stack>
            <Stack>
              <Typography gutterBottom>Phone Number</Typography>
              <TextField
                type='number'
                {...register("phoneNumber", { required: true })}
                defaultValue={phoneNumber}
                error={!!errors.phoneNumber}
                helperText={errors.phoneNumber && "Phone Number is required"}
              />
            </Stack>
            <Stack>
              <Typography gutterBottom>State</Typography>
              <TextField
                {...register("state", { required: true })}
                defaultValue={state}
                error={!!errors.state}
                helperText={errors.state && "State is required"}
              />
            </Stack>
            <Stack>
              <Typography gutterBottom>City</Typography>
              <TextField
                {...register("city", { required: true })}
                defaultValue={city}
                error={!!errors.city}
                helperText={errors.city && "City is required"}
              />
            </Stack>
          </Stack>
        ) : (
          <>
            <Typography>Street - {street}</Typography>
            <Typography>Postal Code - {postalCode}</Typography>
            <Typography>Country - {country}</Typography>
            <Typography>Phone Number - {phoneNumber}</Typography>
            <Typography>State - {state}</Typography>
            <Typography>City - {city}</Typography>
          </>
        )}

        {/* action buttons */}
        <Stack
          position={is480 ? "static" : edit ? "static" : 'absolute'}
          bottom={4}
          right={4}
          mt={is480 ? 2 : 4}
          flexDirection={'row'}
          alignSelf={'flex-end'}
          columnGap={1}
        >
          {edit ? (
            <LoadingButton
              loading={status === 'pending'}
              size='small'
              type='submit'
              variant='contained'
            >
              Save Changes
            </LoadingButton>
          ) : (
            <Button
              size='small'
              onClick={() => setEdit(true)}
              variant='contained'
            >
              Edit
            </Button>
          )}
          {edit ? (
            <Button
              size='small'
              onClick={() => { setEdit(false); reset(); }}
              variant='outlined'
              color='error'
            >
              Cancel
            </Button>
          ) : (
            <LoadingButton
              loading={status === 'pending'}
              size='small'
              onClick={handleRemoveAddress}
              variant='outlined'
              color='error'
            >
              Remove
            </LoadingButton>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
};
