'use client'
import React, { useState } from 'react';
import DesktopSearch from './DesktopSearch';
import PhoneSearch from './PhoneSearch';

export default function Search() {
  return (
    <div className='w-[500px] max-lg:w-[300px] max-sm:w-full'>
      <DesktopSearch/>
      <PhoneSearch/>
    </div>
  );
}
