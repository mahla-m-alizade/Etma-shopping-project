const TextField = ({
  label,
  required,
  error,
  value = '',
  onChange = () => {},
  disabled,
  className = ''
}) => {
  return (
    <div className="text-right">
      <div className="flex flex-row justify-between">
        <label
          htmlFor="business"
          className="text-base font-semibold text-gray-900 flex flex-row gap-1"
        >
          <span>{label}</span>
          {required && <span className="text-red-500 text-xs">*</span>}
        </label>
        <p className="text-red-500 text-xs font-semibold">{error}</p>
      </div>
      <textarea
        label={label}
        name="text-field"
        variant="outlined"
        className={
          className ||
          'bg-gray-50 mt-2 text-gray-900 w-full rounded-md border-2 active:border-gray-300 hover:border-gray-300'
        }
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default TextField;
