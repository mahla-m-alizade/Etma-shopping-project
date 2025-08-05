'use client';

import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { HiOutlineX } from 'react-icons/hi';

export default function Modal({
  children,
  title = '',
  titleCenter = '',
  open,
  setOpen
}) {
  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50 ">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />
      <div className="fixed inset-0  w-screen overflow-y-auto">
        <div className="flex h-full items-center justify-center  text-center ">
          <DialogPanel
            transition
            className="w-full lg:w-1/2 h-full lg:h-5/6 px-4 py-2 overflow-y-auto bg-white rounded-none lg:rounded-xl overflow-hidden"
          >
            <div className="flex justify-between items-center pt-2">
              <div className="   pr-0 block">
                <span className="font-medium bg-white text-gray-900 ">
                  <h1 className="text-base font-medium"> {title} </h1>
                </span>
              </div>

              <div className="   pr-0 block">
                <span className="font-medium bg-white text-gray-900 ">
                  <h1 className="text-base font-medium"> {titleCenter} </h1>
                </span>
              </div>

              <div className="">
                <div className=" flex items-center">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-md bg-white text-gray-700 hover:text-gray-800 p-0"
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
