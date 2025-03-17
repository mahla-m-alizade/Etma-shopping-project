const StepperButton = ({ loading, label, onClick, disabled, helperText }) => (
  <div className="flex flex-col justify-center text-center w-40">
    {helperText && (
      <div className="flex flex-row gap-2 mb-2">
        <p className="text-gray-600 text-sm">
          {loading ? 'در حال ثبت' : helperText}
        </p>
      </div>
    )}
    <div className="flex justify-center text-center min:w-full">
      <button
        className="rounded-lg font-normal min:w-48 justify-center bg-white-900 py-3 px-6 bg-blue-900 text-white transition-all disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none w-full"
        onClick={onClick}
        disabled={disabled}
      >
        {label}
      </button>
    </div>
  </div>
);

export default StepperButton;
