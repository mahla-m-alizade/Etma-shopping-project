import { isEffectiveInPriceProductParameter } from '@/utils/utils';
import React from 'react';
import ColorFilter from '../../filters/ColorFilter';
import SelectFilter from '../../filters/SelectFilter';

const ProductFilter = ({ product, productListParam, handleFilter }: any) => {
  const selectedItems = productListParam.map(({ id }) => id);

  return (
    <div className="flex items-center justify-start py-5 border-y-2 border-gray-100 gap-2 flex-col md:flex-row">
      <span className="font-bold text-sm text-gray-700 dark:text-gray-300">
        فیلتر محصول:
      </span>
      {isEffectiveInPriceProductParameter(product?.productParameter, true)
        ?.filter(
          ({ EffectiveInPrice }: { EffectiveInPrice?: boolean }) =>
            EffectiveInPrice
        )
        .map(
          ({
            Title,
            SetDetail,
            TypeInput
          }: {
            Title: string;
            SetDetail: any[];
            TypeInput: number;
          }) => (
            <React.Fragment key={Title}>
              {TypeInput === 5 ? (
                <ColorFilter
                  key={Title}
                  title={Title}
                  selectedItems={selectedItems}
                  handleItems={({ title, id }: any) => {
                    const obj = { title, id };
                    handleFilter(() => {
                      const index = productListParam.findIndex(
                        (item) => item.title === title
                      );
                      if (index !== -1) {
                        return [
                          ...productListParam.slice(0, index),
                          { ...productListParam[index], ...obj },
                          ...productListParam.slice(index + 1)
                        ];
                      } else {
                        return [...productListParam, { ...obj, id }];
                      }
                    });
                  }}
                  items={SetDetail}
                  hasDefault={true}
                />
              ) : (
                <SelectFilter
                  key={Title}
                  title={Title}
                  items={SetDetail}
                  style="flex-row gap-1"
                  handleItems={({ title, id }: any) => {
                    const obj = { title, id };
                    handleFilter(() => {
                      const index = productListParam.findIndex(
                        (item) => item.title === title
                      );
                      if (index !== -1) {
                        return [
                          ...productListParam.slice(0, index),
                          { ...productListParam[index], ...obj },
                          ...productListParam.slice(index + 1)
                        ];
                      } else {
                        return [...productListParam, { ...obj, id }];
                      }
                    });
                  }}
                />
              )}
            </React.Fragment>
          )
        )}
    </div>
  );
};

export default ProductFilter;
