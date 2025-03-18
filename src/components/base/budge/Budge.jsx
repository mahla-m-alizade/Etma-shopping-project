const Budge = ({
  available,
  title,
  availableColors = 'bg-green-500 text-white',
  notAvailableColors = 'bg-gray-300 text-gray-600'
}) => {
  const dynamicClasses = available
    ? `${availableColors}`
    : `${notAvailableColors}`;

  return (
    <span
      className={`w-full inline-flex items-center justify-center rounded-md ring-1 ring-inset font-semibold ${dynamicClasses}`}
    >
      {title}
    </span>
  );
};

export default Budge;
