import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

// محافظات مصر ومراكزها الرئيسية
const egyptGovernorates = {
    "القاهرة": ["مدينة نصر", "المعادي", "مصر الجديدة", "المقطم", "شبرا", "حلوان", "التجمع الخامس", "وسط البلد", "الزمالك", "عين شمس"],
    "الجيزة": ["الدقي", "المهندسين", "6 أكتوبر", "الشيخ زايد", "فيصل", "الهرم", "العجوزة", "أوسيم", "البدرشين"],
    "الإسكندرية": ["سموحة", "ميامي", "سيدي جابر", "المنتزه", "العصافرة", "محرم بك", "العجمي", "برج العرب", "أبو قير"],
    "الدقهلية": ["المنصورة", "طلخا", "ميت غمر", "دكرنس", "أجا", "منية النصر", "بلقاس"],
    "الشرقية": ["الزقازيق", "العاشر من رمضان", "بلبيس", "منيا القمح", "أبو حماد", "ههيا"],
    "الغربية": ["طنطا", "المحلة الكبرى", "كفر الزيات", "زفتى", "السنطة"],
    "المنوفية": ["شبين الكوم", "منوف", "سرس الليان", "أشمون", "قويسنا"],
    "القليوبية": ["بنها", "قليوب", "شبرا الخيمة", "الخانكة", "طوخ"],
    "البحيرة": ["دمنهور", "كفر الدوار", "رشيد", "إدكو", "أبو حمص"],
    "كفر الشيخ": ["كفر الشيخ", "دسوق", "فوه", "بلطيم", "الحامول"],
    "الفيوم": ["الفيوم", "سنورس", "إطسا", "طامية", "يوسف الصديق"],
    "بني سويف": ["بني سويف", "الواسطى", "ناصر", "إهناسيا", "ببا"],
    "المنيا": ["المنيا", "ملوي", "سمالوط", "مغاغة", "بني مزار"],
    "أسيوط": ["أسيوط", "ديروط", "منفلوط", "أبنوب", "الفتح"],
    "سوهاج": ["سوهاج", "أخميم", "جرجا", "طهطا", "المراغة"],
    "قنا": ["قنا", "نجع حمادي", "قوص", "دشنا", "أبو تشت"],
    "الأقصر": ["الأقصر", "إسنا", "أرمنت", "الطود"],
    "أسوان": ["أسوان", "كوم أمبو", "إدفو", "دراو"],
    "البحر الأحمر": ["الغردقة", "سفاجا", "مرسى علم", "رأس غارب"],
    "الوادي الجديد": ["الخارجة", "الداخلة", "الفرافرة"],
    "مطروح": ["مرسى مطروح", "سيدي براني", "العلمين", "الحمام"],
    "شمال سيناء": ["العريش", "الشيخ زويد", "رفح", "بئر العبد"],
    "جنوب سيناء": ["الطور", "شرم الشيخ", "دهب", "نويبع", "طابا"],
    "بورسعيد": ["بورسعيد", "بورفؤاد"],
    "الإسماعيلية": ["الإسماعيلية", "فايد", "القنطرة شرق", "التل الكبير"],
    "السويس": ["السويس", "الجناين", "عتاقة"],
    "دمياط": ["دمياط", "رأس البر", "فارسكور", "كفر سعد"]
}

// أرقام التحويل
const VODAFONE_CASH_NUMBER = "01039274126";
const INSTAPAY_HANDLE = "01203965665"; // أو @username لو عندك IPN مخصص

const PlaceOrder = () => {

  const [method,setMethod] = React.useState('vodafone');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
    
    const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
})

const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setFormData(data => ({ ...data, [name]: value }))
}

// لما يتغير الـ City (المحافظة)، نصفّر الـ State (المركز) عشان يختار من جديد
const onCityChangeHandler = (event) => {
    const value = event.target.value
    setFormData(data => ({ ...data, city: value, state: '' }))
}

  const {navigate,backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products} = useContext(ShopContext);

const handleSelectPaymentMethod = (selectedMethod) => {
    setMethod(selectedMethod);
    if (selectedMethod === 'vodafone' || selectedMethod === 'instapay') {
        setShowPaymentModal(true);
    }
}

const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('تم نسخ الرقم');
}

