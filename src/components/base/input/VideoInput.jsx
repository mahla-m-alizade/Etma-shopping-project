import React from 'react';

const VideoInput = ({
  value,
  onChange,
  label,
  required,
  error,
  acceptedFormats,
  maxSize,
  onFileSelect,
  disabled,
  className = ''
}) => {
  return (
    <input
      type="file"
      accept="video/*"
      onChange={onChange}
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
};

export default VideoInput;
