import { deleteSupplyRange, getProductPricing } from '@/api/apis';
import DeliveryCard from '@/components/base/card/PricingCard';
import DeleteModal from '@/components/base/modal/DeleteModal';
import Notification from '@/components/base/toast/Notification';
import useFetch from '@/hooks/useFetch';
import { Button, Spinner } from '@material-tailwind/react';
import { useEffect, useImperativeHandle, useState } from 'react';
import PricingModal from './pricingStep/PricingModal';

const PricingStep = ({
  handleLoading,
  productId,
  categoryId,
  businessId,
  handleStep,
  ref
}) => {
  const [open, setOpen] = useState(false);
  const [priceId, setPriceId] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState('');
  const {
    data: productPricing,
    loading,
    refetch
  } = useFetch(getProductPricing, {
    productId,
    businessId
  });

  useEffect(() => {
    refetch();
  }, [productId, businessId]);

  useImperativeHandle(ref, () => ({
    handlePricing() {
      handleStep(4);
      handleLoading(true);
    }
  }));

  const handleOpen = (value) => {
    setOpen(value);
  };

  const handleRefetch = () => {
    handleOpen(false);
    refetch();
  };

  const onDeleteConfirm = async () => {
    const res = await deleteSupplyRange({ id: priceId });
    if (res?.Status === 1) {
      setIsSuccess(true);
      setDeleteOpen(false);
      refetch();
    } else {
      setMessage(res.Message);
    }
  };

  return (
    <>
      {loading ? (
        <Spinner className="h-16 w-16 text-gray-900/50" />
      ) : productPricing?.length > 0 ? (
        <div className="flex flex-1 justify-center align-middle h-full w-full">
          <div className="w-full h-full">
            <div className="flex items-center justify-between w-full flex-row">
              <div>
                <p className="text-base font-bold">قیمت های موجود</p>
              </div>
              <div>
                <Button
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-center border-primary rounded-lg hover:border-primary bg-gray-900 text-white"
                  onClick={() => {
                    setOpen(true);
                  }}
                >
                  افزودن قیمت
                </Button>
              </div>
            </div>
            <div className="flex row gap-4 w-full h-full mt-8 flex-wrap">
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
                  <DeliveryCard
                    OrginalPrice={OrginalPrice}
                    Price={Price}
                    ArrayParametrID={ArrayParametrID}
                    AccountProductCode={AccountProductCode}
                    Count={Count}
                    businessId={businessId}
                    productId={productId}
                    key={index}
                    handleEditOpen={() => setEditOpen(true)}
                    handleDeleteOpen={() => setDeleteOpen(true)}
                    handlePriceId={(value) => setPriceId(value)}
                    priceId={ID}
                  />
                )
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center">
          <div className="w-full h-full">
            <div className="h-full flex items-center flex-col justify-center gap-4">
              <p className="text-lg font-semibold text-gray-700">
                برای این محصول قیمتی تعیین نکرده اید.
              </p>
              <Button
                className="inline-flex items-center px-3 py-2 text-sm font-semibold text-center border-primary rounded-lg hover:border-primary bg-gray-700 text-white"
                onClick={() => {
                  setOpen(true);
                }}
              >
                افزودن قیمت
              </Button>
            </div>
          </div>
        </div>
      )}
      <PricingModal
        open={editOpen}
        handleRefetch={handleRefetch}
        productId={productId}
        categoryID={categoryId}
        productPricing={productPricing?.find(({ ID }) => ID === priceId)}
        handleOpen={(value) => setEditOpen(false)}
      />
      <DeleteModal
        open={deleteOpen}
        setOpen={() => setDeleteOpen(false)}
        title="قیمت"
        onConfirm={onDeleteConfirm}
      />
      <Notification message={message} isSuccess={isSuccess} />
    </>
  );
};

export default PricingStep;
