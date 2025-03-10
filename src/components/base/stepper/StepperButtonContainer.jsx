import StepperButton from './StepperButton';

const StepperButtonContainer = ({
  loading,
  stepperConfig,
  currentStep,
  handleStepActions,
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
            handleStep((prev) => prev - 1);
          }}
        />
      )}
      {stepperConfig.length > currentStep && (
        <StepperButton
          label="ثبت و ادامه"
          loading={loading}
          disabled={disabled}
          onClick={() => {
            handleStepActions(currentStep);
          }}
          helperText={currentStep === 1 && '.ممکن است زمانبر باشد.'}
        />
      )}
      {stepperConfig.length === currentStep && (
        <StepperButton
          label="رفتن به لیست"
          loading={loading}
          disabled={disabled}
          onClick={() => {
            handleStepActions(currentStep);
          }}
        />
      )}
    </div>
  );
};

export default StepperButtonContainer;
