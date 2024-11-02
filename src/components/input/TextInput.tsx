import { Input } from '@material-tailwind/react';

const TextInput = () => {
  return (
    <div className="text-right">
      <label for="name" className="text-sm font-semibold text-gray-900 w-full">
        عنوان
      </label>
      <Input className="my-2" />
    </div>
  );
};

export default TextInput;
