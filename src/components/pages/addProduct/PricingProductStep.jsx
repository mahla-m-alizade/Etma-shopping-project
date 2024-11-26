import { getProductPricing } from '@/api/endpoint';
import PricingProductModal from '@/components/modal/PricingProductModal';
import { Button } from '@material-tailwind/react';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

const PricingProductStep = forwardRef(
  ({ handleLoading, productId, businessID, handleStep }, ref) => {
    const [open, setOpen] = useState(false);
    const [productPricing, setProductPricing] = useState([]);
    // const [selectedItem, setSelectedItem] = useState();

    useEffect(() => {}, [productId, businessID]);

    const handleProductPricing = async (productId, businessID) => {
      const result = await getProductPricing({
        ProductId: productId || 1,
        BusinessID: businessID || 1
      });
      console.log(result);
      setProductPricing(result);
    };

    useImperativeHandle(ref, () => ({
      async handleInfo() {
        handleStep(4);
        handleLoading(true);
      }
    }));

    console.log(productPricing);

    const handleRegisterPricing = () => {
      setOpen(false);
      handleProductPricing(productId, businessID);
    };

    return (
      <>
        {productPricing.length > 1000 ? (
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
                        BusinessID
                      },
                      index
                    ) => (
                      <div
                        className="w-3/12 h-fit max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700"
                        key={index}
                      >
                        <div className="flex row justify-between text-sm">
                          <p>کد محصول</p>
                          <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            {AccountProductCode}
                          </p>
                        </div>
                        <div className="flex row justify-between text-sm">
                          <p>تعداد</p>
                          <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            {Count}
                          </p>
                        </div>
                        <div className="flex row justify-between text-sm">
                          <p>قیمت</p>
                          <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            {OrginalPrice} تومن
                          </p>
                        </div>
                        <div className="flex row justify-between text-sm">
                          <p>قیمت با تخفیف</p>
                          <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            {Price} تومن
                          </p>
                        </div>
                        <div className="flex gap-2 justify-end">
                          <Button
                            className="inline-flex items-center px-3 py-2 text-xs font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            onClick={() => {
                              // setSelectedItem();
                              setOpen(true);
                            }}
                          >
                            ویرایش
                          </Button>
                          <Button className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-red-700 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800">
                            حذف
                          </Button>
                        </div>
                      </div>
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
          handleOpen={() => setOpen((prev) => !prev)}
          productId={productId}
        />
      </>
    );
  }
);

export default PricingProductStep;
