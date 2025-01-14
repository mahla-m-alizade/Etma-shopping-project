'use client';

import { useParams } from 'next/navigation';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

import Stepper from '@/components/base/stepper/Stepper';
import StepperButtonContainer from '@/components/base/stepper/StepperButtonContainer';
import Container from '@/components/pages/layout/container/Container';

const ProductDeliveringStep = lazy(
  () => import('@/components/pages/addProduct/ProductDeliveringStep')
);
const ProductDetailStep = lazy(
  () => import('@/components/pages/addProduct/ProductDetailStep')
);
const ProductFeatureStep = lazy(
  () => import('@/components/pages/addProduct/ProductFeatureStep')
);
const ProductPricingStep = lazy(
  () => import('@/components/pages/addProduct/ProductPricingStep')
);

export default function Page() {
  const [loading, setLoading] = useState(false);
  const [registeredProductId, setRegisteredProductId] = useState(null);
  const [registeredBusinessId, setRegisteredBusinessId] = useState(null);
  const [step, setStep] = useState(1);
  const childRef = useRef(null);
  const params = useParams();

  useEffect(() => {
    if (params?.productId) {
      setRegisteredProductId(params.productId);
    }
  }, [params]);

  const stepperConfig = [
    { step: 1, title: 'مشخصات', icon: <FaInfoCircle /> },
    { step: 2, title: 'ویژگی', icon: <FaInfoCircle /> },
    { step: 3, title: 'قیمت گذاری', icon: <FaInfoCircle /> },
    { step: 4, title: 'روش ارسال', icon: <FaInfoCircle /> }
  ];

  const handleLoading = (value) => setLoading(value);
  const handleStep = (newStep) => setStep(newStep);
  const handleBusinessId = (businessId) => setRegisteredBusinessId(businessId);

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

  return (
    <Container title="لیست محصولات">
      <div className="flex flex-col justify-between h-full flex-1">
        {/* Stepper Component */}
        <div className="w-4/12 mx-auto">
          <Stepper stepperConfig={stepperConfig} step={step} />
        </div>

        {/* Step Content */}
        <div className="w-8/12 mx-auto mt-8">
          <Suspense fallback={<div>Loading...</div>}>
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
          </Suspense>
        </div>

        {/* Stepper Button Container */}
        <div className="w-8/12 mx-auto mt-8">
          <StepperButtonContainer
            loading={loading}
            stepperConfig={stepperConfig}
            step={step}
            handleStep={handleStepActions}
          />
        </div>
      </div>
    </Container>
  );
}
