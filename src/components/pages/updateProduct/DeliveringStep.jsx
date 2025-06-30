'use client';
import {
  deleteProductSendingMethod,
  getProductSendingMethod
} from '@/api/apis';
import DeliveryCard from '@/components/base/card/DeliveryCard';
import DeleteModal from '@/components/base/modal/DeleteModal';
import DeliveringModal from '@/components/pages/updateProduct/deliveringStep/DeliveringModal';
import { useNotification } from '@/context/notificationContext';
import { Button, Spinner } from '@material-tailwind/react';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useImperativeHandle, useState } from 'react';

const DeliveringStep = ({
  handleLoading,
  productId,
  businessId,
  handleStep,
  productName,
  ref
}) => {
  const { setText, setError } = useNotification();
  const router = useRouter();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [id, setId] = useState(null);
  const {
    data: sendingMethodProducts = [],
    isLoading: loading,
    error,
    refetch
  } = useQuery({
    queryKey: ['sendingMethodProducts', productId],
    queryFn: () => getProductSendingMethod({ productId }),
    enabled: !!productId
  });

  useImperativeHandle(ref, () => ({
    handleDelivering() {
      router.push('/dashboard/products');
      handleLoading(true);
    }
  }));

  const handleOpen = (value) => {
    setOpen(value);
  };

  const handleRefetch = () => {
    setId(null);
    if (id) {
      refetch();
    }
  };

  const onDeleteConfirm = async () => {
    const res = await deleteProductSendingMethod({ id });
    if (res?.Status === 1) {
      setId(null);
      setIsSuccess(true);
      setDeleteOpen(false);
      setText(res.Meesage);
      refetch();
    } else {
      setError(res.Meesage);
    }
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
                <p className="text-base font-bold text-gray-900">{`روش های ارسال ${productName}`}</p>
              </div>
              <div>
                <Button
                  className="inline-flex items-center px-3 py-3 text-sm font-medium text-center text-white border-primary rounded-lg hover:border-primary bg-gray-900"
                  onClick={() => {
                    setEditOpen(true);
                    setId(null);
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
                  handleEditOpen={() => setEditOpen(true)}
                  handleDeleteOpen={() => setDeleteOpen(true)}
                  handleId={(id) => setId(id)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center">
          <div className="w-full h-full">
            <div className="h-full flex items-center flex-col justify-center">
              <p className="text-base font-medium text-gray-900">
                برای این محصول روش ارسالی تعیین نکرده اید.
              </p>
              <Button
                className="inline-flex items-center px-3 py-3 text-sm font-medium text-center bg-gray-900 text-white border-primary rounded-lg hover:border-primary"
                onClick={() => {
                  setEditOpen(true);
                  setId(null);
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
        open={editOpen}
        setOpen={() => setEditOpen(false)}
        productId={productId}
        businessId={businessId}
        sendingMethodProduct={sendingMethodProducts?.find(
          ({ id: sendingMethodProductId }) => sendingMethodProductId === id
        )}
        refetch={handleRefetch}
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

export default DeliveringStep;
