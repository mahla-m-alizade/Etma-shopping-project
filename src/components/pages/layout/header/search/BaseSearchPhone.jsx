import SearchResultContent from "./SearchResultContent"
import { FaArrowRight } from "react-icons/fa6";



// export const BaseSearchPhone = ({ closeDrawer }) => {
//     return (
//         <div className="relative">
//             <div className="flex flex-col gap-y-4">
//                 <div className="relative">
//                     <input
//                         type="search"
//                         id="default-search"
//                         className="p-3 pr-10 w-full text-sm placeholder-gray-400 placeholder- text-gray-600 bg-gray-100 lg:text-base font-medium rounded-xl border-0 focus:ring-0 "
//                         placeholder="جستجو در همه کالاها"
//                         autoComplete="off"
//                         required
//                         title="لطفا عبارت موردنظر خود را تایپ کنید"
//                     />
//                     <FaArrowRight
//                         onClick={closeDrawer}
//                         className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                         size={20}

//                     />
//                 </div>
//                 <div>
//                     <SearchResultContent />
//                 </div>
//             </div>
//         </div>
//     );
// };


export const BaseSearchPhone = ({ closeDrawer }) => {
    return (
        <div className="relative h-screen flex flex-col">
            <div className="flex justify-center relative bg-white w-full p-4">
                <input
                    type="search"
                    id="default-search"
                    className="p-3 pr-12 w-full text-sm placeholder-gray-400 text-gray-600 bg-gray-100 font-medium lg:text-base rounded-2xl border-0 focus:ring-0"
                    placeholder="جستجو"
                    autoComplete="off"
                    required
                    title="لطفا عبارت موردنظر خود را تایپ کنید"
                />
                <button
                    onClick={closeDrawer}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 bg-transparent"
                >
                    <FaArrowRight className="text-gray-400 hover:text-gray-600" size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-scroll px-4">
                <SearchResultContent />
            </div>
        </div>
    );
};
