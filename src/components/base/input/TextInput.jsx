const TextInput = ({
  label,
  type,
  required,
  error,
  value,
  onChange = () => {},
  className,
  disabled
}) => {
  return (
    <div className={`text-right ${className} flex flex-col gap-y-2`}>
      <div className="flex flex-row justify-between">
        <label
          htmlFor="business"
          className="text-base font-semibold flex flex-row gap-1"
        >
          <span>{label}</span>
          {required && <span className="text-red-500 text-xs">*</span>}
        </label>
        <p className="text-red-500 text-xs font-semibold">{error}</p>
      </div>
      <input
        className={`bg-gray-50 text-gray-900 w-full rounded-md border-2 border-gray-200 active:border-gray-300 hover:border-gray-300 ${disabled ? 'bg-gray-500' : ''}`}
        value={!isNaN(value) ? value?.toLocaleString('en-US') : value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
      />
    </div>
  );
};

export default TextInput;
