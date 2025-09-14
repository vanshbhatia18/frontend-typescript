
import './App.css'
import { Route, Routes } from "react-router-dom";
import { SignupPage } from "./pages/auth/SignupPage";
import { LoginPage } from "./pages/auth/LoginPage"
import CheckAuth from "./components/common/check-auth";
import { checkAuth } from "./store/auth-slice";
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from './store/store';
import { useEffect } from 'react';
import type { AppDispatch } from './store/store';
import { ProductListPage } from './pages/product/ProductListPage';
import { AddProduct } from './components/admin/components/AddProduct';
import { AddBrandAndCategory } from "./components/admin/components/AddBrandAndCategory"
import { AdminDashBoard } from './components/admin/components/AdminDashBoard';
function App() {

  const { isAuthenticated, signupStatus, loggedUser } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>();


  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  //if (isLoading) return <Skeleton className="w-[800] bg-black h-[600px]" />;

  // console.log(isLoading, user);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <CheckAuth
            isAuthenticated={isAuthenticated}
            user={loggedUser}
          ></CheckAuth>
        }
      />

      <Route path="login" element={<LoginPage />} />
      <Route path="signup" element={<SignupPage />} />
      <Route path="ProductPage" element={<ProductListPage />} />
      <Route path="AddPage" element={<AddProduct />} />
      <Route path="AddBrandAndCategory" element={<AddBrandAndCategory />} />
      {loggedUser?.isAdmin ?
        <Route path="AdminDashBoard" element={<AdminDashBoard />} /> : null}



    </Routes>


  )
}

export default App
