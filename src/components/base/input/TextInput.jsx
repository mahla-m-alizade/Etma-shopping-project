const TextInput = ({
  label,
  type = 'text',
  required,
  error,
  value = '',
  onChange = () => {},
  className = '',
  disabled = false,
  placeholder = ''
}) => {
  const handleChange = (e) => {
    let newValue = e.target.value;

    if (type === 'number') {
      newValue = newValue.replace(/,/g, '');
      if (!isNaN(newValue) && newValue !== '') {
        newValue = Number(newValue);
      }
    }
    onChange(newValue);
  };

  return (
    <div className="text-right flex flex-col gap-y-2">
      <div className={label ? 'flex flex-row justify-between' : 'hidden'}>
        <label
          htmlFor="text-input"
          className="text-base font-semibold flex flex-row gap-1"
        >
          <span>{label}</span>
          {required && <span className="text-red-500 text-xs">*</span>}
        </label>
        <p className="text-red-500 text-xs font-semibold">{error}</p>
      </div>
      <input
        id="text-input"
        className={
          className ||
          `bg-gray-50  mt-2 text-gray-900 w-full rounded-md border-2 border-gray-200 active:border-gray-300 hover:border-gray-300 ${
            disabled ? 'bg-gray-500 cursor-not-allowed' : ''
          }`
        }
        value={
          type === 'number' && !isNaN(value) && value !== ''
            ? value.toLocaleString('en-US')
            : (value ?? '')
        }
        onChange={handleChange}
        type={type}
        disabled={disabled}
        placeholder={placeholder}
      />
    </div>
  );
};

export default TextInput;
