import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/homePage/HomePage"
import ProductPage from "./pages/productPage/ProductPage"
import Navbar from "./components/navbar/Navbar"
import InfoBar from "./components/infoBar/InfoBar"
import CategoryPage from "./pages/categoryPage/CategoryPage"
import BasketPage from "./pages/basketPage/BasketPage"

function App() {
  return (
    <BrowserRouter>
    <InfoBar/>
    <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route path="/basket" element={<BasketPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App