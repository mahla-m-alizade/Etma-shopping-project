'use client';

import { getDocumentType, handleDocumentGroup } from '@/api/apis';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import ButtonLoader from '@/components/base/loaders/ButtonLoader';
import Modal from '@/components/base/modal/Modal';
import { useNotification } from '@/context/notificationContext';
import { useQuery } from '@tanstack/react-query';
import { useFormik } from 'formik';
import { useEffect } from 'react';

const DocumentGroupModal = ({ prevData, open, setOpen, id, refetch }) => {
  const { setError, setText } = useNotification();
  const {
    data: types = [],
    isLoading: isQueryLoading,
    error
  } = useQuery({
    queryKey: ['documentTypes'],
    queryFn: () => getDocumentType({ idSelected: null })
  });

  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
      typeId: null
    },
    onSubmit: async (values) => {
      const res = await handleDocumentGroup({
        ...values,
        id
      });
      if (res.Status === 1) {
        setOpen(false);
        refetch();
        setText(res.Meesage);
      } else {
        setError(res.Meesage);
      }
      setLoading(false);
    }
  });

  useEffect(() => {
    formik.resetForm();
    if (prevData) {
      const { title, description, typeId } = prevData;
      formik.setValues({
        title,
        description,
        typeId
      });
    }
  }, [id]);

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={`${id ? 'ویرایش' : 'افزودن'} گروه سند`}
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col w-full gap-4"
      >
        <InputTypeBase
          label="عنوان"
          name="title"
          type="text"
          value={formik.values.title}
          onChange={(value) => formik.setFieldValue('title', value)}
          onBlur={formik.handleBlur}
          error={
            formik.touched.title && formik.errors.title
              ? formik.errors.title
              : ''
          }
          required
        />
        <InputTypeBase
          label="توضیحات"
          name="description"
          type="textarea"
          value={formik.values.description}
          onChange={(value) => formik.setFieldValue('description', value)}
          onBlur={formik.handleBlur}
          error={
            formik.touched.description && formik.errors.description
              ? formik.errors.description
              : ''
          }
          required
        />
        <InputTypeBase
          label="نوع سند"
          name="typeId"
          type="select"
          value={formik.values.typeId}
          onChange={(value) => formik.setFieldValue('typeId', value)}
          onBlur={formik.handleBlur}
          error={
            formik.touched.typeId && formik.errors.typeId
              ? formik.errors.typeId
              : ''
          }
          options={types?.map((type) => ({
            value: type.id,
            label: type.title
          }))}
          required
        />
        <div className="flex justify-end gap-4 mt-4">
          <button
            type="submit"
            className="bg-primary text-white px-4 py-2 rounded-lg"
          >
            {isQueryLoading ? <ButtonLoader /> : 'ثبت'}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
          >
            لغو
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default DocumentGroupModal;
