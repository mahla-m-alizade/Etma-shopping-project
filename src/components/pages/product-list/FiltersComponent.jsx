




import React, { useState } from "react";
import { FiCheck } from "react-icons/fi";
import { IoIosArrowDown } from "react-icons/io";


const FiltersComponent = () => {
    const [filters, setFilters] = useState({
        sendToday: false,
        sellerSend: false,
        inStockOnly: false,
        inWarehouseOnly: false,
        brand: false,
        seller: false,
    });

    const [visibleSections, setVisibleSections] = useState({
        brand: false,
        priceRange: false,
        seller: false,

    });


    const toggleVisibility = (section) => {
        setVisibleSections((prev) => ({
            ...prev,
            [section]: !prev[section]
        }))
    };


    const toggleFilter = (key) => {
        setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="p-4 bg-white shadow-md rounded-md w-full">
            <div className="text-sm font-semibold mb-4 text-gray-700">فیلترها</div>
            <div className="flex flex-col gap-y-4 divide-y divide-gray-100">
                <div className="py-4">
                    <div className="flex justify-between items-center" onClick={() => toggleVisibility("brand")}>
                        <div className="text-gray-700  text-sm font-normal cursor-pointer"> برند </div>
                        <div className="h-4 w-4">
                            <IoIosArrowDown />
                        </div>
                    </div>

                    {visibleSections.brand && (
                        <div className="w-full mt-2 flex flex-col  items-center space-x-2 gap-y-4">
                            <div className="flex justify-between items-center">
                                <input
                                    type="checkbox"
                                    id="brand"
                                    checked={filters.brand}
                                    onChange={() => toggleFilter("brand")}
                                    className="mr-2"
                                />
                                <label htmlFor="brand" className="text-gray-700"> برند اول  </label>
                            </div>
                        </div>
                    )}
                </div>
                <div className="flex items-center justify-between  py-4">
                    <span className="text-gray-700 text-sm font-normal">ارسال امروز</span>
                    <button
                        onClick={() => toggleFilter("sendToday")}
                        className={`${filters.sendToday ? "bg-blue-500 pr-2" : "bg-gray-200 pl-1"} w-12 h-6 rounded-full flex items-center  transition`}
                    >
                        <div
                            className={`w-4 h-4 bg-white rounded-full shadow-md transform ${filters.sendToday ? "translate-x-1" : "translate-x-0"
                                } transition`}
                        ></div>
                    </button>
                </div>

                <div className="flex items-center justify-between  py-4">
                    <span className="text-gray-700    text-sm font-normal">ارسال فروشنده</span>
                    <button
                        onClick={() => toggleFilter("sellerSend")}
                        className={`w-12 h-6 rounded-full flex items-center  transition 
                        ${filters.sellerSend ? "bg-blue-500 pr-2" : "bg-gray-200 pl-1"}`}
                    >
                        <div
                            className={`w-4 h-4 bg-white rounded-full shadow-md transform transition
                            ${filters.sellerSend ? "translate-x-1" : "translate-x-0"}`}
                        ></div>
                    </button>
                </div>


                <div className=" py-4" >
                    <div className="flex justify-between items-center" onClick={() => toggleVisibility("priceRange")}>
                        <div
                            className="text-gray-700  text-sm font-normal cursor-pointer"
                        >
                            محدوده قیمت
                        </div>
                        <div className="h-4 w-4">
                            <IoIosArrowDown />
                        </div>
                    </div>

                    {visibleSections.priceRange && (
                        <div className="mt-2 flex flex-col  items-center space-x-2 gap-y-4">
                            <input
                                type="text"
                                placeholder="حداقل"
                                className="border border-gray-300 rounded-md p-2 w-full text-right"
                            />
                            <input
                                type="text"
                                placeholder="حداکثر"
                                className="border border-gray-300 rounded-md p-2 w-full text-right"
                            />
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between py-4">
                    <span className="text-gray-700  text-sm font-normal"> فقط کالا های موجود </span>
                    <button
                        onClick={() => toggleFilter("inStockOnly")}
                        className={`${filters.inStockOnly ? "bg-blue-500 pr-2" : "bg-gray-200 pl-1"} w-12 h-6 rounded-full flex items-center  transition`}
                    >
                        <div
                            className={`w-4 h-4 bg-white rounded-full shadow-md transform ${filters.inStockOnly ? "translate-x-1" : "translate-x-0"
                                } transition`}
                        ></div>
                    </button>
                </div>


                <div className="flex items-center justify-between  py-4">
                    <span className="text-gray-700    text-sm font-normal">  فقط کالاهای موجود در انبار </span>
                    <button
                        onClick={() => toggleFilter("inWarehouseOnly")}
                        className={`${filters.inWarehouseOnly ? "bg-blue-500 pr-2" : "bg-gray-200 pl-1"} w-12 h-6 rounded-full flex items-center  transition`}
                    >
                        <div
                            className={`w-4 h-4 bg-white rounded-full shadow-md transform ${filters.inWarehouseOnly ? "translate-x-1" : "translate-x-0"
                                } transition`}
                        ></div>
                    </button>
                </div>

                <div className="py-4">
                    <div className="flex justify-between items-center" onClick={() => toggleVisibility("seller")}>
                        <div className="text-gray-700  text-sm font-normal cursor-pointer"> فروشنده </div>
                        <div className="h-4 w-4">
                            <IoIosArrowDown />
                        </div>
                    </div>

                    {visibleSections.seller && (
                        <div className="w-full mt-2 flex flex-col  items-center space-x-2 gap-y-4">
                            <div className="flex justify-between items-center">
                                <input
                                    type="checkbox"
                                    id="seller"
                                    checked={filters.seller}
                                    onChange={() => toggleFilter("seller")}
                                    className="mr-2"
                                />
                                <label htmlFor="seller" className="text-gray-700">  فروشنده اول   </label>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FiltersComponent;



// {/* <div className="flex items-center">
//                     <input
//                         type="checkbox"
//                         id="inWarehouseOnly"
//                         checked={filters.inWarehouseOnly}
//                         onChange={() => toggleFilter("inWarehouseOnly")}
//                         className="mr-2"
//                     />
//                     <label htmlFor="inWarehouseOnly" className="text-gray-700">
//                         فقط کالاهای موجود در انبار
//                     </label>
//                 </div>
//                 /*}