import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  clearSelectedProduct,
  fetchProductByIdAsync,
  resetProductUpdateStatus,


  updateProductByIdAsync
} from '../../../store/product-slice';
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme, Box
} from '@mui/material';
import { useForm, SubmitHandler } from "react-hook-form";

import { toast } from 'react-toastify';
import { AppDispatch, RootState } from '../../../store/store';
import { AddProductForm } from './AddProduct';




export const ProductUpdate: React.FC = () => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<AddProductForm>();
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<any>();
  const { productUpdateStatus, selectedProduct } = useSelector((state: RootState) => state.productSlice)
  const [val, setVal] = useState<File[]>([]);
  const { brands } = useSelector((state: RootState) => state.brandSlice);
  const { categories } = useSelector((state: RootState) => state.categorySlice);
  const [previews, setPreviews] = useState<string[]>([]);
  const navigate = useNavigate();
  const theme = useTheme();
  const is1100 = useMediaQuery(theme.breakpoints.down(1100));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  // Fill form fields when the product is loaded
  useEffect(() => {
    if (selectedProduct) {
      setValue('title', selectedProduct.title);
      setValue('brand', selectedProduct.brand._id);
      setValue('category', selectedProduct.category._id);
      setValue('description', selectedProduct.description);
      setValue('price', selectedProduct.price);
      setValue('discountPercentage', selectedProduct.discountPercentage);
      setValue('stockQuantity', selectedProduct.stockQuantity);
      setValue('thumbnail', selectedProduct.thumbnail);
      selectedProduct.images.forEach((img, idx) => {
        setValue(`image${idx}` as keyof AddProductForm, img);
      });
    }
  }, [selectedProduct, setValue]);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductByIdAsync(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (productUpdateStatus === 'fullfilled') {  // spelling: check your slice!
      toast.success("Product Updated");
      navigate("/admin/dashboard");
    } else if (productUpdateStatus === 'rejected') {
      toast.error("Error updating product, please try again later");
    }
  }, [productUpdateStatus, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearSelectedProduct());
      dispatch(resetProductUpdateStatus());
    };
  }, [dispatch]);
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files ?? []);

    // Prevent duplicates
    const filtered = newFiles.filter(
      file => !val.some(existing => existing.name === file.name && existing.size === file.size)
    );

    if (filtered.length === 0) {
      e.target.value = "";
      return;
    }

    const updatedFiles = [...val, ...filtered];
    setVal(updatedFiles);

    setValue("images", updatedFiles, { shouldValidate: true });

    const newPreviews = filtered.map(file => URL.createObjectURL(file));
    setPreviews(prev => [...prev, ...newPreviews]);
  };
  const handleProductUpdate: SubmitHandler<AddProductForm> = (data) => {
    if (!selectedProduct) return;
    // Compose images from image fields for API structure

    const productUpdate = {
      ...data,
      _id: selectedProduct._id,

    };
    // Clean up unused fields


    dispatch(updateProductByIdAsync(productUpdate));
  };

  return (
    <Stack p={'0 16px'} justifyContent={'center'} alignItems={'center'} flexDirection={'row'}>
      {selectedProduct && (
        <Stack
          width={is1100 ? "100%" : "60rem"}
          rowGap={4}
          mt={is480 ? 4 : 6}
          mb={6}
          component={'form'}
          noValidate
          onSubmit={handleSubmit(handleProductUpdate)}
        >
          {/* field area */}
          <Stack rowGap={3}>
            <Stack>
              <Typography variant='h6' fontWeight={400} gutterBottom>Title</Typography>
              <TextField
                {...register("title", { required: 'Title is required' })}
                error={!!errors.title}
                helperText={errors.title?.message}
              />
            </Stack>
            <Stack flexDirection={'row'} gap={2}>
              <FormControl fullWidth error={!!errors.brand}>
                <InputLabel id="brand-selection">Brand</InputLabel>
                <Select
                  labelId="brand-selection"
                  label="Brand"
                  defaultValue=""
                  {...register("brand", { required: "Brand is required" })}
                  value={selectedProduct.brand._id}
                  onChange={(e) => setValue('brand', e.target.value)}
                >
                  {brands.map((brand) => (
                    <MenuItem key={brand._id} value={brand._id}>{brand.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth error={!!errors.category}>
                <InputLabel id="category-selection">Category</InputLabel>
                <Select
                  labelId="category-selection"
                  label="Category"
                  defaultValue=""
                  {...register("category", { required: "Category is required" })}
                  value={selectedProduct.category._id}
                  onChange={(e) => setValue('category', e.target.value)}
                >
                  {categories.map((category) => (
                    <MenuItem key={category._id} value={category._id}>{category.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
            <Stack>
              <Typography variant='h6' fontWeight={400} gutterBottom>Description</Typography>
              <TextField
                multiline
                rows={4}
                {...register("description", { required: "Description is required" })}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            </Stack>
            <Stack flexDirection={'row'} gap={2}>
              <Stack flex={1}>
                <Typography variant='h6' fontWeight={400} gutterBottom>Price</Typography>
                <TextField
                  type='number'
                  {...register("price", { required: "Price is required" })}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />
              </Stack>
              <Stack flex={1}>
                <Typography variant='h6' fontWeight={400} gutterBottom>Discount {is480 ? "%" : "Percentage"}</Typography>
                <TextField
                  type='number'
                  {...register("discountPercentage", { required: "Discount percentage is required" })}
                  error={!!errors.discountPercentage}
                  helperText={errors.discountPercentage?.message}
                />
              </Stack>
            </Stack>
            <Stack>
              <Typography variant='h6' fontWeight={400} gutterBottom>Stock Quantity</Typography>
              <TextField
                type='number'
                {...register("stockQuantity", { required: "Stock Quantity is required" })}
                error={!!errors.stockQuantity}
                helperText={errors.stockQuantity?.message}
              />
            </Stack>
            <Stack>
              <Typography variant='h6' fontWeight={400} gutterBottom>Thumbnail</Typography>
              <TextField
                {...register("thumbnail", { required: "Thumbnail is required" })}
                error={!!errors.thumbnail}
                helperText={errors.thumbnail?.message}
              />
            </Stack>
            <Stack>
              <Typography variant='h6' fontWeight={400} gutterBottom>Product Images</Typography>
              <Stack>
                <Typography variant="h6" gutterBottom>Product Images</Typography>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                />
                {errors.images && <Typography color="error" variant="caption">{errors.images.message}</Typography>}
                <Stack direction="row" mt={1} gap={1}>
                  {previews.map((img, index) => (
                    <Box key={index}>
                      <img src={img} alt={`Preview ${index + 1}`} style={{ width: "100px", height: "100px", objectFit: "cover" }} />
                    </Box>
                  ))}
                </Stack>
              </Stack>
            </Stack>
          </Stack>
          {/* action area */}
          <Stack flexDirection={'row'} alignSelf={'flex-end'} columnGap={is480 ? 1 : 2}>
            <Button size={is480 ? 'medium' : 'large'} variant='contained' type='submit'>Update</Button>
            <Button size={is480 ? 'medium' : 'large'} variant='outlined' color='error' component={Link} to={'/admin/dashboard'}>Cancel</Button>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};
