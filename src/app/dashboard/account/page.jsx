'use client';
import FileUploaderInput from '@/components/base/input/FileUploaderInput';
import EditModal from '@/components/base/modal/EditModal';
import Container from '@/components/pages/layout/container/Container';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { getAccount, handleAccount } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import BoxLoader from '@/components/base/loaders/BoxLoader';

export default function Account() {
  const [editOpen, setEditOpen] = useState(false);
  const { data, loading, error, refetch } = useFetch(getAccount, {
    param: null
  });

  let userData = {
    name: '',
    family: '',
    mobile: '',
    nationalCode: '',
    email: '',
    birthDate: ''
  };

  if (data && data?.length > 0) {
    userData = data[0];
  }

  if (!loading && data?.length === 0) {
    return (
      <div className="flex flex-col gap-y-8 justify-center h-full items-center">
        <div className="font-normal">
          <h3> اطلاعات کاربر در دسترس نمی باشد </h3>
        </div>
      </div>
    );
  }

  const validationSchema = Yup.object({
    name: Yup.string().required('نام الزامی است'),
    family: Yup.string().required('  نام خانوادگی الزامی است'),
    mobile: Yup.string()
      .matches(/^09\d{9}$/, 'شماره موبایل معتبر نیست')
      .required('شماره موبایل الزامی است'),
    nationalCode: Yup.string()
      .matches(/^\d{10}$/, 'کد ملی باید 10 رقم باشد')
      .required('کد ملی الزامی است'),
    email: Yup.string()
      .email()
      .matches(/^(?!.*@[^,]*,)/, 'ایمیل معتبر نیست'),
    birthDay: Yup.string()
      .matches(/^\d{4}-\d{2}-\d{2}$/, 'تاریخ معتبر نیست')
      .test('is-valid-date', 'تاریخ تولد نمی‌تواند در آینده باشد', (value) => {
        if (!value) return false;
        const inputDate = new Date(value);
        return inputDate <= new Date();
      })
      .required('تاریخ تولد الزامی است'),
    uploadedFile: Yup.mixed().required('تصویر پروفایل الزامی است')
  });

  const formik = useFormik({
    initialValues: {
      name: userData.name,
      family: userData.family,
      mobile: userData.mobile,
      nationalCode: userData.nationalCode,
      email: userData.email,
      birthDate: userData.birthDate,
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

  useEffect(() => {
    if (data && data.length > 0) {
      formik.setValues({
        name: data[0].name || '',
        family: data[0].family || '',
        mobile: data[0].mobile || '',
        nationalCode: data[0].nationalCode || '',
        email: data[0].email || '',
        birthDate: data[0].birthDate || '',
        uploadedFile: null
      });
    }
  }, [data]);

  const HeaderProfile = [
    { key: 'name', label: 'نام' },
    { key: 'family', label: ' نام خانوادگی' },
    { key: 'mobile', label: 'شماره موبایل' },
    { key: 'nationalCode', label: 'کد ملی' },
    { key: 'email', label: 'ایمیل' },
    { key: 'birthDate', label: 'تاریخ تولد' }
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
            className=" w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 shadow-md m-1 "
          />
          <div className="w-full h-full rounded-md sm:px-4 sm:mx-5 sm:py-2 sm:my-2 grid sm:grid-cols-2 grid-cols-1">
            {HeaderProfile.map((item) => (
              <React.Fragment key={item.key}>
                {loading ? (
                  <BoxLoader className="w-10 h-4" />
                ) : (
                  <div
                    key={item.key}
                    className="flex flex-grow items-center gap-2 border-b border-gray-200 py-2"
                  >
                    <div className="text-gray-600 text-xs sm:text-sm font-semibold text-right">
                      {`${item.label} : `}
                    </div>
                    <div className="text-gray-900 text-xs sm:text-sm text-right ">
                      {formik.values[item.key]?.length === 0
                        ? '-----------'
                        : formik.values[item.key]}
                    </div>
                  </div>
                )}
              </React.Fragment>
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
