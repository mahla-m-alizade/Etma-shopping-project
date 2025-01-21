
// 'use client';
// import ProductSliderItem from '@/components/pages/product/ProductSliderItem';
// import { useEffect, useState } from 'react';
// import {
//     MdOutlineKeyboardArrowLeft,
//     MdOutlineKeyboardArrowRight
// } from 'react-icons/md';


// const RecommendedProductsMobile = ({ title, productGroup }) => {
//     console.log(productGroup);


//     const [activeTab, setActiveTab] = useState();

//     const tabs = ['گروه', 'نقد و بررسی', ' توضیحات تکمیلی '];


//     return (

//         <div className="p-2">
//             <h4>{title}</h4>

//             <div className="mt-6 md:mt-0 grid gap-2 flex-grow grid-cols-2">
//                 {productGroup?.map(({ MainPhotoLink, Name, ID, PriceMemu }) => (
//                     <div className="w-full h-full  items-center" key={ID}>
//                         item
//                         {/* <RecommendedProductsItem
//                 imageUrl={MainPhotoLink}
//                 title={Name}
//                 PriceMemu={PriceMemu}
//                 url={`/category/product/${ID}`}
//                 key={ID}
//               /> */}
//                     </div>
//                 ))}
//             </div>
//         </div>

//     )
// };

// export default RecommendedProductsMobile;




'use client';
import ProductSliderItem from '@/components/pages/product/ProductSliderItem';
import { useEffect, useState } from 'react';
import {
    MdOutlineKeyboardArrowLeft,
    MdOutlineKeyboardArrowRight
} from 'react-icons/md';

const RecommendedProductsMobile = ({ title, productGroup }) => {

    const [activeTab, setActiveTab] = useState(0);

    const tabs = ['گروه ۱', 'گروه ۲', 'گروه ۳'];

    // دسته‌بندی محصولات بر اساس تب‌ها
    const categorizedProducts = [
        productGroup.filter((_, index) => index % 3 === 0), // گروه ۱
        productGroup.filter((_, index) => index % 3 === 1), // گروه ۲
        productGroup.filter((_, index) => index % 3 === 2), // گروه ۳
    ];

    return (
        <div className="p-2">
            <h4 className="text-lg font-bold mb-4">{title}</h4>

            {/* تب‌ها */}
            <div className="flex gap-4 border-b pb-2">
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveTab(index)}
                        className={`px-4 py-2 rounded-t-md ${activeTab === index
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* آیتم‌های محصولات */}
            <div className="mt-6 grid gap-4 grid-cols-2">
                {categorizedProducts[activeTab]?.map(({ MainPhotoLink, Name, ID, PriceMemu }) => (
                    <div className="w-full h-full items-center border p-2 rounded-md" key={ID}>
                        <img src={MainPhotoLink} alt={Name} className="w-full h-32 object-cover rounded-md mb-2" />
                        <h5 className="text-sm font-bold mb-1">{Name}</h5>
                        <p className="text-gray-600">{PriceMemu} تومان</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecommendedProductsMobile;
