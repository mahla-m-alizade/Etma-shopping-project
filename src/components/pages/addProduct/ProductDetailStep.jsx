import { getProduct, handleInsertEditProduct, handleProduct } from '@/api/endpoint';
import FileUploaderInput from '@/components/base/input/FileUploaderInput';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import TextField from '@/components/base/input/TextField';
import BusinessSelect from '@/components/base/select/BusinessSelect';
import CategorySelect from '@/components/base/select/CategorySelect';
import ProductTypeSelect from '@/components/base/select/PorductTypeSelect';
import { useFormik } from 'formik';
import { forwardRef, useEffect, useImperativeHandle } from 'react';
import * as Yup from 'yup';

const ProductDetailStep = forwardRef(
  (
    { handleLoading, productId, handleProductId, handleBusinessId, handleStep },
    ref
  ) => {
    const formik = useFormik({
      initialValues: {
        businessID: '',
        categoryID: '',
        productType: '',
        productName: '',
        productMemo: '',
        uploadedFile: null
      },
      validationSchema: Yup.object({
        businessID: Yup.string().required('کسب و کار الزامی است'),
        categoryID: Yup.string().required('دسته بندی الزامی است'),
        productType: Yup.string().required('نوع الزامی است'),
        productName: Yup.string().required('عنوان الزامی است'),
        productMemo: Yup.string().required('توضیحات الزامی است')
      }),
      validateOnChange: false,
      validateOnBlur: false,
      onSubmit: async (values) => {
        handleLoading(true);
        try {
          const res = await handleProduct(values);
          if (res?.error) {
            formik.setFieldError('general', res.error.message);
          } else {
            formik.resetForm();
            handleProductId(res.result[0].ProductID);
            handleStep(2);
          }
        } catch (error) {
          console.error('Error registering product:', error);
        } finally {
          handleLoading(false);
        }
      }
    });

    useEffect(() => {
      if (!productId) return;
      (async () => {
        const productData = await getProduct({ ProductID: productId });
        formik.setValues(productData);
      })();
    }, [productId]);

    useImperativeHandle(ref, () => ({
      handleInfo: formik.handleSubmit
    }));

    const handleFileSelect = (file) =>
      formik.setFieldValue('uploadedFile', file);

    return (
      <div className="flex-1">
        <div className="flex flex-1 justify-center align-middle h-full w-full">
          <form
            onSubmit={formik.handleSubmit}
            className="flex-1 flex flex-col gap-y-4 mx-28"
          >
            {formik.errors.general && (
              <p className="text-red-500 text-xs">{formik.errors.general}</p>
            )}
            <BusinessSelect
              title="کسب و کار"
              value={formik.values.businessID}
              handleChangeValue={(value) => {
                formik.setFieldValue('businessID', value);
                handleBusinessId(value);
              }}
              error={formik.errors.businessID}
              required
            />
            <CategorySelect
              title="دسته بندی"
              error={formik.errors.categoryID}
              id={formik.values.categoryID}
              businessID={formik.values.businessID}
              handleChangeValue={(value) =>
                formik.setFieldValue('categoryID', value)
              }
              required
            />
            <ProductTypeSelect
              title="نوع"
              value={formik.values.productType}
              error={formik.errors.productType}
              handleChangeValue={(value) =>
                formik.setFieldValue('productType', value)
              }
              required
            />
            <InputTypeBase
              label="عنوان"
              type="1"
              value={formik.values.productName}
              error={formik.errors.productName}
              handleChangeValue={(value) =>
                formik.setFieldValue('productName', value)
              }
              required
            />
            <TextField
              label="توضیحات"
              value={formik.values.productMemo}
              error={formik.errors.productMemo}
              handleChangeValue={(value) =>
                formik.setFieldValue('productMemo', value)
              }
              required
            />
            <FileUploaderInput
              onFileSelect={handleFileSelect}
              title="تصاویر محصولات"
              required
            />
          </form>
        </div>
      </div>
    );
  }
);

export default ProductDetailStep;
