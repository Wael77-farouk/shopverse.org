import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios"

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = 'LE';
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

  const addToCart = async (itemId) => {
    // لو لسه بيحمل البيانات، استنى
    if (cartItems === null) {
      toast.error('Loading cart data...');
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }

    setCartItems(cartData);
    toast.success('Product added to cart');
    
    if (token) {
      try {
        await axios.post(backendUrl + '/api/cart/add', { itemId }, { headers: { token } })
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
      const quantity = cartItems[productId];
      if (quantity > 0) {
        totalCount += quantity;
      }
    }
    return totalCount;
  };

  const updateQuantity = async (itemId, quantity) => {
    if (cartItems === null) return; // لو لسه بيحمل
    
    let cartData = structuredClone(cartItems);
    
    // لو الكمية 0 أو أقل، شيل المنتج من الكارت
    if (quantity <= 0) {
      delete cartData[itemId];
    } else {
      cartData[itemId] = quantity;
    }
    
    setCartItems(cartData);
    
    if (token) {
      try {
        await axios.post(backendUrl + '/api/cart/update', { itemId, quantity }, { headers: { token } })
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }
  }

  // بترجع السعر الفعلي للمنتج: سعر العرض لو موجود وأقل من السعر الأصلي، غير كده السعر الأصلي
  const getEffectivePrice = (product) => {
    if (product.offerPrice && product.offerPrice > 0 && product.offerPrice < product.price) {
      return product.offerPrice;
    }
    return product.price;
  }

  const getCartAmount = () => {
    if (cartItems === null || products.length === 0) return 0; // تأكد من وجود المنتجات

    let totalAmount = 0;
    for (const itemId in cartItems) {
      let itemInfo = products.find((product) => product._id === itemId);
      
      // تأكد من وجود المنتج قبل الحساب
      if (itemInfo && cartItems[itemId] > 0) {
        totalAmount += getEffectivePrice(itemInfo) * cartItems[itemId];
      } else if (!itemInfo) {
        console.warn('Product not found for ID:', itemId);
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
    getEffectivePrice,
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