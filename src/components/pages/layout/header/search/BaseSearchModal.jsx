'use client';

import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';

export default function BaseSearchModal({ open, setOpen, children }) {
  return (
    <Dialog open={open} onClose={setOpen} className="relative !z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />
      <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
        <div className="flex w-full h-auto items-end justify-center text-center sm:items-start">
          <DialogPanel
            transition
            className="relative transform rounded-none lg:rounded-lg bg-white text-right shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 w-full lg:w-[600px] p-2 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95 lg:h-auto"
          >
            {children}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
