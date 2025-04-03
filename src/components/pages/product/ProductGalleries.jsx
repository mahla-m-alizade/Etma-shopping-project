'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { MdMoreHoriz } from 'react-icons/md';
import ModalGalleries from '@/components/base/modal/modalGalleries';
import Link from 'node_modules/next/link';
import { GalleryDesktop } from '../layout/GalleryProducts/GalleryDesktop';
import { GalleryPhone } from '../layout/GalleryProducts/GalleryPhone';

const ProductGalleries = ({ main }) => {
  const Images = [
    { id: 1, name: 'image-1', src: `${main}` },
    { id: 2, name: 'image-2', src: `${main}` },
    { id: 3, name: 'image-3', src: `${main}` },
    { id: 4, name: 'image-4', src: `${main}` },
    { id: 5, name: 'image-5', src: `${main}` },
    { id: 6, name: 'image-6', src: `${main}` },
    { id: 2, name: 'image-2', src: `${main}` },
    { id: 3, name: 'image-3', src: `${main}` },
    { id: 4, name: 'image-4', src: `${main}` },
    { id: 5, name: 'image-5', src: `${main}` },
    { id: 2, name: 'image-2', src: `${main}` },
    { id: 3, name: 'image-3', src: `${main}` },
    { id: 4, name: 'image-4', src: `${main}` },
    { id: 5, name: 'image-5', src: `${main}` },
    { id: 6, name: 'image-6', src: `${main}` }
  ];

  return (
    <div className="w-full text-center">
      <GalleryDesktop Images={Images} />
      <GalleryPhone Images={Images} />
    </div>
  );
};

export default ProductGalleries;
