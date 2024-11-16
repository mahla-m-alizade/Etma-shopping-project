import { getProductPricing } from '@/api/bff';
import {
  getProductParameter,
  handleInsertEditProductPricing
} from '@/api/endpoint';
import FromCreator from '@/components/form/FromCreator';
import { toggleValueByTypeInput } from '@/utils/utils';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

const FeatureProductStep = forwardRef(
  ({ handleLoading, productId }: any, ref) => {
    const [error, setError] = useState('');
    const [item, setItems] = useState([
      {
        ID: 1,
        Datetime: '2024-05-26T23:45:40.277',
        Title: 'برند',
        BusinessID: 1,
        FormID: 1,
        TypeInput: 6,
        SelectableValues: '[1,2,3]',
        DefaultValue: null,
        MaskValue: null,
        EffectiveInPrice: true,
        IsNecessary: 0,
        SetDetail:
          '[{"ID":1,"Datetime":"2024-05-26T23:27:14.493","Name":"پژو","BusinessID":1,"MasterID":1,"IsDeleted":0},{"ID":2,"Datetime":"2024-05-26T23:27:21.817","Name":"رنو","BusinessID":1,"MasterID":1,"IsDeleted":0},{"ID":3,"Datetime":"2024-05-26T23:27:29.577","Name":"بنز","BusinessID":1,"MasterID":1,"IsDeleted":0}]',
        SelectedValues: '[1]',
        IsDeleted: 0
      }
    ]);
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
          result?.filter(({ effectiveInPrice }) => effectiveInPrice === false)
        );
      })();
    }, [productId]);

    const handleInfo = (formID, value, typeInput) => {
      setInfo((prev) => ({
        ...prev,
        [key]: {
          ...filter,
          SelectableValues: toggleValueByTypeInput(
            typeInput,
            filter.SelectableValues,
            value
          )
        }
      }));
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

export default FeatureProductStep;
