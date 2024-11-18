import Select from '../select/Select';

const FromCreator = ({ parameters, info, handleInfo }) => {
  return (
    <div className="flex-1 flex flex-col gap-y-4 mx-28">
      {parameters?.map((parameter) => (
        <div className="flex flex-row gap-4">
          <div
            className={`${parameter.effectiveInPrice ? 'w-6/12' : 'w-full'}`}
          >
            <Select
              title={parameter.title}
              items={parameter.items}
              onClick={(e) =>
                handleInfo({
                  ...parameter,
                  items: parameter.items.map((item) => item.ID),
                  value: e.target.value
                })
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default FromCreator;
