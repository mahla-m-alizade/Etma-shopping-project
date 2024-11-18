import { getProductPricing } from '@/api/bff';
import {
  getProductParameter,
  handleInsertEditProductPricing
} from '@/api/endpoint';
import FromCreator from '@/components/form/FromCreator';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

const PricingProductStep = forwardRef(
  ({ handleLoading, productId }: any, ref) => {
    const [error, setError] = useState('');
    const [item, setItems] = useState({
      ProductId: 1,
      OrginalPrice: 1000,
      Price: 900,
      ArrayParametrID: '[12,18]',
      AccountProductCode: '123456',
      Count: 1,
      BusinessID: 1
    });

    const [info, setInfo] = useState();
    const [filters, setFilters] = useState();

    useEffect(() => {
      (async () => {
        const productData = await getProductPricing({
          ProductID: productId
        });
        const result = await getProductParameter({
          ProductID: productId || 430
        });
        setItems(productData?.productMaster);
        setFilters(
          result?.filter(({ effectiveInPrice }) => effectiveInPrice === true)
        );
      })();
    }, [productId]);

    const handleInfo = (formId, paramID) => {
      setItems((prev) => {
        // Parse ArrayParametrID into an array
        const parsedArray = JSON.parse(prev.ArrayParametrID);

        // Toggle the value
        const updatedArray = parsedArray.includes(paramID)
          ? parsedArray.filter((id) => id !== paramID) // Remove if exists
          : [...parsedArray, paramID]; // Add if not exists

        // Update the state with the new array as a string
        return {
          ...prev,
          ArrayParametrID: JSON.stringify(updatedArray)
        };
      });
    };

    useImperativeHandle(ref, () => ({
      async handleFinalizeProductPricing() {
        try {
          handleLoading(true);
          const res = await handleInsertEditProductPricing(item);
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
      <FromCreator info={info} parameters={filters} handleInfo={handleInfo} />
    );
  }
);

export default PricingProductStep;
