// import { useState } from "react";
// // import RecommendedProductsMobile from "./RecommendedProductsMobile";


// const ProductRelatedMobile = ({ product }) => {

//     console.log(product?.groupDetail[0].ProductGroup);




//     const [activeTab, setActiveTab] = useState(0);

//     const tabs = ['گروه ۱', 'گروه ۲', 'گروه ۳'];

//     // دسته‌بندی محصولات بر اساس تب‌ها
//     const categorizedProducts = [
//         product?.groupDetail[0].ProductGroup.filter((_, index) => index % 3 === 0), // گروه ۱
//         product?.groupDetail[1].ProductGroup.filter((_, index) => index % 3 === 1), // گروه ۲
//         product?.groupDetail[2]?.ProductGroup.filter((_, index) => index % 3 === 2), // گروه ۳
//     ];




//     return (
//         <div className="bg-red-600 mb-10">
//             <div className="p-2">

//                 {/* تب‌ها */}
//                 <div className="flex gap-4 border-b pb-2">
//                     {tabs.map((tab, index) => (
//                         <button
//                             key={index}
//                             onClick={() => setActiveTab(index)}
//                             className={`px-4 py-2 rounded-t-md ${activeTab === index
//                                 ? 'bg-blue-500 text-white'
//                                 : 'bg-gray-200 text-gray-700'
//                                 }`}
//                         >
//                             {tab}
//                         </button>
//                     ))}
//                 </div>

//                 {/* آیتم‌های محصولات */}
//                 <div className="mt-6 grid gap-4 grid-cols-2">
//                     {categorizedProducts[activeTab]?.map(({ MainPhotoLink, Name, ID, PriceMemu }) => (
//                         <div className="w-full h-full items-center border p-2 rounded-md" key={ID}>
//                             <img src={MainPhotoLink} alt={Name} className="w-full h-32 object-cover rounded-md mb-2" />
//                             <h5 className="text-sm font-bold mb-1">{Name}</h5>
//                             <p className="text-gray-600">{PriceMemu} تومان</p>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* {product?.groupDetail?.map(({ ProductGroup, Name, ID }) => (
//                 <RecommendedProductsMobile title={Name} key={ID} productGroup={ProductGroup} />
//             ))} */}
//         </div>
//     );
// };

// export default ProductRelatedMobile;


// ----------------------------------------------------------------------------------------------------------------

// import { useState, useMemo } from "react";

// const ProductRelatedMobile = ({ product }) => {
//     const [activeTab, setActiveTab] = useState(0);
//     const tabs = useMemo(() => ['گروه ۱', 'گروه ۲', 'گروه ۳'], []);

//     // ایمن‌سازی دسته‌بندی محصولات
//     const categorizedProducts = useMemo(() => {
//         if (!product?.groupDetail) return [];
//         return product?.groupDetail.map((group) => group?.ProductGroup || []);
//     }, [product]);

//     // مدیریت کلیک روی تب‌ها
//     const handleTabClick = (index) => {
//         setActiveTab(index);
//     };

//     return (
//         <div className="bg-red-600 mb-10">
//             <div className="p-2">
//                 {/* تب‌ها */}
//                 <div className="flex gap-4 border-b pb-2">
//                     {tabs.map((tab, index) => (
//                         <button
//                             key={index}
//                             onClick={() => handleTabClick(index)}
//                             className={`px-4 py-2 rounded-t-md ${activeTab === index
//                                 ? 'bg-blue-500 text-white'
//                                 : 'bg-gray-200 text-gray-700'
//                                 }`}
//                         >
//                             {tab}
//                         </button>
//                     ))}
//                 </div>

//                 {/* آیتم‌های محصولات */}
//                 <div className="mt-6 grid gap-4 grid-cols-2">
//                     {categorizedProducts[activeTab]?.map(({ MainPhotoLink, Name, ID, PriceMemu }) => (
//                         <div
//                             className="w-full h-full items-center border p-2 rounded-md"
//                             key={ID}
//                         >
//                             <img
//                                 src={MainPhotoLink}
//                                 alt={Name}
//                                 className="w-full h-32 object-cover rounded-md mb-2"
//                             />
//                             <h5 className="text-sm font-bold mb-1">{Name}</h5>
//                             <p className="text-gray-600">{PriceMemu} تومان</p>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ProductRelatedMobile;

import { useState } from "react";

const ProductRelatedMobile = ({ product }) => {
    const [activeTab, setActiveTab] = useState(0);

    // بررسی وجود groupDetail و آماده‌سازی اطلاعات دسته‌بندی‌شده
    const groupDetails = product?.groupDetail || [];
    const tabs = groupDetails.map((group, index) => `گروه ${index + 1}`);
    const categorizedProducts = groupDetails.map((group) => group?.ProductGroup || []);

    // هندل کردن کلیک روی تب
    const handleTabClick = (index) => {
        setActiveTab(index);
    };

    return (
        <div className="bg-red-600 mb-10">
            <div className="p-2">

                {/* تب‌ها */}
                <div className="flex gap-4 border-b pb-2">
                    {tabs.map((tab, index) => (
                        <button
                            key={index}
                            onClick={() => handleTabClick(index)}
                            className={`px-4 py-2 rounded-t-md ${activeTab === index
                                    ? "bg-blue-500 text-white"
                                    : "bg-gray-200 text-gray-700"
                                }`}
                            aria-selected={activeTab === index}
                            aria-controls={`tab-panel-${index}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* آیتم‌های محصولات */}
                <div
                    id={`tab-panel-${activeTab}`}
                    role="tabpanel"
                    className="mt-6 grid gap-4 grid-cols-2"
                >
                    {categorizedProducts[activeTab]?.map(
                        ({ MainPhotoLink, Name, ID, PriceMemu }) => (
                            <div
                                className="w-full h-full items-center border p-2 rounded-md"
                                key={ID}
                            >
                                <img
                                    src={MainPhotoLink}
                                    alt={Name}
                                    className="w-full h-32 object-cover rounded-md mb-2"
                                />
                                <h5 className="text-sm font-bold mb-1">{Name}</h5>
                                <p className="text-gray-600">{PriceMemu} تومان</p>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductRelatedMobile;
