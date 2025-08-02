'use client';

import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { HiOutlineX } from 'react-icons/hi';

export default function Modal({
  children,
  title = '',
  titleCenter,
  open,
  setOpen
}) {
  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />
      <div className="fixed inset-0  w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="w-full max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-5xl px-4 py-6 bg-white rounded-lg shadow-xl max-h-[90vh]  overflow-hidden"
          >
            <div className="flex justify-between">
              <div className="  hidden pr-0 pt-2 sm:block">
                <span className="font-medium bg-white text-gray-900 ">
                  <h1 className="text-base font-medium"> {title} </h1>
                </span>
              </div>

              <div className="  hidden pr-0 pt-2 sm:block">
                <span className="font-medium bg-white text-gray-900 ">
                  <h1 className="text-base font-medium"> {titleCenter} </h1>
                </span>
              </div>

              <div className="">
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
            </div>
            <div className="border-b-2 w-full m-auto mt-4 "></div>
            <div className="py-5">
              <div className="w-full h-full flex flex-col flex-wrap justify-center">
                {children}
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
