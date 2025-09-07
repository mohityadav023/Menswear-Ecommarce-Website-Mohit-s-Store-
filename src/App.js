import "./App.css";
import Navbar from "./header";
import ImageSlider from "./Homeslider";
import Home from "./home";
import ProductCategory from "./CategoryPage";
import ProductPage from "./Productpage";
import CartPage from "./CartPage";
import PaymentPage from "./paymentpage";
import LoginPage from "./LoginPage";
import OrdersPage from "./OrdersPage"; // ✅ Add OrdersPage import
import Footer from "./Footer";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { CartProvider } from "./CartContext";
import { GoogleOAuthProvider } from "@react-oauth/google";

// ✅ ProductPage Wrapper to force remount
function ProductPageWrapper() {
  const location = useLocation();
  return <ProductPage key={location.pathname} />; // ✅ Key based on pathname
}

function App() {
  return (
    <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>            
            <Route path="/home" element={<><ImageSlider /><Home /></>} />            
            <Route path="/products" element={<ProductCategory />} />                      
            <Route path="/product/:id" element={<ProductPageWrapper />} /> {/* ✅ Using wrapper */}
            <Route path="/orders" element={<OrdersPage />} /> {/* ✅ Updated to use OrdersPage component */}
            <Route path="/cart" element={<CartPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/loginpage" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
          <Footer/>
        </BrowserRouter>
      </CartProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
