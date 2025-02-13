import React, { useImperativeHandle, useState } from 'react';
import Steps from './Steps';

const Stepper = ({ currentStep, setCurrentStep, ref }) => {
  const [steps, setSteps] = useState([
    { label: 'مشخصات', completed: false },
    { label: 'ویژگی', completed: false },
    { label: 'قیمت گذاری', completed: false },
    { label: 'روش ارسال', completed: false }
  ]);

  const handleStep = (direction) => {
    const newStep = currentStep + direction;
    if (newStep >= 0 && newStep < steps.length) {
      const updatedSteps = steps.map((step, index) => {
        if (direction === 1 && index === currentStep) {
          return { ...step, completed: true };
        } else if (direction === -1 && index === newStep) {
          return { ...step, completed: false };
        }
        return step;
      });
      setSteps(updatedSteps);
      setCurrentStep(newStep);
    }
  };

  useImperativeHandle(ref, () => ({
    handleStep
  }));

  return (
    <ol
      className={`flex items-center w-full p-3 space-x-2 text-sm font-medium text-center text-gray-500 border border-gray-200 bg-white rounded-lg shadow-xs sm:p-4 sm:space-x-4 rtl:space-x-reverse justify-center ${steps.length === currentStep}`}
    >
      {steps.map(({ label, completed }, index) => (
        <Steps
          key={index}
          label={label}
          completed={completed}
          step={index + 1}
          isFirstItem={index === 0}
          currentStepIndex={currentStep}
          className="cursor-pointer"
        />
      ))}
    </ol>
  );
};

export default Stepper;
