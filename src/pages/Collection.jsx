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
                            <input className='w-3' type='checkbox' value={'Cardio'} onChange={toggleCategory}/> Cardio
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Cold&Flu'} onChange={toggleCategory}/> Cold&Flu
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Analegesics'} onChange={toggleCategory}/> Analegesics
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Antibiotics'} onChange={toggleCategory}/> Antibiotics
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Antidiabetics'} onChange={toggleCategory}/> Antidiabetics
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Lipids'} onChange={toggleCategory}/> Lipids
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Gastrointestinal'} onChange={toggleCategory}/> Gastrointestinal
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Antidiarrheals'} onChange={toggleCategory}/> Antidiarrheals
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Laxatives'} onChange={toggleCategory}/> Laxatives
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Antipsychotics'} onChange={toggleCategory}/> Antipsychotics
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Endocrine'} onChange={toggleCategory}/> Endocrine
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Ophthalmic'} onChange={toggleCategory}/> Ophthalmic
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Otic'} onChange={toggleCategory}/> Otic
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Gynecological'} onChange={toggleCategory}/> Gynecological
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Urological'} onChange={toggleCategory}/> Urologiacl
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Pediateric'} onChange={toggleCategory}/> Pediateric
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Antiviral&fungal'} onChange={toggleCategory}/> Antiviral&fungal
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Muscles'} onChange={toggleCategory}/> Muscles
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Dermatological'} onChange={toggleCategory}/> Dermatological
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Vitamins'} onChange={toggleCategory}/> Vitamins
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'MakeUp'} onChange={toggleCategory}/> MakeUp
                        </p>
                    </div>
                </div>
                {/* Subcategory Filter */}
                <div className={`border border-gray-300 pl-5 py-3 my-5 ${ShowFilter ? '' : 'hidden'} sm:block`}>
                    <p className='mb-3 text-sm font-medium'>MAKEUP</p>
                    <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Cleanser'}onChange={toggleSubCategory}/> Cleanser
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Moisturizer'}onChange={toggleSubCategory}/> Moisturizer
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Sunscreen'}onChange={toggleSubCategory}/> Sunscreen
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'CiCa Cream'}onChange={toggleSubCategory}/> CiCa Cream
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Serums'}onChange={toggleSubCategory}/> Serums
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Deodrant'}onChange={toggleSubCategory}/> Deodrant
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Perfumes and Body Splash'}onChange={toggleSubCategory}/> Perfumes and Body Splash
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Toner'}onChange={toggleSubCategory}/> Toner
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Scrup'}onChange={toggleSubCategory}/> Scrup
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Face Mask'}onChange={toggleSubCategory}/> Face Mask
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Whitening Cream'}onChange={toggleSubCategory}/> Whitening Cream
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Anti-Pigmentation'}onChange={toggleSubCategory}/> Anti-Pigmentation
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Body Care'}onChange={toggleSubCategory}/> Body Care
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Scar Care'}onChange={toggleSubCategory}/> Scar Care
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Eye Care'}onChange={toggleSubCategory}/> Eye Care
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Lip Care'}onChange={toggleSubCategory}/> Lip Care
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Sensitive Area'}onChange={toggleSubCategory}/> Sensitive Area
                        </p>
                        <p className='flex gap-2'>
                            <input className='w-3' type='checkbox' value={'Routines'}onChange={toggleSubCategory}/> Routines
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