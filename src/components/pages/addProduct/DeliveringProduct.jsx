import { handleInsertEditProductPricing } from '@/api/endpoint';
import FromCreator from '@/components/form/FromCreator';
import { forwardRef, useImperativeHandle, useState } from 'react';

const DeliveringProduct = forwardRef(
  ({ handleLoading, productId, businessId }, ref) => {
    const [error, setError] = useState('');
    const [item, setItems] = useState();
    const [info, setInfo] = useState();
    const [filters, setFilters] = useState();

    const handleInfo = (newFeature) => {
      setInfo((prevFeatures) => {
        const index = prevFeatures.findIndex(
          (feature) => feature?.FormDetailID === newFeature?.FormDetailID
        );

        if (index !== -1) {
          const updatedFeatures = [...prevFeatures];
          updatedFeatures[index] = { ...updatedFeatures[index], ...newFeature };
          return updatedFeatures;
        } else {
          return [...prevFeatures, newFeature];
        }
      });
    };

    useImperativeHandle(ref, () => ({
      async handleFinalizeDelivering() {
        try {
          handleLoading(true);
          const res = await handleInsertEditProductPricing(info);
          if (res?.error) {
            setError(res?.error.message);
          }
        } catch (error) {
          console.error('Error registering product:', error);
        } finally {
          handleLoading(false);
        }
      }
    }));

    return (
      <div className="flex-1">
        <div className="flex flex-1 justify-center align-middle h-full w-full">
          <FromCreator
            parameters={filters}
            info={info}
            handleInfo={handleInfo}
          />
        </div>
      </div>
    );
  }
);

export default DeliveringProduct;
