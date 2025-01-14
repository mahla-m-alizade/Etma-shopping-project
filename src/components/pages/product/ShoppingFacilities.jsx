

import { BiSupport } from "react-icons/bi";
import { BsCashCoin } from "react-icons/bs";
import { GiReturnArrow } from "react-icons/gi";
import { IoRibbonOutline } from "react-icons/io5";
import { TbTruckDelivery } from "react-icons/tb";

const Facilities = [
    { title: ' امکان تحویل اکسپرس ', icon: <TbTruckDelivery size={25} /> },
    { title: '۲۴ ساعته، ۷ روز هفته', icon: <BiSupport size={20} /> },
    { title: 'امکان پرداخت در محل', icon: <BsCashCoin size={20} /> },
    { title: 'هفت روز ضمانت بازگشت کالا', icon: <GiReturnArrow size={20} /> },
    { title: 'ضمانت اصل بودن کالا', icon: <IoRibbonOutline size={20} /> }
]

const ShoppingFacilities = () => {
    return (
        <div className="hidden sm:flex xs:block w-full mx-auto border shadow px-4 items-center  pt-7 pb-7 lg:mt-3">
            <div className="w-full flex  justify-between items-center">
                {
                    Facilities?.map((Facilitie, index) => {
                        return (
                            <div key={index} className="flex flex-col md:flex-row items-center justify-center gap-2">
                                <div className="text-gray-400">
                                    {Facilitie.icon}
                                </div>
                                <p className="text-center text-xs font-semibold text-gray-400">
                                    {Facilitie.title}
                                </p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default ShoppingFacilities;
