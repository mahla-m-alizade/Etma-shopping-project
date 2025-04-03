'use client';

import InputTypeBase from '@/components/base/input/InputTypeBase';
import Container from '@/components/pages/layout/container/Container';
import { useFormik } from 'formik';
import { useState } from 'react';
import * as yup from 'yup';

const validationSchema = yup.object({
  storeName: yup.string().required('نام فروشگاه الزامی است'),
  storeDisc: yup.string().required('توضیحات فروشگاه الزامی است'),
  FirstThemeOptions: yup.string().required('لطفاً یک گزینه را انتخاب کنید'),
  SecondThemeOptions: yup.string().required('لطفاً یک گزینه را انتخاب کنید'),
  FirstTextOptions: yup.string().required('لطفاً یک گزینه را انتخاب کنید'),
  SecondTextOptions: yup.string().required('لطفاً یک گزینه را انتخاب کنید')
});

export default function Page() {
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      storeName: '',
      storeDisc: '',
      FirstThemeOptions: '',
      SecondThemeOptions: '',
      FirstTextOptions: '',
      SecondTextOptions: ''
    },
    validationSchema,
    onSubmit: (values) => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 3000);
      console.log(values);
    }
  });

  const themeOptions = [
    { label: 'روشن', value: 'light' },
    { label: 'تاریک', value: 'dark' }
  ];

  const themeLables = [
    { name: 'FirstThemeOptions', label: 'رنگ اولیه سایت' },
    { name: 'SecondThemeOptions', label: 'رنگ ثانویه سایت' },
    { name: 'FirstTextOptions', label: 'رنگ اولیه متن' },
    { name: 'SecondTextOptions', label: 'رنگ ثانویه متن' }
  ];

  return (
    <Container title="تنظیمات">
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <InputTypeBase
          label="نام فروشگاه"
          type="text"
          value={formik.values.storeName}
          onChange={(value) => formik.setFieldValue('storeName', value)}
          placeholder="نام فروشگاه خود را وارد کنید ..."
          onBlur={formik.handleBlur}
          name="storeName"
          error={formik.touched.storeName && formik.errors.storeName}
        />
        <InputTypeBase
          label="توضیحات فروشگاه"
          type="date"
          value={formik.values.storeDisc}
          onChange={(value) => formik.setFieldValue('storeDisc', value)}
          placeholder="..."
          onBlur={formik.handleBlur}
          name="storeDisc"
          error={formik.touched.storeDisc && formik.errors.storeDisc}
        />

        {themeLables.map(({ name, label }) => (
          <div
            key={name}
            className="flex sm:flex-row flex-col w-12/12 sm:w-10/12 sm:justify-between pt-1"
          >
            <div className="flex sm:flex-row flex-col justify-between w-12/12 sm:w-6/12">
              <div className="flex items-center  justify-between">
                <label className="text-sm font-medium text-gray-700">
                  {label}
                </label>
              </div>
              <div className="flex  justify-between space-x-4 mt-3 gap-4">
                {themeOptions.map((option, index) => (
                  <InputTypeBase
                    type="checkbox"
                    key={index}
                    label={option.label}
                    value={option.value}
                    onChange={(event) => {
                      const { checked, value } = event.target;
                      formik.setFieldValue(name, checked && value);
                    }}
                    checked={formik.values[name] === option.value}
                    placeholder="..."
                    onBlur={() => formik.setFieldTouched(name, true)}
                    title={name}
                  />
                ))}
              </div>
            </div>
            {formik.touched[name] && formik.errors[name] && (
              <span className="flex justify-end items-center text-red-500 text-xs font-semibold  ">
                {formik.errors[name]}
              </span>
            )}
          </div>
        ))}

        <div className="w-full text-left pt-1">
          <button
            type="submit"
            className={`  px-4 py-2  rounded-md
            ${isLoading ? 'bg-gray-400 text-white ' : 'bg-primary text-white hover:bg-blue-700 '}`}
          >
            {isLoading ? 'در حال ثبت ...' : 'ثبت تغییرات'}
          </button>
        </div>
      </form>
    </Container>
  );
}
