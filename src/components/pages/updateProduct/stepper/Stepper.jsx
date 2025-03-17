import React, { useImperativeHandle, useState } from 'react';
import Steps from './Steps';
import { AiOutlineProfile } from 'react-icons/ai';
import { BiDetail } from 'react-icons/bi';
import { FaDollarSign } from 'react-icons/fa';
import { FaShippingFast } from 'react-icons/fa';

const Stepper = ({ currentStep, setCurrentStep, ref }) => {
  const [steps, setSteps] = useState([
    { label: 'مشخصات', icon: <AiOutlineProfile />, completed: true },
    { label: 'ویژگی', icon: <BiDetail />, completed: false },
    { label: 'قیمت گذاری', icon: <FaDollarSign />, completed: false },
    { label: 'روش ارسال', icon: <FaShippingFast />, completed: false }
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
    <div className="w-full px-14 py-4 mb-9">
      <div className="relative flex items-center justify-between gap-16 w-full">
        {steps?.map(({ label, icon, completed }, index) => (
          <Steps
            key={index}
            label={label}
            icon={icon}
            completed={completed}
            step={index + 1}
            isFirstItem={steps.length - 1 === index}
            currentStepIndex={currentStep}
            className="cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
};

export default Stepper;
