'use client';
import Stepper from '@/components/base/stepper/Stepper';
import StepperButtonContainer from '@/components/base/stepper/StepperButtonContainer';
import Container from '@/components/pages/layout/container/Container';
import dynamic from 'next/dynamic';
import { Suspense, use, useEffect, useRef, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

const DetailStep = dynamic(
  () => import('@/components/pages/addProduct/DetailStep')
);
const FeatureStep = dynamic(
  () => import('@/components/pages/addProduct/FeatureStep')
);
const PricingStep = dynamic(
  () => import('@/components/pages/addProduct/PricingStep')
);
const DeliveringStep = dynamic(
  () => import('@/components/pages/addProduct/DeliveringStep')
);

export default function Page({ params }) {
  const unwrappedParams = use(params);
  const { productsId } = unwrappedParams;
  const [loading, setLoading] = useState(false);
  const [productName, setProductName] = useState('محصول 1');
  const [productId, setProductId] = useState(null);
  const [businessId, setBusinessId] = useState(1);
  const [currentStep, setCurrentStep] = useState(3);
  const childRef = useRef(null);
  const stepperRef = useRef(null);

  useEffect(() => {
    setProductId(isNaN(productsId) ? 14 : productsId);
  }, [productsId]);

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
    }
  };

  return (
    <Container title="لیست محصولات" loading={loading}>
      <div className="flex flex-col justify-center items-center h-full flex-1 gap-4">
        <div className="w-full md:w-auto mx-auto">
          <Stepper
            currentStep={currentStep - 1}
            setCurrentStep={setCurrentStep}
            ref={childRef}
          />
        </div>
        <div className="w-8/12 md:w-6/12 flex justify-center flex-1">
          <Suspense
            fallback={
              <h3 className="font-normal"> در حال بارگیری اطلاعات ...</h3>
            }
          >
            {currentStep === 1 && (
              <DetailStep
                handleStep={(value) => setCurrentStep(value)}
                productId={productId}
                handleProductId={(id) => setProductId(id)}
                handleBusinessId={(id) => setBusinessId(id)}
                handleLoading={handleLoading}
                setProductName={setProductName}
                ref={childRef}
              />
            )}
            {currentStep === 2 && (
              <FeatureStep
                handleStep={(value) => setCurrentStep(value)}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                productName={productName}
                ref={childRef}
              />
            )}
            {currentStep === 3 && (
              <PricingStep
                handleStep={(value) => setCurrentStep(value)}
                productName={productName}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
            {currentStep === 4 && (
              <DeliveringStep
                handleStep={(value) => setCurrentStep(value)}
                productName={productName}
                productId={productId}
                businessId={businessId}
                handleLoading={handleLoading}
                ref={childRef}
              />
            )}
          </Suspense>
        </div>
        <div className="w-8/12 md:w-6/12 mt-4">
          <StepperButtonContainer
            handleStep={(value) => setCurrentStep(value)}
            loading={loading}
            stepperConfig={stepperConfig}
            currentStep={currentStep}
            handleStepActions={handleStepActions}
          />
        </div>
      </div>
    </Container>
  );
}
