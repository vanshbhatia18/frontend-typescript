import {
  Button,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import React, { useEffect, useState, ChangeEvent } from 'react';
import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';


import {
  deleteProductByIdAsync,
  fetchProductsAsync,

  toggleFilters,
  undeleteProductByIdAsync, getAllProducts
} from '../../../store/product-slice';
import { ITEMS_PER_PAGE } from '../../../constants';
import { fetchAllCategoriesAsync } from '../../../store/category-slice';
import { fetchAllTheBrands } from '../../../store/brand-slice';
// Define types for brand, category, product (adjust to your app's definitions)
import { RootState } from '../../../store/store';
import { ProductCard } from '../../products/components/ProductCard';



// For filters, using a mapped type for brand and category filters
export interface Filters {
  brand?: string[];
  category?: string[];
  pagination?: {
    page: number;
    limit: number;
  };
  sort: SortOption | null;
}

export interface SortOption {
  name: string;
  sort: string;
  order: 'asc' | 'desc';
}

const sortOptions: SortOption[] = [
  { name: 'Price: low to high', sort: 'price', order: 'asc' },
  { name: 'Price: high to low', sort: 'price', order: 'desc' },
];

export const AdminDashBoard: React.FC = () => {
  const dispatch = useDispatch<any>();

  // Redux selectors


  useEffect(() => {
    dispatch(getAllProducts())
    dispatch(fetchAllTheBrands());
    dispatch(fetchAllCategoriesAsync());
  }, [dispatch]);


  const theme = useTheme();
  const is500 = useMediaQuery(theme.breakpoints.down(500));
  const is1200 = useMediaQuery(theme.breakpoints.down(1200));
  const is800 = useMediaQuery(theme.breakpoints.down(800));
  const is700 = useMediaQuery(theme.breakpoints.down(700));
  const is600 = useMediaQuery(theme.breakpoints.down(600));
  const is488 = useMediaQuery(theme.breakpoints.down(488));

  // Local state
  const [filters, setFilters] = useState<Filters>({} as Filters);
  const [sort, setSort] = useState<SortOption | null>(null);
  const [page, setPage] = useState<number>(1);




  /*
    useEffect(() => {
      const finalFilters: Filters = {
        ...filters,
        pagination: { page, limit: ITEMS_PER_PAGE },
        sort: sort,
      };
  
      dispatch(fetchProductsAsync(finalFilters));
      // Added 'as any' because thunk dispatch may need typing; replace with typed dispatch if possible
    }, [filters, sort, page]); */

  // Handle brand checkbox changes
  const handleBrandFilters = (e: ChangeEvent<HTMLInputElement>) => {
    const filterSet = new Set(filters.brand ?? []);

    if (e.target.checked) {
      filterSet.add(e.target.value);
    } else {
      filterSet.delete(e.target.value);
    }

    setFilters({ ...filters, brand: Array.from(filterSet) });
  };

  // Handle category checkbox changes
  const handleCategoryFilters = (e: ChangeEvent<HTMLInputElement>) => {
    const filterSet = new Set(filters.category ?? []);

    if (e.target.checked) {
      filterSet.add(e.target.value);
    } else {
      filterSet.delete(e.target.value);
    }

    setFilters({ ...filters, category: Array.from(filterSet) });
  };

  // Handlers for product delete / undelete
  const handleProductDelete = (productId: string) => {
    dispatch(deleteProductByIdAsync(productId) as any);
  };

  const handleProductUnDelete = (productId: string) => {
    dispatch(undeleteProductByIdAsync(productId) as any);
  };

  const handleFilterClose = () => {
    dispatch(toggleFilters() as any);
  };

  // Handles sorting change (SelectChangeEvent from MUI)
  const handleSortChange = (e: SelectChangeEvent<string>) => {
    const selected = sortOptions.find((opt) => opt.name === e.target.value) || null;
    setSort(selected);
  };
  const brands = useSelector((state: RootState) => state.brandSlice.brands);
  //console.log(brands, "brandsss are")
  const { categories } = useSelector((state: RootState) => state.categorySlice)
  const {
    totalResults,
    products, isFilterOpen } = useSelector((state: RootState) => state.productSlice);

  //console.log(products, "products are")
  useEffect(() => {
    setPage(1);
  }, [totalResults]);
  return (
    <>
      {/* Filters panel */}
      <motion.div
        style={{
          position: 'fixed',
          backgroundColor: 'white',
          height: '100vh',
          padding: '1rem',
          overflowY: 'scroll',
          width: is500 ? '100vw' : '30rem',
          zIndex: 500,
          left: 0,
        }}
        variants={{ show: { left: 0 }, hide: { left: -500 } }}
        initial={'hide'}
        transition={{ ease: 'easeInOut', duration: 0.7, type: 'spring' }}
        animate={isFilterOpen ? 'show' : 'hide'}
      >
        <Stack mb={'5rem'} sx={{ scrollBehavior: 'smooth', overflowY: 'scroll' }}>
          <Typography variant="h4">New Arrivals</Typography>

          <IconButton onClick={handleFilterClose} style={{ position: 'absolute', top: 15, right: 15 }}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <ClearIcon fontSize="medium" />
            </motion.div>
          </IconButton>

          <Stack rowGap={2} mt={4}>
            <Typography sx={{ cursor: 'pointer' }} variant="body2">
              Totes
            </Typography>
            <Typography sx={{ cursor: 'pointer' }} variant="body2">
              Backpacks
            </Typography>
            <Typography sx={{ cursor: 'pointer' }} variant="body2">
              Travel Bags
            </Typography>
            <Typography sx={{ cursor: 'pointer' }} variant="body2">
              Hip Bags
            </Typography>
            <Typography sx={{ cursor: 'pointer' }} variant="body2">
              Laptop Sleeves
            </Typography>
          </Stack>

          {/* Brand Filters */}
          <Stack mt={2}>
            <Accordion>
              <AccordionSummary expandIcon={<AddIcon />} aria-controls="brand-filters" id="brand-filters">
                <Typography>Brands</Typography>
              </AccordionSummary>

              <AccordionDetails sx={{ p: 0 }}>
                <FormGroup onChange={handleBrandFilters}>
                  {brands?.map((brand) => (
                    <motion.div
                      key={brand._id}
                      style={{ width: 'fit-content' }}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FormControlLabel
                        sx={{ ml: 1 }}
                        control={<Checkbox />}
                        label={brand.name}
                        value={brand._id}
                        checked={filters.brand?.includes(brand._id) ?? false}
                      />
                    </motion.div>
                  ))}
                </FormGroup>
              </AccordionDetails>
            </Accordion>
          </Stack>

          {/* Category Filters */}
          <Stack mt={2}>
            <Accordion>
              <AccordionSummary expandIcon={<AddIcon />} aria-controls="category-filters" id="category-filters">
                <Typography>Category</Typography>
              </AccordionSummary>

              <AccordionDetails sx={{ p: 0 }}>
                <FormGroup onChange={handleCategoryFilters}>
                  {categories?.map((category) => (
                    <motion.div
                      key={category._id}
                      style={{ width: 'fit-content' }}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FormControlLabel
                        sx={{ ml: 1 }}
                        control={<Checkbox />}
                        label={category.name}
                        value={category._id}
                        checked={filters.category?.includes(category._id) ?? false}
                      />
                    </motion.div>
                  ))}
                </FormGroup>
              </AccordionDetails>
            </Accordion>
          </Stack>
        </Stack>
      </motion.div>

      {/* Main content */}
      <Stack rowGap={5} mt={is600 ? 2 : 5} mb={'3rem'}>
        {/* Sort options */}
        <Stack
          flexDirection={'row'}
          mr={'2rem'}
          justifyContent={'flex-end'}
          alignItems={'center'}
          columnGap={5}
        >
          <Stack alignSelf={'flex-end'} width={'12rem'}>
            <FormControl fullWidth>
              <InputLabel id="sort-dropdown">Sort</InputLabel>
              <Select
                variant="standard"
                labelId="sort-dropdown"
                label="Sort"
                onChange={handleSortChange}
                value={sort?.name ?? ''}
              >
                <MenuItem value="">Reset</MenuItem>
                {sortOptions.map((option) => (
                  <MenuItem key={option.name} value={option.name}>
                    {option.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Stack>

        {/* Products grid */}
        <Grid gap={2} container flex={1} justifyContent={'center'} alignContent={'center'}>
          {products?.map((product) => (
            <Stack key={product._id}>

              <Stack sx={{ opacity: product.isDeleted ? 0.7 : 1 }}>
                <ProductCard
                  key={product._id}
                  id={product._id}
                  title={product.title}
                  thumbnail={product.thumbnail}
                  brand={product.brand.name}
                  price={product.price}
                  isAdminCard={true}
                />
              </Stack>
              <Stack
                paddingLeft={2}
                paddingRight={2}
                flexDirection={'row'}
                justifySelf={'flex-end'}
                alignSelf={'flex-end'}
                columnGap={is488 ? 1 : 2}
              >
                <Button
                  component={Link}
                  to={`/admin/product-update/${product._id}`}
                  variant="contained"
                >
                  Update
                </Button>
                {product.isDeleted ? (
                  <Button
                    onClick={() => handleProductUnDelete(product._id)}
                    color="error"
                    variant="outlined"
                  >
                    Un-delete
                  </Button>
                ) : (
                  <Button
                    onClick={() => handleProductDelete(product._id)}
                    color="error"
                    variant="outlined"
                  >
                    Delete
                  </Button>
                )}
              </Stack>
            </Stack>
          ))}
        </Grid>

        {/* Pagination */}
        <Stack
          alignSelf={is488 ? 'center' : 'flex-end'}
          mr={is488 ? 0 : 5}
          rowGap={2}
          p={is488 ? 1 : 0}
        >
          <Pagination
            size={is488 ? 'medium' : 'large'}
            page={page}
            onChange={(e, newPage) => setPage(newPage)}
            count={Math.ceil(totalResults / ITEMS_PER_PAGE)}
            variant="outlined"
            shape="rounded"
          />
          <Typography textAlign={'center'}>
            Showing {(page - 1) * ITEMS_PER_PAGE + 1} to{' '}
            {page * ITEMS_PER_PAGE > totalResults ? totalResults : page * ITEMS_PER_PAGE} of{' '}
            {totalResults} results
          </Typography>
        </Stack>
      </Stack>
    </>
  );
};
