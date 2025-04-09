import CheckboxGroup from '@/components/base/CheckboxGroup/CheckboxGroup';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import ToggleSwitch from '@/components/base/ToggleSwitch/ToggleSwitch';
import { amountFormatter } from '@/utils/utils';
import { useEffect, useState, useRef } from 'react';
import { IoIosArrowDown } from 'react-icons/io';

const FiltersComponent = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    minAmount: '',
    maxAmount: ''
    //     sendToday: false,
    //     sellerSend: false,
    //     inStockOnly: false,
    //     inWarehouseOnly: false,
    //     brand1: false,
    //     brand2: false,
    //     seller1: false
  });

  const [visibleSections, setVisibleSections] = useState({
    //     brand: false,
    //     seller: false
    priceRange: false
  });

  const isFirstRender = useRef(true);

  const toggleVisibility = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  //   const toggleFilter = (key) => {
  //     setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  //   };

  const handleInputChange = (key, value) => {
    // const plainNumber = value.replace(/,/g, '');
    if (value === '' || !isNaN(value)) {
      setFilters((prev) => ({
        ...prev,
        [key]: value
      }));
    }
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    onFilterChange &&
      onFilterChange({
        minAmount: filters.minAmount ? Number(filters.minAmount) : null,
        maxAmount: filters.maxAmount ? Number(filters.maxAmount) : null
      });
  }, [filters]);

  return (
    <div className="flex flex-col gap-y-4 divide-y divide-gray-100">
      <div className="py-4">
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => toggleVisibility('priceRange')}
        >
          <div className="text-gray-700 text-sm font-normal">محدوده قیمت</div>
          <IoIosArrowDown />
        </div>

        {visibleSections.priceRange && (
          <div className="mt-2 flex flex-col gap-y-4">
            <input
              type="text"
              placeholder="حداقل"
              value={amountFormatter(filters.minAmount)}
              onChange={(e) => handleInputChange('minAmount', e.target.value)}
              className="border border-gray-300 rounded-md p-2 w-full text-right"
            />
            <input
              type="text"
              placeholder="حداکثر"
              value={amountFormatter(filters.maxAmount)}
              onChange={(e) => handleInputChange('maxAmount', e.target.value)}
              className="border border-gray-300 rounded-md p-2 w-full text-right"
            />
          </div>
        )}
      </div>
      {/* 
      <ToggleSwitch
          label="فقط کالا های موجود"
          isActive={filters.inStockOnly}
          onToggle={() => toggleFilter('inStockOnly')}
        />

        <ToggleSwitch
          label="فقط کالاهای موجود در انبار"
          isActive={filters.inWarehouseOnly}
          onToggle={() => toggleFilter('inWarehouseOnly')}
        />

        <CheckboxGroup
          title={{
            label: 'فروشنده',
            isVisible: visibleSections.seller,
            onToggle: () => toggleVisibility('seller')
          }}
          items={[{ key: 'seller1', label: 'فروشنده اول' }]}
          filters={filters}
          toggleFilter={toggleFilter}
        /> */}
    </div>
  );
};

export default FiltersComponent;
