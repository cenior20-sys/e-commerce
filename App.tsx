// import Product from './component/Products.tsx'
// import './App.css'
// import Context from "./component/context";

import Home from "./component/Routes/Home";
import About from "./component/Routes/About";
import Contact from "./component/Routes/Contact";
import Product from "./component/Routes/Products";
import { Routes,Route } from "react-router";
import Pages from "./component/nav";

import { CartProvider } from "./Context1/CartContext";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";










function App(){
    
   
      return(
         <CartProvider>
          
            <Pages/>
            
            
            <Routes>

                  <Route path ="/"  element={<Home />} />
                  <Route path ="/About" element={<About />} />
                  <Route path ="/Contact" element={<Contact />} />
                  <Route path ="/Products" element={<Product />} />
                  <Route path ="/cart" element={<CartPage />} />
                  <Route path ="/checkout" element={<CheckoutPage />} />
                  <Route path ="/login" element={<LoginPage />} />
                  <Route path ="/admin" element={<AdminPage/>} />
               

                  

            </Routes>
         

          


           

          


          
    

         </CartProvider>





      );
    }






export default App;