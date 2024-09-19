import { getFilters } from '@/api/endpoint';
import { memo, useEffect, useState } from 'react';
import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilter from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductSection = memo(
  ({ productListParam, handleProductListParam }: any) => {
    const [filters, setFilters] = useState([]);

    useEffect(() => {
      (async () => {
        try {
          const result = await getFilters();
          setFilters(result);
        } catch (error) {
          console.error('Error fetching filters:', error);
        }
      })();
    }, []);

    return (
      <form className="hidden lg:block">
        <SortFilterProduct
          mainTitle="مرتب سازی"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        <GeoFilter
          mainTitle="موقعیت"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        <PriceFilter
          mainTitle="قیمت"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        <ToggleFilter
          mainTitle="فقط محصولات موجود"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        {filters?.map(
          ({ ID, Title, SetDetail, SelectableValues, TypeInput }) => {
            let setDetail = [];
            let selectableValues = [];
            setDetail = JSON.parse(SetDetail);
            selectableValues = JSON.parse(SelectableValues);
            const items = setDetail?.filter((detail: { ID: any }) =>
              selectableValues.includes(detail.ID)
            );

            return (
              <div key={ID}>
                {TypeInput === 6 && (
                  <MultiSelectFilter
                    key={ID}
                    mainTitle={Title}
                    productListParam={productListParam}
                    handleProductListParam={handleProductListParam}
                    items={items}
                  />
                )}
                {TypeInput === 5 && (
                  <ColorFilterProducts
                    key={ID}
                    mainTitle={Title}
                    productListParam={productListParam}
                    handleProductListParam={handleProductListParam}
                    items={items}
                  />
                )}
              </div>
            );
          }
        )}
      </form>
    );
  }
);

export default FilterProductSection;
