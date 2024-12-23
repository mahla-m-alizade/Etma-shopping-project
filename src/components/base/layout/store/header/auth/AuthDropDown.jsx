import Modal from '@/components/common/modal/Modal';
import Link from 'next/link';

const AuthDropDown = ({ isOpen, setOpen }) => {
  return (
    isOpen && (
      <Modal handleOpen={setOpen}>
        <div
          id="mega-menu-dropdown"
          className={`absolute top-[6.5rem] w-56 text-sm border border-gray-100 shadow-lg bg-white px-5 py-3 min-h-40 hidden md:block md:max-h-60 ${
            isOpen && 'z-50'
          }`}
          onClick={() => setOpen()}
        >
          <div className="flex w-full align-center justify-start gap-2 flex-col text-gray-600">
            <Link href={`/dashboard`}>
              <p className="max-h-4 mt-2 md:mt-4" onClick={() => {}}>
                حساب کاربری
              </p>
            </Link>
            <Link href="#">
              <p className="max-h-4 mt-2 md:mt-4">خروج</p>
            </Link>
          </div>
        </div>
      </Modal>
    )
  );
};

export default AuthDropDown;
