import FileUploaderInput from '@/components/input/FileUploaderInput';
import TextInput from '@/components/input/TextInput';
import BusinessSelect from '@/components/select/BusinessSelect';
import CategorySelect from '@/components/select/CategorySelect';
import ProductTypeSelect from '@/components/select/PorductTypeSelect';
import TextField from '@/components/textField/TextField';
import { useState } from 'react';

const DetailProductStep = ({ formInfo, handleRegisterFrom, error }) => {
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileSelect = (file) => {
    setUploadedFile(file);
  };

  return (
    <div className="flex-1 flex flex-col gap-y-4 mx-28">
      <p className="text-red-500">{error}</p>
      <BusinessSelect
        title="بیزینس"
        value={formInfo.businessID}
        handleChangeValue={(value) => {
          console.log(value);
          handleRegisterFrom('businessID', value);
        }}
        required
      />
      <CategorySelect
        title="دسته بندی"
        id={formInfo.categoryID}
        handleChangeValue={(value) => handleRegisterFrom('categoryID', value)}
        required
      />
      <ProductTypeSelect
        title="نوع"
        value={formInfo.productType}
        handleChangeValue={(value) => handleRegisterFrom('productType', value)}
        required
      />
      <TextInput
        title="عنوان"
        value={formInfo.productName}
        handleChangeValue={(value) => handleRegisterFrom('productName', value)}
        required
      />
      <TextField
        title="توضیحات"
        value={formInfo.productMemo}
        handleChangeValue={(value) => handleRegisterFrom('productMemo', value)}
        required
      />
      <FileUploaderInput
        onFileSelect={handleFileSelect}
        title="تصاویر محصولات"
        required
      />
    </div>
  );
};

export default DetailProductStep;
