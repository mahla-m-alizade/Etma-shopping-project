




import React, { useState } from "react";
import { FiCheck } from "react-icons/fi"; // Import example icons

const FiltersComponent = () => {
    const [filters, setFilters] = useState({
        sendToday: false,
        sellerSend: false,
        inStockOnly: false,
        inWarehouseOnly: false,
    });

    const toggleFilter = (key) => {
        setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="p-4 bg-white shadow-md rounded-md w-full">
            <div className="text-base font-semibold mb-4 text-gray-700">فیلترها</div>
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <span className="text-gray-700">ارسال امروز</span>
                    <button
                        dir="rtl"
                        onClick={() => toggleFilter("sendToday")}
                        className={`${filters.sendToday ? "bg-blue-500" : "bg-gray-200"} w-10 h-6 rounded-full flex items-center px-1 transition`}
                    >
                        <div
                            className={`w-4 h-4 bg-white rounded-full shadow-md transform ${filters.sendToday ? "translate-x-1" : "translate-x-0.5"
                                } transition`}
                        ></div>
                    </button>
                </div>
                {/* <label dir="rtl" className="inline-flex items-center cursor-pointer">
                    <span className="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300">Toggle me</span>
                    <input type="checkbox" value="" className="sr-only peer" />
                    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label> */}


                <div className="flex items-center justify-between">
                    <span className="text-gray-700">ارسال فروشنده</span>
                    <button
                        dir="rtl"
                        onClick={() => toggleFilter("sellerSend")}
                        className={`w-10 h-6 rounded-full flex items-center px-1 transition 
                        ${filters.sellerSend ? "bg-orange-500" : "bg-gray-200"}`}
                    >
                        <div
                            className={`w-4 h-4 bg-white rounded-full shadow-md transform transition
                            ${filters.sellerSend ? "translate-x-3" : "translate-x-0"}`}
                        ></div>
                    </button>
                </div>


                <div>
                    <div className="text-gray-700 font-medium">محدوده قیمت</div>
                    <div className="mt-2 flex items-center space-x-2">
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
                </div>

                <div className="flex items-center">
                    <input
                        type="checkbox"
                        id="inStockOnly"
                        checked={filters.inStockOnly}
                        onChange={() => toggleFilter("inStockOnly")}
                        className="mr-2"
                    />
                    <label htmlFor="inStockOnly" className="text-gray-700">
                        فقط کالاهای موجود
                    </label>
                </div>

                <div className="flex items-center">
                    <input
                        type="checkbox"
                        id="inWarehouseOnly"
                        checked={filters.inWarehouseOnly}
                        onChange={() => toggleFilter("inWarehouseOnly")}
                        className="mr-2"
                    />
                    <label htmlFor="inWarehouseOnly" className="text-gray-700">
                        فقط کالاهای موجود در انبار
                    </label>
                </div>
            </div>
        </div>
    );
};

export default FiltersComponent;
