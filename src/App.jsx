import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import ProductDetail from "./pages/ProductDetail/ProductDetail"
import Cart from "./pages/Cart/Cart"
import Favorites from "./pages/Favorites/Favorites"
import Checkout from "./pages/Checkout/Checkout"
import Navbar from "./components/Navbar/Navbar"
import { ToastContainer } from 'react-toastify';
import { useState } from "react"
import ProductSearch from "./pages/ProductSearch/ProductSearch"

function App() {

  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = productId => {
    setFavorites(prevFavorites => prevFavorites.includes(productId)
      ? prevFavorites.filter(id => id !== productId)
      : [...prevFavorites, productId]
    )
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home toggleFavorite={toggleFavorite} favorites={favorites}/> } />
        <Route path="/products/search" element={<ProductSearch toggleFavorite={toggleFavorite} favorites={favorites}/>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/favorites" element={<Favorites toggleFavorite={toggleFavorite} favorites={favorites} />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/products/:id" element={<ProductDetail toggleFavorite={toggleFavorite} favorites={favorites} />} />
      </Routes>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </BrowserRouter>
  )
}

export default App
