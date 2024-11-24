import { getProduct, handleInsertEditProduct } from '@/api/endpoint';
import FileUploaderInput from '@/components/input/FileUploaderInput';
import TextInput from '@/components/input/TextInput';
import BusinessSelect from '@/components/select/BusinessSelect';
import CategorySelect from '@/components/select/CategorySelect';
import ProductTypeSelect from '@/components/select/PorductTypeSelect';
import TextField from '@/components/textField/TextField';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

const DetailProductStep = forwardRef(
  ({ handleLoading, productId, handleProductId, handleStep }: any, ref) => {
    const [error, setError] = useState('');
    const [registerInfo, setRegisterInfo] = useState({
      businessID: null,
      categoryID: null,
      productType: null,
      productName: '',
      productMemo: ''
    });
    const [uploadedFile, setUploadedFile] = useState(null);

    useEffect(() => {
      (async () => {
        const productData = await getProduct({
          ProductID: productId
        });
        setRegisterInfo(productData);
      })();
    }, [productId]);

    const handleFileSelect = (file) => {
      setUploadedFile(file);
    };

    const updateInfo = (key, value) => {
      setError('');
      setRegisterInfo((prev) => ({
        ...prev,
        [key]: value
      }));
    };

    useImperativeHandle(ref, () => ({
      async handleInfo() {
        try {
          handleLoading(true);
          const res = await handleInsertEditProduct({
            BusinessID: registerInfo.businessID,
            CategoryID: registerInfo.categoryID,
            ProductType: registerInfo.productType,
            ProductName: registerInfo.productName,
            ProductMemo: registerInfo.productMemo
          });
          if (res?.error) {
            setError(res?.error.message);
          } else {
            setRegisterInfo(res);
            handleProductId(res.productId);
            handleStep(2);
          }
        } catch (error) {
          console.error('Error registering product:', error);
        } finally {
          handleLoading(false);
        }
      }
    }));

    return (
      <div className="flex-1 flex flex-col gap-y-4 mx-28">
        <p className="text-red-500">{error}</p>
        <BusinessSelect
          title="بیزینس"
          value={registerInfo.businessID}
          handleChangeValue={(value) => {
            console.log(value);
            updateInfo('businessID', value);
          }}
          required
        />
        <CategorySelect
          title="دسته بندی"
          id={registerInfo.categoryID}
          handleChangeValue={(value) => updateInfo('categoryID', value)}
          required
        />
        <ProductTypeSelect
          title="نوع"
          value={registerInfo.productType}
          handleChangeValue={(value) => updateInfo('productType', value)}
          required
        />
        <TextInput
          title="عنوان"
          value={registerInfo.productName}
          handleChangeValue={(value) => updateInfo('productName', value)}
          required
        />
        <TextField
          title="توضیحات"
          value={registerInfo.productMemo}
          handleChangeValue={(value) => updateInfo('productMemo', value)}
          required
        />
        <FileUploaderInput
          onFileSelect={handleFileSelect}
          title="تصاویر محصولات"
          required
        />
      </div>
    );
  }
);

export default DetailProductStep;
