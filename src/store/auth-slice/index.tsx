import { Tuple, createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios";

import { useTransition } from "react";
type AuthResponse = {
  success: boolean,
  message: string,
  user: User
}
export type User = {
  _id: string,
  username: string,
  email: string,
  isAdmin: boolean
}
const initialState: AuthState = {

  isAuthenticated: false,
  status: 'idle',
  errors: null,
  signupStatus: 'idle',
  signupError: null,
  loginStatus: 'idle',
  loginError: null,
  loggedUser: null,
  successMessage: null,
  isAuthChecked: false
};


/*
export type RegisterFormData = {
  userName: string;
  email: string;
  password: string;
  avatar: string,
  coverImage: string
};
*/
export type RegisterFormData = {
  fullName: string;
  username: string,
  email: string;

  password: string;

}

export type LoginFormData = {

  email: string;

  password: string;

}

interface AuthState {
  isAuthenticated: boolean,
  status: 'idle' | 'pending' | 'fulfilled',
  errors: any | null;
  signupStatus: 'idle' | 'pending' | 'fullfilled' | 'rejected';
  signupError: any | null;
  loginStatus: 'idle' | 'pending' | 'fullfilled' | 'rejected';
  loginError: any | null;
  loggedUser: User | null;
  successMessage: string | null;
  isAuthChecked: boolean;
}

export const registerUser = createAsyncThunk<AuthResponse, RegisterFormData>(
  "/auth/register",

  async (formDataData) => {
    try {
      //console.log(formDataData, "the form data is ")

      console.log(formDataData.username, 'formData username is')
      const formData = new FormData();
      if (formDataData.fullName) {
        formData.append("fullName", formDataData.fullName)
      }
      if (formDataData.username)
        formData.append("username", formDataData.username);
      //  formData.append("fullName", formDataData.fullName)
      formData.append("email", formDataData.email);
      formData.append("password", formDataData.password);

      console.log(formData, "the fotmdatais")

      const response = await axios.post(
        "http://localhost:8002/api/v1/users/register",
        formDataData,
        {
          withCredentials: true,

        }
      );
      console.log(response.data, "the data is")
      return response.data;
    }
    catch (error: any) {
      console.error("API error:", error.response?.data || error.message);
    }
  }
);

export const loginUser = createAsyncThunk<AuthResponse, LoginFormData | undefined>(
  "/auth/login",

  async (formData) => {
    const response = await axios.post(
      "http://localhost:8001/api/v1/users/login",
      formData,
      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);

export const logoutUser = createAsyncThunk(
  "/auth/logout",

  async (formData: LoginFormData) => {
    const response = await axios.post(
      "http://localhost:5000/api/auth/logout",
      formData,

      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);

export const checkAuth = createAsyncThunk<AuthResponse>(
  "/auth/checkauth",

  async () => {
    const response = await axios.get(
      "http://localhost:8001/api/users/check-auth",
      {
        withCredentials: true,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );

    return response.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthSuccessMessage: (state) => {
      state.successMessage = null
    },
    clearAuthErrors: (state) => {
      state.errors = null
    },
    resetAuthStatus: (state) => {
      state.status = 'idle'
    },
    resetSignupStatus: (state) => {
      state.signupStatus = 'idle'
    },
    clearSignupError: (state) => {
      state.signupError = null
    },
    resetLoginStatus: (state) => {
      state.loginStatus = 'idle'
    },
    clearLoginError: (state) => {
      state.loginError = null
    },

  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.signupStatus = 'pending';
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.signupStatus = 'fullfilled';
        state.loggedUser = action.payload.success ? action.payload.user : null;
        console
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.signupStatus = 'rejected';
        state.loggedUser = null;
        state.isAuthenticated = false;
        state.signupError = action.error
      })
      .addCase(loginUser.pending, (state) => {
        state.loginStatus = 'pending';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log(action);

        state.loginStatus = 'fullfilled';
        state.loggedUser = action.payload.success ? action.payload.user : null;
        state.isAuthenticated = action.payload.success;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loginStatus = 'rejected';
        state.loggedUser = null;
        state.isAuthenticated = false;
        state.loginError = action.error
      })
      .addCase(checkAuth.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.status = 'fulfilled';
        state.loggedUser = action.payload.user;
        state.isAuthenticated = action.payload.success;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.loggedUser = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.fulfilled, (state, action) => {
        state.loggedUser = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearAuthSuccessMessage, clearAuthErrors, resetAuthStatus, clearSignupError, resetSignupStatus, clearLoginError, resetLoginStatus } = authSlice.actions
export default authSlice.reducer;