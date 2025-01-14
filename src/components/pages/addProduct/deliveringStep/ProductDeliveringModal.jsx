import {
  getProductSupplyRange,
  handleProductSupplyRange
} from '@/api/endpoint';
import InputTypeBase from '@/components/base/input/InputTypeBase';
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

const ProductDelivering = ({
  open,
  handleRefetch,
  handleOpen,
  productId,
  productDelivering
}) => {
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: '',
      provincesArray: [],
      cityArray: [],
      placeArray: [],
      isDeleted: null,
      idSelected: null
    },
    validateOnChange: false,
    validateOnBlur: false,
    validationSchema: Yup.object({
      Count: Yup.number()
        .required('موجودی الزامی است')
        .min(1, 'موجودی باید حداقل 1 باشد'),
      OrginalPrice: Yup.number()
        .required('قیمت الزامی است')
        .min(0, 'قیمت باید مثبت باشد'),
      Price: Yup.number()
        .required('قیمت بدون تخفیف الزامی است')
        .min(0, 'قیمت بدون تخفیف باید مثبت باشد')
    }),
    onSubmit: async (values, { setSubmitting, setFieldError }) => {
      setLoading(true);
      try {
        const res = await getProductSupplyRange({
          ...values,
          IsDeleted: 0
        });
        if (res?.error) {
          setFieldError('general', res?.error.message);
        } else {
          handleRefetch();
        }
      } catch (error) {
        setFieldError('general', 'An unexpected error occurred.');
      } finally {
        setSubmitting(false);
        setLoading(true);
      }
    }
  });

  useEffect(() => {
    (async () => {
      const result = await handleProductSupplyRange({
        ProductID: productId || 430,
        actcode: 1,
        selectedID: productDelivering?.ID || null
      });
      setFilters(
        result?.filter(({ effectiveInPrice }) => effectiveInPrice === true)
      );
    })();
  }, []);

  useEffect(() => {
    if (productDelivering?.ID) {
      formik.setValues({
        ...formik.values,
        name: productDelivering.Name,
        provincesArray: productDelivering.provincesArray,
        cityArray: productDelivering.cityArray,
        placeArray: productDelivering.ProductDelivering,
        isDeleted: productDelivering.isDeleted,
        idSelected: productDelivering.idSelected
      });
    }
  }, [productDelivering]);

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
            title="نام محل عرضه"
            type="1"
            value={formik.values.name}
            handleChangeValue={(value) => formik.setFieldValue('name', value)}
            className="w-full"
            error={formik.errors.name}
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

export default ProductDelivering;
