'use client';

import InputTypeBase from '@/components/base/input/InputTypeBase';
import Container from '@/components/pages/layout/container/Container';
import { useFormik } from 'formik';
import * as yup from 'yup';

const validationSchema = yup.object({
  storeName: yup.string().required('نام فروشگاه الزامی است'),
  storeDisc: yup.string().required('توضیحات  فروشگاه الزامی است'),
  FristThemeOptions: yup.array().min(1, 'حداقل یک گزینه را انتخاب کنید').max(1, 'حداکثر یک گزینه را انتخاب کنید'),
  SecondThemeOptions: yup.array().min(1, 'حداقل یک گزینه را انتخاب کنید').max(1, 'حداکثر یک گزینه را انتخاب کنید'),
  FristTextOptions: yup.array().min(1, 'حداقل یک گزینه را انتخاب کنید').max(1, 'حداکثر یک گزینه را انتخاب کنید'),
  SecondTextOptions: yup.array().min(1, 'حداقل یک گزینه را انتخاب کنید').max(1, 'حداکثر یک گزینه را انتخاب کنید')
});

export default function Page() {
  const formik = useFormik({
    initialValues: {
      storeName: '',
      storeDisc: '',
      FristThemeOptions: [],
      SecondThemeOptions: [],
      FristTextOptions: [],
      SecondTextOptions: [],
    },
    validationSchema,
    onSubmit: (values) => {
      console.log('فرم ارسال شد', values);
    },
  });

  const themeOptions = [
    { label: 'روشن', value: 'light' },
    { label: 'تاریک', value: 'dark' },
  ];

  const themeLables = [
    { name: 'FristThemeOptions', label: 'رنگ اولیه سایت' },
    { name: 'SecondThemeOptions', label: 'رنگ ثانویه سایت' },
    { name: 'FristTextOptions', label: 'رنگ اولیه متن' },
    { name: 'SecondTextOptions', label: 'رنگ ثانویه متن' }
  ]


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
          name="storeName"
          error={formik.touched.storeDisc && formik.errors.storeDisc}
        />

        {themeLables.map(({ name, label }) => (
          <div key={name} className='pt-1 flex w-6/12' >
            <div className="flex items-center w-full justify-between">

              <label className="text-sm font-medium text-gray-700">{label}</label>
              {formik.touched[name] && formik.errors[name] && (
                <span className="mt-2 text-red-500 text-xs font-semibold">{formik.errors[name]}</span>
              )}
            </div>
            <div className="flex  justify-between space-x-4 mt-3 gap-4">
              {themeOptions.map((option) => (
                <div key={option.value} className="flex items-center justify-between">
                  <input
                    type="checkbox"
                    name={name}
                    value={option.value}
                    checked={formik.values[name].includes(option.value)}
                    onChange={(event) => {
                      const { checked, value } = event.target;
                      formik.setFieldValue(name, checked ? [value] : []);
                    }}
                    onBlur={() => formik.setFieldTouched(name, true)}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label className="mr-2 text-sm font-medium text-gray-700">{option.label}</label>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="w-full text-left pt-1">
          <button type="submit" className="bg-primary text-white px-4 py-2  rounded-md hover:bg-blue-700">
            ثبت تغییرات
          </button>
        </div>
      </form>
    </Container>
  );
}
