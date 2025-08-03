import Image from 'next/image';
import { useState } from 'react';
import { HiCloudUpload } from 'react-icons/hi';

const FileUploaderInput = ({
  label,
  acceptedFormats = 'image/svg+xml, image/png, image/jpeg, image/gif',
  maxSize = 800 * 400,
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
    <div className="">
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
      <div className="flex items-center justify-center w-full mt-2">
        <label
          htmlFor="dropzone-file"
          className="flex flex-col items-center justify-center w-full h-20 sm:h-44  border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {!selectedFile && (
              <>
                <HiCloudUpload
                  size={65}
                  className="hidden sm:block mb-4 text-gray-500"
                />
                <p className="mb-2 text-xs sm:text-sm text-gray-500 ">
                  <span className="font-semibold">برای آپلود کلیک کنید</span> یا
                  فایل را بکشید و رها کنید.
                </p>
                <p className="text-xs text-gray-500 ">
                  فرمت‌های قابل قبول: SVG, PNG, JPG یا GIF (حداکثر اندازه
                  800x400 پیکسل)
                </p>
              </>
            )}
            {fileError && (
              <p className="text-primary text-xs mt-1">{fileError}</p>
            )}
            {selectedFile && (
              <div className="mt-2">
                <p className="text-green-500 text-xs mt-1">
                  فایل انتخابی: {selectedFile.name}
                </p>
                <div className="mt-2">
                  <Image
                    src={URL.createObjectURL(selectedFile)}
                    alt="Preview"
                    className="max-w-full h-auto"
                    width={100} // Assuming a default width of 800 pixels
                    height={100} // Assuming a default width of 800 pixels
                  />
                </div>
              </div>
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
