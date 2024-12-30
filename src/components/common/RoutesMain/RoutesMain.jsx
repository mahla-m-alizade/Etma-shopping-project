import Link from 'next/link';

const RoutesMain = () => {
    const routes = [
        { title: 'خانه', icon: '' },
        { title: 'دسته بندی اول', icon: '/' },
        { title: 'زیر مجوعه یکم', icon: '/' },
        { title: 'نام محصول', icon: '/' },
    ];


    return (
        <div className={`w-12/12 md:w-${routes.length + 1}/12`}>
            <nav
                className="flex  justify-start "
                aria-label="RoutesMain"
            >
                <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                    {routes.map(({ title, icon }) => (
                        <li aria-current="page" key={title}>
                            <Link href="/category/product">
                                <div className="flex items-center">
                                    <div className="text-gray-400">
                                        {icon}
                                    </div>
                                    <span className="ms-1  text-xs font-medium text-gray-400 md:ms-2 ">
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

export default RoutesMain;
