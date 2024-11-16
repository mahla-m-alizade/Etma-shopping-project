import { Button } from '@material-tailwind/react';
import { IoIosWarning } from 'react-icons/io';

const StepperButton = ({ label, onClick, disabled, loading, helperText }) => (
  <div>
    {helperText && (
      <div className="flex flex-row gap-2 text-red-500 text-xs mb-2">
        <IoIosWarning className="font-bold text-lg" />
        <p>{helperText}</p>
      </div>
    )}
    <Button
      className="select-none rounded-lg bg-white-900 py-3 px-10 text-center align-middle font-sans text-xs font-bold uppercase border-2 bg-gray-900 text-white shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
      type="button"
      onClick={onClick}
      disabled={disabled}
      loading={loading}
    >
      {!loading && label}
    </Button>
  </div>
);

export default StepperButton;
