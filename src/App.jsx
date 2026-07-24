import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Routines from './pages/Routines';
import RoutineDetail from './pages/RoutineDetail'
import About from './pages/About';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Cart from './pages/Cart';
import PlaceOrder from './pages/PlaceOrder';
import Orders from './pages/Orders';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchBar from './components/SearchBar';
import WhatsAppButton from './components/WhatsAppButton';
import { ToastContainer, toast } from 'react-toastify';
import Policy from './pages/Policy';
import Delivery from './pages/Delivery';
import Verify from './pages/Verify';
// import tokenManager from './utils/tokenManager';

const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/routines' element={<Routines />} />
        <Route path='/routines/:slug' element={<RoutineDetail />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/policy' element={<Policy />} />
        <Route path='/delivery' element={<Delivery />} />
        <Route path='/verify' element={<Verify />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;