import Link from 'next/link';
import Badge from '../Badge/Badge';

const Breadcrumb = () => {
  const routes = [
    { title: 'سواری', bgColor: 'bg-green-500 text-white  ring-green-800/30' },
    { title: 'فروش', bgColor: 'bg-red-500 text-white  ring-red-800/30' },
    { title: 'پژو', bgColor: 'bg-yellow-500 text-white  ring-yellow-800/30' }
  ];

  return (
    <div className={`w-12/12 flex justify-start `}>
      <nav
        className="flex justify-center sm:justify-start rounded-lg "
        aria-label="Breadcrumb"
      >
        <ul className="inline-flex items-center gap-2">
          {routes.map(({ title, bgColor }) => (
            <li aria-current="page" key={title}>
              <Link href="/category/product">
                <Badge
                  BadgeColor={`p-1 mx-1 text-sm font-light ${bgColor}`}
                  title={title}
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Breadcrumb;
