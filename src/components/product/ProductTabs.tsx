'use client';

import { useState } from 'react';
import ProductComment from './ProductComment';
import ProductDetail from './ProductDetail';
import ProductReview from './ProductReview';

const ProductTabs = ({ noneEffectiveParameter, memo }: any) => {
  const [activeTab, setActiveTab] = useState('مشخصات');

  const tabs = ['مشخصات', 'نقد و بررسی', 'دیدگاه ها'];

  return (
    <div className="text-sm font-medium text-center mb-6">
      <ul className="flex flex-wrap -mb-px">
        {tabs.map((item) => (
          <li
            className={`inline-block p-4 rounded-t-lg border-b-2 ${
              activeTab === item
                ? 'font-bold text-base  text-red-600 border-red-600'
                : 'font-bold text-base text-gray-600'
            }`}
            onClick={() => setActiveTab(item)}
            key={item}
          >
            {item}
          </li>
        ))}
      </ul>
      {activeTab === tabs[0] && (
        <div className="mt-8">
          <div className="text-right cursor-pointer">
            <h3 className="font-bold text-base text-gray-700 dark:text-gray-300">
              {tabs[0]}
            </h3>
          </div>
          <div className="overflow-x-auto mt-4">
            <ProductDetail noneEffectiveParameter={noneEffectiveParameter} />
          </div>
        </div>
      )}
      {/* description */}
      {activeTab === tabs[1] && (
        <div className="mt-8 w-12/12">
          <div className="text-right cursor-pointer">
            <h3 className="font-bold text-base text-gray-700 dark:text-gray-300">
              {tabs[1]}
            </h3>
          </div>
          <div>
            <ProductReview memo={memo} />
          </div>
        </div>
      )}
      {/* comment */}
      {activeTab === tabs[2] && (
        <div className="mt-8 w-12/12">
          <div className="text-right cursor-pointer">
            <h3 className="font-bold text-base text-gray-700 dark:text-gray-300">
              {tabs[2]}
            </h3>
          </div>
          <div>
            <span className="font-bold text-gray-700 dark:text-gray-300 text-left">
              <ProductComment />
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductTabs;
