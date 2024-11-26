import { Textarea } from '@material-tailwind/react';

const TextField = ({ title, required, error, value, handleChangeValue }) => {
  return (
    <div className="text-right">
      <div className="flex flex-row justify-between">
        <label
          htmlFor="business"
          className="text-sm font-semibold text-gray-900 flex flex-row gap-1"
        >
          <span>{title}</span>
          <span className="text-red-500">{required && '*'}</span>
        </label>
        <p className="text-red-500 text-xs">{error}</p>
      </div>
      <Textarea
        name="text-field"
        variant="outlined"
        className="mt-2 min-h-28"
        value={value}
        onChange={(e) => handleChangeValue(e.target.value)}
      />
    </div>
  );
};

export default TextField;
