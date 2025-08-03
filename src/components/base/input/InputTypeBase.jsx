import React from 'react';
import AddressSelect from '../select/AddressSelect';
import SendingMethodSelect from '../select/SendingMethodSelect';
import SupplyRangeSelect from '../select/SupplyRangeSelect';
import AmountInput from './AmountInput';
import AudioInput from './AudioInput';
import ColorFilter from '../filters/ColorFilter';
import ImageInput from './ImageInput';
import InputCheckbox from './InputCheckbox';
import MultipleOptionInput from './MultipleOptionInput';
import PhoneNumberInput from './PhoneNumberInput';
import SingleOptionInput from './SingleOptionInput';
import TextField from './TextField';
import TextInput from './TextInput';
import VideoInput from './VideoInput';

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
  className = '',
  checked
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
          <SingleOptionInput
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            label={label}
            required={required}
            error={error}
            length={length}
            disabled={disabled}
            className={className}
          />
        );
      case 'MultipleOption':
        return (
          <MultipleOptionInput
            value={value}
            onChange={onChange}
            className={className}
          />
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
          <ImageInput
            value={value}
            onChange={onChange}
            label={label}
            required={required}
            error={error}
            acceptedFormats={acceptedFormats}
            maxSize={maxSize}
            onFileSelect={onFileSelect}
            disabled={disabled}
            className={className}
          />
        );
      case 'video':
        return (
          <VideoInput
            value={value}
            onChange={onChange}
            label={label}
            required={required}
            error={error}
            acceptedFormats={acceptedFormats}
            maxSize={maxSize}
            onFileSelect={onFileSelect}
            disabled={disabled}
            className={className}
          />
        );
      case 'audio':
        return (
          <AudioInput
            value={value}
            onChange={onChange}
            label={label}
            required={required}
            error={error}
            acceptedFormats={acceptedFormats}
            maxSize={maxSize}
            onFileSelect={onFileSelect}
            disabled={disabled}
            className={className}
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
