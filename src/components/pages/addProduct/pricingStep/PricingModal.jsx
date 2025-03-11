import { handleProductPricing } from '@/api/apis';
import FromCreator from '@/components/base/form/FromCreator';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import { useNotification } from '@/context/notificationContext';
import { updateFinalArrayByIds } from '@/utils/utils';
import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Typography
} from '@material-tailwind/react';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';

const PricingModal = ({
  open,
  id,
  handleRefetch,
  handleOpen,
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
    <Dialog
      open={open}
      handler={handleOpen}
      className="sm:w-[26rem] max-sm:w-11/12"
    >
      <form onSubmit={formik.handleSubmit}>
        <DialogHeader>
          <Typography variant="h5" className="text-gray-700 text-base">
            {`${productId ? 'ویرایش' : 'جدید'} قیمت گذاری`}
          </Typography>
        </DialogHeader>
        <DialogBody divider className="grid place-items-center gap-4 h-auto">
          {formik.errors.general && (
            <p className="text-primary text-xs">{formik.errors.general}</p>
          )}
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
        </DialogBody>
        <DialogFooter className="space-x-2 gap-4">
          <Button
            variant="text"
            className="border-2 border-primary text-primary"
            onClick={() => handleOpen(false)}
          >
            بستن
          </Button>
          <Button
            type="submit"
            className="bg-primary disabled:bg-gray-600"
            disabled={formik.isSubmitting && formik.errors.length}
            loading={formik.isSubmitting}
          >
            ثبت
          </Button>
        </DialogFooter>
      </form>
    </Dialog>
  );
};

export default PricingModal;
