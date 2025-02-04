import { getSupplyRange } from '@/api/apis';
import DeliveryCard from '@/components/base/card/DeliveryCard';
import DeliveringModal from '@/components/pages/addProduct/deliveringStep/DeliveringModal';
import useFetch from '@/hooks/useFetch';
import { Button, Spinner } from '@material-tailwind/react';
import { forwardRef, useImperativeHandle, useState } from 'react';

const DeliveringStep = forwardRef(
  ({ handleLoading, productId, businessId, handleStep }, ref) => {
    const [open, setOpen] = useState(false);
    const [id, setId] = useState(null);
    const {
      data: ProductDelivering,
      loading,
      refetch
    } = useFetch(getSupplyRange, {
      productId,
      businessId
    });

    const handleProductDelivery = async () => {
      refetch();
    };

    useImperativeHandle(ref, () => ({
      async handleDelivering() {
        handleStep(4);
        handleLoading(true);
      }
    }));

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
                      handleOpen={() => setOpen(true)}
                      handleDeliveryId={() => setId(ID)}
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
        <DeliveringModal
          id={id}
          open={open}
          setOpen={setOpen}
          productId={productId}
          businessId={businessId}
          prevData={ProductDelivering?.filter(({ ID }) => ID === id)[0]}
          refetch={refetch}
        />
      </>
    );
  }
);

export default DeliveringStep;
