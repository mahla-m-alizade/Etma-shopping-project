import { useBasket } from '@/context/basketContext';
import { useNotification } from '@/context/notificationContext';
import { amountFormatter } from '@/utils/utils';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AiOutlineCheckCircle } from 'react-icons/ai';
import { BiCartAdd } from 'react-icons/bi';
import { CgSpinner } from 'react-icons/cg';
import { GoPlus } from 'react-icons/go';
import { RiDeleteBin6Line, RiShoppingBag3Line } from 'react-icons/ri';

const SingleCardSeller = ({ main, seller, title, sellers, productId }) => {
  const { handleCreateBasket, handleDeleteBasket, basketData } = useBasket();
  const { setText, setError } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [number, setNumber] = useState(null);

  // Initialize number from basket data
  useEffect(() => {
    const basketItem = basketData.find((item) => item.productId === productId);
    if (basketItem) {
      setNumber(basketItem.count);
    }
  }, [basketData, productId]);

  const handleAddToBasket = async () => {
    try {
      setIsLoading(true);
      await handleCreateBasket({
        productId,
        name: seller.name,
        price: seller.price,
        count: 1,
        description: seller.description,
        picture: seller.picture
      });
      setNumber(1);
      setText('محصول با موفقیت به سبد خرید اضافه شد');
    } catch (error) {
      console.error('Error adding to basket:', error);
      setError('خطا در اضافه کردن محصول به سبد خرید');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCard = async () => {
    try {
      setIsDeleting(true);
      await handleDeleteBasket(seller.id);
      setNumber(null);
      setText('محصول با موفقیت از سبد خرید حذف شد');
    } catch (error) {
      console.error('Error deleting from basket:', error);
      setError('خطا در حذف محصول از سبد خرید');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="justify-center flex mb-4 h-auto">
      <div className="flex flex-col w-full bg-gray-100 rounded-lg border border-gray-200 text-gray-800 h-[450px] px-4 py-8  content-between gap-4 sticky top-2">
        <div className=" w- full flex justify-between">
          <p className="text-sm font-semibold md:font-bold mb-2">
            {title || 'فروشنده برتر'}
          </p>
          {sellers ? (
            sellers?.length > 1 && (
              <p className="text-blue-400 text-base cursor-pointer">
                {` ${sellers?.length}  فروشنده دیگر`}
              </p>
            )
          ) : (
            <div className="bg-black"></div>
          )}
        </div>
        <div className="flex justify-start items-center gap-2">
          <div className="aspect-square w-9 h-9 rounded-lg ">
            <Image
              src={`/images/brand/images.jpg`}
              width={100}
              height={100}
              className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
              alt={`${title}`}
            />
          </div>
          <div className="flex items-center">
            <p className="text-base font-normal text-gray-700"> اتما شاپ </p>
          </div>
        </div>
        <div className="flex flex-col w-12/12">
          <div className="w-full flex justify-start gap-2">
            <div className="w flex justify-between text-right gap-1 border-l border-gray-300 pl-2 ">
              <p className="text-green-600 text-xs">98%</p>
              <p className="text-xs  text-gray-500  font-medium">
                رضایت از کالا
              </p>
            </div>
            <div className="flex justify-between text-right gap-1 ">
              <p className="text-xs  text-gray-500  font-medium ">عملکرد</p>
              <p className="text-green-600 text-xs">عالی</p>
            </div>
          </div>
        </div>

        <hr className="w-11/12 h-2 flex justify-center items-center mx-auto my-1 text-gray-800" />

        {/* ---------- Price number & cartIcon -------- */}

        <div className="flex flex-col w-auto justify-end gap-y-4">
          <div className="w-full flex justify-end items-center flex-col text-left ">
            <div className="flex justify-end w-full">
              <div className="flex items-center gap-1">
                <p className="text-sm md:text-base font-bold text-gray-700">
                  {`${amountFormatter(seller?.Price)} `}
                </p>
                <p className="text-xs md:text-[10px] font-bold text-gray-700">
                  تومان
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center w-auto items-center text-center">
            <button
              className={`flex justify-center items-center gap-1 py-2 px-2 w-full rounded-lg text-center ${
                isLoading || isDeleting
                  ? 'bg-gray-300 text-gray-500'
                  : 'bg-primary text-white'
              } min-h-[48px] min-w-[120px]`}
              onClick={!number ? handleAddToBasket : undefined}
            >
              {(isLoading || isDeleting) && (
                <div className="w-full flex justify-center items-center">
                  <CgSpinner className="w-5 h-5 animate-spin" />
                </div>
              )}
              {!isLoading && !isDeleting && number === null && (
                <div className="flex justify-between items-center gap-1">
                  <p className="text-[12px] font-medium">افزودن به سبد</p>
                  <BiCartAdd className="text-2xl font-extrabold" />
                </div>
              )}
              {!isLoading && !isDeleting && number > 0 && (
                <div className="w-6/12 flex justify-around items-center px-2">
                  <div>
                    <GoPlus className="w-5 h-5" />
                  </div>
                  <div>{number}</div>
                  <div onClick={handleDeleteCard}>
                    <RiDeleteBin6Line className="w-5 h-5 cursor-pointer" />
                  </div>
                </div>
              )}
            </button>
          </div>
        </div>
        <div className="w-12/12 flex flex-col justify-start items-center gap-2">
          <div className="w-full flex justify-start items-center gap-1 text-primary">
            <div className="aspect-square w-6 h-6 rounded-lg">
              <RiShoppingBag3Line size={20} />
            </div>
            <div className="flex items-center">
              <p className="text-xs text-primary flex justify-center items-center">{` ${seller?.Count} عدد باقی مانده در انبار `}</p>
            </div>
          </div>
          <hr className="w-11/12 h-[1px] my-2 bg-gray-200 border-0 " />
          <div className="w-full flex justify-start items-center gap-1 text-green-600">
            <div className="aspect-square w-6 h-6 rounded-lg">
              <AiOutlineCheckCircle size={20} />
            </div>
            <div className="flex items-center">
              <p className="text-xs">{seller?.ArrayParametrName}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleCardSeller;
