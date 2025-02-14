import { handleForm } from '@/api/apis';
import FromCreator from '@/components/base/form/FromCreator';
import { useImperativeHandle, useState } from 'react';

const FeatureStep = ({
  handleLoading,
  productId,
  businessId,
  handleStep,
  ref
}) => {
  const [error, setError] = useState('');

  const handleInfo = async (clickedItem) => {
    handleLoading(true);
    const { typeInput, id, value } = clickedItem;
    await handleForm({
      typeInput,
      businessId,
      productId,
      id,
      value
    });
    handleLoading(false);
  };

  useImperativeHandle(ref, () => ({
    handleFeature() {
      console.log('ooook');
      handleStep(3);
    }
  }));

  return (
    <div className="flex-1">
      <div className="flex flex-1 justify-center align-middle h-full w-full">
        <div className="w-full">
          <p className="text-primary my-4">{error}</p>
          <FromCreator
            handleInfo={handleInfo}
            isEffectiveInPrice={false}
            productId={productId}
          />
        </div>
      </div>
    </div>
  );
};

export default FeatureStep;
