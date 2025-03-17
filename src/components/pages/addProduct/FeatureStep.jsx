import { handleForm } from '@/api/apis';
import FromCreator from '@/components/base/form/FromCreator';
import { useNotification } from '@/context/notificationContext';
import { useRouter } from 'next/navigation';
import { useImperativeHandle } from 'react';

const FeatureStep = ({
  handleLoading,
  productId,
  businessId,
  handleStep,
  productName,
  ref
}) => {
  const { setText, setError } = useNotification();
  const router = useRouter();

  const handleChangeParameter = async ({ typeInput, id, value }) => {
    handleLoading(true);
    const res = await handleForm({
      typeInput,
      businessId,
      productId,
      id,
      value
    });
    if (res.Status === 1) {
      setText(res.result[0].Meesage);
    } else {
      setError(res.result[0].Meesage);
    }
    handleLoading(false);
  };

  useImperativeHandle(ref, () => ({
    handleFeature() {
      router.push('/dashboard/products');
      handleLoading(true);
    }
  }));

  return (
    <div className="flex-1">
      <div className="flex items-center justify-between w-full flex-row">
        <div>
          <p className="text-base font-bold">{`ویژگی های ${productName}`}</p>
        </div>
      </div>
      <div className="flex flex-1 justify-center align-middle h-full w-full">
        <div className="w-full">
          <FromCreator
            onChange={handleChangeParameter}
            isEffectiveInPrice={false}
            productId={productId}
          />
        </div>
      </div>
    </div>
  );
};

export default FeatureStep;
