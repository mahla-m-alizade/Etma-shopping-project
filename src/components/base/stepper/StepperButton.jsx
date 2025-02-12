import { IoIosWarning } from 'react-icons/io';

const StepperButton = ({ label, onClick, disabled, helperText }) => (
  <div className="flex flex-col justify-center text-center">
    {helperText && (
      <div className="flex flex-row gap-2 mb-2">
        <IoIosWarning className="text-red-600" />
        <p className="text-red-600 text-sm">{helperText}</p>
      </div>
    )}
    <div className="flex justify-center text-center min:w-full">
      <button
        className="rounded-lg font-normal min:w-48 justify-center bg-white-900 py-3 px-6 bg-blue-900 text-white transition-all disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        onClick={onClick}
        disabled={disabled}
      >
        {label}
      </button>
    </div>
  </div>
);

export default StepperButton;
