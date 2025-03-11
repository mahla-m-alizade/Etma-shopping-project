import LineChart from '@/components/base/charts/LineChart';
import { amountFormatter } from '@/utils/utils';

const chartsData = [
  {
    label: 'هزینه سفارشات ماهانه',
    dataLabels: [
      'فروردین',
      'اردیبهشت',
      'خرداد',
      'تیر',
      'مرداد',
      'شهریور',
      'مهر',
      'آبان',
      'آذر',
      'دی',
      'بهمن',
      'اسفند'
    ],
    dataChart: [
      1000, 2000, 1500, 3000, 2500, 4000, 1000, 2000, 1500, 3000, 2500, 4000
    ],
    borderColor: 'red',
    labelY: 'تومان'
  },
  {
    label: 'تعداد سفارشات ماهانه',
    dataLabels: [
      'فروردین',
      'اردیبهشت',
      'خرداد',
      'تیر',
      'مرداد',
      'شهریور',
      'مهر',
      'آبان',
      'آذر',
      'دی',
      'بهمن',
      'اسفند'
    ],
    dataChart: [8, 10, 11, 22, 18, 35, 8, 12, 10, 22, 18, 35],
    borderColor: 'blue',
    labelY: ''
  },
  {
    label: 'سود خرید ماهانه',
    dataLabels: [
      'فروردین',
      'اردیبهشت',
      'خرداد',
      'تیر',
      'مرداد',
      'شهریور',
      'مهر',
      'آبان',
      'آذر',
      'دی',
      'بهمن',
      'اسفند'
    ],
    dataChart: [200, 800, 500, 800, 700, 500, 200, 800, 500, 800, 700, 500],
    borderColor: 'green',
    labelY: 'تومان'
  }
];

const orders = [1000, 2000, 1500];

const Dashboard = () => {
  return (
    <div className="h-full">
      <div className="flex flex-row gap-4 mb-10">
        <h2 className="leading-2 text-gray-900">
          علیرضا بابائی عزیز به اتما خوش آمدید.
        </h2>
      </div>
      {/* <div className="flex flex-row gap-4">
        <div className="overflow-hidden rounded-lg bg-gray-200 w-full border-1 shadow-sm">
          <div className="py-4 px-10 sm:px-6 flex flex-row justify-between">
            <div className="flex-1 flex align-middle items-center">
              <h3 className="text-base font-semibold leading-6 text-gray-900">
                موجودی کیف پول شما: 10000 تومان
              </h3>
            </div>
            <div className="px-4 py-4 sm:px-6">
              <button
                type="button"
                className="rounded-md bg-indigo-50 px-3.5 py-2.5 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-100"
              >
                افزایش موجودی
              </button>
            </div>
          </div>
        </div>
      </div> */}
      <div className=" overscroll-none">
        <div className="p-8 px-10 bg-white shadow-lg rounded-lg border border-gray-100 mt-4 w-12/12 h-2/3 min-h-[40vh]">
          <h2 className="flex-1">سفارش‌های من</h2>
          <div className="flex gap-4 mt-4">
            {orders.map((amount, index) => (
              <div key={index} className="overflow-hidden w-full">
                <h3 className="text-base font-semibold leading-6 text-gray-900">
                  {`سفارشات شما: ${amountFormatter(amount)} تومان`}
                </h3>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center sm:justify-between sm:gap-1 items-center h-1/3 min-h-[40vh]">
          {chartsData.map((chart, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg border border-gray-100 mt-4 w-10/12 sm:w-4/12"
            >
            <div key={index} className=" h-full bg-white shadow-lg rounded-lg border border-gray-100 mt-4 w-10/12 sm:w-4/12">
              <LineChart {...chart} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
