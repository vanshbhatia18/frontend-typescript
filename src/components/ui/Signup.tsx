import { FormHelperText, Stack, TextField, Typography, Box, useTheme, useMediaQuery } from '@mui/material'
import React, { useEffect } from 'react'
import Lottie from 'lottie-react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form"
import ecommerceOutlookAnimation from '../../assets/animations/ecommerceOutlookAnimation.json'
import shoppingBagAnimation from '../../assets/animations/shoppingBagAnimation.json'
import { useDispatch, useSelector } from 'react-redux'
import { LoadingButton } from '@mui/lab';
import { clearSignupError, resetSignupStatus } from '../../store/auth-slice'
import { toast } from 'react-toastify'
import { MotionConfig, motion } from 'framer-motion'
import type { RootState } from "../../store/store"
import { registerUser } from "../../store/auth-slice";
export const Signup = () => {
  const dispatch = useDispatch<any>()
  const { signupStatus, loggedUser, signupError, isAuthenticated } = useSelector((state: RootState) => state.auth)


  const { register, handleSubmit, reset, formState: { errors } } = useForm<RegisterFormData>()
  const navigate = useNavigate()
  const theme = useTheme()
  const is900 = useMediaQuery(theme.breakpoints.down(900))
  const is480 = useMediaQuery(theme.breakpoints.down(480))
  type RegisterFormData = {
    fullName: string;
    username: string;
    email: string
    password: string;

  }
  // handles user redirection
  useEffect(() => {

    if (loggedUser && isAuthenticated) {
      navigate("/")
    }
  }, [loggedUser && isAuthenticated])


  // handles signup error and toast them
  useEffect(() => {
    if (signupError) {
      toast.error(signupError.message)
    }
  }, [signupError])


  useEffect(() => {
    if (signupStatus === 'fullfilled') {
      toast.success("Welcome! Verify your email to start shopping on mern-ecommerce.")
      reset()
    }
    return () => {
      dispatch(clearSignupError())
      dispatch(resetSignupStatus())
    }
  }, [signupStatus])

  // this function handles signup and dispatches the signup action with credentails that api requires
  const handleSignup = (data: RegisterFormData) => {
    const cred = { ...data }

    dispatch(registerUser(cred))
  }

  return (
    <Stack width={'100vw'} height={'100vh'} flexDirection={'row'} sx={{ overflowY: "hidden" }}>

      {
        !is900 &&

        <Stack bgcolor={'black'} flex={1} justifyContent={'center'} >
          <Lottie animationData={ecommerceOutlookAnimation} />
        </Stack>

      }

      <Stack flex={1} justifyContent={'center'} alignItems={'center'}>

        <Stack flexDirection={'row'} justifyContent={'center'} alignItems={'center'}>
          <Stack rowGap={'.4rem'}>
            <Typography variant='h2' sx={{ wordBreak: "break-word" }} fontWeight={600}>Mern Shop</Typography>
            <Typography alignSelf={'flex-end'} color={'GrayText'} variant='body2'>- Shop Anything</Typography>
          </Stack>

        </Stack>

        <Stack mt={4} spacing={2} width={is480 ? "95vw" : '28rem'} component={'form'} noValidate onSubmit={handleSubmit(handleSignup)}>

          <MotionConfig transition={{ duration: 0.3, ease: 'easeInOut' }}>
            <motion.div whileHover={{ y: -5 }}>
              <TextField
                fullWidth
                {...register("fullName", { required: "username is required" })}
                placeholder='fullName'
              />
              {errors.fullName && <FormHelperText error>{String(errors.fullName.message)}</FormHelperText>}
            </motion.div>
            <motion.div whileHover={{ y: -5 }}>
              <TextField
                fullWidth
                {...register("username", { required: "username is required" })}
                placeholder='username'
              />
              {errors.username && <FormHelperText error>{String(errors.username.message)}</FormHelperText>}
            </motion.div>
            <motion.div whileHover={{ y: +3 }}>
              <TextField
                fullWidth
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g,
                    message: "Enter a valid email"
                  }
                })}
                placeholder='Email'
              />
              {errors.email && <FormHelperText error>{String(errors.email.message)}</FormHelperText>}
            </motion.div>

            <motion.div whileHover={{ y: -5 }}>
              <TextField
                type='password'
                fullWidth
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
                    message: "At least 8 characters, including uppercase, lowercase, and a number"
                  }
                })}
                placeholder='Password'
              />
              {errors.password && <FormHelperText error>{String(errors.password.message)}</FormHelperText>}
            </motion.div>


          </MotionConfig>
          <motion.div whileHover={{ scale: 1.020 }} whileTap={{ scale: 1 }}>
            <LoadingButton sx={{ height: '2.5rem' }} fullWidth loading={signupStatus === 'pending'} type='submit' variant='contained'>Signup</LoadingButton>
          </motion.div>

          <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'} flexWrap={'wrap-reverse'}>
            <MotionConfig >
              <motion.div whileHover={{ x: 2 }} whileTap={{ scale: 1.050 }}>
                <Typography mr={'1.5rem'} sx={{ textDecoration: "none", color: "text.primary" }} to={'/forgot-password'} component={Link}>Forgot password</Typography>
              </motion.div>

              <motion.div>
                <Typography sx={{ textDecoration: "none", color: "text.primary" }} to={'/login'} component={Link}>Already a member? <span style={{ color: theme.palette.primary.dark }}>Login</span></Typography>
              </motion.div>
            </MotionConfig>
          </Stack>

        </Stack>


      </Stack>
    </Stack>
  )
}