'use client';
import DesktopSearch from './DesktopSearch';
import PhoneSearch from './PhoneSearch';

export default function Search() {
  return (
    <div className="w-[500px] max-md:w-[300px] max-sm:w-full">
      <DesktopSearch />
      <PhoneSearch />
    </div>
  );
}
