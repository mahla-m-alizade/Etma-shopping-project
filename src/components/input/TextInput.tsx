import { Input } from '@material-tailwind/react';

const TextInput = ({ title, required, handleChangeValue, className }) => {
  return (
    <div className={`text-right ${className}`}>
      <label
        htmlFor="name"
        className="text-sm font-semibold text-gray-900 w-full flex flex-row gap-1"
      >
        <span>{title}</span>
        <span className="text-red-500">{required && '*'}</span>
      </label>
      <Input
        className="my-2"
        onChange={(e) => handleChangeValue(e.target.value)}
      />
    </div>
  );
};

export default TextInput;
