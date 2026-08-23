import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ThemeEffect from './components/ThemeEffect'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'

export default function App() {
  return (
    <>
      <ThemeEffect />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
          </Route>
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
    </>
  )
}
