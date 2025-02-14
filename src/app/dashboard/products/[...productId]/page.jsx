'use client';
import Stepper from '@/components/base/stepper/Stepper';
import StepperButtonContainer from '@/components/base/stepper/StepperButtonContainer';
import Container from '@/components/pages/layout/container/Container';
import { Suspense, lazy, use, useEffect, useRef, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

const DetailStep = lazy(
  () => import('@/components/pages/addProduct/DetailStep')
);
const FeatureStep = lazy(
  () => import('@/components/pages/addProduct/FeatureStep')
);
const PricingStep = lazy(
  () => import('@/components/pages/addProduct/PricingStep')
);
const DeliveringStep = lazy(
  () => import('@/components/pages/addProduct/DeliveringStep')
);

export default function Page({ params }) {
  const unwrappedParams = use(params);
  const [loading, setLoading] = useState(false);
  const [productId, setProductId] = useState();
  const [businessId, setBusinessId] = useState(null);
  const [currentStep, setCurrentStep] = useState(2);
  const childRef = useRef(null);
  const stepperRef = useRef(null);

  useEffect(() => {
    async function fetchProductId() {
      setLoading(true);
      try {
        const id = await unwrappedParams.productId;
        setProductId(isNaN(id) ? 5 : id);
      } catch (error) {
        console.error('Error fetching productId:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProductId();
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

    setCurrentStep(currentStep);
  };

  return (
    <Container title="لیست محصولات">
      <div className="flex flex-col justify-center items-center h-full flex-1 gap-4">
        <div className="w-full md:w-auto mx-auto">
          <Stepper
            currentStep={currentStep - 1}
            setCurrentStep={setCurrentStep}
            ref={childRef}
          />
        </div>
        <div className="w-8/12 flex justify-center flex-1">
          <Suspense fallback={<div>Loading...</div>}>
            {currentStep === 1 && (
              <DetailStep
                handleStep={handleStepActions}
                productId={productId}
                handleProductId={(id) => setProductId(id)}
                handleBusinessId={(id) => setBusinessId(id)}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {currentStep === 2 && (
              <FeatureStep
                handleStep={handleStepActions}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {currentStep === 3 && (
              <PricingStep
                handleStep={handleStepActions}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {currentStep === 4 && (
              <DeliveringStep
                handleStep={handleStepActions}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
          </Suspense>
        </div>
        <div className="w-8/12 mt-4">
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
