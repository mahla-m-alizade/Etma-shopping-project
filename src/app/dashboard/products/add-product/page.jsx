'use client';
import ProductDeliveringStep from '@/components/base/pages/store/addProduct/ProductDeliveringStep';
import ProductDetailStep from '@/components/base/pages/store/addProduct/ProductDetailStep';
import ProductFeatureStep from '@/components/base/pages/store/addProduct/ProductFeatureStep';
import ProductPricingStep from '@/components/base/pages/store/addProduct/ProductPricingStep';
import Stepper from '@/components/common/stepper/Stepper';
import StepperButtonContainer from '@/components/common/stepper/StepperButtonContainer';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

export default function Page() {
  const [loading, setLoading] = useState(false);
  const [registeredProductId, setRegisteredProductId] = useState(null);
  const [registeredBusinessId, setRegisteredBusinessId] = useState(null);
  const [step, setStep] = useState(2);
  const [productId, setProductId] = useState(null);
  const childRef = useRef(null);
  const params = useParams();

  // Ensure useParams is only used on the client
  useEffect(() => {
    if (params?.productId) {
      setProductId(params.productId);
      setRegisteredProductId(params.productId);
    }
  }, []);

  const stepperConfig = [
    { step: 1, title: 'مشخصات', icon: <FaInfoCircle /> },
    { step: 2, title: 'ویژگی', icon: <FaInfoCircle /> },
    { step: 3, title: 'قیمت گذاری', icon: <FaInfoCircle /> },
    { step: 4, title: 'روش ارسال', icon: <FaInfoCircle /> }
  ];

  const handleLoading = (value) => setLoading(value);
  const handleStep = (step) => setStep(step);
  const handleBusinessId = (businessId) => setRegisteredBusinessId(businessId);

  const handleStepActions = (step) => {
    if (!childRef.current) {
      console.error('childRef is not available');
      return;
    }

    switch (step) {
      case 2:
        childRef.current.handleInfo?.();
        break;
      case 3:
        childRef.current.handleFeature?.();
        break;
      case 4:
        childRef.current.handlePricing?.();
        break;
      case 5:
        childRef.current.handleDelivering?.();
        break;
      default:
        console.warn('No action for this step');
    }
  };

  return (
    <div className="text-black flex flex-col h-full">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-xl">ثبت و ویرایش محصولات</h1>
      </div>
      <div className="bg-white shadow-lg rounded-lg border border-gray-100 p-6 mt-6 flex-1 mb-10">
        <div className="flex flex-col h-full flex-1">
          <div className="w-4/12 mx-auto">
            <Stepper stepperConfig={stepperConfig} step={step} />
          </div>
          <div className="mt- w-8/12 mx-auto mt-8">
            {step === 1 && (
              <ProductDetailStep
                handleStep={handleStep}
                productId={registeredProductId}
                handleProductId={setRegisteredProductId}
                handleBusinessId={handleBusinessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {step === 2 && (
              <ProductFeatureStep
                handleStep={handleStep}
                productId={registeredProductId}
                businessId={registeredBusinessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {step === 3 && (
              <ProductPricingStep
                handleStep={handleStep}
                productId={registeredProductId}
                businessId={registeredBusinessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {step === 4 && (
              <ProductDeliveringStep
                handleStep={handleStep}
                productId={registeredProductId}
                businessId={registeredBusinessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
          </div>
          <div className="mt- w-8/12 mx-auto mt-8">
            <StepperButtonContainer
              loading={loading}
              stepperConfig={stepperConfig}
              step={step}
              handleStep={handleStepActions}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
