'use client';
import FileUploaderInput from '@/components/base/input/FileUploaderInput';
import EditModal from '@/components/base/modal/EditModal';
import Container from '@/components/pages/layout/container/Container';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Image from 'next/image';
import { useState } from 'react';

export default function Profile() {
  const [editOpen, setEditOpen] = useState(false);

  const validationSchema = Yup.object({
    fullName: Yup.string().required('نام و نام خانوادگی الزامی است'),
    phone: Yup.string()
      .matches(/^09\d{9}$/, 'شماره موبایل معتبر نیست')
      .required('شماره موبایل الزامی است'),
    code: Yup.string()
      .matches(/^\d{10}$/, 'کد ملی باید 10 رقم باشد')
      .required('کد ملی الزامی است'),
    county: Yup.string('شهرستان الزامی است'),
    province: Yup.string('استان الزامی است'),
    address: Yup.string('آدرس الزامی است'),
    uploadedFile: Yup.mixed().required('تصویر پروفایل الزامی است')
  });

  const formik = useFormik({
    initialValues: {
      fullName: 'علیرضا بابایی',
      phone: '09181112233',
      code: '1234567890',
      county: 'تهران',
      province: '',
      address: 'کوی ولیعصر - خیابان ولیعصر',
      uploadedFile: null
    },
    validationSchema,
    onSubmit: (values) => {
      if (Object.keys(formik.errors).length > 0) {
        setEditOpen(true);
      }
      console.log('فرم ارسال شد:', values);
      setEditOpen(false);
    }
  });

  const HeaderProfile = [
    { key: 'fullName', label: 'نام و نام خانوادگی' },
    { key: 'phone', label: 'شماره موبایل' },
    { key: 'code', label: 'کد ملی' },
    { key: 'county', label: 'شهرستان' },
    { key: 'province', label: 'استان' },
    { key: 'address', label: 'آدرس' }
  ];

  const headerActions = [
    <button
      key="Profile"
      className="bg-primary text-white px-3 py-2 shadow-lg text-xs sm:text-base"
      onClick={() => setEditOpen(true)}
    >
      ویرایش اطلاعات کاربری
    </button>
  ];

  return (
    <Container title="پروفایل" headerActions={headerActions}>
      <div className="p-1 h-full w-full">
        <div className="h-full w-full py-4 sm:px-12 flex flex-col gap-y-2 ">
          <Image
            src="/images/user/user.png"
            width={100}
            height={100}
            alt="Profile Picture"
            className=" w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 shadow-md m-1"
          />
          <div className="w-full h-full rounded-md sm:p-4 sm:m-5 flex flex-col">
            {HeaderProfile.map((item) => (
              <div
                key={item.key}
                className="flex flex-grow items-center border-b last:border-b-0 py-2"
              >
                <div className="text-gray-600 text-xs sm:text-sm font-semibold text-right pr-4 w-1/2">
                  {`${item.label} : `}
                </div>
                <div className="text-gray-900 text-xs sm:text-sm text-right w-1/2">
                  {formik.values[item.key].length === 0
                    ? '-------------'
                    : formik.values[item.key]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <EditModal
        title="پروفایل"
        open={editOpen}
        setOpen={setEditOpen}
        widthModal="sm:max-w-4xl"
        onConfirm={formik.handleSubmit}
      >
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
            onFileSelect={(file) => formik.setFieldValue('uploadedFile', file)}
            label="تصویر پروفایل"
            required
          />
          {formik.touched.uploadedFile && formik.errors.uploadedFile && (
            <div className="text-red-500 text-xs">
              {formik.errors.uploadedFile}
            </div>
          )}
        </form>
      </EditModal>
    </Container>
  );
}
