'use client';
import { getAccount } from '@/api/apis';
import FileUploaderInput from '@/components/base/input/FileUploaderInput';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import EditModal from '@/components/base/modal/EditModal';
import Container from '@/components/pages/layout/container/Container';
import useFetch from '@/hooks/useFetch';
import { useFormik } from 'formik';
import Image from 'next/image';
import React, { lazy, useEffect, useState } from 'react';
import { getAccount, handleAccount } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import BoxLoader from '@/components/base/loaders/BoxLoader';
const AccountModal = lazy(
  () => import('@/components/pages/account/AccountModal')
);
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
    birthDate: Yup.string()
      // .matches(/^\d{4}-\d{2}-\d{2}$/, 'تاریخ معتبر نیست')
      // .test('is-valid-date', 'تاریخ تولد نمی‌تواند در آینده باشد', (value) => {
      //   if (!value) return false;
      //   const inputDate = new Date(value);
      //   return inputDate <= new Date();
      // })
      .required('تاریخ تولد الزامی است')
    // uploadedFile: Yup.mixed()
  });

  const formik = useFormik({
    initialValues: {
      name: userData.name,
      family: userData.family,
      mobile: userData.mobile,
      nationalCode: userData.nationalCode,
      email: userData.email,
      birthDate: userData.birthDate
      // uploadedFile: null
    },
    validationSchema,
    onSubmit: (values) => {
      console.log('فرم ارسال شد:', values);
      setEditOpen(false);
      // if (Object.keys(formik.errors).length > 0) {
      //   setEditOpen(true);
      // }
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
        birthDate: data[0].birthDate || ''
        // uploadedFile: null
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
              <div
                key={item.key}
                className="flex flex-grow items-center gap-2 border-b border-gray-200 py-2"
              >
                {loading ? (
                  <BoxLoader className="w-28 h-6 sm:h-8" />
                ) : (
                  <React.Fragment>
                    <div className="text-gray-600 text-xs sm:text-sm font-semibold text-right">
                      {`${item.label} : `}
                    </div>
                    <div className="text-gray-900 text-xs sm:text-sm text-right ">
                      {formik.values[item.key]?.length === 0
                        ? '------'
                        : formik.values[item.key]}
                    </div>
                  </React.Fragment>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <AccountModal
        HeaderProfile={HeaderProfile}
        open={editOpen}
        setOpen={setEditOpen}
        onConfirm={formik.handleSubmit}
        formik={formik}
        refetch={refetch}
        loading={loading}
      />
    </Container>
  );
}
