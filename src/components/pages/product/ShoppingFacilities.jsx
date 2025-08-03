import { BiSupport } from 'react-icons/bi';
import { BsCashCoin } from 'react-icons/bs';
import { GiReturnArrow } from 'react-icons/gi';
import { IoRibbonOutline } from 'react-icons/io5';
import { TbTruckDelivery } from 'react-icons/tb';

const ShoppingFacilities = ({
  background = '',
  shadow = '',
  textColor = '',
  flex = '',
  className = '',
  size = 20
}) => {
  const Facilities = [
    { title: ' امکان تحویل اکسپرس ', icon: <TbTruckDelivery size={size} /> },
    { title: '۲۴ ساعته، ۷ روز هفته', icon: <BiSupport size={size} /> },
    { title: 'امکان پرداخت در محل', icon: <BsCashCoin size={size} /> },
    { title: 'هفت روز ضمانت بازگشت کالا', icon: <GiReturnArrow size={size} /> },
    { title: 'ضمانت اصل بودن کالا', icon: <IoRibbonOutline size={size} /> }
  ];

  return (
    <div
      className={`hidden sm:flex ${background} ${shadow} xs:block w-full mx-auto  px-4 items-center`}
    >
      <div className={`w-full flex   items-center ${className} `}>
        {Facilities?.map((Facilitie, index) => {
          return (
            <div
              key={index}
              className={`flex  ${flex} items-center justify-center gap-2`}
            >
              <div className={`${textColor}`}>{Facilitie.icon}</div>
              <p
                className={`text-center text-[11px] font-semibold ${textColor}`}
              >
                {Facilitie.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ShoppingFacilities;
