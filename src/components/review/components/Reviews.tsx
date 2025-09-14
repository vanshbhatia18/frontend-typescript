import React, { useEffect, useRef, useState } from 'react'
import {
  Button,
  IconButton,
  LinearProgress,
  Pagination,
  Rating,
  Stack,
  TextField,
  Typography,
  useMediaQuery
} from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../../store/store'
import {
  createReviewAsync,
  resetReviewAddStatus,
  resetReviewDeleteStatus,
  resetReviewUpdateStatus,

} from '../../../store/review-slice'
import { ReviewItem } from './ReviewItem'
import { LoadingButton } from '@mui/lab'
import { useForm, SubmitHandler } from 'react-hook-form'

import { toast } from 'react-toastify'
import CreateIcon from '@mui/icons-material/Create'
import { MotionConfig, motion, type MotionProps } from 'framer-motion'
import { useTheme } from '@mui/material'

interface ReviewsProps {
  productId: string
  averageRating: number
}

interface ReviewFormInputs {
  comment: string
}

// Adjust this type depending on your Review model for ratings count
interface RatingCounts {
  [key: number]: number
}

export const Reviews: React.FC<ReviewsProps> = ({ productId, averageRating }) => {
  const dispatch = useDispatch<any>()

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ReviewFormInputs>()
  const { loggedUser } = useSelector((state: RootState) => state.auth)

  const { reviewAddStatus,
    reviewDeleteStatus,
    status,
    reviewUpdateStatus,
    reviews } = useSelector((state: RootState) => state.reviewSlice)

  const [ratingValue, setRatingValue] = useState<number>(1)
  const [writeReview, setWriteReview] = useState<boolean>(false)
  const theme = useTheme()
  type MotionDivProps = MotionProps & React.HTMLAttributes<HTMLDivElement>;
  const MotionDiv = motion.div as React.FC<MotionDivProps>;
  const is840 = useMediaQuery(theme.breakpoints.down(840))
  const is480 = useMediaQuery(theme.breakpoints.down(480))

  // Count how many reviews per rating value
  // Initialize counts to zero for ratings 1-5
  const ratingCounts: RatingCounts = {
    5: 0,
    4: 0,
    3: 0,
    2: 0,
    1: 0
  }

  reviews.forEach((review) => {
    // Defensive: check rating property exists and is 1-5
    if (review.rating && ratingCounts.hasOwnProperty(review.rating)) {
      ratingCounts[review.rating] = ratingCounts[review.rating] + 1
    }
  })

  useEffect(() => {
    if (reviewAddStatus === 'fulfilled') {
      toast.success("Review added")
    } else if (reviewAddStatus === 'rejected') {
      toast.error("Error posting review, please try again later")
    }
    reset()
    setRatingValue(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reviewAddStatus])

  useEffect(() => {
    if (reviewDeleteStatus === 'fulfilled') {
      toast.success("Review deleted")
    } else if (reviewDeleteStatus === 'rejected') {
      toast.error("Error deleting review, please try again later")
    }
  }, [reviewDeleteStatus])

  useEffect(() => {
    if (reviewUpdateStatus === 'fulfilled') {
      toast.success("Review updated")
    } else if (reviewUpdateStatus === 'rejected') {
      toast.error("Error updating review, please try again later")
    }
  }, [reviewUpdateStatus])

  useEffect(() => {
    return () => {
      dispatch(resetReviewAddStatus())
      dispatch(resetReviewDeleteStatus())
      dispatch(resetReviewUpdateStatus())
    }
  }, [dispatch])

  const handleAddReview: SubmitHandler<ReviewFormInputs> = (data) => {
    if (!loggedUser?._id) {
      toast.error("You need to be logged in to post a review")
      return
    }
    const review = { ...data, rating: ratingValue, user: loggedUser._id, product: productId }
    dispatch(createReviewAsync(review))
    setWriteReview(false)
  }

  // Material-UI Rating onChange signature: (event, value: number | null)
  const handleRatingChange = (_event: React.SyntheticEvent<Element, Event>, value: number | null) => {
    if (value !== null) {
      setRatingValue(value)
    }
  }

  return (
    <Stack
      rowGap={5}
      alignSelf={"flex-start"}
      width={is480 ? "90vw" : is840 ? "25rem" : "40rem"}
    >
      <Stack>
        <Typography gutterBottom variant='h4' fontWeight={400}>Reviews</Typography>
        {reviews?.length ? (
          <Stack rowGap={3}>
            <Stack rowGap={1}>
              <Typography variant='h2' fontWeight={800}>{averageRating}.0</Typography>
              <Rating readOnly value={averageRating} />
              <Typography variant='h6' color={'text.secondary'}>
                Based on {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
              </Typography>
            </Stack>

            <Stack rowGap={2}>
              {[5, 4, 3, 2, 1].map((number) => (
                <Stack
                  key={number}
                  flexDirection={'row'}
                  justifyContent={'space-between'}
                  alignItems={'center'}
                  columnGap={1}
                >
                  <Typography sx={{ whiteSpace: "nowrap" }}>{number} star</Typography>
                  <LinearProgress
                    sx={{ width: "100%", height: "1rem", borderRadius: "4px" }}
                    variant='determinate'
                    value={(ratingCounts[number] / reviews.length) * 100}
                  />
                  <Typography>{Math.round((ratingCounts[number] / reviews.length) * 100)}%</Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>
        ) : (
          <Typography variant='h6' color={'text.secondary'} fontWeight={400}>
            {loggedUser?.isAdmin ? "There are no reviews currently" : "Be the one to post the first review"}
          </Typography>
        )}
      </Stack>

      {/* Reviews list */}
      <Stack rowGap={2}>
        {reviews?.map((review) => (
          <ReviewItem
            key={review._id}
            id={review._id}
            userid={review.user._id}
            comment={review.comment}
            createdAt={review.createdAt}
            rating={review.rating}
            username={review.user.username}
          />
        ))}
      </Stack>

      {/* Add review form / button */}
      {writeReview ? (
        <Stack
          rowGap={3}
          position={'relative'}
          component={'form'}
          noValidate
          onSubmit={handleSubmit(handleAddReview)}
        >
          <TextField
            id='reviewTextField'
            {...register("comment", { required: "Review comment is required" })}
            sx={{ mt: 4, width: is840 ? "100%" : "40rem" }}
            multiline rows={6}
            fullWidth
            placeholder='Write a review...'
            error={!!errors.comment}
            helperText={errors.comment?.message}
          />

          <Stack>
            <Typography gutterBottom variant='body2'>How much did you like the product?</Typography>
            <motion.div
              style={{ width: "fit-content" }}
              whileHover={{ scale: 1.050, x: 2 }}
              whileTap={{ scale: 1 }}
            >
              <Rating size='large' value={ratingValue} onChange={handleRatingChange} />
            </motion.div>
          </Stack>

          <Stack flexDirection={'row'} alignSelf={'flex-end'} alignItems={'center'} columnGap={'.2rem'}>
            <MotionConfig >
              <motion.div
                whileTap={{ scale: 1 }} whileHover={{ scale: 1.050 }}>
                <LoadingButton
                  sx={{ textTransform: "none", fontSize: is480 ? "" : "1rem" }}
                  size={is480 ? "small" : undefined}

                  loading={status === 'pending'}
                  type='submit'
                  variant='contained'
                >
                  Add review
                </LoadingButton>
              </motion.div>
              <motion.div>
                <Button
                  onClick={() => setWriteReview(false)}
                  color='error'
                  size={is480 ? "small" : undefined}
                  variant='outlined'
                  sx={{ textTransform: "none", fontSize: is480 ? "" : "1rem" }}
                >
                  Cancel
                </Button>
              </motion.div>
            </MotionConfig>
          </Stack>
        </Stack>
      ) : !loggedUser?.isAdmin ? (
        <MotionDiv
          onClick={() => setWriteReview(!writeReview)}
          whileHover={{ scale: 1.050 }}
          whileTap={{ scale: 1 }}
          style={{ width: "fit-content" }}
        >
          <Button
            disableElevation
            size={is480 ? "medium" : 'large'}
            variant='contained'
            sx={{ color: theme.palette.primary.light, textTransform: "none", fontSize: "1rem", borderRadius: '6px' }}
            startIcon={<CreateIcon />}
          >
            Write a review
          </Button>
        </MotionDiv>
      ) : null}
    </Stack>
  )
}
