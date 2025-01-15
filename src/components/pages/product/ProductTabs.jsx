'use client';

import BoxLoader from '@/components/base/loaders/BoxLoader';
import { useState } from 'react';
import ProductComment from './ProductComment';
import ProductDescription from './ProductDescription';
import ProductDetail from './ProductDetail';
import ProductReview from './ProductReview';

const ProductTabs = ({
  noneEffectiveParameter,
  description,
  memo,
  loading
}) => {
  const [activeTab, setActiveTab] = useState('مشخصات');

  const tabs = ['مشخصات', 'نقد و بررسی', 'دیدگاه ها', ' توضیحات تکمیلی '];

  return (
    <div className="text-sm font-medium text-center mb-6">
      {loading ? (
        <BoxLoader variant="text" />
      ) : (
        <ul className="flex flex-wrap -mb-px">
          {tabs.map((item) => (
            <li
              className={`inline-block p-2 md:p-4 rounded-t-lg border-b-2 font-semibold md:font-bold text-xs md:text-base ${activeTab === item
                ? 'text-primary border-primary'
                : ' text-gray-600'
                }`}
              onClick={() => setActiveTab(item)}
              key={item}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
      {/* Details */}
      {activeTab === tabs[0] && (
        <div className="mt-8">
          <div className="text-right cursor-pointer">
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300">
              {loading ? <BoxLoader variant="smTitle" /> : tabs[0]}
            </h3>
          </div>
          <div className="overflow-x-auto mt-4">
            <ProductDetail
              noneEffectiveParameter={noneEffectiveParameter}
              loading={loading}
            />
          </div>
        </div>
      )}
      {/* description */}
      {activeTab === tabs[1] && (
        <div className="mt-8 w-12/12">
          <div className="text-right cursor-pointer">
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300">
              {loading ? <BoxLoader variant="smTitle" /> : tabs[1]}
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
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300">
              {loading ? <BoxLoader variant="smTitle" /> : tabs[2]}
            </h3>
          </div>
          <div>
            <span className="font-bold text-xl text-gray-700 text-left">
              <ProductComment />
            </span>
          </div>
        </div>
      )}
      {/*  ProductDescription */}
      {activeTab === tabs[3] && (
        <div className="mt-8 w-12/12">
          <div className="text-right cursor-pointer">
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300">
              {loading ? <BoxLoader variant="smTitle" /> : tabs[3]}
            </h3>
          </div>
          <div>
            <span className="font-bold text-xl text-gray-700 text-left">
              <ProductDescription description={description} />
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductTabs;
