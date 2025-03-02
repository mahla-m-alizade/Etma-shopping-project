'use client';
import EditModal from '@/components/base/modal/EditModal';
import Container from '@/components/pages/layout/container/Container';
import { useState } from 'react';
import Image from 'next/image';
import FileUploaderInput from '@/components/base/input/FileUploaderInput';
import { useFormik } from 'formik';


export default function Profile() {
    const [editOpen, setEditOpen] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "علیرضا بابایی",
        phone: "09181112233",
        code: "123456789",
        county: "تهران",
        province: "تهران",
        address: "کوی ولیعصر - خیابان ولیعصر"
    });

    const formik = useFormik({
        initialValues: {
            businessId: null,
            categoryId: null,
            productType: null,
            productName: null,
            productMemo: null,
            uploadedFile: null
        },
        // validationSchema: Yup.object({
        // //   businessId: Yup.string().required('کسب و کار الزامی است'),
        // //   categoryId: Yup.string().required('دسته بندی الزامی است'),
        // //   productType: Yup.string().required('نوع الزامی است'),
        // //   productName: Yup.string().required('عنوان الزامی است'),
        // //   productMemo: Yup.string().required('توضیحات الزامی است')
        // }),
        validateOnChange: false,
        validateOnBlur: false,
        onSubmit: async (values) => {
            // handleLoading(true);
            try {
                const res = await handleProduct(values);
                if (res.result[0].Status) {
                    formik.resetForm();
                    handleProductId(res.result[0].ProductID);
                    handleStep(2);
                } else {
                    formik.setFieldError('general', res.error.message || '');
                }
            } catch (error) {
                console.error('Error registering product:', error);
            }
        }
    });


    const HeaderProfile = [
        { key: "fullName", label: "نام و نام خانوادگی" },
        { key: "phone", label: "شماره موبایل" },
        { key: "code", label: "کد ملی" },
        { key: "county", label: "شهرستان" },
        { key: "province", label: "استان" },
        { key: "address", label: "آدرس" }
    ];

    const handleEdit = () => {
        setEditOpen(true);
    };


    const handleInputChange = (e, key) => {
        setFormData(prevState => ({
            ...prevState,
            [key]: e.target.value
        }));
    };

    const handleFileSelect = (file) => formik.setFieldValue('uploadedFile', file);


    const headerActions = [
        <button
            key="Profile"
            className="bg-primary text-white px-3 py-2 shadow-lg text-xs sm:text-base"
            onClick={handleEdit}
        >
            ویرایش اطلاعات کاربری
        </button>
    ];

    return (
        <Container title="پروفایل" headerActions={headerActions} >
            <div className="p-1 h-full w-full">
                <div className="h-full w-full bg-white shadow-lg rounded-lg p-3 flex flex-col gap-y-2 items-center">
                    <Image
                        src="/images/user/user.png"
                        width={100}
                        height={100}
                        alt="Profile Picture"
                        className="w-20 h-20 rounded-full border-2 shadow-md m-1"
                    />
                    <div className=" w-full h-full border border-gray-200 rounded-md p-4 m-5 flex flex-col">
                        {HeaderProfile.map((item) => (
                            <div
                                key={item.key}
                                className=" flex flex-grow items-center border-b last:border-b-0 py-2"
                            >
                                <div className=" text-gray-600 text-xs sm:text-sm font-semibold text-right pr-4 w-1/2">
                                    {`${item.label} : `}
                                </div>
                                <div className=" text-gray-900 text-xs sm:text-sm text-right w-1/2">
                                    {formData[item.key]}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <EditModal title="پروفایل" open={editOpen} setOpen={setEditOpen} widthModal='sm:max-w-4xl'>
                <div className="w-full flex flex-col gap-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                        {HeaderProfile.map(item => (
                            <div className="flex flex-col gap-y-2" key={item.key}>
                                <label className="flex items-end text-xs sm:text-sm">{item.label}</label>
                                <input
                                    type="text"
                                    className="rounded-md border-gray-300 text-xs sm:text-sm p-2"
                                    value={formData[item.key]}
                                    onChange={(e) => handleInputChange(e, item.key)}
                                />
                            </div>
                        ))}
                    </div>
                    <FileUploaderInput
                        className="w-full h-52"
                        onFileSelect={handleFileSelect}
                        label="تصویر پروفایل"
                        required
                    />
                </div>
            </EditModal>
        </Container>
    );
}
