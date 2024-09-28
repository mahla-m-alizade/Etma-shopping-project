import { isEffectiveInPriceProductParameter } from '@/utils/utils';
import SelectFilter from '../filters/SelectFilter';

const ProductFilter = ({ product, productListParam, handleFilter }: any) => {
  return (
    <div className="flex items-center justify-start py-5 border-y-2 border-gray-100 gap-2 flex-col lg:flex-row">
      <span className="font-bold text-sm text-gray-700 dark:text-gray-300">
        فیلتر محصول:
      </span>
      {/* <ColorFilter
  title=""21
  items={items}
  handleProductListParam={handleProductListParam}
  productListParam={productListParam}
  /> */}
      {isEffectiveInPriceProductParameter(product?.productParameter, true)
        ?.filter(({ EffectiveInPrice }: any) => EffectiveInPrice)
        .map(({ Title, SetDetail }: any) => (
          <SelectFilter
            key={Title}
            title={Title}
            items={SetDetail}
            handleItems={(title: any, id: any) => {
              const obj = {
                title,
                id: +id
              };
              handleFilter(() => {
                const index = productListParam.findIndex(
                  (item: { id: any }) => item.id === id
                );

                if (index !== -1) {
                  // Update existing item
                  return [
                    ...productListParam.slice(0, index),
                    { ...productListParam[index], ...obj },
                    ...productListParam.slice(index + 1)
                  ];
                } else {
                  // Add new item if not found
                  return [...productListParam, { ...obj, id: +id }];
                }
              });
            }}
          />
        ))}
    </div>
  );
};

export default ProductFilter;
