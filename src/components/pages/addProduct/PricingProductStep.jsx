import { getProductPricing } from '@/api/endpoint';
import PricingCard from '@/components/card/PricingCard';
import PricingProductModal from '@/components/modal/PricingProductModal';
import { Button, Spinner } from '@material-tailwind/react';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

const PricingProductStep = forwardRef(
  ({ handleLoading, productId, categoryID, businessId, handleStep }, ref) => {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [productPricing, setProductPricing] = useState([]);
    const [priceId, setPriceId] = useState(null);

    useEffect(() => {
      handleProductPricing(productId, businessId);
    }, [productId, businessId]);

    const handleProductPricing = async (productId, businessId) => {
      setLoading(true);
      const result = await getProductPricing({
        ProductId: productId || 14,
        businessId: businessId || 1
      });
      setProductPricing(result);
      setLoading(false);
    };

    const handleDeletePrice = () => {};

    useImperativeHandle(ref, () => ({
      async handleInfo() {
        handleStep(4);
        handleLoading(true);
      }
    }));

    const handleOpen = (value) => {
      setOpen(value);
    };

    const handleRefetch = () => {
      handleOpen(false);
      handleProductPricing(productId, businessId);
    };
    return (
      <>
        {loading ? (
          <Spinner className="h-16 w-16 text-gray-900/50" />
        ) : productPricing?.length > 0 ? (
          <div className="flex flex-1 justify-center align-middle h-full w-full">
            <div className="w-full h-full">
              <>
                <div className="flex items-center justify-between w-full flex-row mt-8">
                  <div>
                    <p className="text-base font-bold">قیمت های موجود</p>
                  </div>
                  <div>
                    <Button
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-yellow-700 rounded-lg hover:bg-yellow-800 focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:bg-yellow-600 dark:hover:bg-yellow-700 dark:focus:ring-yellow-800"
                      onClick={() => {
                        setOpen(true);
                      }}
                    >
                      افزودن قیمت
                    </Button>
                  </div>
                </div>
                <div className="flex row gap-4 w-full h-full mt-8">
                  {productPricing.map(
                    (
                      {
                        OrginalPrice,
                        Price,
                        ArrayParametrID,
                        AccountProductCode,
                        Count,
                        businessId,
                        ID
                      },
                      index
                    ) => (
                      <PricingCard
                        OrginalPrice={OrginalPrice}
                        Price={Price}
                        ArrayParametrID={ArrayParametrID}
                        AccountProductCode={AccountProductCode}
                        Count={Count}
                        businessId={businessId}
                        productId={productId}
                        key={index}
                        handleOpen={() => handleOpen(true)}
                        handlePriceId={(value) => setPriceId(value)}
                        priceId={ID}
                      />
                    )
                  )}
                </div>
              </>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center">
            <div className="w-full h-full">
              <div className="h-full flex items-center flex-col justify-center">
                <p className="text-base font-medium">
                  برای این محصول قیمتی تعیین نکرده اید.
                </p>
                <Button
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-yellow-700 rounded-lg hover:bg-yellow-800 focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:bg-yellow-600 dark:hover:bg-yellow-700 dark:focus:ring-yellow-800 mt-4"
                  onClick={() => setOpen(true)}
                >
                  افزودن قیمت
                </Button>
              </div>
            </div>
          </div>
        )}
        <PricingProductModal
          open={open}
          handleRefetch={handleRefetch}
          productId={productId}
          categoryID={categoryID}
          productPricing={productPricing?.filter(({ ID }) => ID === priceId)[0]}
          handleOpen={(value) => handleOpen(value)}
        />
      </>
    );
  }
);

export default PricingProductStep;

// {
//   "ID": 408,
//   "Datetime": "2024-09-19T23:08:20.557",
//   "Count": 5,
//   "OrginalPrice": 15288000,
//   "Price": 14829360,
//   "ProductId": 14,
//   "ArrayParametrID": "[13,18]",
//   "ArrayParametrName": "رنگ:مشکی, گارانتی:داریا همراه",
//   "AccountToken": "B81273F4-026B-4AEC-A876-BE8FB8013718",
//   "AccountProductCode": null,
//   "AccountMemo": null,
//   "IsDeleted": 0
// }
