import React, { useState, MouseEvent } from 'react'
import {
  Button,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Rating,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import { useDispatch, useSelector } from 'react-redux'

import { deleteReviewByIdAsync, updateReviewByIdAsync } from '../../../store/review-slice'
import { useForm, SubmitHandler } from "react-hook-form"
import { LoadingButton } from '@mui/lab'
import { motion } from 'framer-motion' // Added this import for motion.div usage
import { RootState } from '../../../store/store'

// Define the props interface
interface ReviewItemProps {
  id: string
  username: string
  userid: string
  comment: string
  rating: number
  createdAt: string | Date
}

interface FormInputs {
  comment: string
}

export const ReviewItem: React.FC<ReviewItemProps> = ({ id, username, userid, comment, rating, createdAt }) => {
  const dispatch = useDispatch<any>()
  const { loggedUser } = useSelector((state: RootState) => state.auth)
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormInputs>({
    defaultValues: { comment }
  })

  const [edit, setEdit] = useState(false)
  const [editRating, setEditRating] = useState<number>(rating)

  const theme = useTheme()
  const is480 = useMediaQuery(theme.breakpoints.down(480))

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const open = Boolean(anchorEl)

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }

  const deleteReview = () => {
    dispatch(deleteReviewByIdAsync(id))
    handleClose()
  }

  const handleUpdateReview: SubmitHandler<FormInputs> = (data) => {
    const update = { ...data, _id: id, rating: editRating }
    dispatch(updateReviewByIdAsync(update))
    setEdit(false)
  }

  const isOwnReview = userid === loggedUser?._id

  // Fix Rating onChange callback: MUI Rating onChange signature: (event, value) => void
  const handleRatingChange = (_event: React.SyntheticEvent<Element, Event>, value: number | null) => {
    if (value !== null) {
      setEditRating(value)
    }
  }

  return (
    <Stack position={'relative'} p={2} rowGap={2} width={'100%'} component={Paper} borderRadius={'.8px'}>
      {/* user , rating and created at */}
      <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Stack flexDirection={'row'} columnGap={2}>
          <Stack>
            <Typography variant='h6' fontSize={"1.1rem"} fontWeight={500}>{username}</Typography>
            {/* Use motion.div for framer motion wrapper */}
            <motion.div>
              <Rating
                size={edit ? (is480 ? 'medium' : 'large') : "small"}
                readOnly={!edit}
                onChange={handleRatingChange}
                value={edit ? editRating : rating}
              />
            </motion.div>
          </Stack>
        </Stack>

        {isOwnReview && (
          <Stack sx={{ position: 'absolute', top: 0, right: 0 }}>
            <IconButton
              aria-controls={open ? 'basic-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClick}
              size="small"
            >
              <MoreVertIcon />
            </IconButton>

            <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
              <MenuItem
                onClick={() => {
                  setEdit(true)
                  handleClose()
                  reset({ comment }) // Reset form with current comment on edit start
                  setEditRating(rating) // Reset rating on edit start
                }}
              >
                Edit
              </MenuItem>
              <MenuItem onClick={deleteReview}>Delete</MenuItem>
            </Menu>
          </Stack>
        )}

        <Typography alignSelf={"flex-end"} justifySelf={'flex-end'} color={'text.secondary'} fontWeight={400} fontSize={'.9rem'}>
          {new Date(createdAt).toDateString()}
        </Typography>
      </Stack>

      {/* review comment */}
      <Stack>
        {edit ? (
          <Stack component={'form'} noValidate onSubmit={handleSubmit(handleUpdateReview)} rowGap={2}>
            <TextField
              multiline
              rows={4}
              {...register("comment", { required: "Comment is required" })}
              error={!!errors.comment}
              helperText={errors.comment?.message}
              defaultValue={comment}
            />
            <Stack flexDirection={'row'} alignSelf={'flex-end'} columnGap={1} justifyContent={'center'} alignItems={'center'}>
              <LoadingButton size='small' type='submit' sx={{ alignSelf: "flex-end" }} variant='contained'>
                Update
              </LoadingButton>
              <Button
                variant='outlined'
                size='small'
                onClick={() => setEdit(false)}
                color='error'
              >
                Cancel
              </Button>
            </Stack>
          </Stack>
        ) : (
          <Typography color='grayText'>{comment}</Typography>
        )}
      </Stack>
    </Stack>
  )
}
