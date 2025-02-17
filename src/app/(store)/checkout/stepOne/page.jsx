"use client";
import { ConfirmModal } from "@/components/base/modal/confirmModal";
import Modal from "@/components/base/modal/Modal";
import OrdersTable from "@/components/pages/product-list/OrdersTable";
import { useState } from "react";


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
    },
    {
        "id": 4,
        "name": "تلویزیون ال‌جی",
        "code": "LGTV789",
        "price": 28000000,
        "category": "لوازم خانگی",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "تلویزیون 4K با کیفیت تصویر بی‌نظیر",
        "statusApprovalName": "تایید شده",
        "dateTime": "2025-02-05T13:30:00",
        "statusSeller": "فعال"
    },
    {
        "id": 5,
        "name": "دوربین عکاسی کانن",
        "code": "CNC500",
        "price": 19500000,
        "category": "دوربین",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "دوربین حرفه‌ای با سنسور فول‌فریم",
        "statusApprovalName": "در انتظار بررسی",
        "dateTime": "2025-02-05T14:00:00",
        "statusSeller": "فعال"
    },
    {
        "id": 6,
        "name": "ساعت هوشمند اپل",
        "code": "APLWT9",
        "price": 12000000,
        "category": "گجت",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "ساعت هوشمند سری 9 با امکانات پیشرفته",
        "statusApprovalName": "تایید شده",
        "dateTime": "2025-02-05T14:30:00",
        "statusSeller": "فعال"
    },
    {
        "id": 7,
        "name": "کنسول بازی پلی‌استیشن 5",
        "code": "PS5STD",
        "price": 25000000,
        "category": "سرگرمی",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "کنسول نسل نهمی با پردازشگر قدرتمند",
        "statusApprovalName": "در انتظار بررسی",
        "dateTime": "2025-02-05T15:00:00",
        "statusSeller": "فعال"
    },
    {
        "id": 8,
        "name": "ماشین لباسشویی بوش",
        "code": "BSWASH10",
        "price": 17500000,
        "category": "لوازم خانگی",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "لباسشویی 10 کیلویی کم‌مصرف",
        "statusApprovalName": "رد شده",
        "dateTime": "2025-02-05T15:30:00",
        "statusSeller": "غیرفعال"
    },
    {
        "id": 9,
        "name": "تبلت آیپد پرو",
        "code": "IPDPRO2024",
        "price": 28000000,
        "category": "تبلت",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "تبلت قدرتمند با پردازنده M2",
        "statusApprovalName": "تایید شده",
        "dateTime": "2025-02-05T16:00:00",
        "statusSeller": "فعال"
    },
    {
        "id": 10,
        "name": "میکروفون رود",
        "code": "RODMICNT1",
        "price": 6500000,
        "category": "صوتی",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "میکروفون استودیویی با کیفیت بالا",
        "statusApprovalName": "در انتظار بررسی",
        "dateTime": "2025-02-05T16:30:00",
        "statusSeller": "فعال"
    },
    {
        "id": 6,
        "name": "ساعت هوشمند اپل",
        "code": "APLWT9",
        "price": 12000000,
        "category": "گجت",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "ساعت هوشمند سری 9 با امکانات پیشرفته",
        "statusApprovalName": "تایید شده",
        "dateTime": "2025-02-05T14:30:00",
        "statusSeller": "فعال"
    },
    {
        "id": 7,
        "name": "کنسول بازی پلی‌استیشن 5",
        "code": "PS5STD",
        "price": 25000000,
        "category": "سرگرمی",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "کنسول نسل نهمی با پردازشگر قدرتمند",
        "statusApprovalName": "در انتظار بررسی",
        "dateTime": "2025-02-05T15:00:00",
        "statusSeller": "فعال"
    },
    {
        "id": 8,
        "name": "ماشین لباسشویی بوش",
        "code": "BSWASH10",
        "price": 17500000,
        "category": "لوازم خانگی",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "لباسشویی 10 کیلویی کم‌مصرف",
        "statusApprovalName": "رد شده",
        "dateTime": "2025-02-05T15:30:00",
        "statusSeller": "غیرفعال"
    },
    {
        "id": 9,
        "name": "تبلت آیپد پرو",
        "code": "IPDPRO2024",
        "price": 28000000,
        "category": "تبلت",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "تبلت قدرتمند با پردازنده M2",
        "statusApprovalName": "تایید شده",
        "dateTime": "2025-02-05T16:00:00",
        "statusSeller": "فعال"
    },
    {
        "id": 10,
        "name": "میکروفون رود",
        "code": "RODMICNT1",
        "price": 6500000,
        "category": "صوتی",
        "mainPhoto": "/images/product-image.jpg",
        "memo": "میکروفون استودیویی با کیفیت بالا",
        "statusApprovalName": "در انتظار بررسی",
        "dateTime": "2025-02-05T16:30:00",
        "statusSeller": "فعال"
    }
]

export default function StepOne() {

    const [open, setOpen] = useState(false)


    return (
        <div className="p-6">
            <div className="w-full flex justify-between items-center mt-6 ">
                <h1 className=" flex items-center text-2xl font-bold"> سبد خرید شما </h1>
                <button
                    onClick={() => setOpen(true)}
                    className="flex items-center  px-4 py-2 bg-primary  hover:bg-blue-600 text-white rounded"
                >
                    پرداخت سفارش
                </button>

            </div>
            <OrdersTable tableBody={tableBody} tableHeader={tableHeader} />
            <ConfirmModal open={open} setOpen={setOpen} />

        </div>
    );
}
