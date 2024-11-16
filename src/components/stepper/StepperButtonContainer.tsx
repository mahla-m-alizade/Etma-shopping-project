import StepperButton from './StepperButton';

const StepperButtonContainer = ({
  loading,
  stepperConfig,
  step,
  disabled = false,
  handleStep
}) => {
  return (
    <div
      className={`flex mt-auto align-middle items-end ${step > 1 ? 'justify-between' : 'justify-end'}`}
    >
      {step > 1 && (
        <StepperButton
          label="قبلی"
          loading={loading}
          disabled={disabled}
          onClick={() => {
            handleStep(step > 0 ? step - 1 : step);
          }}
        />
      )}
      {stepperConfig.length + 1 > step && (
        <StepperButton
          label="ثبت و ادامه"
          loading={loading}
          disabled={disabled}
          onClick={() => {
            handleStep(stepperConfig.length > step ? step + 1 : step);
          }}
          helperText="این فرآیند ممکن است زمانبر باشد."
        />
      )}
    </div>
  );
};

export default StepperButtonContainer;
