import { deleteSupplyRange, getProductPricing } from '@/api/apis';
import PricingCard from '@/components/base/card/PricingCard';
import DeleteModal from '@/components/base/modal/DeleteModal';
import { useNotification } from '@/context/notificationContext';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@material-tailwind/react';
import { useEffect, useImperativeHandle, useState } from 'react';
import PricingModal from '../updateProduct/pricingStep/PricingModal';

const PricingStep = ({
  handleLoading,
  productId,
  categoryId,
  businessId,
  handleStep,
  productName,
  ref
}) => {
  const [open, setOpen] = useState(false);
  const [id, setId] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState('');
  const { setText, setError } = useNotification();

  const {
    data: productPricing = [],
    isLoading: loading,
    error,
    refetch
  } = useQuery({
    queryKey: ['productPricing', productId, businessId],
    queryFn: () => getProductPricing({ productId, businessId }),
    enabled: !!productId && !!businessId
  });

  useEffect(() => {
    refetch();
  }, [productId, businessId]);

  useImperativeHandle(ref, () => ({
    handlePricing() {
      handleStep(2);
    }
  }));

  const handleOpen = (value) => {
    setOpen(value);
  };

  const handleRefetch = () => {
    setId(null);
    handleOpen(false);
    refetch();
  };

  const onDeleteConfirm = async () => {
    const res = await deleteSupplyRange({ id: id });
    if (res?.Status === 1) {
      setId(null);
      setIsSuccess(true);
      setDeleteOpen(false);
      refetch();
      setText(res.Message);
    } else {
      setError(res.Message);
    }
  };

  return (
    <>
      {productPricing?.length > 0 ? (
        <div className="flex flex-1 justify-center align-middle h-full w-full">
          <div className="w-full h-full">
            <div className="flex items-center justify-between w-full flex-row">
              <div>
                <p className="text-base font-bold">{`قیمت های موجود برای ${productName || ''}`}</p>
              </div>
              <div>
                <Button
                  className="inline-flex items-center px-3 py-3 text-sm font-medium text-center text-white border-primary rounded-lg hover:border-primary bg-gray-900"
                  onClick={() => {
                    setEditOpen(true);
                    setId(null);
                  }}
                >
                  افزودن قیمت
                </Button>
              </div>
            </div>
            <div className="row gap-4 grid-cols-3 grid h-52 mt-4 flex-wrap w-full overflow-y-scroll">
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
                    handleEditOpen={() => setEditOpen(true)}
                    handleDeleteOpen={() => setDeleteOpen(true)}
                    handleId={(value) => setId(value)}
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
              <p className="text-lg font-semibold text-gray-900">
                برای این محصول قیمتی تعیین نکرده اید.
              </p>
              <Button
                className="inline-flex items-center px-3 py-3 text-sm font-medium text-center text-white border-primary rounded-lg hover:border-primary bg-gray-900"
                onClick={() => {
                  setEditOpen(true);
                  setId(null);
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
        id={id}
        handleRefetch={handleRefetch}
        productId={productId}
        categoryID={categoryId}
        // productPricing={productPricing?.find((item) => item?.ID === id)}
        productPricing={productPricing?.ID === id ? productPricing : null}
        setOpen={() => setEditOpen(false)}
      />
      <DeleteModal
        open={deleteOpen}
        setOpen={() => setDeleteOpen(false)}
        title="قیمت"
        onConfirm={onDeleteConfirm}
      />
    </>
  );
};

export default PricingStep;
