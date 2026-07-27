import Home from './pages/Home'
import Product from './pages/Product'
import ProductDetails from './pages/ProductDetails'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import './App.css'


function App() {


  return (
    <div>
      <Navbar />
     <Home />
      <Product />
         <ProductCard />
         <ProductDetails />
         <Footer />
         
         

    </div>
  );
}

export default App
