"use client";
import Modal from "@/components/base/modal/Modal";
import FinalOrdersTable from "@/components/pages/product-list/FinalOrdersTable";
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { useState } from "react";
import { SiTicktick } from "react-icons/si";



const tableHeader = [
    { id: 0, name: '#', align: 'text-right' },
    { id: 1, name: 'تصویر', align: 'text-right' },
    { id: 2, name: 'عنوان', align: 'text-right' },
    { id: 3, name: 'تاریخ انتشار', align: 'text-center' },
    { id: 4, name: 'وضعیت ثبت', align: 'text-center' },
    { id: 5, name: 'وضعیت محصول', align: 'text-center' },
    { id: 6, name: 'قیمت', align: 'text-center' },
    { id: 7, name: 'توضیحات', align: 'text-center' },
    { id: 8, name: 'عملیات', align: 'pl-8 text-left' }
];

const tableBody = [
    {
        "id": 1,
        "name": "گوشی موبایل سامسونگ",
        "code": "SM12345",
        "price": 15000000,
        "category": "موبایل",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "گوشی پرچمدار با دوربین 108 مگاپیکسل",
        "statusApprovalName": "تایید شده",
        "dateTime": "2025-02-05T12:00:00",
        "statusSeller": "فعال"

    },
    {
        "id": 2,
        "name": "لپ‌تاپ ایسوس",
        "code": "AS45678",
        "price": 32000000,
        "category": "لپ‌تاپ",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "لپ‌تاپ گیمینگ با گرافیک RTX 4060",
        "statusApprovalName": "در انتظار بررسی",
        "dateTime": "2025-02-05T12:30:00",
        "statusSeller": "فعال"
    },
    {
        "id": 3,
        "name": "هدفون بی‌سیم سونی",
        "code": "WH1000XM4",
        "price": 7800000,
        "category": "لوازم جانبی",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "کیفیت صدای بی‌نظیر و حذف نویز فعال",
        "statusApprovalName": "رد شده",
        "dateTime": "2025-02-05T13:00:00",
        "statusSeller": "غیرفعال"
    }
]


export default function StepTwo() {

    const [open, setOpen] = useState(false)
    const router = useRouter();

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold">  تایید و پرداخت </h1>
            <p>لطفاً اطلاعات سفارش خود را بررسی کنید</p>
            <div className="">
                <FinalOrdersTable tableHeader={tableHeader} tableBody={tableBody} />
            </div>
            <button
                onClick={() => setOpen(true)}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded "
            >
                تایید و پرداخت
            </button>
            {
                <Modal open={open} setOpen={setOpen}  >
                    <div className="w-full ">
                        <div className="w-full flex justify-center">
                            <p className="text-green-600" > پرداخت شما با موفقیت انجام شد </p>
                        </div>
                        <div className="w-full flex justify-center">
                            <div className=" w-40 h-40 mb-10">
                                <Image src="/images/Animation.gif" width={200} height={200} alt="Animation" />
                            </div>
                        </div>
                    </div>
                </Modal>
            }
        </div>
    );
}
