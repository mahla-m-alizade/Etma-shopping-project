import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { useEffect, useState } from 'react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { GallerySlider } from '../slider/GallerySlider';

export default function ModalGalleries({ open, setOpen, Images }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [swiperRef, setSwiperRef] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (swiperRef) {
      swiperRef.navigation.init();
      swiperRef.navigation.update();
    }
  }, [swiperRef]);

  return (
    <Dialog
      open={open}
      onClose={setOpen}
      className="relative  min-h-screen  z-50"
    >
      <DialogBackdrop className="fixed inset-0 bg-black bg-opacity-80" />
      <div className="fixed inset-0 z-10 flex items-center justify-center">
        <DialogPanel className="relative transform bg-black w-full  min-h-screen overflow-hidden ">
          <GallerySlider open={open} setOpen={setOpen} Images={Images} />
        </DialogPanel>
      </div>
    </Dialog>
  );
}
