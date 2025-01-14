import { getProductSupplyRange } from '@/api/endpoint';
import ProductDeliveringModal from '@/components/pages/addProduct/deliveringStep/ProductDeliveringModal';
import DeliveryCard from '@/components/base/card/DeliveryCard';
import useFetchOnce from '@/hooks/useFetch';
import { Button, Spinner } from '@material-tailwind/react';
import { forwardRef, useImperativeHandle, useState } from 'react';

const ProductDeliveringStep = forwardRef(
  ({ handleLoading, productId, categoryID, businessId, handleStep }, ref) => {
    const [open, setOpen] = useState(false);
    const [deliveryId, setDeliveryId] = useState(null);
    const {
      data: ProductDelivering,
      loading,
      refetch
    } = useFetchOnce(getProductSupplyRange);

    const handleProductDelivery = async () => {
      refetch();
    };

    useImperativeHandle(ref, () => ({
      async handleDelivering() {
        handleStep(4);
        handleLoading(true);
      }
    }));

    const handleOpen = (value) => {
      setOpen(value);
    };

    const handleRefetch = () => {
      handleOpen(false);
      handleProductDelivery();
    };

    return (
      <>
        {loading ? (
          <Spinner className="h-16 w-16 text-gray-900/50" />
        ) : ProductDelivering?.length > 0 ? (
          <div className="flex flex-1 justify-center align-middle h-full w-full">
            <div className="w-full h-full">
              <>
                <div className="flex items-center justify-between w-full flex-row mt-8">
                  <div>
                    <p className="text-base font-bold">روش ارسال های موجود</p>
                  </div>
                  <div>
                    <Button
                      className="inline-flex items-center px-3 py-3 text-sm font-medium text-center text-white border-primary rounded-lg hover:border-primary bg-gray-900"
                      onClick={() => {
                        setOpen(true);
                      }}
                    >
                      افزودن روش ارسال
                    </Button>
                  </div>
                </div>
                <div className="flex row gap-4 w-full h-full mt-8">
                  {ProductDelivering.map(({ ID, Name }, index) => (
                    <DeliveryCard
                      name={Name}
                      Name={ID}
                      key={index}
                      handleOpen={() => handleOpen(true)}
                      handleDeliveryId={() => setDeliveryId(ID)}
                    />
                  ))}
                </div>
              </>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center">
            <div className="w-full h-full">
              <div className="h-full flex items-center flex-col justify-center">
                <p className="text-base font-medium">
                  برای این محصول روش ارسالی تعیین نکرده اید.
                </p>
                <Button
                  className="inline-flex items-center px-3 py-3 text-sm font-medium text-center text-white border-primary rounded-lg hover:border-primary mt-4 bg-gray-900"
                  onClick={() => setOpen(true)}
                >
                  افزودن روش ارسال
                </Button>
              </div>
            </div>
          </div>
        )}
        <ProductDeliveringModal
          open={open}
          handleRefetch={handleRefetch}
          productId={productId}
          businessId={businessId}
          categoryID={categoryID}
          productDelivering={
            ProductDelivering?.filter(({ ID }) => ID === deliveryId)[0]
          }
          handleOpen={(value) => handleOpen(value)}
        />
      </>
    );
  }
);

export default ProductDeliveringStep;
