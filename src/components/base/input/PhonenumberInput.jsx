export default function PhoneNumberInput({ setPhoneNumber, styleInput }) {
  return (
    <div>
      <label
        htmlFor="phone-number"
        className="  block text-sm font-normal text-right leading-6 text-gray-900"
      >
        لطفا شماره موبایل  خود را وارد کنید

      </label>
      <div className={` ${styleInput} relative mt-2 rounded-md shadow-sm`}>
        <div className="absolute inset-y-0 left-0 flex items-center">
          <label htmlFor="country" className="sr-only">
            Country
          </label>
          <select
            id="country"
            name="country"
            autoComplete="country"
            className="h-full rounded-md border-0 bg-transparent py-0 pl-3 pr-7 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset  sm:text-sm"
          >
            <option dir="ltr">+98</option>
          </select>
        </div>
        <input
          id="phone-number"
          name="phone-number"
          type="text"
          placeholder="912999999"
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="block w-full  py-1.5 pl-16 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 text-left"
        />
      </div>
    </div>
  );
}
