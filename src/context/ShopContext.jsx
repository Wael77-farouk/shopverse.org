import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios"

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = '$';
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState(null); // تبدأ بـ null للتحقق من التحميل
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const navigate = useNavigate();

  // مراقبة تغيير cartItems
  useEffect(() => {
    console.log('🛍️ Cart items changed:', cartItems);
  }, [cartItems]);

  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error('Please Select a Product Size');
      return;
    }

    // لو لسه بيحمل البيانات، استنى
    if (cartItems === null) {
      toast.error('Loading cart data...');
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setCartItems(cartData);
    toast.success('Product added to cart');
    
    if (token) {
      try {
        await axios.post(backendUrl + '/api/cart/add', { itemId, size }, { headers: { token } })
      } catch (error) {
        console.log(error);
        toast.error(error.message)
      }
    }
  };

  const getCartCount = () => {
    if (cartItems === null) return 0; // لو لسه بيحمل

    let totalCount = 0;
    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const quantity = cartItems[productId][size];
        if (quantity > 0) {
          totalCount += quantity;
        }
      }
    }
    return totalCount;
  };

  const updateQuantity = async (itemId, size, quantity) => {
    if (cartItems === null) return; // لو لسه بيحمل
    
    let cartData = structuredClone(cartItems);
    
    // لو الكمية 0 أو أقل، شيل المنتج من الكارت
    if (quantity <= 0) {
      if (cartData[itemId]) {
        delete cartData[itemId][size];
        // لو مفيش sizes تاني، شيل المنتج كله
        if (Object.keys(cartData[itemId]).length === 0) {
          delete cartData[itemId];
        }
      }
    } else {
      if (!cartData[itemId]) {
        cartData[itemId] = {};
      }
      cartData[itemId][size] = quantity;
    }
    
    setCartItems(cartData);
    
    if (token) {
      try {
        await axios.post(backendUrl + '/api/cart/update', { itemId, size, quantity }, { headers: { token } })
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }
  }

  const getCartAmount = () => {
    if (cartItems === null || products.length === 0) return 0; // تأكد من وجود المنتجات

    let totalAmount = 0;
    for(const items in cartItems){
      let itemInfo = products.find((product) => product._id === items);
      
      // تأكد من وجود المنتج قبل الحساب
      if (itemInfo) {
        for(const item in cartItems[items]){
          if (cartItems[items][item] > 0) {
            totalAmount += itemInfo.price * cartItems[items][item];
          }
        }
      } else {
        console.warn('Product not found for ID:', items);
      }
    }
    return totalAmount;
  }
 
  const getProductsData = async () => {
    try {
      console.log('📦 Fetching products...');
      const response = await axios.get(backendUrl + '/api/product/list')
      if(response.data.success){
        console.log('✅ Products loaded:', response.data.products.length);
        setProducts(response.data.products)
      } else {
        console.error('❌ Failed to load products:', response.data.message);
        toast.error(response.data.message)
      }
    } catch (error) {
      console.error('❌ Error loading products:', error);
      toast.error(error.message)
    }
  }

  const getUserCart = async (token) => {
    console.log('🛒 Getting user cart with token:', token);
    try {
      const response = await axios.post(backendUrl + '/api/cart/get', {}, { headers: { token } })
      console.log('📦 Cart response:', response.data);
      if (response.data.success) {
        console.log('✅ Setting cart items:', response.data.cartData);
        setCartItems(response.data.cartData || {}) // تأكد من وجود قيمة
      } else {
        console.warn('⚠️ Cart request failed:', response.data.message);
        setCartItems({}) // حط object فاضي
      }
    } catch (error) {
      console.error('❌ Error getting cart:', error)
      toast.error(error.message)
      setCartItems({}) // لو فشل، حط object فاضي
    }
  }

  // تحميل المنتجات في البداية
  useEffect(() => {
    getProductsData()
  }, [])

  // إعداد أولي للتوكن والكارت
  useEffect(() => {
    console.log('🔄 Initial setup running...');
    console.log('Token from localStorage:', localStorage.getItem('token'));
    
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      console.log('✅ Found token in localStorage');
      setToken(storedToken);
    } else {
      console.log('❌ No token found, setting empty cart');
      setCartItems({});
    }
  }, [])

  // مراقبة تغيير الـ token
  useEffect(() => {
    console.log('🔑 Token changed:', token);
    
    if (token) {
      console.log('🛒 Token exists, getting user cart...');
      getUserCart(token);
    } else if (token === '') {
      console.log('📭 Token is empty, setting empty cart');
      setCartItems({});
    }
  }, [token])

  // حفظ الـ token في localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      console.log('💾 Token saved to localStorage');
    } else if (token === '') {
      localStorage.removeItem('token');
      console.log('🗑️ Token removed from localStorage');
    }
  }, [token])

  const Value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backendUrl,
    token,
    setToken,
    setCartItems
  };

  return (
    <ShopContext.Provider value={Value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;