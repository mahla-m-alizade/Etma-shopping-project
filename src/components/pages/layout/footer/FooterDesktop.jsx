// import Link from 'next/link';
// import FooterCategoryManu from './footerDesktop/FooterCategoryManu';
// import { FaFacebook } from 'react-icons/fa';
// import { FaInstagram } from 'react-icons/fa';
// import { FaTwitter } from 'react-icons/fa';
// import { FaGithub } from 'react-icons/fa';
// import { FaGoogle } from 'react-icons/fa';

// const FooterDesktop = () => {
//   return (
//     <div className="bg-gray-900 md:flex flex-col items-center justify-center hidden pt-12 pb-12 mt-8">
//       <div className="flex mx-auto text-white md:w-10/12 h-44">
//         <div className="flex-1 text-center flex justify-center">
//           <FooterCategoryManu />
//         </div>
//         <div className="flex-1">
//           <div className="text-center">
//             <h3 className="mb-3">شعار اصلی کسب و کار</h3>
//             <p className="text-sm text-justify">
//               لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
//               استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
//               ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز
//               و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد
//             </p>
//           </div>
//           <ul className="flex justify-center mt-5 gap-4">
//             <li>
//               <Link href="#" className="text-white hover:text-gray-400">
//                 <FaFacebook className="w-8 h-8" />
//               </Link>
//             </li>
//             <li>
//               <Link href="#" className="text-white hover:text-gray-400">
//                 <FaInstagram className="w-8 h-8" />
//               </Link>
//             </li>
//             <li>
//               <Link href="#" className="text-white hover:text-gray-400">
//                 <FaTwitter className="w-8 h-8" />
//               </Link>
//             </li>
//             <li>
//               <Link href="#" className="text-white hover:text-gray-400">
//                 <FaGithub className="w-8 h-8" />
//               </Link>
//             </li>
//             <li>
//               <Link href="#" className="text-white hover:text-gray-400">
//                 <FaGoogle className="w-8 h-8" />
//               </Link>
//             </li>
//           </ul>
//         </div>
//         <div className="flex-1 flex justify-center gap-4">
//           <div className="h-32 w-32 bg-gray-600" />
//           <div className="h-32 w-32 bg-gray-600" />
//         </div>
//       </div>
//       <div className="mt-10 flex flex-col md:flex-row md:justify-center items-center text-sm text-gray-400 border-t-4 border-white">
//         <p className="order-2 md:order-1 md:mt-0 px-14 w-96 pt-6 text-white mb-n">
//           &copy; تمام حقوق متعلق به سایت ما می باشد
//         </p>
//       </div>
//     </div>
//   );
// };

// export default FooterDesktop;

// ------------------------------------------------------------------------------------------------------------
'use client';

import ContactUsDesktop from './footerDesktop/contactUsDesktop';
import ShoppingFacilities from '../../product/ShoppingFacilities';
import FooterCategory from './footerDesktop/FooterCategory';
import FooterDescription from './footerDesktop/FooterDescription';

const FooterDesktop = () => {
  return (
    <div className="hidden md:block bottom-0 pb-0">
      <div className="w-full bg-gray-900 text-gray-50 flex flex-col justify-center px-8 py-10">
        <ContactUsDesktop />
        <div className="py-8 lg:mt-3">
          <ShoppingFacilities
            background="bg-gray-900"
            textColor="text-gray-300"
            className="justify-between"
            flex="flex-col"
            size={28}
          />
        </div>
        <FooterCategory />
        <div className="flex justify-center items-center">
          <FooterDescription />
        </div>
        <div className="w-full  mt-10">
          <div className=" text-center text-gray-400 border-t border-gray-600 pt-8">
            <p>&copy; تمام حقوق متعلق به سایت اتما می‌باشد</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterDesktop;
