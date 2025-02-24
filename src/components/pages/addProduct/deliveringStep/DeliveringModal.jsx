import { handleProductSendingMethod } from '@/api/apis';
import TextInput from '@/components/base/input/TextInput';
import ButtonLoader from '@/components/base/loaders/ButtonLoader';
import Modal from '@/components/base/modal/Modal';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';

const DeliveringModal = ({
  prevData,
  open,
  setOpen,
  id,
  refetch,
  productId,
  businessId
}) => {
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: '',
      periodSending: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().required('نام الزامی است'),
      periodSending: Yup.number()
        .required('مدت زمان ارسال الزامی است')
        .positive('باید مقدار مثبت باشد')
    }),
    onSubmit: async (values) => {
      setLoading(true);
      const res = await handleProductSendingMethod({
        ...values,
        id,
        productId,
        businessId
      });
      if (res[0]?.Status === 1) {
        setOpen(false);
        refetch();
      }
      setLoading(false);
    }
  });

  useEffect(() => {
    if (prevData) {
      formik.setValues({
        name: prevData?.name || '',
        periodSending: prevData?.periodSending || ''
      });
    }
  }, [prevData]);

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={`${id ? 'ثبت' : 'ویرایش'} محدوده عرضه`}
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col w-full gap-4"
      >
        <TextInput
          label="قیمت"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.name && formik.errors.name ? formik.errors.name : ''
          }
          required
        />
        <TextInput
          label="مدت زمان ارسال"
          name="periodSending"
          type="number"
          value={formik.values.periodSending}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.periodSending && formik.errors.periodSending
              ? formik.errors.periodSending
              : ''
          }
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

export default DeliveringModal;
