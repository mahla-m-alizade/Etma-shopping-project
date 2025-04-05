import React from 'react';
import AddressSelect from '../select/AddressSelect';
import SendingMethodSelect from '../select/SendingMethodSelect';
import SupplyRangeSelect from '../select/SupplyRangeSelect';
import AmountInput from './AmountInput';
import PhoneNumberInput from './PhonenumberInput';
import TextField from './TextField';
import TextInput from './TextInput';
import InputCheckbox from './InputCheckbox';

const InputTypeBase = ({
  value,
  onChange = () => {},
  placeholder,
  title,
  label,
  required,
  type,
  onBlur,
  error,
  length,
  acceptedFormats,
  maxSize,
  onFileSelect,
  disabled,
  className = ''
}) => {
  const renderInput = () => {
    switch (type) {
      case 'text':
        return (
          <TextInput
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            disabled={disabled}
            className={className}
          />
        );
      case 'langText':
        return (
          <TextField
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            value={value}
            rows={length}
            disabled={disabled}
            className={className}
          />
        );
      case 'number':
        return (
          <TextInput
            type="tel"
            value={+value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            value={value}
            rows={length}
            className={className}
          />
        );
      case 'amount':
        return (
          <AmountInput
            type="tel"
            value={+value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            value={value}
            rows={length}
            disabled={disabled}
            className={className}
          />
        );
      case 'date':
        return (
          <TextField
            type="date"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            value={value}
            rows={length}
            disabled={disabled}
            className={className}
          />
        );
      case 'color':
        return (
          <ColorFilter
            type="color"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            value={value}
            rows={length}
            disabled={disabled}
            className={className}
          />
        );
      case 'option':
        return (
          <select
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            value={value}
            rows={length}
            disabled={disabled}
            className={className || "bg-gray-50 mt-2 text-gray-900 w-full rounded-md border-2 border-gray-200 active:border-gray-300 hover:border-gray-300"}
          >
            <option value="">Select an option</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
        );
      case 'MultipleOption':
        return (
          <div className={className || "flex flex-col space-y-2"}>
            {['Option 1', 'Option 2', 'Option 3'].map((opt, index) => (
              <label key={index} className="inline-flex items-center">
                <input
                  type="checkbox"
                  value={opt}
                  checked={value.includes(opt)}
                  onChange={(e) => {
                    const selected = [...value];
                    if (e.target.checked) {
                      selected.push(opt);
                    } else {
                      const idx = selected.indexOf(opt);
                      if (idx > -1) selected.splice(idx, 1);
                    }
                    onChange(selected);
                  }}
                  className="form-checkbox h-5 w-5 text-blue-600"
                />
                <span className="ml-2 text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <InputCheckbox
            title={title}
            value={value}
            checked={checked}
            onChange={onChange}
            onBlur={onBlur}
            label={label}
          />
        );
      case 'image':
        return (
          <input
            type="file"
            accept="image/*"
            onChange={onChange}
            type={'number'}
            value={value}
            label={label}
            required={required}
            error={error}
            acceptedFormats={acceptedFormats}
            maxSize={maxSize}
            onFileSelect={onFileSelect}
            disabled={disabled}
            className={`w-full ${className}`}
          />
        );
      case 'video':
        return (
          <input
            type="file"
            accept="video/*"
            onChange={onChange}
            type={'number'}
            value={value}
            label={label}
            required={required}
            error={error}
            acceptedFormats={acceptedFormats}
            maxSize={maxSize}
            onFileSelect={onFileSelect}
            disabled={disabled}
            className={`w-full ${className}`}
          />
        );
      case 'audio':
        return (
          <input
            type="file"
            accept="audio/*"
            onChange={onChange}
            type={'number'}
            value={value}
            label={label}
            required={required}
            error={error}
            acceptedFormats={acceptedFormats}
            maxSize={maxSize}
            onFileSelect={onFileSelect}
            disabled={disabled}
            className={`w-full ${className}`}
          />
        );
      case 'phoneNumber':
        return (
          <PhoneNumberInput
            type="file"
            accept="audio/*"
            type={'number'}
            value={value}
            onChange={onChange}
            label={label}
            required={required}
            error={error}
            value={value}
            disabled={disabled}
            className={className}
          />
        );
      case 'file':
        return (
          <PhoneNumberInput
            type="file"
            accept="audio/*"
            type={'number'}
            value={value}
            onChange={onChange}
            label={label}
            required={required}
            error={error}
            disabled={disabled}
            className={className}
          />
        );
      case 'address':
        return (
          <AddressSelect
            id={value}
            onChange={onChange}
            type={type}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            disabled={disabled}
            className={className}
          />
        );
      case 'sending-method':
        return (
          <SendingMethodSelect
            id={value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            disabled={disabled}
            className={className}
          />
        );
      case 'supply-range':
        return (
          <SupplyRangeSelect
            id={value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            disabled={disabled}
            className={className}
          />
        );
      default:
        return <div>Unsupported input type</div>;
    }
  };

  return <div className="w-full">{renderInput()}</div>;
};

export default InputTypeBase;