// بناء قائمة المنتجات من الكارت (شكل الكارت: { productId: quantity })
const buildOrderItems = () => {
    let orderItems = []
    for (const itemId in cartItems) {
        if (cartItems[itemId] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === itemId));
            if (itemInfo) {
                itemInfo.quantity = cartItems[itemId]
                orderItems.push(itemInfo)
            }
        }
    }
    return orderItems;
}

    const onSubmitHandler = async (event) => {
    event.preventDefault()

    // لو اختار فودافون كاش أو إنستا باي، لازم يشوف التعليمات الأول
    if (method === 'vodafone' || method === 'instapay') {
        setShowPaymentModal(true);
        return;
    }

    try {
        const orderItems = buildOrderItems();

        let orderData = {
            address: formData,
            items: orderItems,
            amount: getCartAmount() + delivery_fee,
            paymentMethod: method
        }

        const response = await axios.post(backendUrl + '/api/order/place', orderData, { headers: { token } })
        if (response.data.success) {
            setCartItems({})
            navigate('/orders')
        } else {
            toast.error(response.data.message)
        }

    } catch (error) {
        console.log(error)
        toast.error(error.message)
    }
}

// بعد ما يأكد التحويل من الـ Popup، يتم إرسال الأوردر + فتح واتساب برسالة جاهزة
const confirmPaymentAndPlaceOrder = async () => {
    try {
        const orderItems = buildOrderItems();
        const totalAmount = getCartAmount() + delivery_fee;

        let orderData = {
            address: formData,
            items: orderItems,
            amount: totalAmount,
            paymentMethod: method
        }

        const response = await axios.post(backendUrl + '/api/order/place', orderData, { headers: { token } })
        if (response.data.success) {

            // تجهيز رسالة الواتساب
            const paymentMethodName = method === 'vodafone' ? 'Vodafone Cash' : 'InstaPay';
            const itemsList = orderItems.map(item => `- ${item.name} × ${item.quantity}`).join('\n');

            const whatsappMessage = `مرحبًا، لقد قمت بتحويل قيمة طلبي عبر ${paymentMethodName} ✅\n\n` +
                `👤 الاسم: ${formData.firstName} ${formData.lastName}\n` +
                `📞 الهاتف: ${formData.phone}\n` +
                `📍 العنوان: ${formData.street}, ${formData.state}, ${formData.city}\n\n` +
                `🛒 المنتجات:\n${itemsList}\n\n` +
                `💰 الإجمالي: LE ${totalAmount.toFixed(2)}\n\n` +
                `برجاء تأكيد استلام التحويل وتجهيز الطلب. شكرًا 🙏`;

            const encodedMessage = encodeURIComponent(whatsappMessage);
            window.open(`https://wa.me/${VODAFONE_CASH_NUMBER}?text=${encodedMessage}`, '_blank');

            setCartItems({})
            setShowPaymentModal(false)
            navigate('/orders')
        } else {
            toast.error(response.data.message)
        }
    } catch (error) {
        console.log(error)
        toast.error(error.message)
    }
}

  return (
    <>
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
        {/* ----------- Left Side ----------- */}
        <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
            
            <div className='text-xl sm:text-2xl my-3'>
                <Title text1={'DELIVERY'} text2={'INFORMATION'} />
            </div>
            <div className='flex gap-3'>
                <input onChange={onChangeHandler} name='firstName' value={formData.firstName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='First Name' required />
                <input onChange={onChangeHandler} name='lastName' value={formData.lastName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Last Name' required />
            </div>
            <input onChange={onChangeHandler} name='email' value={formData.email} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='email' placeholder='Email address (optional)' />
            <input onChange={onChangeHandler} name='phone' value={formData.phone} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='number' placeholder='Your Phone Number' required/>
            <input onChange={onChangeHandler} name='street' value={formData.street} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Street' />
        <div className='flex gap-3'>
            <select onChange={onCityChangeHandler} name='city' value={formData.city} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required>
                <option value="" disabled>اختر المحافظة</option>
                {Object.keys(egyptGovernorates).map((gov, index) => (
                    <option key={index} value={gov}>{gov}</option>
                ))}
            </select>
            <select onChange={onChangeHandler} name='state' value={formData.state} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' disabled={!formData.city}>
                <option value="" disabled>اختر المركز / المنطقة</option>
                {formData.city && egyptGovernorates[formData.city].map((area, index) => (
                    <option key={index} value={area}>{area}</option>
                ))}
            </select>
            </div>
        <div className='flex gap-3'>
            <input onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='number' placeholder='Zipcode (optional)' />
            <input onChange={onChangeHandler} name='country' value={formData.country} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Country' />
            </div>
        </div>

       {/* ----------- Right Side ----------- */}
<div className='mt-8'>

    <div className='mt-8 min-w-80'>
        <CartTotal/>
    </div>

    <div className='mt-12'>
        <Title text1={'PAYMENT'} text2={'METHOD'}/>
        {/* ----------- Payment Method Selection ----------- */}
        <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={()=>handleSelectPaymentMethod('vodafone')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'vodafone' ? 'bg-green-400' : ''}`}></p>
                <span className='mx-4 font-bold text-sm' style={{color: '#E60000'}}>Vodafone Cash</span>
            </div>
            <div onClick={()=>handleSelectPaymentMethod('instapay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'instapay' ? 'bg-green-400' : ''}`}></p>
                <span className='mx-4 font-bold text-sm' style={{color: '#652D92'}}>InstaPay</span>
            </div>
            <div onClick={()=>handleSelectPaymentMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
                <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
        </div>
        <div className='w-full text-end mt-8'>
          <button type='submit' className='bg-black text-white px-16 py-3 text-sm '>PLACE ORDER</button>
        </div>
    </div>
</div>


    </form>

    {/* ----------- Payment Instructions Modal ----------- */}
    {showPaymentModal && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4'>
            <div className='bg-white rounded-lg max-w-md w-full p-6 relative'>
                <button 
                    onClick={() => setShowPaymentModal(false)} 
                    className='absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl'
                >
                    ✕
                </button>

                {method === 'vodafone' ? (
                    <>
                        <h3 className='font-bold text-lg mb-1' style={{color: '#E60000'}}>الدفع عبر Vodafone Cash</h3>
                        <p className='text-gray-500 text-sm mb-4'>حوّل قيمة الطلب على الرقم التالي</p>
                    </>
                ) : (
                    <>
                        <h3 className='font-bold text-lg mb-1' style={{color: '#652D92'}}>الدفع عبر InstaPay</h3>
                        <p className='text-gray-500 text-sm mb-4'>حوّل قيمة الطلب على الرقم/الحساب التالي</p>
                    </>
                )}

                <div className='flex items-center justify-between border rounded-md p-3 mb-4 bg-gray-50'>
                    <span className='font-mono text-lg font-medium'>
                        {method === 'vodafone' ? VODAFONE_CASH_NUMBER : INSTAPAY_HANDLE}
                    </span>
                    <button 
                        onClick={() => copyToClipboard(method === 'vodafone' ? VODAFONE_CASH_NUMBER : INSTAPAY_HANDLE)}
                        className='text-xs border px-3 py-1.5 rounded hover:bg-gray-100'
                    >
                        نسخ
                    </button>
                </div>

                <div className='text-sm text-gray-600 mb-2'>
                    <p className='mb-1'>المبلغ المطلوب تحويله:</p>
                    <p className='text-xl font-bold text-black'>LE {(getCartAmount() + delivery_fee).toFixed(2)}</p>
                </div>

                <ul className='text-xs text-gray-500 list-disc pr-4 mt-4 mb-6 flex flex-col gap-1'>
                    <li>حوّل المبلغ بالظبط على الرقم أعلاه.</li>
                    <li>بعد التحويل اضغط على "تم التحويل، إرسال الطلب".</li>
                    <li>هيتم فتح واتساب تلقائيًا برسالة جاهزة لتأكيد التحويل.</li>
                    <li>هيتم التواصل معك لتأكيد الطلب خلال وقت قصير.</li>
                </ul>

                <button 
                    onClick={confirmPaymentAndPlaceOrder}
                    className='w-full bg-black text-white py-3 text-sm rounded'
                >
                    تم التحويل، إرسال الطلب
                </button>
            </div>
        </div>
    )}
    </>
  )
}

export default PlaceOrder