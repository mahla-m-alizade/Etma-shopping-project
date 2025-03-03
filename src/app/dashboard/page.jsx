import LineChart from '@/components/base/charts/LineChart';
import PieChart from '@/components/base/charts/PieChart';
import { amountFormatter } from '@/utils/utils';





const Dashboard = () => {

  const dataFirstChart = {
    dataLabels: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور"],
    label: "درآمد ماهانه",
    dataChart: [1000, 2000, 1500, 3000, 2500, 4000],
    borderColor: "red",
  };

  const dataSecondChart = {
    dataLabels: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور"],
    label: "هزینه‌های ماهانه",
    dataChart: [800, 1200, 1000, 2200, 1800, 3500],
    borderColor: "blue",
  };

  const dataThirdChart = {
    dataLabels: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور"],
    label: "سود ماهانه",
    dataChart: [200, 800, 500, 800, 700, 500],
    borderColor: "green",
  };



  return (
    <>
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
        <div className="p-8 px-10 bg-white shadow-lg rounded-lg border border-gray-100 mt-4 w-12/12 h-64">
          <div className="flex flex-row">
            <div className="flex-1">
              <h2>سفارش‌های من</h2>
            </div>
          </div>
          <div className="flex flex-col gap-4 mt-4">
            <div className="overflow-hidden w-full">
              <h3 className="text-base font-semibold leading-6 text-gray-900">
                {`سفارشات شما: ${amountFormatter(1000)} تومان`}
              </h3>
            </div>
            <div className="overflow-hidden w-full">
              <h3 className="text-base font-semibold leading-6 text-gray-900">
                {`سفارشات شما: ${amountFormatter(1000)} تومان`}
              </h3>
            </div>
            <div className="overflow-hidden w-full">
              <h3 className="text-base font-semibold leading-6 text-gray-900">
                {`سفارشات شما: ${amountFormatter(1000)} تومان`}
              </h3>
            </div>
          </div>
        </div>
        <div className="flex justify-between ">

          <div className="p-0  bg-white shadow-lg rounded-lg border border-gray-100 mt-4 w-72">
            {/* <LineChart
              dataLabels={dataThirdChart.dataLabels}
              label={dataThirdChart.label}
              dataChart={dataThirdChart.dataChart}
              borderColor={dataThirdChart.borderColor}
            /> */}
            <PieChart />

          </div>
          <div className="p-0  bg-white shadow-lg rounded-lg border border-gray-100 mt-4 w-72">
            <LineChart
              dataLabels={dataSecondChart.dataLabels}
              label={dataSecondChart.label}
              dataChart={dataSecondChart.dataChart}
              borderColor={dataSecondChart.borderColor}
            />

          </div>
          <div className="p-0  bg-white shadow-lg rounded-lg border border-gray-100 mt-4 w-72">
            <LineChart
              dataLabels={dataFirstChart.dataChart}
              label={dataFirstChart.label}
              dataChart={dataFirstChart.dataChart}
              borderColor={dataFirstChart.borderColor}
            />
          </div>
        </div>
      </div>

    </>
  );
};

export default Dashboard;
