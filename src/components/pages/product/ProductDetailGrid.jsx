
import BoxLoader from "@/components/base/loaders/BoxLoader";
import { textFilterArray, textShortener } from "@/utils/utils";
import Link from "node_modules/next/link";
import { title } from "process";
import { useEffect, useState } from "react";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdArrowBackIos } from "react-icons/md";




const ProductDetailGrid = ({ noneEffectiveParameter, loading }) => {

    const lessDetails = textFilterArray(noneEffectiveParameter, 10)

    return (
        <div className="container mx-auto p-4">
            <div className="w-full">
                <div className="break-words py-3">
                    <div className="flex justify-between items-center">
                        {
                            loading ? <BoxLoader width="smTitle" variant="text" /> :
                                <>
                                    <p className="flex  text-sm lg:text-base text-gray-900">
                                        <span className="relative"> ویژگی ها </span>
                                    </p>
                                    <div className=" sm:hidden flex  text-xs lg:text-base items-center">
                                        <span className=" text-gray-800 text-xs ">  مشاهده همه  </span>
                                        <MdArrowBackIos className="w-3 h-3 text-gray-800 " />
                                    </div>
                                </>
                        }
                    </div>
                </div>
            </div>
            {/* Product Details Grid */}
            <div className="overflow-hidden hide-scrollbar">
                {
                    loading ? <BoxLoader width="list" variant="list" /> :
                        <ul className="flex gap-1 w-12/12 lg:w-auto lg:gap-2 mt-2 lg:grid grid-cols-3 lg:overflow-hidden">
                            {lessDetails?.slice(0, 5)?.map(
                                ({ Title, SetDetail, SelectedValues }) => {
                                    const value = SetDetail
                                        ? SetDetail?.map(({ Name }) => Name)?.join('-')
                                        : SelectedValues;
                                    return (

                                        <li
                                            className="flex flex-col lg:overflow-hidden  items-start justify-start bg-gray-100 p-4 rounded-md shadow-sm"
                                            key={Title}
                                        >
                                            <div className="flex flex-col gap-2 max-w-xs overflow-hidden">
                                                <div className="overflow-clip">
                                                    <p className="text-xs lg:text-sm text-gray-500  leading-none lg:leading-6 break-words truncate">
                                                        {Title}
                                                    </p>
                                                    <p className="text-xs lg:text-sm mt-4 font-semibold text-gray-700 leading-none lg:leading-6 break-words truncate">
                                                        {value}
                                                    </p>
                                                </div>
                                            </div>
                                        </li>

                                    );
                                }
                            )}
                        </ul>
                }
            </div>

            {/* Linked to Detials */}
            <div className="hidden sm:flex xs:block justify-center items-center gap-4 mt-4">
                {
                    loading ? '' : (
                        <>
                            <hr className="w-4/12" />
                            <button className="relative flex items-center user-select-none text-button-2 rounded-md border border-black  hover:bg-black hover:text-white">
                                <div className="flex items-center justify-center relative grow">
                                    <div className="flex flex-row p-1">
                                        <div className="text-xs">
                                            مشاهده همه ویژگی‌ها
                                        </div>
                                        <Link
                                            href='/'
                                            style={{ width: "24px", height: "24px", fill: "currentcolor", color: '#000', hover: "#fff" }}
                                        >
                                            <MdOutlineKeyboardArrowLeft />
                                        </Link>
                                    </div>
                                </div>
                            </button>
                            <hr className="w-4/12" />
                        </>
                    )
                }
            </div>

        </div>
    );
};

export default ProductDetailGrid;




