import { useState } from 'react';
import { HiCloudUpload } from 'react-icons/hi';

const DocumentUploaderInput = ({
  label,
  onFileSelect,
  error = '',
  required = false,
  disabled = false
}) => {
  const [fileError, setFileError] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setFileError('فقط فایل PDF قابل قبول است.');
      setSelectedFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      // 5MB limit
      setFileError('حجم فایل نباید بیشتر از 5 مگابایت باشد.');
      setSelectedFile(null);
      return;
    }

    setFileError(null);
    setSelectedFile(file);
    if (onFileSelect) onFileSelect(file);
  };

  return (
    <div className="">
      <div className="flex flex-row justify-between">
        <label
          htmlFor="document-upload"
          className="text-base font-semibold text-gray-900 flex flex-row gap-1"
        >
          <span>{label}</span>
          {required && <span className="text-red-500 text-xs">*</span>}
        </label>
        <p className="text-red-500 text-xs font-semibold">{error}</p>
      </div>
      <div className="flex items-center justify-center w-full mt-2">
        <label
          htmlFor="document-upload"
          className="flex flex-col items-center justify-center w-full h-20 sm:h-44 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <HiCloudUpload
              size={65}
              className="hidden sm:block mb-4 text-gray-500"
            />
            <p className="mb-2 text-xs sm:text-sm text-gray-500">
              <span className="font-semibold">برای آپلود کلیک کنید</span> یا
              فایل را بکشید و رها کنید.
            </p>
            <p className="text-xs text-gray-500">
              فقط فایل PDF (حداکثر حجم 5 مگابایت)
            </p>
            {fileError && (
              <p className="text-primary text-xs mt-1">{fileError}</p>
            )}
            {selectedFile && (
              <p className="text-green-500 text-xs mt-1">
                فایل انتخابی: {selectedFile.name}
              </p>
            )}
          </div>
          <input
            id="document-upload"
            type="file"
            className="hidden"
            accept="application/pdf"
            onChange={handleFileChange}
            disabled={disabled}
          />
        </label>
      </div>
    </div>
  );
};

export default DocumentUploaderInput;
