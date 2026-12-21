import './App.css'

import Product from './Product'
import LandingPage from './LandingPage'
import LogIn from './LogIn'
import SignIn from './SignIn'
import TraderPage from './TraderPage'
import Cart from './Cart'
import CustomerManagement from './CustomerManagement'
import CategoryPage from './CategoryPage'
import ProtectedRoute from './ProtectedRoute'
import Order from './Order'
import OrderManagement from './OrderManagement'
import Profile from './Profile'

import { Routes, Route, Navigate } from 'react-router-dom'
import MyOrders from './MyOrders'

function App() {
  return (
    <Routes>

      {/* Public Routes - No Login Required */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/product" element={<Product />} />
      <Route path="/login" element={<LogIn />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/order" element={<Order />} />


      {/* User Route - Login Required */}
      <Route
        path="/cart"
        element={
          <ProtectedRoute role="user">
            <Cart />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes - Admin Login Required */}
      <Route
        path="/traderPage"
        element={
          <ProtectedRoute role="admin">
            <TraderPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/orderManagement"
        element={
          <ProtectedRoute role="admin">
            <OrderManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/customerManagement"
        element={
          <ProtectedRoute role="admin">
            <CustomerManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/categoryPage"
        element={
          <ProtectedRoute role="admin">
            <CategoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute role={["user", "admin"]}>
            <Profile />
          </ProtectedRoute>
        }
        />
        <Route
        path="/myorders"
        element={
          <ProtectedRoute role={["user", "admin"]}>
            <MyOrders />
          </ProtectedRoute>
        }
        />

      {/* Invalid Route */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  )
}

export default App