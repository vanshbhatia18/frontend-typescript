import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  addProductAsync,
  resetProductAddStatus,
} from '../../../store/product-slice';
import { fetchAllCategoriesAsync } from '../../../store/category-slice';
import { fetchAllTheBrands } from '../../../store/brand-slice';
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
  useTheme,
  Box
} from '@mui/material';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { toast } from 'react-toastify';
import { RootState } from '../../../store/store';

export interface AddProductForm {
  title: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  discountPercentage: number;
  stockQuantity: number;
  thumbnail: string;
  images: File[];
}

export const AddProduct: React.FC = () => {
  const { control, register, handleSubmit, reset, formState: { errors }, setValue } = useForm<AddProductForm>();
  const [previews, setPreviews] = useState<string[]>([]);
  const [val, setVal] = useState<File[]>([]);

  const dispatch = useDispatch<any>();
  const navigate = useNavigate();

  const { brands } = useSelector((state: RootState) => state.brandSlice);
  const { categories } = useSelector((state: RootState) => state.categorySlice);
  const { productAddStatus } = useSelector((state: RootState) => state.productSlice);

  const theme = useTheme();
  const is1100 = useMediaQuery('(max-width:1100px)');
  const is480 = useMediaQuery('(max-width:480px)');

  useEffect(() => {
    dispatch(fetchAllTheBrands());
    dispatch(fetchAllCategoriesAsync());
  }, [dispatch]);

  useEffect(() => {
    if (productAddStatus === 'fulfilled') {
      reset();
      toast.success('New product added');
      dispatch(resetProductAddStatus());
      navigate('/admin/dashboard');
    } else if (productAddStatus === 'rejected') {
      toast.error('Error adding product, please try again later');
      dispatch(resetProductAddStatus());
    }
  }, [productAddStatus, navigate, reset, dispatch]);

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

  // Cleanup previews
  useEffect(() => {
    return () => {
      previews.forEach(url => URL.revokeObjectURL(url));
      dispatch(resetProductAddStatus());
    };
  }, [dispatch, previews]);

  const handleAddProduct: SubmitHandler<AddProductForm> = (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("brand", data.brand);
    formData.append("category", data.category);
    formData.append("description", data.description);
    formData.append("price", String(data.price));
    formData.append("discountPercentage", String(data.discountPercentage));
    formData.append("stockQuantity", String(data.stockQuantity));
    formData.append("thumbnail", data.thumbnail);

    // Append each image file
    data.images.forEach(file => {
      formData.append("images", file);
    });

    const imageArray = Array.isArray(data.images as File[]) ? data.images as File[] : Array.from(data.images || []);


    const payload = { ...data, images: imageArray };
    console.log(payload, " the payload data is ")
    dispatch(addProductAsync(formData));
  };

  return (
    <Stack p={'0 16px'} justifyContent="center" alignItems="center">
      <Stack
        width={is1100 ? '100%' : '60rem'}
        rowGap={4}
        mt={is480 ? 4 : 6}
        mb={6}
        component="form"
        noValidate
        onSubmit={handleSubmit(handleAddProduct)}
      >
        {/* Title */}
        <Stack>
          <Typography variant="h6" gutterBottom>Title</Typography>
          <TextField
            {...register('title', { required: 'Title is required' })}
            error={!!errors.title}
            helperText={errors.title?.message}
          />
        </Stack>

        {/* Brand & Category */}
        <Stack flexDirection="row" gap={2}>
          <FormControl fullWidth error={!!errors.brand}>
            <InputLabel id="brand-selection">Brand</InputLabel>
            <Controller
              name="brand"
              control={control}
              rules={{ required: 'Brand is required' }}
              render={({ field }) => (
                <Select {...field} labelId="brand-selection">
                  {brands.map(brand => (
                    <MenuItem key={brand._id} value={brand._id}>{brand.name}</MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.brand && <Typography color="error" variant="caption">{errors.brand.message}</Typography>}
          </FormControl>

          <FormControl fullWidth error={!!errors.category}>
            <InputLabel id="category-selection">Category</InputLabel>
            <Controller
              name="category"
              control={control}
              rules={{ required: 'Category is required' }}
              render={({ field }) => (
                <Select {...field} labelId="category-selection">
                  {categories.map(category => (
                    <MenuItem key={category._id} value={category._id}>{category.name}</MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.category && <Typography color="error" variant="caption">{errors.category.message}</Typography>}
          </FormControl>
        </Stack>

        {/* Description */}
        <Stack>
          <Typography variant="h6" gutterBottom>Description</Typography>
          <TextField
            multiline
            rows={4}
            {...register('description', { required: 'Description is required' })}
            error={!!errors.description}
            helperText={errors.description?.message}
          />
        </Stack>

        {/* Price & Discount */}
        <Stack flexDirection="row" gap={2}>
          <Stack flex={1}>
            <Typography variant="h6" gutterBottom>Price</Typography>
            <TextField
              type="number"
              {...register('price', { required: 'Price is required', valueAsNumber: true })}
              error={!!errors.price}
              helperText={errors.price?.message}
            />
          </Stack>

          <Stack flex={1}>
            <Typography variant="h6" gutterBottom>Discount {is480 ? '%' : 'Percentage'}</Typography>
            <TextField
              type="number"
              {...register('discountPercentage', { required: 'Discount percentage is required', valueAsNumber: true })}
              error={!!errors.discountPercentage}
              helperText={errors.discountPercentage?.message}
            />
          </Stack>
        </Stack>

        {/* Stock Quantity */}
        <Stack>
          <Typography variant="h6" gutterBottom>Stock Quantity</Typography>
          <TextField
            type="number"
            {...register('stockQuantity', { required: 'Stock Quantity is required', valueAsNumber: true })}
            error={!!errors.stockQuantity}
            helperText={errors.stockQuantity?.message}
          />
        </Stack>

        {/* Thumbnail */}
        <Stack>
          <Typography variant="h6" gutterBottom>Thumbnail</Typography>
          <TextField
            {...register('thumbnail', { required: 'Thumbnail is required' })}
            error={!!errors.thumbnail}
            helperText={errors.thumbnail?.message}
          />
        </Stack>

        {/* Product Images */}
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

        {/* Buttons */}
        <Stack flexDirection="row" alignSelf="flex-end" columnGap={is480 ? 1 : 2}>
          <Button size={is480 ? 'medium' : 'large'} variant="contained" type="submit">
            Add Product
          </Button>
          <Button
            size={is480 ? 'medium' : 'large'}
            variant="outlined"
            color="error"
            component={Link}
            to="/admin/dashboard"
          >
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};
