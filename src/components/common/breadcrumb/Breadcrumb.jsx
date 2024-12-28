import Link from 'next/link';

const Breadcrumb = () => {
  const routes = [
    { title: 'سواری', icon: '' },
    { title: 'فروش', icon: '/' },
    { title: 'پژو', icon: '/' }
  ];

  console.log('routes.lenges=>' ,routes.length);
  
  return (
    <div className={`w-12/12 md:w-${routes.length + 1}/12`}>
      <nav
        className="flex justify-center sm:justify-start text-gray-300 rounded-lg "
        aria-label="Breadcrumb"
      >
        <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
          {routes.map(({ title, icon }) => (
            <li aria-current="page" key={title}>
              <Link href="/category/product">
                <div className="flex items-center">
                  <div className="text-gray-400">
                  {icon}
                  </div>
                  <span className="ms-1 ml-1 text-sm font-medium text-gray-500 md:ms-2 ">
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
