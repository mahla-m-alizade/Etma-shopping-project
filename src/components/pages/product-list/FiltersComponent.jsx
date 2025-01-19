




import CheckboxGroup from "@/components/base/CheckboxGroup/CheckboxGroup";
import ToggleSwitch from "@/components/base/ToggleSwitch/ToggleSwitch";
import React, { useState } from "react";
import { FiCheck } from "react-icons/fi";
import { IoIosArrowDown } from "react-icons/io";


const FiltersComponent = () => {
    const [filters, setFilters] = useState({
        sendToday: false,
        sellerSend: false,
        inStockOnly: false,
        inWarehouseOnly: false,
        brand1: false,
        brand2: false,
        seller1: false,
    });

    const [visibleSections, setVisibleSections] = useState({
        brand: false,
        priceRange: false,
        seller: false,
    });

    const toggleVisibility = (section) => {
        setVisibleSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const toggleFilter = (key) => {
        setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="p-4 bg-white shadow-md rounded-md w-full">
            <div className="text-sm font-semibold mb-4 text-gray-700">فیلترها</div>
            <div className="flex flex-col gap-y-4 divide-y divide-gray-100">
                <CheckboxGroup
                    title={{
                        label: "برند",
                        isVisible: visibleSections.brand,
                        onToggle: () => toggleVisibility("brand"),
                    }}
                    items={[
                        { key: "brand1", label: "برند اول" },
                        { key: "brand2", label: "برند دوم" },
                    ]}
                    filters={filters}
                    toggleFilter={toggleFilter}
                />

                <ToggleSwitch
                    label="ارسال امروز"
                    isActive={filters.sendToday}
                    onToggle={() => toggleFilter("sendToday")}
                />

                <ToggleSwitch
                    label="ارسال فروشنده"
                    isActive={filters.sellerSend}
                    onToggle={() => toggleFilter("sellerSend")}
                />

                <div className="py-4">
                    <div
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() => toggleVisibility("priceRange")}
                    >
                        <div className="text-gray-700 text-sm font-normal">محدوده قیمت</div>
                        <IoIosArrowDown />
                    </div>
                    {visibleSections.priceRange && (
                        <div className="mt-2 flex flex-col gap-y-4">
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

                <ToggleSwitch
                    label="فقط کالا های موجود"
                    isActive={filters.inStockOnly}
                    onToggle={() => toggleFilter("inStockOnly")}
                />

                <ToggleSwitch
                    label="فقط کالاهای موجود در انبار"
                    isActive={filters.inWarehouseOnly}
                    onToggle={() => toggleFilter("inWarehouseOnly")}
                />

                <CheckboxGroup
                    title={{
                        label: "فروشنده",
                        isVisible: visibleSections.seller,
                        onToggle: () => toggleVisibility("seller"),
                    }}
                    items={[{ key: "seller1", label: "فروشنده اول" }]}
                    filters={filters}
                    toggleFilter={toggleFilter}
                />
            </div>
        </div>
    );
};

export default FiltersComponent;
