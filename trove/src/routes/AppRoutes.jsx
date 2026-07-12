import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home.jsx';
import Products from '../pages/Products/Products.jsx';
import ProductDetail from '../pages/ProductDetail/ProductDetail.jsx';
import Profile from '../pages/Profile/Profile.jsx';
import Login from '../pages/Login/Login.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute.jsx';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
