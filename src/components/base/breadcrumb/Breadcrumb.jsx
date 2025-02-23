import Link from 'next/link';

const Breadcrumb = () => {
  const routes = [
    { title: 'سواری', icon: '' },
    { title: 'فروش', icon: '/' },
    { title: 'پژو', icon: '/' }
  ];

  return (
    <div className={`w-12/12 flex justify-start md:w-${routes.length + 1}/12`}>
      <nav
        className="flex justify-center sm:justify-start text-gray-300 rounded-lg "
        aria-label="Breadcrumb"
      >
        <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
          {routes.map(({ title, icon }) => (
            <li aria-current="page" key={title}>
              <Link href="/category/product">
                <div className="flex items-center">
                  <div className="text-gray-400" style={{ fontSize: '8px' }}>
                    {icon}
                  </div>
                  <span className=" mx-1 text-xs sm:text-sm font-medium text-gray-400  sm:text-cyan-500 ">
                    {title}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumb;
