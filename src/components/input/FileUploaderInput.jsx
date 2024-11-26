import { useState } from 'react';

const FileUploaderInput = ({
  title,
  acceptedFormats = 'image/svg+xml, image/png, image/jpeg, image/gif',
  maxSize = 800 * 400, // 800x400 pixels
  onFileSelect,
  required
}) => {
  const [fileError, setFileError] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > maxSize) {
      setFileError('File size exceeds the allowed limit.');
      setSelectedFile(null);
      return;
    }

    setFileError(null);
    setSelectedFile(file);
    if (onFileSelect) onFileSelect(file);
  };

  return (
    <div>
      <div className="text-right">
        <label
          htmlFor="file"
          className="text-sm font-semibold text-gray-900 w-full flex flex-row gap-1"
        >
          <span>{title}</span>
          <span className="text-red-500">{required && '*'}</span>
        </label>
      </div>
      <div className="flex items-center justify-center w-full mt-2">
        <label
          htmlFor="dropzone-file"
          className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg
              className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 16"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
              />
            </svg>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="font-semibold">برای آپلود کلیک کنید</span> یا
              فایل را بکشید و رها کنید.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              فرمت‌های قابل قبول: SVG, PNG, JPG یا GIF (حداکثر اندازه 800x400
              پیکسل)
            </p>
            {fileError && (
              <p className="text-red-500 text-xs mt-1">{fileError}</p>
            )}
            {selectedFile && (
              <p className="text-green-500 text-xs mt-1">
                فایل انتخابی: {selectedFile.name}
              </p>
            )}
          </div>
          <input
            id="dropzone-file"
            type="file"
            className="hidden"
            accept={acceptedFormats}
            onChange={handleFileChange}
          />
        </label>
      </div>
    </div>
  );
};

export default FileUploaderInput;
