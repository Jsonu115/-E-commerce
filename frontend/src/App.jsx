import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import About from './Pages/About'
import Home from './Pages/Home'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import SingleBlog from './Pages/SingleBlog'
import Cart from './Pages/Cart'
import Error from './Pages/Error'
import Products from './Pages/Products'
import ProductDetailPage from './Pages/ProductDetailPage'
import Checkout from './Pages/Checkout'
import Testimonial from './Pages/Testimonial'
import ScrollTop from './Components/ScrollTop'
import Account from './Pages/Account'
import { AuthCheck } from './AuthCheck'
import Dashboard from './Pages/Dashboard'

function App() {
  return (
    <Router>
      <ScrollTop/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:slug" element={<ProductDetailPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/testimonial" element={<Testimonial />} />
        <Route path="/account" element={<Account />} />
        <Route path="*" element={<Error />} />
        <Route path='/dashboard' element={<AuthCheck><Dashboard /></AuthCheck>} />

       
      </Routes>

    </Router>
  )
}

export default App
