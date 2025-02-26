import { handleForm } from '@/api/apis';
import FromCreator from '@/components/base/form/FromCreator';
import { useImperativeHandle, useState } from 'react';

const FeatureStep = ({
  handleLoading, 
  productId,
  businessId,
  handleStep,
  productName,
  ref
}) => {
  const [error, setError] = useState('');

  const handleChangeParameter = async ({ typeInput, id, value }) => {
    handleLoading(true);
    await handleForm({
      typeInput,
      businessId,
      productId,
      productName,
      id,
      value
    });
    handleLoading(false);
  };

  useImperativeHandle(ref, () => ({
    handleFeature() {
      handleStep(3);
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
          <p className="text-primary my-4">{error}</p>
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
