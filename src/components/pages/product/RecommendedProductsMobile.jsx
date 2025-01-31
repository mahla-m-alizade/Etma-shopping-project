
'use client';

import Image from 'next/image';
import ProductSliderItem from '@/components/pages/product/ProductSliderItem';
import { amountFormatter, textShortener } from '@/utils/utils';
import { useEffect, useState } from 'react';
import {
    MdOutlineKeyboardArrowLeft,
    MdOutlineKeyboardArrowRight
} from 'react-icons/md';

const RecommendedProductsMobile = ({ product }) => {
    return (
        <div className="w-full h-full items-center border p-2 rounded-md flex flex-col gap-y-2" key={product.ID}>
            <Image
                height={100}
                width={100}
                src={`${product.MainPhotoLink}`}
                alt={product.Name}
                className="w-32 h-32 sm:w-44 sm:h-44 object-cover rounded-md mb-2"
            />
            <div className="flex flex-col gap-y-2">
                <h5 className="text-xs font-normal mb-1">{textShortener(product.Name, 60)}</h5>
                <p className="text-left  text-xs font-normal text-gray-600">{amountFormatter(product.PriceMemu)} تومان</p>
            </div>
        </div>
    )
}

export default RecommendedProductsMobile;
