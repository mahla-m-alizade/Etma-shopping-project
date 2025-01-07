
import Link from "node_modules/next/link";
import { title } from "process";
import { useEffect, useState } from "react";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
// add skeleton
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';



const ProductDetailGrid = ({ noneEffectiveParameter }) => {

    const [loading, setLoading] = useState(true)

    const lessData = noneEffectiveParameter?.filter(
        (item) => item.SelectedValues.split(/\s+/).length < 10
    );


    useEffect(() => {
        if (noneEffectiveParameter) {
            setLoading(false)
        }
    }, [noneEffectiveParameter])

    return (
        <div className="container mx-auto p-4">
            <div className="w-full">
                <div className="break-words py-3">
                    <div className="flex items-center">
                        <p className="flex-grow text-xl text-gray-900">
                            <span className="relative">ویژگی‌ها</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Product Details Grid */}

            <div className="overflow-hidden hide-scrollbar">
                {
                    loading ?
                        <>
                            <Skeleton width={100} height={20} baseColor="#e0e0e0" highlightColor="#FAFAFA" />

                        </> : (
                            <ul className="flex gap-1 w-12/12 lg:w-auto lg:gap-2 mt-2 lg:grid grid-cols-3 lg:overflow-hidden">
                                {lessData?.slice(0, 5)?.map(
                                    ({ Title, SetDetail, SelectedValues }) => {
                                        const value = SetDetail
                                            ? SetDetail?.map(({ Name }) => Name)?.join('-')
                                            : SelectedValues;
                                        return (

                                            <li
                                                className="flex flex-col items-start justify-start bg-gray-100 p-4 rounded-md shadow-sm"
                                                key={Title}
                                            >
                                                <div className="flex flex-col gap-2 max-w-xs">
                                                    <div>
                                                        <p className="text-gray-500 text-sm leading-none lg:leading-6 break-words overflow-hidden truncate">
                                                            {Title}
                                                        </p>
                                                        <p className="text-sm mt-2 font-semibold text-gray-700 leading-none lg:leading-6 break-words overflow-hidden truncate">
                                                            {value}
                                                        </p>
                                                    </div>
                                                </div>
                                            </li>

                                        );
                                    }
                                )}
                            </ul>
                        )
                }

            </div>

            {/* Linked to Detials */}



            <div className="flex justify-center items-center gap-4 mt-4">
                {
                    loading ? '' : (
                        <>
                            <hr className="w-4/12" />
                            <button className="relative flex items-center user-select-none text-button-2 rounded-md border border-black px-2 py-2 hover:bg-black hover:text-white">
                                <div className="flex  items-center justify-center relative grow">
                                    <div className="flex flex-row text-xs p-1">
                                        <div className="">
                                            مشاهده همه ویژگی‌ها
                                        </div>
                                        <Link href='/' style={{ width: "24px", height: "24px", fill: "currentcolor", color: '#000', hover: "#fff" }} >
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




