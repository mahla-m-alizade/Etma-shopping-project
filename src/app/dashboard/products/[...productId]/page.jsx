'use client';
import Stepper from '@/components/base/stepper/Stepper';
import StepperButtonContainer from '@/components/base/stepper/StepperButtonContainer';
import Container from '@/components/pages/layout/container/Container';
import { useParams } from 'next/navigation';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';
const DeliveringStep = lazy(
  () => import('@/components/pages/addProduct/DeliveringStep')
);
const DetailStep = lazy(
  () => import('@/components/pages/addProduct/DetailStep')
);
const ProductFeatureStep = lazy(
  () => import('@/components/pages/addProduct/FeatureStep')
);
const ProductPricingStep = lazy(
  () => import('@/components/pages/addProduct/PricingStep')
);

export default function Page() {
  const [loading, setLoading] = useState(false);
  const [productId, setProductId] = useState(null);
  const [businessId, setBusinessId] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const childRef = useRef(null);
  const stepperRef = useRef(null);
  const params = useParams();

  useEffect(() => {
    if (params?.productId) {
      setProductId(params.productId);
    }
  }, [params]);

  const stepperConfig = [
    { step: 1, title: 'مشخصات', icon: <FaInfoCircle /> },
    { step: 2, title: 'ویژگی', icon: <FaInfoCircle /> },
    { step: 3, title: 'قیمت گذاری', icon: <FaInfoCircle /> },
    { step: 4, title: 'روش ارسال', icon: <FaInfoCircle /> }
  ];

  const handleLoading = (value) => setLoading(value);

  const handleStepActions = (currentStep) => {
    if (!childRef.current) {
      console.error('childRef is not available');
      return;
    }

    switch (currentStep) {
      case 1:
        childRef.current.handleInfo?.();
        break;
      case 2:
        childRef.current.handleFeature?.();
        break;
      case 3:
        childRef.current.handlePricing?.();
        break;
      case 4:
        childRef.current.handleDelivering?.();
        break;
      default:
        console.warn('No action for this step');
    }
  };

  const handleStep = (value) => {
    if (stepperRef.current) {
      stepperRef.current.handleStep(value);
    }
  };

  return (
    <Container title="لیست محصولات">
      <div className="flex flex-col justify-between h-full flex-1">
        <div className="w-4/12 mx-auto">
          <Stepper
            currentStep={currentStep - 1}
            setCurrentStep={setCurrentStep}
            ref={childRef}
          />
        </div>
        <div className="w-8/12 mx-auto mt-8">
          <Suspense fallback={<div>Loading...</div>}>
            {currentStep === 1 && (
              <DetailStep
                handleStep={handleStep}
                productId={productId}
                handleProductId={(id) => setProductId(id)}
                handleBusinessId={(id) => setBusinessId(id)}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {currentStep === 2 && (
              <ProductFeatureStep
                handleStep={handleStep}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {currentStep === 3 && (
              <ProductPricingStep
                handleStep={handleStep}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {currentStep === 4 && (
              <DeliveringStep
                handleStep={handleStep}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
          </Suspense>
        </div>
        <div className="w-8/12 mx-auto mt-8">
          <StepperButtonContainer
            loading={loading}
            stepperConfig={stepperConfig}
            currentStep={currentStep}
            handleStep={handleStepActions}
          />
        </div>
      </div>
    </Container>
  );
}
