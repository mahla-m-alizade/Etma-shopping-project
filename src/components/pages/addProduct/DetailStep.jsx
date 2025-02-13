import { getProduct, handleProduct } from '@/api/apis';
import FileUploaderInput from '@/components/base/input/FileUploaderInput';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import BusinessSelect from '@/components/base/select/BusinessSelect';
import CategorySelect from '@/components/base/select/CategorySelect';
import ProductTypeSelect from '@/components/base/select/PorductTypeSelect';
import { useFormik } from 'formik';
import { forwardRef, useEffect, useImperativeHandle } from 'react';
import * as Yup from 'yup';

const DetailStep = forwardRef(
  (
    { handleLoading, productId, handleProductId, handleBusinessId, handleStep },
    ref
  ) => {
    const formik = useFormik({
      initialValues: {
        businessId: null,
        categoryId: null,
        productType: null,
        productName: null,
        productMemo: null,
        uploadedFile: null
      },
      validationSchema: Yup.object({
        businessId: Yup.string().required('کسب و کار الزامی است'),
        categoryId: Yup.string().required('دسته بندی الزامی است'),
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
          if (res.result[0].Status) {
            formik.resetForm();
            handleProductId(res.result[0].ProductID);
            handleStep(2);
          } else {
            formik.setFieldError('general', res.error.message || '');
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
            className="flex-1 flex flex-col gap-y-4"
          >
            {formik.errors.general && (
              <p className="text-red-500 text-xs">{formik.errors.general}</p>
            )}
            <BusinessSelect
              title="کسب و کار"
              businessId={formik.values.businessId}
              onChange={(value) => {
                formik.setFieldValue('businessId', value);
                handleBusinessId(value);
              }}
              error={formik.errors.businessId}
              required
            />
            <CategorySelect
              title="دسته بندی"
              error={
                formik.errors.categoryId ||
                (!formik.values.businessId &&
                  'ابتدا کسب و کار را تعیین کنید.')
              }
              id={formik.values.categoryId}
              businessId={formik.values.businessId}
              onChange={(value) => formik.setFieldValue('categoryId', value)}
              required
              disabled={!formik.values.businessId}
            />
            <ProductTypeSelect
              title="نوع"
              value={formik.values.productType}
              error={formik.errors.productType}
              onChange={(id) => formik.setFieldValue('productType', id)}
              required
              disabled={!formik.values.categoryId}
            />
            <InputTypeBase
              label="نام"
              type="text"
              value={formik.values.productName}
              error={formik.errors.productName}
              onChange={(e) =>
                formik.setFieldValue('productName', e.target.value)
              }
              required
            />
            <InputTypeBase
              label="توضیحات"
              type="langText"
              value={formik.values.productMemo}
              error={formik.errors.productMemo}
              onChange={(e) =>
                formik.setFieldValue('productMemo', e.target.value)
              }
              required
            />
            <FileUploaderInput
              onFileSelect={handleFileSelect}
              label="تصاویر محصولات"
              required
            />
          </form>
        </div>
      </div>
    );
  }
);

export default DetailStep;
