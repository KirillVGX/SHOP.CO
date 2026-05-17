import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/Auth/ProtectedRoute'
import ScrollToTop from '../components/ScrollToTop/ScrollToTop'
import { AuthProvider } from '../contexts/AuthProvider'
import MainLayout from '../layouts/MainLayout'
import AccountPage from '../pages/Account/AccountPage'
import LoginPage from '../pages/Auth/LoginPage'
import RegisterPage from '../pages/Auth/RegisterPage'
import BrandsPage from '../pages/Brands/BrandsPage'
import CartPage from '../pages/Cart/CartPage'
import CategoryPage from '../pages/Category/CategoryPage'
import HomePage from '../pages/Home/HomePage'
import ProductDetails from '../pages/ProductDetails/ProductDetails'

function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="brands" element={<BrandsPage />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="category/:slug" element={<CategoryPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="account" element={<AccountPage />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default AppRouter
