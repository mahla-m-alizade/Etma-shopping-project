'use client';

import { useState } from 'react';

const ProductTabs = () => {
  const [activeTab, setActiveTab] = useState('مشخصات');

  const tabs = ['مشخصات', 'توضیحات', 'دیدگاه ها'];

  console.log(activeTab);
  return (
    <div className="text-sm font-medium text-center mb-6">
      <ul className="flex flex-wrap -mb-px">
        {tabs.map((item) => (
          <li
            className={`inline-block p-4 rounded-t-lg border-b-2 ${
              activeTab === item
                ? 'text-red-600 border-red-600'
                : 'text-gray-600 border-gray-600'
            }`}
            onClick={() => setActiveTab(item)}
            key={item}
          >
            {item}
          </li>
        ))}
      </ul>
      {activeTab === tabs[0] && (
        <div>
          <span className="font-bold text-gray-700 dark:text-gray-300">
            مشخصات
          </span>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Product name
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Color
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Category
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                  >
                    Apple MacBook Pro 17
                  </th>
                  <td className="px-6 py-4">Silver</td>
                  <td className="px-6 py-4">Laptop</td>
                  <td className="px-6 py-4">$2999</td>
                </tr>
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                  >
                    Microsoft Surface Pro
                  </th>
                  <td className="px-6 py-4">White</td>
                  <td className="px-6 py-4">Laptop PC</td>
                  <td className="px-6 py-4">$1999</td>
                </tr>
                <tr className="bg-white dark:bg-gray-800">
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                  >
                    Magic Mouse 2
                  </th>
                  <td className="px-6 py-4">Black</td>
                  <td className="px-6 py-4">Accessories</td>
                  <td className="px-6 py-4">$99</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* description */}
      {activeTab === tabs[1] && (
        <div className="mt-8 w-12/12">
          <span className="font-bold text-gray-700 dark:text-gray-300">
            توضیحات
          </span>
          <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sed
            ante justo. Integer euismod libero id mauris malesuada tincidunt.
            Vivamus commodo nulla ut lorem rhoncus aliquet. Duis dapibus augue
            vel ipsum pretium, et venenatis sem blandit. Quisque ut erat vitae
            nisi ultrices placerat non eget velit. Integer ornare mi sed ipsum
            lacinia, non sagittis mauris blandit. Morbi fermentum libero vel
            nisl suscipit, nec tincidunt mi consectetur.
          </p>
        </div>
      )}
      {/* comment */}
      {activeTab === tabs[2] && (
        <div className="mt-8 w-12/12">
          <span className="font-bold text-gray-700 dark:text-gray-300">
            دیدگاه ها
          </span>
        </div>
      )}
    </div>
  );
};

export default ProductTabs;
