// import { TbTruckDelivery } from "react-icons/tb";
// import { BiSupport } from "react-icons/bi";
// import { BsCashCoin } from "react-icons/bs";
// import { GiReturnArrow } from "react-icons/gi";
// import { IoRibbonOutline } from "react-icons/io5";


// const Facilities = [
//     { title: ' امکان تحویل اکسپرس ', icon: <TbTruckDelivery size={40} /> },
//     { title: '۲۴ ساعته، ۷ روز هفته', icon: <BiSupport size={30} /> },
//     { title: 'امکان پرداخت در محل', icon: <BsCashCoin size={30} /> },
//     { title: 'هفت روز ضمانت بازگشت کالا', icon: <GiReturnArrow size={30} /> },
//     { title: 'ضمانت اصل بودن کالا', icon: <IoRibbonOutline size={40} /> }
// ]


// const ShoppingFacilities = () => {
//     return (
//         <div className="w-12/12 border shadow px-1 items-center flex  pt-7 pb-7  lg:mt-3">
//             <div className="w-12/12 flex gap-y-4 lg:gap-y-2 mx-1 ">
//                 <div className="w-12/12 h-100 flex justify-items-center justify-center ">
//                     <div className="w-12/12 flex">
//                         {
//                             Facilities?.map((Facilitie) => {
//                                 return (

//                                     <div className="w-3/12" style={{ height: 'auto', marginLeft: '20px' }}>
//                                         <div className="border">
//                                             <div className="flex flex-col lg:flex-row items-center justify-center px-1">
//                                                 <div className="text-center flex justify-center items-center lg:ml-2" style={{ width: '52px', height: '52px', lineHeight: '0' }}>
//                                                     <div className="w-full  text-gray-400">
//                                                         {Facilitie.icon}

//                                                     </div>
//                                                 </div>
//                                                 <p className="text-center text-sm font-semibold text-gray-400">   {Facilitie.title}   </p>
//                                             </div>
//                                         </div>
//                                     </div>

//                                 )
//                             })
//                         }

//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ShoppingFacilities;



// _____________________________________________________________________________________________________________________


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
        <div className="w-full mx-auto border shadow px-4 items-center flex pt-7 pb-7 lg:mt-3">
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
