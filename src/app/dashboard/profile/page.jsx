'use client';
import EditModal from '@/components/base/modal/EditModal';
import Modal from '@/components/base/modal/Modal';
import Container from '@/components/pages/layout/container/Container';
import { useState } from 'react';


export default function Profile() {

    const [editOpen, setEditOpen] = useState(false);
    const [value, setValue] = useState('--')


    const HendlerEdite = () => {
        setEditOpen(true)
        console.log('modal edit ', editOpen);

    }

    const handlerValue = (e) => {
        setValue(e.target.value)
    }

    const ProfileData = [
        { key: "fullName", value: "علیرضا بابایی" },
        { key: "code", value: "123456789" },
        { key: "county", value: "تهران" },
        { key: "province", value: "تهران" },
        { key: "address", value: " کوی ولیعصر - خیابان ولیعصر" },
        { key: "job", value: "برنامه نویس" }
    ];

    const HeaderProfile = [
        { key: "fullName", label: "نام و نام خانوادگی" },
        { key: "code", label: "کد ملی" },
        { key: "county", label: "شهرستان" },
        { key: "province", label: "استان" },
        { key: "address", label: "آدرس" },
        { key: "job", label: "شغل" }
    ];


    const headerActions = [
        <button
            key="Profile"
            className="bg-primary text-white px-3 py-2 shadow-lg"
            onClick={HendlerEdite}
        >
            ویرایش اطلاعات کاربری
        </button>
    ];

    return (
        <Container title="پروفایل" headerActions={headerActions}>
            <div className="p-10 h-full w-full ">
                <div className="p-8">
                    <div className="p-4">
                        <div className="w-12/12  flex gap-12">
                            <div className="">
                                {
                                    HeaderProfile?.map((item, index) => {
                                        return (
                                            <div className="py-2" key={item.key} >{item.label}</div>
                                        )
                                    })
                                }
                            </div>
                            <div className="">
                                {
                                    ProfileData?.map((item, index) => {
                                        return (
                                            <div className="py-2" key={item.key} >{item.value}</div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            {

                <EditModal title="پروفایل" open={editOpen} setOpen={setEditOpen} >
                    <div className="w-12/12">
                        <div className="w-12/12">
                            {
                                HeaderProfile?.map((item, index) => {
                                    return (
                                        <div className="py-2 gap-y-4" key={item.key} >
                                            <div className="flex flex-col gap-y-2">
                                                <label className='flex items-end'>{item.label}</label>
                                                <input type="text" className='rounded-md border-gray-300' value={value} onChange={handlerValue} />
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </EditModal>
            }
        </Container>

    );
}
