'use client';
import EditModal from '@/components/base/modal/EditModal';
import Container from '@/components/pages/layout/container/Container';
import { useState } from 'react';
import Image from 'next/image';


export default function Profile() {
    const [editOpen, setEditOpen] = useState(false);

    // مقدار اولیه فیلدهای فرم
    const [formData, setFormData] = useState({
        fullName: "علیرضا بابایی",
        phone: "09181112233",
        code: "123456789",
        county: "تهران",
        province: "تهران",
        address: "کوی ولیعصر - خیابان ولیعصر"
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
        <Container title="پروفایل" headerActions={headerActions}>
            <div className="p-1 h-full w-full">
                <div className=" h-full w-full bg-white shadow-lg rounded-lg p-3 flex flex-col gap-y-2 items-center">
                    <Image
                        src="/images/user/user.png"
                        width={100}
                        height={100}
                        alt="Profile Picture"
                        className="w-20 h-20 rounded-full border-2 shadow-md m-1"
                    />
                    <div className="w-full border border-gray-200 rounded-md p-4">
                        {HeaderProfile.map(item => (
                            <div key={item.key} className="grid grid-cols-2  py-5 border-b last:border-b-0 items-center">
                                <div className="text-gray-600 text-xs sm:text-sm font-semibold text-right pr-4">{`${item.label} : `}</div>
                                <div className="text-gray-900 text-xs sm:text-sm text-right">{formData[item.key]}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <EditModal title="پروفایل" open={editOpen} setOpen={setEditOpen}>
                <div className="w-12/12">
                    {HeaderProfile.map(item => (
                        <div className="py-2 gap-y-4" key={item.key}>
                            <div className="flex flex-col gap-y-2">
                                <label className="flex items-end text-xs sm:text-sm">{item.label}</label>
                                <input
                                    type="text"
                                    className="rounded-md border-gray-300 text-xs sm:text-sm"
                                    value={formData[item.key]}
                                    onChange={(e) => handleInputChange(e, item.key)}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </EditModal>
        </Container>
    );
}
