'use client';

import Image from 'next/image';
import React, { useState } from 'react';

const ImageInput = ({
  acceptedFormats = ['jpg', 'png', 'pdf'],
  maxFileSize = 5 * 1024 * 1024, // 5MB
  maxFiles = 5,
  isGallery = false,
  onFileChange,
  disabled,
  className = ''
}) => {
  const [files, setFiles] = useState([]);

  const handleAddFiles = (event) => {
    const selectedFiles = Array.from(event.target.files);
    let newFiles = [...files];

    for (let file of selectedFiles) {
      const extension = file.name.split('.').pop().toLowerCase();
      if (!acceptedFormats.includes(extension)) {
        alert('فرمت فایل مجاز نیست!');
        continue;
      }

      if (file.size > maxFileSize) {
        alert('حجم فایل بیش از حد مجاز است!');
        continue;
      }

      if (newFiles.find((f) => f.name === file.name && f.size === file.size)) {
        alert('فایل تکراری مجاز نیست!');
        continue;
      }

      if (newFiles.length >= maxFiles) {
        alert(`حداکثر می‌توانید ${maxFiles} فایل آپلود کنید!`);
        break;
      }

      newFiles.push(file);
    }

    setFiles(newFiles);
    if (onFileChange) {
      onFileChange(newFiles);
    }
  };

  const handleRemoveFile = (index) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
    if (onFileChange) {
      onFileChange(updatedFiles);
    }
  };

  const handleDownloadFile = (file) => {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`w-full ${className}`}>
      <input
        type="file"
        onChange={handleAddFiles}
        multiple
        disabled={disabled}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {files.map((file, index) => {
          const urlPreview = file.type.includes('image')
            ? URL.createObjectURL(file)
            : null;

          return (
            <div
              key={file.name + file.size}
              style={{
                border: '1px solid gray',
                margin: '8px',
                padding: '8px',
                width: 'calc(25% - 16px)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button onClick={() => handleDownloadFile(file)}>دانلود</button>
                <button onClick={() => handleRemoveFile(index)}>حذف</button>
              </div>
              {urlPreview ? (
                <Image
                  src={urlPreview}
                  alt={file.name}
                  style={{ width: '100%', marginTop: '8px' }}
                />
              ) : (
                <div style={{ marginTop: '8px' }}>
                  فایل غیرتصویری: {file.type || 'نامشخص'}
                </div>
              )}
              <div style={{ marginTop: '8px' }}>{file.name}</div>

              {isGallery && file.type.includes('image') && (
                <button
                  style={{
                    marginTop: '8px',
                    background: 'lightblue',
                    width: '100%'
                  }}
                  onClick={() => alert('عکس به عنوان پیش‌فرض انتخاب شد!')}
                ></button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ImageInput;
