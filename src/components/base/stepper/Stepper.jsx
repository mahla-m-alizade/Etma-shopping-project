import React, { forwardRef, useImperativeHandle, useState } from 'react';
import Steps from './Steps';

const Stepper = forwardRef((props, ref) => {
  const [steps, setSteps] = useState([
    { stepLabel: 'مشخصات', completed: false },
    { stepLabel: 'ویژگی', completed: false },
    { stepLabel: 'قیمت گذاری', completed: false },
    { stepLabel: 'روش ارسال', completed: false }
  ]);

  const handleStep = (direction) => {
    const newStep = props.currentStep + direction;
    if (newStep >= 0 && newStep < steps.length) {
      const updatedSteps = steps.map((step, index) => {
        if (direction === 1 && index === props.currentStep) {
          return { ...step, completed: true };
        } else if (direction === -1 && index === newStep) {
          return { ...step, completed: false };
        }
        return step;
      });
      setSteps(updatedSteps);
      props.setCurrentStep(newStep);
    }
  };

  const styles = {
    LineSeparator: () => ({ backgroundColor: '#028A0F', height: '4px' }), // Adjust line thickness
    ActiveNode: () => ({
      backgroundColor: '#028A0F',
      width: '32px',
      height: '32px',
      fontSize: '14px', // Make number inside bigger
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 'bold'
    }), // Node size
    CompletedNode: () => ({
      backgroundColor: '#028A0F',
      width: '32px',
      height: '32px',
      fontSize: '14px', // Make number inside bigger
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 'bold'
    }), // Node size
    Node: () => ({
      backgroundColor: 'bg-gray-50',
      width: '32px',
      height: '32px',
      fontSize: '14px', // Make number inside bigger
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 'bold'
    }),
    Label: () => ({ fontSize: '16px', fontWeight: 'bold', color: '#333' }), // Adjust font size
    Container: () => ({ width: '100%', height: 'auto', padding: '20px' }) // Adjust container size
  };

  useImperativeHandle(ref, () => ({
    handleStep
  }));

  return (
    <ol class="flex items-center w-full p-3 space-x-2 text-sm font-medium text-center text-gray-500 border border-gray-200 bg-white rounded-lg shadow-xs sm:p-4 sm:space-x-4 rtl:space-x-reverse justify-center">
      {steps.map(({ stepLabel }, index) => (
        <Steps
          key={index}
          label={stepLabel}
          number={index + 1}
          isLastItem={steps.length - 1 === index}
          currentStepIndex={props.currentStep}
          onChange={() => {}}
        />
      ))}
    </ol>
  );
});

export default Stepper;
