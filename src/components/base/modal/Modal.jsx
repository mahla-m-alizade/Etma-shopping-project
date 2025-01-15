'use client';

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';
import { HiOutlineX } from 'react-icons/hi';

export default function Modal({
  children,
  title,
  open,
  setOpen,
  handleSubmit,
  handleCancel,
  error,
  cancleStyle
}) {
  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
          >
            <div className="absolute  hidden pr-0 pt-2 sm:block">
              <span
                className="font-medium bg-white text-gray-900 hover:text-gray-500"
              >
                <h1 className='text-base font-medium'> {title} </h1>
                {/* <HiOutlineX aria-hidden="true" className="h-6 w-6  bg-red-700" /> */}
              </span>
            </div>
            <div className="">
              {/* <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                <DialogTitle
                  as="h3"
                  className="text-base font-semibold leading-6 text-gray-900"
                >
                  {title}
                </DialogTitle>
              </div> */}
              <div className="hidden sm:block">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md bg-white text-gray-400 hover:text-gray-500 p-0"
                >
                  <HiOutlineX aria-hidden="true" className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="pt-10">

              <div className="flex justify-center">{children}</div>
              <div className={`mt-8 sm:mt-6 ${cancleStyle === 'hidden' ? 'w-full' : 'sm:flex sm:flex-row-reverse gap-4'}`}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(error ? true : false);
                    handleSubmit();
                  }}
                  className={`inline-flex w-full justify-center rounded-md bg-primary text-sm font-semibold text-white shadow-sm hover:bg-primary ${cancleStyle === 'hidden' ? 'py-4' : 'sm:w-auto px-8 py-2'}`}
                >
                  تایید
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSubmit();
                    setOpen(false);
                  }}
                  className={`${cancleStyle} w-full justify-center rounded-md bg-white px-8 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto`}
                >
                  لغو
                </button>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
