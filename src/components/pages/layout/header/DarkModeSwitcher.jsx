import useColorMode from '../../hooks/useColorMode';
//icons
import { FiSun } from 'react-icons/fi';
import { FiMoon } from 'react-icons/fi';

const DarkModeSwitcher = () => {
  const [colorMode, setColorMode] = useColorMode();

  return (
    <li>
      <label
        className={`relative m-0 block h-7.5 w-14 rounded-full ${
          colorMode === 'dark' ? 'bg-primary' : 'bg-stroke'
        }`}
      >
        <input
          type="checkbox"
          value={false}
          onChange={() => {
            setColorMode(colorMode === 'light' ? 'dark' : 'light');
          }}
          className="dur absolute top-0 z-50 m-0 h-full w-full cursor-pointer opacity-0"
        />
        <span
          className={`absolute top-1/2 left-[3px] flex h-6 w-6 -translate-y-1/2 translate-x-0 items-center justify-center rounded-full bg-white shadow-switcher duration-75 ease-linear ${
            colorMode === 'dark' && '!right-[3px] !translate-x-full'
          }`}
        >
          <span className="dark:hidden">
            <FiSun className="w-4 h-4 text-gray-400" />
          </span>
          <span className="hidden dark:inline-block">
            <FiMoon className="w-4 h-4 text-gray-400" />
          </span>
        </span>
      </label>
    </li>
  );
};

export default DarkModeSwitcher;
