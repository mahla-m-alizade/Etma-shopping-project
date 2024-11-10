'use client';
import { getProductPricing } from '@/api/bff';
import {
  getProductParameter,
  handleInsertEditForm,
  handleInsertEditProduct,
  handleInsertEditProductPricing
} from '@/api/endpoint';
import DeliveringProduct from '@/components/pages/addProduct/DeliveringProduct';
import DetailProductStep from '@/components/pages/addProduct/DetailProductStep';
import FeatureProductStep from '@/components/pages/addProduct/FeatureProductStep';
import Stepper from '@/components/stepper/Stepper';
import StepperButtonContainer from '@/components/stepper/StepperButtonContainer';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

// implement product feature step add and update state
//designing productPricingInfo step
// should change state of productPricingInfo
//should get pricing info and map on it
// session for locations

export default function Page() {
  const { productId } = useParams();
  const [product, setProduct] = useState();
  const [productParameter, setProductParameter] = useState([]);
  const [productParameterItems, setProductParameterItems] = useState([]);
  const [activeStep, setActiveStep] = useState(3);
  const [registerProductResInfo, setRegisterProductResInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [registerProductInfo, setRegisterProductInfo] = useState({
    businessID: null,
    categoryID: null,
    productType: null,
    productName: '',
    productMemo: ''
  });
  const [productFeature, setProductFeature] = useState([]);
  const [productPricingInfo, setProductPricingInfo] = useState({
    OrginalPrice: 1000,
    Price: 900,
    ArrayParametrID: [12, 18],
    AccountProductCode: '123456',
    Count: 1,
    FormData: null,
    BusinessID: 1
  });

  const stepperConfig = [
    {
      step: 1,
      title: 'مشخصات',
      icon: <FaInfoCircle />
    },
    {
      step: 2,
      title: 'ویژگی',
      icon: <FaInfoCircle />
    },
    {
      step: 3,
      title: 'قیمت گذاری',
      icon: <FaInfoCircle />
    },
    {
      step: 4,
      title: 'روش ارسال',
      icon: <FaInfoCircle />
    }
  ];

  useEffect(() => {
    (async () => {
      const result = await getProductParameter({
        ProductID: productId || registerProductResInfo?.ProductId || 430
      });
      setProductParameter(result);
    })();
  }, [productId, registerProductResInfo]);

  useEffect(() => {
    (async () => {
      const productData = await getProductPricing({
        ProductID: productId
      });
      setProductParameterItems(productData?.productMaster);
    })();
  }, [productId, registerProductResInfo]);

  const handleRegisterProduct = async () => {
    try {
      setLoading(true);
      const res = await handleInsertEditProduct({
        BusinessID: registerProductInfo.businessID,
        CategoryID: registerProductInfo.categoryID,
        ProductType: registerProductInfo.productType,
        ProductName: registerProductInfo.productName,
        ProductMemo: registerProductInfo.productMemo
      });
      setRegisterProductResInfo(res);
      if (res?.ID) {
        setRegisterProductResInfo(true);
        setActiveStep(1);
      }
      if (res?.error) {
        setError(res?.error.message);
      }
    } catch (error) {
      console.error('Error registering product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFinalizeFromChanges = async () => {
    try {
      setLoading(true);
      const res = await handleInsertEditForm(productFeature);
      if (res?.error) {
        setError(res?.error.message);
      }
    } catch (error) {
      console.error('Error registering product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInsertEditProductPricingChanges = async () => {
    try {
      setLoading(true);
      const res = await handleInsertEditProductPricing(productPricingInfo);
      if (res?.error) {
        setError(res?.error.message);
      }
    } catch (error) {
      console.error('Error registering product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStepActions = () => {
    if (activeStep === 1) {
      handleRegisterProduct();
    }
    if (activeStep === 2) {
      handleFinalizeFromChanges();
    }
    if (activeStep === 3) {
      handleInsertEditProductPricingChanges();
    }
  };

  return (
    <div className="text-black text-center flex justify-center align-center flex-col items-center">
      <div className="flex items-center justify-between w-full mb-10">
        <h1 className="font-bold text-xl">ثبت و ویرایش محصولات</h1>
      </div>
      <div className="w-full bg-white shadow-lg rounded-lg px-64 pt-4 pb-8 h-[calc(100vh-)] min-h-[calc(100vh-190px)] border border-gray-100 flex flex-col gap-8">
        <Stepper stepperConfig={stepperConfig} activeStep={activeStep} />
        {activeStep === 1 && (
          <DetailProductStep
            error={error}
            formInfo={registerProductInfo}
            handleRegisterFrom={(key, value) => {
              setError('');
              setRegisterProductInfo((prev) => ({
                ...prev,
                [key]: value
              }));
            }}
          />
        )}
        {activeStep === 2 && (
          <FeatureProductStep
            parameters={productParameter?.filter(
              ({ effectiveInPrice }) => effectiveInPrice === false
            )}
            handleParameters={(key, value) => {
              setProductPricingInfo((prev) => ({
                ...prev,
                [key]: value
              }));
            }}
          />
        )}
        {activeStep === 3 && (
          <FeatureProductStep
            parameters={productParameter?.filter(
              ({ effectiveInPrice }) => effectiveInPrice === true
            )}
            handleParameters={(key, value) => {
              setProductPricingInfo((prev) => ({
                ...prev,
                [key]: value
              }));
            }}
          />
        )}
        {activeStep === 4 && (
          <DeliveringProduct
            parameters={productParameter?.filter(
              ({ effectiveInPrice }) => effectiveInPrice === true
            )}
            handleParameters={(key, value) => {
              setProductPricingInfo((prev) => ({
                ...prev,
                [key]: value
              }));
            }}
          />
        )}
        <StepperButtonContainer
          loading={loading}
          disabled={error}
          stepperConfig={stepperConfig}
          activeStep={activeStep}
          handleActiveStep={(step) => {
            handleStepActions();
          }}
        />
      </div>
    </div>
  );
}
