'use client';
import DeliveringProduct from '@/components/pages/addProduct/DeliveringProduct';
import DetailProductStep from '@/components/pages/addProduct/DetailProductStep';
import FeatureProductStep from '@/components/pages/addProduct/FeatureProductStep';
import PricingProductStep from '@/components/pages/addProduct/PricingProductStep';
import Stepper from '@/components/stepper/Stepper';
import StepperButtonContainer from '@/components/stepper/StepperButtonContainer';
import { useParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

export default function Page() {
  const { productId } = useParams();
  const [step, setStep] = useState(2);
  const [loading, setLoading] = useState(false);
  const childRef = useRef();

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

  const handleStepActions = (step) => {
    if (step === 2) {
      childRef.current.handleInfo();
    }
    if (step === 3) {
      childRef.current.handleFeature();
    }
    if (step === 4) {
      childRef.current.handlePricing();
    }
    if (step === 5) {
      childRef.current.handleDelivering();
    }
    setStep(step);
  };

  const handleLoading = (value) => {
    setLoading(value);
  };

  return (
    <div className="text-black text-center flex justify-center align-center flex-col items-center">
      <div className="flex items-center justify-between w-full mb-10">
        <h1 className="font-bold text-xl">ثبت و ویرایش محصولات</h1>
      </div>
      <div className="w-full bg-white shadow-lg rounded-lg px-64 pt-4 pb-8 h-[calc(100vh-)] min-h-[calc(100vh-190px)] border border-gray-100 flex flex-col gap-8">
        <Stepper stepperConfig={stepperConfig} step={step} />
        {step === 1 && (
          <DetailProductStep
            handleLoading={handleLoading}
            productId={productId}
            ref={childRef}
          />
        )}
        {step === 2 && (
          <FeatureProductStep
            handleLoading={handleLoading}
            productId={productId}
            ref={childRef}
          />
        )}
        {step === 3 && (
          <PricingProductStep
            handleLoading={handleLoading}
            productId={productId}
            ref={childRef}
          />
        )}
        {step === 4 && (
          <DeliveringProduct
            handleLoading={handleLoading}
            productId={productId}
            ref={childRef}
          />
        )}
        <StepperButtonContainer
          loading={loading}
          stepperConfig={stepperConfig}
          step={step}
          handleStep={handleStepActions}
        />
      </div>
    </div>
  );
}
