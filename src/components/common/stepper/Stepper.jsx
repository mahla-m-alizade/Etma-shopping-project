const Stepper = ({ stepperConfig, step: activeStep }) => {
  return (
    <div className="relative flex items-center justify-between w-full min-h-28">
      {stepperConfig.map(({ title, step, icon }) => (
        <div key={title}>
          <div className="absolute left-0 top-2/4 h-0.5 w-full -translate-y-2/4 bg-primary"></div>
          <div
            className={`absolute left-0 top-2/4 h-0.5 w-full -translate-y-2/4 transition-all duration-500 ${step < activeStep + 1 ? 'bg-primary' : 'bg-gray-400'}`}
          ></div>
          <div
            className={`relative z-10 grid w-10 h-10 font-bold text-white transition-all duration-300 rounded-full place-items-center  ${step < activeStep + 1 ? 'bg-primary' : 'bg-gray-400'}`}
          >
            {icon}
            <div className="absolute -bottom-[2rem] w-max text-center">
              <h6
                className={`block font-sans text-base antialiased font-semibold leading-relaxed tracking-normal  ${step < activeStep + 1 ? 'text-primary' : 'text-gray-400'}`}
              >
                {title}
              </h6>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stepper;
