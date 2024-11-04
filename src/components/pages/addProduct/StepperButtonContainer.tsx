import StepperButton from './StepperButton';

const StepperButtonContainer = ({
  stepperConfig,
  activeStep,
  handleActiveStep
}) => {
  return (
    <div
      className={`flex mt-auto ${activeStep > 1 ? 'justify-between' : 'justify-end'}`}
    >
      {activeStep > 1 && (
        <StepperButton
          label="قبلی"
          onClick={() => {
            handleActiveStep(activeStep > 0 ? activeStep - 1 : activeStep);
          }}
          disabled={undefined}
        />
      )}
      {stepperConfig.length + 1 > activeStep && (
        <StepperButton
          label="ثبت و ادامه"
          onClick={() => {
            handleActiveStep(
              stepperConfig.length > activeStep ? activeStep + 1 : activeStep
            );
          }}
          disabled={undefined}
        />
      )}
    </div>
  );
};

export default StepperButtonContainer;
