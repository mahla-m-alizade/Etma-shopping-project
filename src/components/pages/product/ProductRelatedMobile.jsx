import React, { useState } from "react";
import RecommendedProductsMobile from "./RecommendedProductsMobile";



const ProductRelatedMobile = ({ product }) => {

    const [activeGroupIndex, setActiveGroupIndex] = useState(0);

    const groupDetails = product?.groupDetail || [];

    return (
        <div className="flex flex-col gap-y-4 bg-white md:hidden mb-10 p-4">
            <h1 className="text-sm text-gray-700 font-normal mb-2"> پیشنهاد ما </h1>
            <div className="flex gap-4 border-b pb-2">
                {groupDetails?.map((group, index) => (
                    <button
                        key={group.ID}
                        onClick={() => setActiveGroupIndex(index)}
                        className={`px-4 text-xs py-2 rounded-2xl font-normal ${activeGroupIndex === index
                            ? "bg-zinc-800 text-white"
                            : "bg-gray-200 text-gray-700"
                            }`}
                    >
                        {group.Name}
                    </button>
                ))}
            </div>

            <div className="mt-6 grid gap-4 grid-cols-2">
                {groupDetails[activeGroupIndex]?.ProductGroup.map((product, index) => (
                    <RecommendedProductsMobile key={index} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductRelatedMobile;

