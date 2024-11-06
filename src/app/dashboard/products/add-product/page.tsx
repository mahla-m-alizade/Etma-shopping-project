'use client';
import { handleInsertEditProduct } from '@/api/endpoint';
import DetailProductStep from '@/components/pages/addProduct/DetailProductStep';
import FeatureProductStep from '@/components/pages/addProduct/FeatureProductStep';
import ForwardingProduct from '@/components/pages/addProduct/ForwardingProduct';
import PricingProduct from '@/components/pages/addProduct/PricingProduct';
import Stepper from '@/components/stepper/Stepper';
import StepperButtonContainer from '@/components/stepper/StepperButtonContainer';
import { useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

export default function Page() {
  // const router = useRouter();
  const [activeStep, setActiveStep] = useState(1);
  const [reqInfo, setReqInfo] = useState();
  const [formInfo, setFormInfo] = useState({
    businessID: 1,
    categoryID: 1,
    productType: 1,
    productName: 'موبایل',
    productMemo: 'سالم'
  });

  const handleRegisterProduct = async () => {
    try {
      const res = await handleInsertEditProduct({
        BusinessID: formInfo.businessID,
        CategoryID: formInfo.categoryID,
        ProductType: formInfo.productType,
        ProductName: formInfo.productName,
        ProductMemo: formInfo.productMemo
      });
      setReqInfo(res);
      if (res?.ID) {
        setReqInfo(true);
      }
    } catch (error) {
      console.error('Error registering product:', error);
    } finally {
      // setLoading(false);
    }
  };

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

  const handleStepActions = ({ step }) => {
    setActiveStep(step);
    if (activeStep === 1) {
      handleRegisterProduct();
    }
  };

  return (
    <div className="text-black text-center flex justify-center align-center flex-col items-center">
      <div className="flex items-center justify-between w-full mb-10">
        <h1 className="font-bold text-xl">ثبت و ویرایش محصولات</h1>
      </div>
      <div className="w-9/12 bg-white shadow-lg rounded-lg px-36 pt-4 pb-8 h-[calc(100vh-)] min-h-[calc(100vh-190px)] border border-gray-100 flex flex-col gap-8">
        <Stepper stepperConfig={stepperConfig} activeStep={activeStep} />
        {activeStep === 1 && (
          <DetailProductStep
            formInfo={formInfo}
            handleRegisterFrom={(key, value) => {
              setFormInfo((prev) => ({
                ...prev,
                [key]: value
              }));
            }}
          />
        )}
        {activeStep === 2 && <FeatureProductStep />}
        {activeStep === 3 && <PricingProduct />}
        {activeStep === 4 && <ForwardingProduct />}
        <StepperButtonContainer
          stepperConfig={stepperConfig}
          activeStep={activeStep}
          handleActiveStep={(step) => {
            handleStepActions({ step });
          }}
        />
      </div>
    </div>
  );
}
