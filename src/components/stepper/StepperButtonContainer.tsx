import StepperButton from './StepperButton';

const StepperButtonContainer = ({
  loading,
  disabled,
  stepperConfig,
  activeStep,
  handleActiveStep
}) => {
  return (
    <div
      className={`flex mt-auto align-middle items-end ${activeStep > 1 ? 'justify-between' : 'justify-end'}`}
    >
      {activeStep > 1 && (
        <StepperButton
          label="قبلی"
          loading={loading}
          disabled={disabled}
          onClick={() => {
            handleActiveStep(activeStep > 0 ? activeStep - 1 : activeStep);
          }}
        />
      )}
      {stepperConfig.length + 1 > activeStep && (
        <StepperButton
          label="ثبت و ادامه"
          loading={loading}
          disabled={disabled}
          onClick={() => {
            handleActiveStep(
              stepperConfig.length > activeStep ? activeStep + 1 : activeStep
            );
          }}
          helperText="این فرآیند ممکن است زمانبر باشد."
        />
      )}
    </div>
  );
};

export default StepperButtonContainer;
