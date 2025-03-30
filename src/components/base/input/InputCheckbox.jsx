const InputCheckbox = ({ title, value, checked, onChange, onBlur, label }) => {
  return (
    <div className="flex items-center sm:justify-between">
      <input
        type="checkbox"
        name={title}
        value={value}
        checked={checked}
        onChange={onChange}
        onBlur={onBlur}
        className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
      />
      <label className="mr-2 text-sm font-medium text-gray-700">{label}</label>
    </div>
  );
};

export default InputCheckbox;
