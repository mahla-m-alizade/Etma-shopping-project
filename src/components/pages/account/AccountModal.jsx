'use client';

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';
import { HiOutlinePencilAlt } from 'react-icons/hi';
import { handleAccount } from '@/api/apis';
import { useNotification } from '@/context/notificationContext';
import { useState } from 'react';
import ButtonLoader from '@/components/base/loaders/ButtonLoader';
import FileUploaderInput from '@/components/base/input/FileUploaderInput';

export default function AccountModal({
  open,
  setOpen,
  onConfirm,
  HeaderProfile,
  onCancel,
  formik,
  loading,
  refetch
}) {
  const { setError, setText } = useNotification();
  const [submitting, setSubmitting] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      formik.setTouched(
        Object.keys(errors).reduce((acc, key) => ({ ...acc, [key]: true }), {})
      );
      return;
    }

    try {
      setSubmitting(true);
      const res = await handleAccount({
        name: formik.values?.name,
        family: formik.values?.family,
        mobile: formik.values?.mobile,
        nationalCode: formik.values?.nationalCode,
        email: formik.values?.email,
        birthDate: formik.values?.birthDate
      });

      if (Object.keys(formik.errors).length > 0) {
        setOpen(true);
      }

      if (res?.Status === 1) {
        setText(res?.Meesage || 'ویرایش شد');
        refetch?.();
        setOpen(false);
      } else {
        setError(res?.Meesage || 'خطایی وجود دارد');
      }
    } catch (error) {
      console.log('خطای ارسال به سرور:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      <DialogBackdrop
        transition
        className={`fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in`}
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex w-12/12 min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className={`relative w-full h-full transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all  sm:p-6 sm:max-w-3xl`}
          >
            <div className="flex items-center w-full justify-between">
              <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                <DialogTitle
                  as="h3"
                  className="text-base font-semibold leading-6 text-gray-900 text-right"
                >
                  {`  ویرایش پروفایل`}
                </DialogTitle>
              </div>
              <div className=" flex h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 sm:mx-0 ">
                <HiOutlinePencilAlt
                  aria-hidden="true"
                  className="h-4 w-4 sm:h-6 sm:w-6 text-primary"
                />
              </div>
            </div>
            <div className="mt-2">
              {' '}
              <form className="w-full flex flex-col gap-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  {HeaderProfile.map((item) => (
                    <div className="flex flex-col gap-y-2" key={item.key}>
                      <label className="flex items-end text-xs sm:text-sm">
                        {item.label}
                      </label>
                      <input
                        type="text"
                        className="rounded-md border-gray-300 text-xs sm:text-sm p-2"
                        {...formik.getFieldProps(item.key)}
                      />
                      {formik.touched[item.key] && formik.errors[item.key] && (
                        <div className="text-red-500 text-xs">
                          {formik.errors[item.key]}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <FileUploaderInput
                  className="w-full h-52"
                  onFileSelect={(file) =>
                    formik.setFieldValue('uploadedFile', file)
                  }
                  label="تصویر پروفایل"
                  required
                />
                {formik.touched.uploadedFile && formik.errors.uploadedFile && (
                  <div className="text-red-500 text-xs">
                    {formik.errors.uploadedFile}
                  </div>
                )}
              </form>
            </div>
            <div className="w-full  mt-5 text-left sm:ml-10 sm:mt-10 sm:flex sm:pl-4 gap-4">
              <button
                type="button"
                onClick={submitHandler}
                disabled={submitting}
                className="inline-flex w-full justify-center rounded-md bg-primary py-2 text-sm font-semibold text-white shadow-sm  sm:w-auto px-4"
              >
                {submitting ? <ButtonLoader /> : 'ویرایش'}
              </button>
              <button
                type="button"
                data-autofocus
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex w-full justify-center rounded-md bg-white py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300  sm:ml-3 sm:mt-0 sm:w-auto px-4"
              >
                لغو
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
