import { handleProductPricing } from '@/api/apis';
import FromCreator from '@/components/base/form/FromCreator';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import Modal from '@/components/base/modal/Modal';
import { useNotification } from '@/context/notificationContext';
import { updateFinalArrayByIds } from '@/utils/utils';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';

const PricingModal = ({
  open,
  setOpen,
  id,
  handleRefetch,
  productId,
  businessId,
  productPricing
}) => {
  const [loading, setLoading] = useState(false);
  const { setText, setError } = useNotification();

  const formik = useFormik({
    initialValues: {
      id: null,
      productId,
      parameters: [],
      code: '',
      count: '',
      businessId: 1,
      originalPrice: '',
      price: '',
      memo: ''
    },
    validateOnChange: false,
    validateOnBlur: false,
    validationSchema: Yup.object({
      count: Yup.number()
        .required('موجودی الزامی است')
        .min(1, 'موجودی باید حداقل 1 باشد'),
      originalPrice: Yup.number()
        .required('قیمت الزامی است')
        .min(0, 'قیمت باید مثبت باشد'),
      price: Yup.number()
        .required('قیمت بدون تخفیف الزامی است')
        .min(0, 'قیمت بدون تخفیف باید مثبت باشد')
    }),
    onSubmit: async (values, { setSubmitting, setFieldError }) => {
      setLoading(true);
      try {
        const res = await handleProductPricing({
          ...values
        });
        if (res.result[0].Status) {
          setText(res.result[0].Meesage);
          handleOpen(false);
          handleRefetch();
        } else {
          setError(res.result[0].Meesage);
        }
      } catch (error) {
        setFieldError('general', 'An unexpected error occurred.');
      } finally {
        setSubmitting(false);
        setLoading(false);
      }
    }
  });

  useEffect(() => {
    formik.resetForm();
    if (productPricing?.ID) {
      const {
        ID,
        ProductId,
        ArrayParametrID,
        Count,
        OrginalPrice,
        Price,
        ArrayParametrName,
        AccountProductCode,
        AccountMemo
      } = productPricing;
      formik.setValues({
        id: ID,
        parameters: JSON.parse(ArrayParametrID),
        code: AccountProductCode,
        count: Count,
        originalPrice: OrginalPrice,
        price: Price,
        memo: AccountMemo,
        productId: businessId,
        businessId: businessId
      });
    }
  }, [id]);

  const handleChangeParameter = ({ values, id }) => {
    const ids = values.map(({ id }) => +id);
    const prev = formik.values.parameters;
    const updatedValue = updateFinalArrayByIds({ ids, id, prev });
    formik.setFieldValue('parameters', updatedValue);
  };

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={`${id ? 'ثبت' : 'ویرایش'} روش ارسال`}
    >
      {formik.errors.general && (
        <p className="text-primary text-xs">{formik.errors.general}</p>
      )}
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col w-full gap-4"
      >
        <InputTypeBase
          label="کد محصول"
          type="text"
          value={formik.values.code}
          onChange={(value) => formik.setFieldValue('code', value)}
          className="w-full"
          error={formik.errors.code}
        />
        {!productPricing?.id && (
          <FromCreator
            onChange={handleChangeParameter}
            isEffectiveInPrice={true}
            productId={productId}
          />
        )}
        <InputTypeBase
          label="موجودی"
          type="amount"
          value={formik.values.count}
          onChange={(value) => formik.setFieldValue('count', value)}
          className="w-full"
          error={formik.errors.count}
          required
        />
        <InputTypeBase
          label="قیمت"
          type="amount"
          value={formik.values.originalPrice}
          onChange={(value) => formik.setFieldValue('originalPrice', value)}
          className="w-full"
          error={formik.errors.originalPrice}
          required
        />
        <InputTypeBase
          label="قیمت بدون تخفیف"
          type="amount"
          value={formik.values.price}
          onChange={(value) => formik.setFieldValue('price', value)}
          className="w-full"
          error={formik.errors.price}
          required
        />
        <InputTypeBase
          label="توضیحات"
          type="langText"
          value={formik.values.memo}
          error={formik.errors.memo}
          onChange={(value) => formik.setFieldValue('memo', value)}
          required
        />
        <div className={`mt-8 sm:mt-6 w-full`}>
          <button
            type="submit"
            className="inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary"
            disabled={loading}
          >
            {loading ? <ButtonLoader /> : `${id ? 'ثبت' : 'ویرایش'}`}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default PricingModal;
