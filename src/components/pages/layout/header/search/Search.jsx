'use client';
import DesktopSearch from './DesktopSearch';
import PhoneSearch from './PhoneSearch';

export default function Search() {
  return (
    <div className="w-full">
      <DesktopSearch />
      <PhoneSearch />
    </div>
  );
}
