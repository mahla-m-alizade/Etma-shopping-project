import { getFilters, handleForm } from '@/api/endpoint';
import FromCreator from '@/components/common/form/FromCreator';
import useFetchOnce from '@/hooks/useFetch';
import { forwardRef, useImperativeHandle, useState } from 'react';

const FeatureProductStep = forwardRef(
  ({ handleLoading, productId, businessID: businessId, handleStep }, ref) => {
    const [error, setError] = useState('');
    const { data: filters } = useFetchOnce(getFilters, {
      ProductID: productId
    });

    const [info, setInfo] = useState({
      FormType: 2,
      BusinessID: businessId,
      RelationID: 895,
      FormDetailID: null,
      SelectedValues: '[]'
    });

    const handleInfo = (clickedItem) => {
      const { ID, typeInput } = clickedItem;
      const areAllItemsInArray = (arr1, arr2) =>
        arr1?.some((item) => arr2.includes(+item));

      setInfo((prev) => {
        let prevArrayParameterID = JSON.parse(prev.SelectedValues);

        const isItemInArray = areAllItemsInArray(
          prevArrayParameterID,
          clickedItem.items
        );

        let updatedArray;

        if (isItemInArray) {
          updatedArray = prevArrayParameterID.map((id) =>
            clickedItem.items.includes(+id) ? clickedItem.value : id
          );
        } else {
          updatedArray = [...prevArrayParameterID, clickedItem.value];
        }

        return {
          ...prev,
          SelectedValues: JSON.stringify(updatedArray),
          FormType: typeInput,
          RelationID: productId,
          FormDetailID: ID
        };
      });
    };

    useImperativeHandle(ref, () => ({
      async handleFeature() {
        try {
          handleLoading(true);
          const res = await handleForm(info);
          if (res?.error) {
            setError(res?.error.message);
          } else {
            handleStep(3);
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
          <div className="w-full mx-28">
            <p className="text-primary my-4">{error}</p>
            <FromCreator
              parameters={filters?.filter(
                ({ effectiveInPrice }) => effectiveInPrice === false
              )}
              info={info}
              handleInfo={handleInfo}
            />
          </div>
        </div>
      </div>
    );
  }
);

export default FeatureProductStep;
