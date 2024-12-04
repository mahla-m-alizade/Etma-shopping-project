import {
  getProductParameter,
  handleInsertEditProductPricing
} from '@/api/endpoint';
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
import FromCreator from '../form/FromCreator';
import TextInput from '../input/TextInput';

const PricingProductModal = ({
  open,
  handleRefetch,
  handleOpen,
  productId,
  productPricing
}) => {
  const [filters, setFilters] = useState();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      ID: null,
      ProductId: productId || 430,
      OrginalPrice: '',
      Price: '',
      ArrayParametrID: '[]',
      AccountProductCode: '',
      Count: '',
      BusinessID: 1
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
        const res = await handleInsertEditProductPricing({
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
      const result = await getProductParameter({
        ProductID: productId || 430,
        actcode: 1,
        selectedID: productPricing?.ID || null
      });
      setFilters(
        result?.filter(({ effectiveInPrice }) => effectiveInPrice === true)
      );
    })();
  }, []);

  console.log(formik.values);

  useEffect(() => {
    if (productPricing?.ID) {
      formik.setValues({
        ...formik.values,
        IdSelected: productPricing.ID,
        OrginalPrice: productPricing.OrginalPrice,
        Price: productPricing.Price,
        AccountProductCode: productPricing.AccountProductCode,
        Count: productPricing.Count
      });
    }
  }, [productPricing]);

  const updateInfo = (formId, paramID) => {
    formik.setFieldValue('ArrayParametrID', (prev) => {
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
            <p className="text-red-500 text-xs">{formik.errors.general}</p>
          )}
          <TextInput
            title="کد محصول"
            value={formik.values.AccountProductCode}
            handleChangeValue={(value) =>
              formik.setFieldValue('AccountProductCode', value)
            }
            className="w-full"
            error={formik.errors.AccountProductCode}
          />
          {!productPricing?.ID && (
            <FromCreator
              info={formik.values.ArrayParametrID}
              parameters={filters}
              handleInfo={updateInfo}
            />
          )}
          <TextInput
            title="موجودی"
            value={formik.values.Count}
            handleChangeValue={(value) => formik.setFieldValue('Count', value)}
            className="w-full"
            error={formik.errors.Count}
            required
          />
          <TextInput
            title="قیمت"
            value={formik.values.OrginalPrice}
            handleChangeValue={(value) =>
              formik.setFieldValue('OrginalPrice', value)
            }
            className="w-full"
            error={formik.errors.OrginalPrice}
            required
          />
          <TextInput
            title="قیمت بدون تخفیف"
            value={formik.values.Price}
            handleChangeValue={(value) => formik.setFieldValue('Price', value)}
            className="w-full"
            error={formik.errors.Price}
            required
          />
        </DialogBody>
        <DialogFooter className="space-x-2 gap-4">
          <Button
            variant="text"
            className="border-2 border-cyan-700 text-cyan-700"
            loading={loading}
            onClick={() => handleOpen(false)}
          >
            بستن
          </Button>
          <Button
            type="submit"
            className="bg-cyan-700 disabled:bg-gray-600"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? 'در حال ثبت...' : 'ثبت'}
          </Button>
        </DialogFooter>
      </form>
    </Dialog>
  );
};

export default PricingProductModal;
