import React from 'react';

const SingleOptionInput = ({
  value,
  onChange,
  placeholder,
  label,
  required,
  error,
  length,
  disabled,
  className = ''
}) => {
  return (
    <select
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      label={label}
      required={required}
      error={error}
      rows={length}
      disabled={disabled}
      className={
        className ||
        'bg-gray-50 mt-2 text-gray-900 w-full rounded-md border-2 border-gray-200 active:border-gray-300 hover:border-gray-300'
      }
    >
      <option value="">Select an option</option>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
    </select>
  );
};

export default SingleOptionInput; 