import Link from 'next/link';
import { HiOutlineCog } from 'react-icons/hi';

export default function SidebarSettings({ pathname }) {
  const isActive = pathname === '/dashboard/settings';

  return (
    <Link
      href="/dashboard/settings"
      className={`group -mx-2 flex gap-x-3 rounded-l-md p-2 text-sm font-semibold leading-6 text-black hover:bg-gray-100 ${
        isActive ? 'border-r-4 border-blue-950' : ''
      }`}
    >
      <HiOutlineCog
        aria-hidden="true"
        className="h-6 w-6 shrink-0 text-gray-800 group-hover:text-gray-900"
      />
      تنظیمات
    </Link>
  );
}
