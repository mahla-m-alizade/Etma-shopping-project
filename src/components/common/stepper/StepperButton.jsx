import { Button } from '@material-tailwind/react';
import { IoIosWarning } from 'react-icons/io';

const StepperButton = ({ label, onClick, disabled, loading, helperText }) => (
  <div className="flex flex-col justify-center text-center">
    {helperText && (
      <div className="flex flex-row gap-2 mb-2">
        <IoIosWarning className="text-red-600" />
        <p className="text-red-600 text-sm">{helperText}</p>
      </div>
    )}
    <div className="flex justify-center text-center w-full">
      <Button
        className="rounded-lg w-36 justify-center bg-white-900 py-4 px-4 font-sans text-xs font-bold uppercase border-2 bg-primary text-white shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:bg-gray-900 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
        onClick={onClick}
        disabled={disabled}
        loading={loading}
      >
        {!loading && label}
      </Button>
    </div>
  </div>
);

export default StepperButton;
