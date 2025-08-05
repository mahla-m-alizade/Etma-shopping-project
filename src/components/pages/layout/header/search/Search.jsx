'use client';
import DesktopSearch from './DesktopSearch';
import PhoneSearch from './PhoneSearch';
import DesktopSearchMegaMenue from './DesktopSearchMegaMenue';
export default function Search() {
  return (
    <div className="w-full">
      {/* <DesktopSearch /> */}
      <PhoneSearch />
      <DesktopSearchMegaMenue />
    </div>
  );
}
