import Link from 'next/link';

const NavbarManuItem = ({ title, href, active, icon, className }) => {
  return (
    <Link
      href={href}
      className={`text-xs lg:text-base h-10 flex items-center relative ${className}`}
    >
      <span className="w-12/12 flex items-center gap-1 group lg:text-sm lg:font-medium">
        <div className="flex justify-between gap-x-3">
          {icon}
          {title}
        </div>
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-700 group-hover:w-full transition-all duration-500"></span>
      </span>
    </Link>
  );
};

export default NavbarManuItem;
