import { handleProductSendingMethod } from '@/api/apis';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import ButtonLoader from '@/components/base/loaders/ButtonLoader';
import Modal from '@/components/base/modal/Modal';
import { useNotification } from '@/context/notificationContext';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';

const DeliveringModal = ({
  sendingMethodProduct,
  open,
  setOpen,
  id,
  refetch,
  productId,
  businessId
}) => {
  console.log(id);
  const [loading, setLoading] = useState(false);
  const { setError, setText } = useNotification();

  const formik = useFormik({
    initialValues: {
      addressId: null,
      sendingMethodId: null,
      supplyRangeId: null,
      periodSending: null,
      cost: null
    },
    onSubmit: async (values) => {
      setLoading(true);
      const res = await handleProductSendingMethod({
        ...values,
        productId,
        businessId,
        id
      });
      if (res[0]?.Status === 1) {
        setOpen(false);
        refetch();
        setText(res[0]?.Meesage);
      } else {
        setError(res[0]?.Meesage);
      }
      setLoading(false);
    }
  });
  useEffect(() => {
    formik.resetForm();
    if (sendingMethodProduct) {
      const { addressId, sendingMethodId, supplyRangeId, periodSending, cost } =
        sendingMethodProduct;
      formik.setValues({
        addressId,
        sendingMethodId,
        supplyRangeId,
        periodSending,
        cost
      });
    }
  }, [id]);

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={`${id ? 'ثبت' : 'ویرایش'} روش ارسال`}
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col w-full gap-4"
      >
        <InputTypeBase
          label="آدرس"
          name="addressId"
          type="address"
          value={formik.values.addressId}
          onChange={(value) => formik.setFieldValue('addressId', value)}
          onBlur={formik.handleBlur}
          error={
            formik.touched.addressId && formik.errors.addressId
              ? formik.errors.addressId
              : ''
          }
          required
        />
        <InputTypeBase
          label="روش ارسال"
          name="sendingMethodId"
          type="sending-method"
          value={formik.values.sendingMethodId}
          onChange={(value) => formik.setFieldValue('sendingMethodId', value)}
          onBlur={formik.handleBlur}
          error={
            formik.touched.sendingMethodId && formik.errors.sendingMethodId
              ? formik.errors.sendingMethodId
              : ''
          }
          required
        />
        <InputTypeBase
          label="محدوده عرضه"
          name="supplyRangeId"
          type="supply-range"
          value={formik.values.supplyRangeId}
          onChange={(value) => formik.setFieldValue('supplyRangeId', value)}
          onBlur={formik.handleBlur}
          error={
            formik.touched.supplyRangeId && formik.errors.supplyRangeId
              ? formik.errors.supplyRangeId
              : ''
          }
          required
        />
        <InputTypeBase
          label="قیمت"
          name="cost"
          type="amount"
          value={formik.values.cost}
          onChange={(value) => formik.setFieldValue('cost', +value)}
          onBlur={formik.handleBlur}
          error={
            formik.touched.name && formik.errors.name ? formik.errors.name : ''
          }
          required
        />
        <InputTypeBase
          label="مدت زمان ارسال"
          name="periodSending"
          type="number"
          value={formik.values.periodSending}
          onChange={(value) => formik.setFieldValue('periodSending', +value)}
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
