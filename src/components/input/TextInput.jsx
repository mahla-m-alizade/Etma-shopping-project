import { Input } from '@material-tailwind/react';

const TextInput = ({
  title,
  required,
  error,
  value,
  handleChangeValue,
  className
}) => {
  return (
    <div className={`text-right ${className}`}>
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
      <Input
        className="my-2 text-black"
        value={!isNaN(value) ? value?.toLocaleString('en-US') : value}
        onChange={(e) => handleChangeValue(e.target.value)}
      />
    </div>
  );
};

export default TextInput;
