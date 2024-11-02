import { Textarea } from '@material-tailwind/react';

const TextField = () => {
  return (
    <div className="text-right">
      <label
        for="text-field"
        className="text-sm font-semibold text-gray-900 w-full  mt-2"
      >
        توضیحات
      </label>
      <Textarea
        name="text-field"
        variant="outlined"
        className="mt-2 min-h-28"
      />
    </div>
  );
};

export default TextField;
