import { getFilters } from '@/api/apis';
import FromCreator from '@/components/base/form/FromCreator';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import useFetch from '@/hooks/useFetch';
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
  handleRefetch,
  handleOpen,
  productId,
  productPricing
}) => {
  const [loading, setLoading] = useState(false);
  const { data: filters } = useFetch(getFilters, {
    productId: 527
  });

  console.log(filters);

  const formik = useFormik({
    initialValues: {
      id: null,
      ProductId: productId,
      arrayParameterId: '[]',
      accountProductCode: '',
      count: '',
      businessID: 1,
      originalPrice: '',
      price: '',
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
      console.log(values);
      // setLoading(true);
      // try {
      //   const res = await handleProductPricing({
      //     ...values,
      //     id: 0
      //   });
      //   if (res?.error) {
      //     setFieldError('general', res?.error.message);
      //   } else {
      //     handleRefetch();
      //   }
      // } catch (error) {
      //   setFieldError('general', 'An unexpected error occurred.');
      // } finally {
      //   setSubmitting(false);
      //   setLoading(true);
      // }
    }
  });

  useEffect(() => {
    if (productPricing?.id) {
      formik.setValues({
        ...formik.values,
        IdSelected: productPricing.id,
        originalPrice: productPricing.originalPrice,
        price: productPricing.price,
        accountProductCode: productPricing.accountProductCode,
        count: productPricing.count
      });
    }
  }, [productPricing]);

  const updateInfo = (formId, paramID) => {
    formik.setFieldValue('accountProductCode', (prev) => {
      const parsedArray = JSON.parse(prev);
      const updatedArray = parsedArray.includes(paramID)
        ? parsedArray.filter((id) => id !== paramID)
        : [...parsedArray, paramID];
      return JSON.stringify(updatedArray);
    });
  };

  return (
    <Dialog
      open={open}
      handler={() => handleOpen(false)}
      className="sm:w-[26rem] max-sm:w-11/12"
    >
      <form onSubmit={formik.handleSubmit}>
        <DialogHeader>
          <Typography variant="h5" className="text-gray-700 text-base">
            {productId ? 'ویرایش قیمت گذاری' : 'ثبت قیمت گذاری جدید'}
          </Typography>
        </DialogHeader>
        <DialogBody divider className="grid place-items-center gap-4 h-auto">
          {formik.errors.general && (
            <p className="text-primary text-xs">{formik.errors.general}</p>
          )}
          <InputTypeBase
            label="کد محصول"
            type="text"
            value={formik.values.accountProductCode}
            onChange={(e) =>
              formik.setFieldValue('accountProductCode', e.target.value)
            }
            className="w-full"
            error={formik.errors.accountProductCode}
          />
          {!productPricing?.id && (
            <FromCreator
              info={formik.values.accountProductCode}
              parameters={filters?.filter(
                ({ effectiveInPrice }) => effectiveInPrice === true
              )}
              handleInfo={updateInfo}
            />
          )}
          <InputTypeBase
            label="موجودی"
            type="number"
            value={formik.values.count}
            onChange={(e) => formik.setFieldValue('count', e.target.value)}
            className="w-full"
            error={formik.errors.count}
            required
          />
          <InputTypeBase
            label="قیمت"
            type="number"
            e={formik.values.originalPrice}
            onChange={(e) =>
              formik.setFieldValue('originalPrice', e.target.value)
            }
            className="w-full"
            error={formik.errors.originalPrice}
            required
          />
          <InputTypeBase
            label="قیمت بدون تخفیف"
            type="number"
            e={formik.values.price}
            onChange={(e) => formik.setFieldValue('price', e.targe.value)}
            className="w-full"
            error={formik.errors.price}
            required
          />
        </DialogBody>
        <DialogFooter className="space-x-2 gap-4">
          <Button
            variant="text"
            className="border-2 border-primary text-primary"
            loading={loading}
            onClick={() => handleOpen(false)}
          >
            بستن
          </Button>
          <Button
            type="submit"
            className="bg-primary disabled:bg-gray-600"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? 'در حال ثبت...' : 'ثبت'}
          </Button>
        </DialogFooter>
      </form>
    </Dialog>
  );
};

export default PricingModal;
