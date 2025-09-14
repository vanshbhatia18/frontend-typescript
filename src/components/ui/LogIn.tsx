import { Box, FormHelperText, Stack, TextField, Typography, useMediaQuery, useTheme } from '@mui/material'
import React, { useEffect } from 'react'
import Lottie from 'lottie-react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form"
import ecommerceOutlookAnimation from '../../assets/animations/ecommerceOutlookAnimation.json'
import { useDispatch, useSelector } from 'react-redux'
import { LoadingButton } from '@mui/lab';
import { loginUser, clearLoginError, resetLoginStatus } from '../../store/auth-slice'
import { toast } from 'react-toastify'
import { RootState } from '../../store/store'
import { MotionConfig, motion } from 'framer-motion'

export const Login = () => {
  const dispatch = useDispatch<any>()
  type LoginFormData = {
    email: string,

    password: string
  }
  const { loggedUser, loginStatus, loginError, isAuthenticated } = useSelector((state: RootState) => state.auth)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<LoginFormData>()
  const navigate = useNavigate()
  const theme = useTheme()
  const is900 = useMediaQuery(theme.breakpoints.down(900))
  const is480 = useMediaQuery(theme.breakpoints.down(480))

  // handles user redirection
  useEffect(() => {
    if (loggedUser && isAuthenticated) {
      navigate("/")
    }

  }, [loggedUser && isAuthenticated])

  // handles login error and toast them
  useEffect(() => {
    if (loginError) {
      toast.error(loginError.message)
    }
  }, [loginError])

  // handles login status and dispatches reset actions to relevant states in cleanup
  useEffect(() => {
    if (loginStatus === 'fullfilled' && isAuthenticated === true) {
      toast.success(`Login successful`)
      reset()
    }
    return () => {
      dispatch(clearLoginError())
      dispatch(resetLoginStatus())
    }
  }, [loginStatus])

  const handleLogin = (data: LoginFormData) => {
    const cred = { ...data }

    dispatch(loginUser(cred))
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

        <Stack mt={4} spacing={2} width={is480 ? "95vw" : '28rem'} component={'form'} noValidate onSubmit={handleSubmit(handleLogin)}>

          <motion.div whileHover={{ y: -5 }}>
            <TextField fullWidth {...register("email", { required: "Email is required", pattern: { value: /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g, message: "Enter a valid email" } })} placeholder='Email' />
            {errors.email && <FormHelperText sx={{ mt: 1 }} error>{String(errors.email.message)}</FormHelperText>}
          </motion.div>


          <motion.div whileHover={{ y: -5 }}>
            <TextField type='password' fullWidth {...register("password", { required: "Password is required" })} placeholder='Password' />
            {errors.password && <FormHelperText sx={{ mt: 1 }} error>{String(errors.password.message)}</FormHelperText>}
          </motion.div>

          <motion.div whileHover={{ scale: 1.020 }} whileTap={{ scale: 1 }}>
            <LoadingButton fullWidth sx={{ height: '2.5rem' }} loading={status === 'pending'} type='submit' variant='contained'>Login</LoadingButton>
          </motion.div>

          <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'} flexWrap={'wrap-reverse'} >

            <MotionConfig >
              <motion.div whileHover={{ x: 2 }} whileTap={{ scale: 1.050 }}>
                <Typography mr={'1.5rem'} sx={{ textDecoration: "none", color: "text.primary" }} to={'/forgot-password'} component={Link}>Forgot password</Typography>
              </motion.div>

              <motion.div whileHover={{ x: 2 }} whileTap={{ scale: 1.050 }}>
                <Typography sx={{ textDecoration: "none", color: "text.primary" }} to={'/signup'} component={Link}>Don't have an account? <span style={{ color: theme.palette.primary.dark }}>Register</span></Typography>
              </motion.div>
            </MotionConfig>

          </Stack>

        </Stack>
      </Stack>
    </Stack>
  )
}