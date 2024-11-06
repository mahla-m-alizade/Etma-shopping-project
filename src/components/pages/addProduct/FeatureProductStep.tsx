import { getProductParameter, handleInsertEditForm } from '@/api/endpoint';
import FromCreator from '@/components/form/FromCreator';
import { useEffect, useState } from 'react';

const FeatureProductStep = () => {
  const [productParameter, setProductParameter] = useState([]);
  const [reqInfo, setReqInfo] = useState();
  const [formInfo, setFormInfo] = useState();

  const handleRegisterProduct = async () => {
    try {
      const res = await handleInsertEditForm(formInfo);
      setReqInfo(res);
      if (res?.ID) {
        setReqInfo(true);
      }
    } catch (error) {
      console.error('Error registering product:', error);
    }
  };

  useEffect(() => {
    (async () => {
      const result = await getProductParameter();
      setProductParameter(
        result.filter(({ effectiveInPrice }) => effectiveInPrice === false)
      );
    })();
  }, []);

  return <FromCreator fromInfo={productParameter} />;
};

export default FeatureProductStep;
