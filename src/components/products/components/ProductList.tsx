import Lottie from "lottie-react"
import { useEffect, useState } from "react";
import { RootState } from '../../../store/store'
import { useDispatch, useSelector } from 'react-redux'
import banner1 from '../../../assets/images/banner1.jpg'
import banner2 from '../../../assets/images/banner2.jpg'
import banner3 from '../../../assets/images/banner3.jpg'
import banner4 from '../../../assets/images/banner4.jpg'
import loadingAnimation from "../../../assets/animations/loading.json"
import { FormControl, Grid, IconButton, InputLabel, MenuItem, Select, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import { ProductCard } from './ProductCard'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import AddIcon from '@mui/icons-material/Add';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { motion } from 'framer-motion'
import { toggleFilters } from "../../../store/product-slice";
import ClearIcon from '@mui/icons-material/Clear';
import { ProductBanner } from './ProductBanner'
import { ITEMS_PER_PAGE } from '../../../constants/index'
import { createWishlistItemAsync, deleteWishlistItemByIdAsync } from "../../../store/wishlist-slice /index"
import { fetchProductsAsync } from "../../../store/product-slice";
import Pagination from '@mui/material/Pagination';
import { ProductPagination } from "../../../store/product-slice/ProductApi";
import { Filters } from "../../admin/components/AdminDashBoard";
type SortOption = {
  name: string,
  sort: string,
  order: 'asc' | 'desc'
};

const sortOptions: SortOption[] = [{
  name: "Price low to high",
  sort: "price",
  order: "asc"
}, {
  name: "price high to low",
  sort: "price",
  order: "desc"
}]

const bannerImages = [banner1, banner3, banner2, banner4]


export const ProductList = () => {

  const [filters, setFilters] = useState<Filters>({} as Filters);


  const [page, setPage] = useState<number>(1)
  const [sort, setSort] = useState<SortOption | null>(null)
  const { brands } = useSelector((state: RootState) => state.brandSlice)
  const { categories } = useSelector((state: RootState) => state.categorySlice)
  const { products, productFetchStatus, isFilterOpen } = useSelector((state: RootState) => state.productSlice)
  const { totalResults } = useSelector((state: RootState) => state.productSlice)
  const { loggedUser } = useSelector((state: RootState) => state.auth)
  const { items } = useSelector((state: RootState) => state.wishlistSlice)

  const dispatch = useDispatch<any>()
  const theme = useTheme()
  const handleBrandFilters = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filterSet = new Set(filters.brand);
    if (e.target.checked) {
      filterSet.add(e.target.value)
    } else {
      filterSet.delete(e.target.value)
    }
    const filterArray = Array.from(filterSet);
    setFilters({ ...filters, brand: filterArray })
  }

  const handleCategoryFilters = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filterSet = new Set(filters.category)

    if (e.target.checked) { filterSet.add(e.target.value) }
    else { filterSet.delete(e.target.value) }

    const filterArray = Array.from(filterSet);
    setFilters({ ...filters, category: filterArray })
  }

  const handleAddRemoveFromWishlist = (e: React.ChangeEvent<HTMLInputElement>, productId: string) => {
    if (e.target.checked) {
      const data = { user: loggedUser?._id, product: productId }
      dispatch(createWishlistItemAsync(data))
    }

    else if (!e.target.checked) {
      const index = items.findIndex((item) => item.product._id === productId)
      dispatch(deleteWishlistItemByIdAsync(items[index]._id));
    }
  }
  const handleFilterClose = () => {
    dispatch(toggleFilters())
  }
  useEffect(() => {
    const finalFilters: Filters = { ...filters }
    finalFilters['pagination'] = { page: page, limit: ITEMS_PER_PAGE };
    finalFilters['sort'] = sort
    dispatch(fetchProductsAsync(finalFilters))
  }, [sort, filters, page])
  const is1200 = useMediaQuery(theme.breakpoints.down(1200))
  const is800 = useMediaQuery(theme.breakpoints.down(800))
  const is700 = useMediaQuery(theme.breakpoints.down(700))
  const is600 = useMediaQuery(theme.breakpoints.down(600))
  const is488 = useMediaQuery(theme.breakpoints.down(488))

  const is500 = useMediaQuery(theme.breakpoints.down(500))

  return (
    <>
      {/* filters side bar */}
      {productFetchStatus === "pending" ? (
        <Stack width={is500 ? "35vh" : "25rem"} height={"calc(100vh - 4rem)"} justifyContent={"center"} marginRight={"auto"} marginLeft={"auto"}>
          <Lottie animationData={loadingAnimation} />
        </Stack>
      ) : (
        <>
          <motion.div
            style={{
              position: "fixed",
              backgroundColor: "white",
              height: "100vh",
              padding: "1rem",
              overflowY: "scroll",
              width: is500 ? "100vw" : "30rem",
              zIndex: 500,
            }}
            variants={{ show: { left: 0 }, hide: { left: -500 } }}
            initial={"hide"}
            transition={{
              ease: "easeInOut",
              duration: 0.7,
              type: "spring",
            }}
            animate={isFilterOpen === true ? "show" : "hide"}
          >
            {/* filters section */}
            <Stack mb={"5rem"} sx={{ scrollBehavior: "smooth", overflowY: "scroll" }}>
              <Typography variant="h4">New Arrivals</Typography>
              <IconButton onClick={handleFilterClose} style={{ position: "absolute", top: 15, right: 15 }}>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <ClearIcon fontSize="medium" />
                </motion.div>
              </IconButton>
              <Stack rowGap={2} mt={4}>
                <Typography sx={{ cursor: "pointer" }} variant="body2">Totes</Typography>
                <Typography sx={{ cursor: "pointer" }} variant="body2">Backpacks</Typography>
                <Typography sx={{ cursor: "pointer" }} variant="body2">Travel Bags</Typography>
                <Typography sx={{ cursor: "pointer" }} variant="body2">Hip Bags</Typography>
                <Typography sx={{ cursor: "pointer" }} variant="body2">Laptop Sleeves</Typography>
              </Stack>
              {/* brand filters */}
              <Stack mt={2}>
                <Accordion>
                  <AccordionSummary expandIcon={<AddIcon />} aria-controls="brand-filters" id="brand-filters">
                    <Typography>Brands</Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 0 }}>
                    <FormGroup onChange={handleBrandFilters}>
                      {brands?.map((brand) => (
                        <motion.div style={{ width: "fit-content" }} whileHover={{ x: 5 }} whileTap={{ scale: 0.9 }} key={brand._id}>
                          <FormControlLabel
                            sx={{ ml: 1 }}
                            control={<Checkbox />}
                            label={brand.name}
                            value={brand._id}
                          />
                        </motion.div>
                      ))}
                    </FormGroup>
                  </AccordionDetails>
                </Accordion>
              </Stack>
              {/* category filters */}
              <Stack mt={2}>
                <Accordion>
                  <AccordionSummary expandIcon={<AddIcon />} aria-controls="category-filters" id="category-filters">
                    <Typography>Category</Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 0 }}>
                    <FormGroup onChange={handleCategoryFilters}>
                      {categories?.map((category) => (
                        <motion.div style={{ width: "fit-content" }} whileHover={{ x: 5 }} whileTap={{ scale: 0.9 }} key={category._id}>
                          <FormControlLabel
                            sx={{ ml: 1 }}
                            control={<Checkbox />}
                            label={category.name}
                            value={category._id}
                          />
                        </motion.div>
                      ))}
                    </FormGroup>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            </Stack>
          </motion.div>

          <Stack mb={"3rem"}>
            {/* banners section */}
            {!is600 && (
              <Stack sx={{ width: "100%", height: is800 ? "300px" : is1200 ? "400px" : "500px" }}>
                <ProductBanner images={bannerImages} />
              </Stack>
            )}

            {/* products */}
            <Stack rowGap={5} mt={is600 ? 2 : 0}>
              {/* sort options */}
              <Stack flexDirection={"row"} mr={"2rem"} justifyContent={"flex-end"} alignItems={"center"} columnGap={5}>
                <Stack alignSelf={"flex-end"} width={"12rem"}>
                  <FormControl fullWidth>
                    <InputLabel id="sort-dropdown">Sort</InputLabel>
                    <Select
                      variant="standard"
                      labelId="sort-dropdown"
                      label="Sort"
                      onChange={(e) => {
                        const selectedOption = sortOptions.find((option) => option.name === e.target.value) || null
                        setSort(selectedOption)
                      }
                      }
                      value={sort}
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

              {/* product grid */}
              <Grid gap={is700 ? 1 : 2} container justifyContent={"center"} alignContent={"center"}>
                {products?.map((product) => (
                  <ProductCard
                    key={product._id}
                    id={product._id}
                    title={product.title}
                    thumbnail={product.thumbnail}
                    brand={product.brand.name}
                    stockQuantity={product.stockQuantity}
                    price={product.price}
                    handleAddRemoveFromWishlist={handleAddRemoveFromWishlist}
                  />
                ))}
              </Grid>

              {/* pagination */}
              <Stack alignSelf={is488 ? "center" : "flex-end"} mr={is488 ? 0 : 5} rowGap={2} p={is488 ? 1 : 0}>
                <Pagination
                  size={is488 ? "medium" : "large"}
                  page={page}
                  onChange={(_e, nextPage) => setPage(nextPage)}
                  count={Math.ceil(totalResults / ITEMS_PER_PAGE)}
                  variant="outlined"
                  shape="rounded"
                />
                <Typography textAlign={"center"}>
                  Showing {(page - 1) * ITEMS_PER_PAGE + 1} to{" "}
                  {page * ITEMS_PER_PAGE > totalResults ? totalResults : page * ITEMS_PER_PAGE} of {totalResults} results
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </>
      )}
    </>






  )
}