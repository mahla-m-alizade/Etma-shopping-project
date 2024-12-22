import { Button } from '@material-tailwind/react';
import { IoIosWarning } from 'react-icons/io';

const StepperButton = ({ label, onClick, disabled, loading, helperText }) => (
  <div className="flex flex-col justify-center text-center">
    {helperText && (
      <div className="flex flex-row gap-2 text-primary text-xs mb-2">
        <IoIosWarning className="font-bold text-lg" />
        <p>{helperText}</p>
      </div>
    )}
    <div className="flex justify-center text-center w-full">
      <Button
        className="select-none rounded-lg w-32 flex text-center justify-center bg-white-900 py-3 px-4 align-middle font-sans text-xs font-bold uppercase border-2 bg-gray-900 text-white shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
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
