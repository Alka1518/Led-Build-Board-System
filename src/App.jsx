import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./pages/Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

// MAIN PAGES
import Home from "./pages/Home";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import CartPage from "./pages/CartPage";
import ViewProject from "./pages/ViewProject";
import Wishlist from "./pages/Wishlist";
import SearchPage from "./pages/SearchPage";

// BUILD BOARD PAGES
import PolySheet from "./buildboard/PolySheet";
import LedProducts from "./buildboard/LedProducts";
import Ic from "./buildboard/Ic";
import ArtCraft from "./buildboard/ArtCraft";


// ==========================
// ✅ ADMIN IMPORTS START
// ==========================
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import ManageAds from "./admin/ManageAds";
import ManageUsers from "./admin/ManageUsers";
// ==========================
// ✅ ADMIN IMPORTS END
// ==========================


function AppContent() {
  const location = useLocation();

  // ✅ Hide Navbar & Footer on Admin Pages
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}

      <Routes>

        {/* ================= MAIN ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/view-project" element={<ViewProject />} />

        {/* ================= BUILD BOARD ROUTES ================= */}
        <Route path="/build/poly-sheet" element={<PolySheet />} />
        <Route path="/build/led-products" element={<LedProducts />} />
        <Route path="/build/ic" element={<Ic />} />
        <Route path="/build/art-craft" element={<ArtCraft />} />



        {/* ========================= */}
        {/* 🔥 ADMIN ROUTES START 🔥 */}
        {/* ========================= */}

        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/ads" element={<ManageAds />} />
        <Route path="/admin/users" element={<ManageUsers />} />

        {/* ========================= */}
        {/* 🔥 ADMIN ROUTES END 🔥 */}
        {/* ========================= */}

      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
}


function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
