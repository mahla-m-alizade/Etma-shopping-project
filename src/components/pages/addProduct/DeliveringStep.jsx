import { getProductSendingMethod } from '@/api/apis';
import DeliveryCard from '@/components/base/card/DeliveryCard';
import DeliveringModal from '@/components/pages/addProduct/deliveringStep/DeliveringModal';
import useFetch from '@/hooks/useFetch';
import { Button, Spinner } from '@material-tailwind/react';
import { useImperativeHandle, useState } from 'react';

const DeliveringStep = ({
  handleLoading,
  productId,
  businessId,
  handleStep,
  productName,
  ref
}) => {
  const [open, setOpen] = useState(false);
  const [id, setId] = useState(null);
  const {
    data: sendingMethodProducts,
    loading,
    refetch
  } = useFetch(getProductSendingMethod, {
    id,
    productId
  });

  const handleProductDelivery = async () => {
    refetch();
  };

  useImperativeHandle(ref, () => ({
    handleDelivering() {
      handleStep(4);
      handleLoading(true);
    }
  }));

  const handleRefetch = () => {
    handleOpen(false);
    handleProductDelivery();
  };

  const handleOpen = (value) => {
    setOpen(value);
  };

  return (
    <>
      {loading ? (
        <Spinner className="h-16 w-16 text-gray-900/50" />
      ) : sendingMethodProducts?.length > 0 ? (
        <div className="flex flex-1 justify-center align-middle h-full w-full">
          <div className="w-full h-full">
            <div className="flex items-center justify-between w-full flex-row">
              <div>
                <p className="text-base font-bold">{`روش های ارسال ${productName}`}</p>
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
            <div className="row gap-4 grid-cols-3 grid h-96 mt-4 flex-wrap w-full overflow-y-scroll">
              {sendingMethodProducts.map((sendingMethodProduct, index) => (
                <DeliveryCard
                  sendingMethodProduct={sendingMethodProduct}
                  key={index}
                  handleOpen={() => setOpen(true)}
                  handleDeliveryId={(id) => setId(id)}
                />
              ))}
            </div>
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
                className="inline-flex items-center px-3 py-3 text-sm font-medium text-center bg-gray-700 text-white border-primary rounded-lg hover:border-primary"
                onClick={() => {
                  setOpen(true);
                }}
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
        sendingMethodProduct={sendingMethodProducts?.find(
          ({ id: sendingMethodProductId }) => sendingMethodProductId === id
        )}
        refetch={refetch}
      />
    </>
  );
};

export default DeliveringStep;
