import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import ClickOutside from './dashboard/ClickOutside';
import dynamic from 'next/dynamic';
import { FaChevronDown } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa';
import { MdOutlineClipboard } from 'react-icons/md';
import { AiOutlineSearch } from 'react-icons/ai';
import { FiSettings } from 'react-icons/fi';
import { FiLogOut } from 'react-icons/fi';

const DropdownUser = () => {
  const ClickOutside = dynamic(() => import('./ClickOutside'), { ssr: false });

  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <ClickOutside onClick={() => setDropdownOpen(false)} className="relative">
      <Link
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-4"
        href="#"
      >
        <span className="hidden text-right md:block">
          <span className="block text-sm font-medium text-black dark:text-white">
            Thomas Anree
          </span>
          <span className="block text-xs">UX Designer</span>
        </span>

        <span className="h-12 w-12 rounded-full">
          <Image
            src="/images/user/user-01.png"
            alt="User"
            width={50}
            height={50}
            className="rounded-lg"
          />
        </span>
        <FaChevronDown className="hidden sm:block w-3 h-3 fill-current text-gray-500" />
      </Link>

      {/* <!-- Dropdown Start --> */}
      {dropdownOpen && (
        <div
          className={`absolute right-0 mt-4 flex w-62.5 flex-col rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark`}
        >
          <ul className="flex flex-col gap-5 border-b border-stroke px-6 py-7.5 dark:border-strokedark">
            <li>
              <Link
                href="/profile"
                className="flex items-center gap-3.5 text-sm font-medium duration-300 ease-in-out hover:text-primary md:text-base"
              >
                <FaUser className="w-6 h-6 fill-current text-gray-500" />
                My Profile
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="flex items-center gap-3.5 text-sm font-medium duration-300 ease-in-out hover:text-primary md:text-base"
              >
                <MdOutlineClipboard className="w-6 h-6 text-gray-500" />
                My Contacts
              </Link>
            </li>
            <li>
              <Link
                href="/settings"
                className="flex items-center gap-3.5 text-sm font-medium duration-300 ease-in-out hover:text-primary md:text-base"
              >
                <FiSettings className="w-5 h-5 text-current" />
                Account Settings
              </Link>
            </li>
          </ul>
          <button className="flex items-center gap-3.5 px-6 py-4 text-sm font-medium duration-300 ease-in-out hover:text-primary md:text-base">
            <FiLogOut className="w-5 h-5 text-current" />
            Log Out
          </button>
        </div>
      )}
      {/* <!-- Dropdown End --> */}
    </ClickOutside>
  );
};

export default DropdownUser;
