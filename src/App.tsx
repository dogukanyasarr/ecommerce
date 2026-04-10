import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/homePage/HomePage"
import ProductPage from "./pages/productPage/ProductPage"
import Navbar from "./components/navbar/Navbar"
import InfoBar from "./components/infoBar/InfoBar"

function App() {
  return (
    <BrowserRouter>
    <InfoBar/>
    <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App