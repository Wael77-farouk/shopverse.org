import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem';


const Collection = () => {

    const { products,search,showSearch } = useContext(ShopContext)
    const [ShowFilter, setShowFilter] = useState(false)
    const [FilterProducts, setFilterProducts] = useState([]);
    const [category,setCategory] = useState([]);
    const [subCategory,setSubCategory] = useState([]);
    const [sortType, setSortType] = useState('relavent');

    const toggleCategory = (e) => {

    if (category.includes(e.target.value)) {
        setCategory(prev => prev.filter(item => item !== e.target.value))
    }
    else {
        setCategory(prev => [...prev, e.target.value])
    }

}

const toggleSubCategory = (e) => {

    if (subCategory.includes(e.target.value)) {
        setSubCategory(prev => prev.filter(item => item !== e.target.value))
    }
    else {
        setSubCategory(prev => [...prev, e.target.value])
    }
}

const applyFilter = () => {
  let productsCopy = products.slice();
  
  if(showSearch && search){
    productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  }
  
  if(category.length > 0) {
    productsCopy = productsCopy.filter(item => category.includes(item.category));
  } 
  if(subCategory.length > 0) {
    productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
  }
  
  setFilterProducts(productsCopy);

}

  const sortProduct = () =>{
    
    let fpCopy = FilterProducts.slice();

    switch(sortType){
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price)));
        break;

      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price)));
        break;

      default:
        applyFilter();
        break;
    }

    
}

useEffect(() => {
  sortProduct();
},[sortType]);


useEffect(() => {
  applyFilter();
},[category, subCategory,search,showSearch,products]);

   
    
    return (
         <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
        
            {/* Filter Options */}
            <div className='min-w-60'>
                <p onClick={()=>setShowFilter(!ShowFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
                  <img className={`h-3 sm:hidden ${ShowFilter ? 'rotate-90': ''}`} src={assets.dropdown_icon} alt=""/> 
                </p>
                {/* Category Filter */}
                <div className={`border border-gray-300 pl-5 py-3 mt-6 ${ShowFilter ? '' : 'hidden'} sm:block`}>
                    <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
                    <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Men'} onChange={toggleCategory}/> Men
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Women'} onChange={toggleCategory}/> Women
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Kids'} onChange={toggleCategory}/> kids
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Electronic Devices'} onChange={toggleCategory}/> Electronic Devices
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Household Appliances'} onChange={toggleCategory}/> Household Appliances
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'MakeUp'} onChange={toggleCategory}/> MakeUp
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Cars Accessories'} onChange={toggleCategory}/> Cars Accessories
                        </p>
                    </div>
                </div>
                {/* Subcategory Filter */}
                <div className={`border border-gray-300 pl-5 py-3 my-5 ${ShowFilter ? '' : 'hidden'} sm:block`}>
                    <p className='mb-3 text-sm font-medium'>TYPE</p>
                    <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Topwear'}onChange={toggleSubCategory}/> Topwear
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Bottomwear'}onChange={toggleSubCategory}/> Bottomwear
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Winterwear'}onChange={toggleSubCategory}/> Winterwear
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Dresses'}onChange={toggleSubCategory}/> Dresses
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Pajamas'}onChange={toggleSubCategory}/> Pajamas
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Perfumes and Body Splash'}onChange={toggleSubCategory}/> Perfumes and Body Splash
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Shoes'}onChange={toggleSubCategory}/> Shoes
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Laptop'}onChange={toggleSubCategory}/> Laptop
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Mobile'}onChange={toggleSubCategory}/> Mobile
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'TV Screens'}onChange={toggleSubCategory}/> TV Screens
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Refrigerator'}onChange={toggleSubCategory}/> Refrigerator
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Dishwasher'}onChange={toggleSubCategory}/> Dishwasher
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Blender'}onChange={toggleSubCategory}/> Blender
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Washing Machine'}onChange={toggleSubCategory}/> Washing Machine
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Clothes Iron'}onChange={toggleSubCategory}/> Clothes Iron
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Kitchenware'}onChange={toggleSubCategory}/> Kitchenware
                        </p>
                        </div>
                </div>
            </div>

            {/* Right Side */} 

            <div className='flex-1'>

    <div className='flex justify-between text-base sm:text-2xl mb-4'>
        <Title text1={'ALL'} text2={'COLLECTIONS'} />
        {/* Porduct Sort */}
        <select onChange={(e)=>setSortType(e.target.value)} className="border-2 border-gray-300 text-sm px-2">
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
        </select>
    </div>

    {/* Map Products */}
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
    {
      FilterProducts.map((item, index) => (
        <ProductItem 
          key={index} 
          name={item.name}
          id={item._id}            
          price={item.price} 
          image={item.image} 
        />
      ))
    }   
    </div>
</div>
    </div>
    )
}

export default Collection