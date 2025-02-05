import StepperButton from './StepperButton';

const StepperButtonContainer = ({
  loading,
  stepperConfig,
  currentStep,
  disabled = false,
  handleStep
}) => {
  return (
    <div
      className={`flex align-middle items-end ${currentStep > 1 ? 'justify-between' : 'justify-end'}`}
    >
      {currentStep > 1 && (
        <StepperButton
          label="قبلی"
          disabled={disabled}
          onClick={() => {
            handleStep(currentStep > 0 ? currentStep - 1 : currentStep);
          }}
        />
      )}
      {stepperConfig.length > currentStep && (
        <StepperButton
          label="ثبت و ادامه"
          loading={loading}
          disabled={disabled}
          onClick={() => {
            handleStep(
              stepperConfig.length > currentStep ? currentStep : currentStep - 1
            );
          }}
          helperText="این فرآیند ممکن است زمانبر باشد."
        />
      )}
    </div>
  );
};

export default StepperButtonContainer;
