import React from 'react';

const AmountInput = ({
  label,
  type,
  required,
  error,
  value,
  onChange,
  className = ''
}) => {
  const formattedValue = value
    ? new Intl.NumberFormat('en-US').format(value)
    : '';

  const handleChange = (e) => {
    const numericValue = e.target.value.replace(/[^\d]/g, '');
    onChange(+numericValue);
  };

  return (
    <div className={`text-right ${className} flex flex-col gap-y-2`}>
      <div className="flex flex-row justify-between">
        <label
          htmlFor="amount"
          className="text-base font-semibold flex flex-row gap-1"
        >
          <span>{label}</span>
          <span className="text-red-600">{required && '*'}</span>
        </label>
        <p className="text-red-600 text-xs">{error}</p>
      </div>
      <input
        id="amount"
        className={
          className ||
          'bg-gray-50 text-gray-900 w-full rounded-md border-2 border-gray-200 active:border-gray-300 hover:border-gray-300'
        }
        value={formattedValue}
        onChange={handleChange}
        type="tel"
      />
    </div>
  );
};

export default AmountInput;
