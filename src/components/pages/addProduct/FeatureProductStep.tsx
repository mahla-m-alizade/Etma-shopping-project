import { getProductParameter, handleInsertEditForm } from '@/api/endpoint';
import FromCreator from '@/components/form/FromCreator';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

const FeatureProductStep = forwardRef(
  ({ handleLoading, productId }: any, ref) => {
    const [error, setError] = useState('');
    const [item, setItems] = useState([]);
    const [info, setInfo] = useState({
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
    });
    const [filters, setFilters] = useState();

    useEffect(() => {
      (async () => {
        const result = await getProductParameter({
          ProductID: productId || 430
        });
        setFilters(
          result?.filter(({ effectiveInPrice }) => effectiveInPrice === false)
        );
      })();
    }, [productId]);

    const handleInfo = (values) => {
      console.log(values);
      // setInfo((prevFilters) =>
      //   prevFilters.map((filter) =>
      //     filter.FormID === formID
      //       ? {
      //           ...filter,
      //           SelectableValues: toggleValueByTypeInput(
      //             typeInput,
      //             filter.SelectableValues,
      //             value
      //           )
      //         }
      //       : filter
      //   )
      // );
    };

    useImperativeHandle(ref, () => ({
      async handleFinalizeFeature() {
        try {
          handleLoading(true);
          const res = await handleInsertEditForm({
            FormData: info
          });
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
      <FromCreator parameters={filters} info={info} handleInfo={handleInfo} />
    );
  }
);

export default FeatureProductStep;
